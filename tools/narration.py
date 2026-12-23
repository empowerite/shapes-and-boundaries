"""What the page knows about each recording: its length, whether it still reads the text on the page, and where each paragraph starts."""
import hashlib
import json
import pathlib
import re
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "narration" / "manifest.json"

PLAY = ('<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path class="i-play" d="M4 9v6h4l5 4V5L8 9H4z M16 8.5a4.5 4.5 0 0 1 0 7 '
        'M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
        '<path class="i-pause" d="M8 5v14 M16 5v14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" style="display:none"/></svg>')


def load():
    return json.loads(MANIFEST.read_text(encoding="utf-8"))


def file_name(sid):
    """The recording's file, and its script's: the section's id without accents, since some hosts refuse them in addresses."""
    s = unicodedata.normalize("NFD", sid)
    return "".join(c for c in s if not unicodedata.combining(c)).replace("–", "") + ".mp3"


def script(sid):
    """What the voice reads, paragraph by paragraph."""
    f = ROOT / "narration" / "scripts" / (file_name(sid)[:-4] + ".txt")
    return [" ".join(p.split()) for p in re.split(r"\n\s*\n", f.read_text(encoding="utf-8")) if p.strip()]


def text_hash(html):
    """A fingerprint of what a section says: its words and its TeX, without markup, figures or spacing."""
    t = re.sub(r"<(script|style|svg|pre)\b.*?</\1>", " ", html, flags=re.S)
    t = re.sub(r"<[^>]+>", " ", t)
    return hashlib.sha256(re.sub(r"\s+", " ", t).strip().encode()).hexdigest()[:16]


def clock(secs):
    secs = int(round(secs))
    return f"{secs // 60}:{secs % 60:02d}"


def pill(sid, entry, now, label, card=False):
    """The button beside a heading or a demonstration, and the recording it plays."""
    if entry is None:
        return ("" if card else f'<button class="say none" type="button" disabled title="Not recorded yet" aria-label="{label}: not recorded yet">'
                f'{PLAY}<span class="say-t">–</span></button>')
    stale = entry["text"] != now
    cls = "say say-card" if card else "say stale" if stale else "say"
    title = ("Listen to the explanation of this figure" if card else "Listen to this section (the recording reads an older text)" if stale else "Listen to this section")
    aria = title if card else f"Listen to the section {label}"
    t = clock(entry["seconds"])
    return (f'<button class="{cls}" type="button" title="{title}" aria-label="{aria}">{PLAY}<span class="say-t" data-total="{t}">{t}</span></button>'
            f'<audio class="say-audio" preload="none" data-src="audio/{file_name(sid)}"></audio>')


WORD = re.compile(r"[a-z]+|[0-9]")
SPOKEN = {"zero": "0", "one": "1", "two": "2", "three": "3", "four": "4", "five": "5", "six": "6", "seven": "7", "eight": "8", "nine": "9"}


def words(t):
    t = "".join(c for c in unicodedata.normalize("NFD", t.lower()) if not unicodedata.combining(c))
    return [SPOKEN.get(w, w) for w in WORD.findall(t)]


def alike(p, b):
    """How well a spoken paragraph fits a block: the share of its words found there, long words counting for more."""
    if not p or not b:
        return 0.0
    P, B = set(p), set(b)
    size = lambda s: sum(len(w) for w in s)  # noqa: E731
    return size(P & B) / (size(P) * size(B)) ** 0.5


def follow(starts, paragraphs, blocks):
    """Match the spoken paragraphs to the blocks of the page, in order, by the words they share. Where words do not
    decide (a formula, a figure), the reading is taken to move on one block at a time.
    Returns [[seconds, block], ...] with one entry each time the reading moves to another block."""
    n, m = len(paragraphs), len(blocks)
    P, B = [words(p) for p in paragraphs], [words(b) for b in blocks]
    score = [[alike(p, b) for b in B] for p in P]
    best, back = [[score[0][j] - 0.2 * j for j in range(m)]], []
    for i in range(1, n):
        row, frm = [], []
        for j in range(m):
            top, arg = max((best[-1][k] - (STAY if k == j else SKIP * (j - k - 1)), k) for k in range(j + 1))
            row.append(top + score[i][j])
            frm.append(arg)
        best.append(row)
        back.append(frm)
    j = max(range(m), key=lambda k: best[-1][k])
    path = [j]
    for frm in reversed(back):
        j = frm[j]
        path.append(j)
    out = []
    for t, j in zip(starts, reversed(path)):
        if not out or out[-1][1] != j:
            out.append([t, j])
    return out


STAY, SKIP = 0.05, 0.02
