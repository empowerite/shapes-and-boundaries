"""Speak section scripts: misaki turns the words into phonemes, with the book's own lexicon over it, and Kokoro says them.

    speak.py SECTION [SECTION ...]     writes narration/wav/SECTION.wav
    speak.py --phonemes                writes live/ph.json, the phonemes of every section, for the voice that runs in the browser
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "tools"))
import narration  # noqa: E402

VOICE, SPEED, GAP, RATE = "am_michael", 1.0, 0.6, 24000
ROMAN = {"I": "one", "II": "two", "III": "three", "IV": "four", "V": "five", "VI": "six"}


def parts(par):
    """Part IV is said 'part four'."""
    rn = r"(?:VI|IV|V|III|II|I)"
    return re.sub(rf"\bParts? {rn}\b(?:,? (?:to|and|or) {rn}\b)*", lambda m: re.sub(rf"\b{rn}\b", lambda r: ROMAN[r[0]], m[0]), par)


def past_read(par):
    """'read' as a past form is said 'red'."""
    par = re.sub(r"\b(is|are|be|been|was|were|word|matrix|Feynman)( read)\b", lambda m: m[1] + " readpast", par)
    par = re.sub(r", read\b", ", readpast", par)
    return re.sub(r"(^|[.:]\s+)Read (?=on\b|in\b|one way|another way)", lambda m: m[1] + "Readpast ", par)


def reader():
    from misaki import en, espeak
    g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))
    for word, sound in json.loads((HERE / "lexicon.json").read_text(encoding="utf-8")).items():
        g2p.lexicon.golds[word] = sound

    def phonemes(text):
        sounds, tokens = g2p(past_read(parts(text)))
        unknown = [t.text for t in tokens if t.phonemes in (None, "❓")]
        # a letter read alone comes back in parentheses, which the voice reads as a pause
        return re.sub(r"\((\S+)\)", r"\1", sounds), unknown
    return phonemes


def main(ids):
    phonemes = reader()
    if ids == ["--phonemes"]:
        # the voice in the browser reads sections; the explanations of the demonstrations have recordings only
        out = {sid: [phonemes(p)[0] for p in narration.script(sid)] for sid in sorted(narration.load()) if not sid.startswith("card-")}
        (HERE.parent / "live" / "ph.json").write_text(json.dumps(out, ensure_ascii=False), encoding="utf-8")
        print(f"live/ph.json: {len(out)} sections")
        return
    import numpy as np
    import soundfile as sf
    from kokoro_onnx import Kokoro
    kokoro = Kokoro(str(HERE / "models" / "kokoro-v1.0.onnx"), str(HERE / "models" / "voices-v1.0.bin"))
    (HERE / "wav").mkdir(exist_ok=True)
    for sid in ids:
        pieces, unknown = [], []
        for p in narration.script(sid):
            sounds, u = phonemes(p)
            unknown += u
            audio, rate = kokoro.create(sounds, voice=VOICE, speed=SPEED, is_phonemes=True)
            assert rate == RATE
            pieces += [audio, np.zeros(int(GAP * RATE), dtype=audio.dtype)]
        audio = np.concatenate(pieces)
        sf.write(HERE / "wav" / (narration.file_name(sid)[:-4] + ".wav"), audio, RATE)
        print(f"{sid}: {len(audio) / RATE:.0f} s" + (f"; not in any dictionary, so check how it says: {sorted(set(unknown))}" if unknown else ""), flush=True)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    main(sys.argv[1:])
