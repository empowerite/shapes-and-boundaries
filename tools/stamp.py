#!/usr/bin/env python3
"""After recording: note that these recordings read the text as it now stands, so the page stops marking them out of date.

    python3 tools/stamp.py SECTION [SECTION ...]     (or --all)

The length and the paragraph times come from narration/recorded.json, which narration/record.sh writes.
"""
import json
import sys

import build
import narration

now = build.spoken_texts(build.converted())
have = narration.load()
new = narration.ROOT / "narration" / "recorded.json"
fresh = json.loads(new.read_text(encoding="utf-8")) if new.exists() else {}
ids = list(have) if sys.argv[1:] == ["--all"] else sys.argv[1:]
if not ids:
    raise SystemExit(__doc__)
for sid in ids:
    if sid not in now:
        raise SystemExit(f"the book has no section or demonstration {sid!r}")
    e = have.setdefault(sid, {})
    e.update(fresh.get(sid, {}))
    if "seconds" not in e:
        raise SystemExit(f"{sid} has not been recorded")
    e["text"] = narration.text_hash(now[sid])
order = [k for k in now if k in have]
dropped = sorted(set(have) - set(order))
narration.MANIFEST.write_text(json.dumps({k: have[k] for k in order}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
print(f"stamped {len(ids)}; {len(order)} recordings" + (f"; dropped, no longer in the book: {' '.join(dropped)}" if dropped else ""))
