"""Compile the Lean file. It ends by printing what each theorem rests on; only Lean's own three axioms may appear."""
import pathlib
import re
import subprocess

FILE = pathlib.Path(__file__).with_name("ShapesAndBoundaries.lean")
r = subprocess.run(["lean", str(FILE)], capture_output=True, text=True)
out = r.stdout + r.stderr
if r.returncode or "error" in out or "sorry" in out:
    raise SystemExit(out or "lean failed")
said = re.findall(r"'([\w.]+)' (?:depends on axioms: \[([^\]]*)\]|does not depend on any axioms)", out)
asked = re.findall(r"(?m)^#print axioms (\S+)", FILE.read_text(encoding="utf-8"))
if sorted(n for n, _ in said) != sorted(asked):
    raise SystemExit(f"asked about {len(asked)} theorems, heard about {len(said)}:\n{out}")
used = {a.strip() for _, axioms in said for a in axioms.split(",") if a.strip()}
if not used <= {"propext", "Classical.choice", "Quot.sound"}:
    raise SystemExit(f"rests on more than Lean's own axioms: {sorted(used)}")
print(f"{len(said)} theorems checked; they rest on {', '.join(sorted(used)) or 'no axioms'}")
