"""Listen back: Whisper writes down what each recording says, and that is compared with its script. Needs a Mac with Apple silicon."""
import difflib
import pathlib
import re
import sys

import mlx_whisper

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "tools"))
import narration  # noqa: E402

MODEL = "mlx-community/whisper-large-v3-turbo"
NUMS = dict(zip("0 1 2 3 4 5 6 7 8 9 10".split(), "zero one two three four five six seven eight nine ten".split()))


def words(t):
    t = t.lower().replace("’", "'").replace("-", " ")
    t = re.sub(r"[{}()\[\],.;:!?\"“”]", " ", t)
    t = re.sub(r"(?<=[a-z])(\d+)", r" \1", t)
    t = re.sub(r"\d+", lambda m: " ".join(NUMS[c] for c in m[0]), t)
    t = re.sub(r"\bell\b", "l", t).replace("backwards", "backward")
    return re.sub(r"\bco (?=[a-z])", "co", t).split()


for sid in sys.argv[1:]:
    script = words("\n".join(narration.script(sid)))
    wav = HERE / "wav" / (narration.file_name(sid)[:-4] + ".wav")
    r = mlx_whisper.transcribe(str(wav), path_or_hf_repo=MODEL, word_timestamps=True, language="en")
    heard = [(x, w["start"]) for s in r["segments"] for w in s.get("words", []) for x in words(w["word"])]
    match = difflib.SequenceMatcher(a=script, b=[w for w, _ in heard], autojunk=False)
    unheard = sum(i2 - i1 for op, i1, i2, _, _ in match.get_opcodes() if op == "delete")
    print(f"{sid}: {match.ratio():.3f} alike, {unheard} words of the script not heard", flush=True)
    for op, i1, i2, j1, j2 in match.get_opcodes():
        said, got = " ".join(script[i1:i2]), " ".join(w for w, _ in heard[j1:j2])
        if op == "equal" or said.replace(" ", "") == got.replace(" ", "") or (op == "insert" and i1 >= len(script)):
            continue
        at = heard[min(j1, len(heard) - 1)][1] if heard else 0
        print(f"    {at:7.1f} s   script: {said or '—'}   heard: {got or '—'}")
