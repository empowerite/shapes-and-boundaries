"""After speaking: encode each section as MP3 and note its length and where each paragraph starts, in narration/recorded.json."""
import json
import pathlib
import subprocess
import sys

import numpy as np
import soundfile as sf

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "tools"))
import narration  # noqa: E402

out = {}
for sid in sys.argv[1:]:
    name = narration.file_name(sid)
    wav, mp3 = HERE / "wav" / (name[:-4] + ".wav"), HERE / "audio" / name
    audio, rate = sf.read(wav)
    # paragraphs are set apart by 0.6 seconds of exact silence, which speech never holds
    silent = np.diff(np.concatenate([[0], (audio == 0).astype(np.int8), [0]]))
    gaps = [(s, e) for s, e in zip(np.where(silent == 1)[0], np.where(silent == -1)[0]) if e - s >= int(0.59 * rate)]
    starts = [0.0] + [round(float(e) / rate, 2) for _, e in gaps if e < len(audio) - 10]
    if len(starts) != len(narration.script(sid)):
        raise SystemExit(f"{sid}: {len(starts)} spoken paragraphs, {len(narration.script(sid))} in the script")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "40k", str(mp3)], check=True)
    out[sid] = {"seconds": round(len(audio) / rate), "starts": starts}
(HERE / "recorded.json").write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
print(f"encoded {len(out)}")
