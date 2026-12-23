"""Checks on the built page and on the numbers the text states. Run `just pages` first."""
import json
import pathlib
import re
import unittest
from fractions import Fraction
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = (ROOT / "dist" / "index.html").read_text(encoding="utf-8")
BOOK = {p.name: p.read_text(encoding="utf-8") for p in sorted((ROOT / "book").glob("*.md"))}


class Page(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        class Collect(HTMLParser):
            ids, links = [], []

            def handle_starttag(self, tag, attrs):
                a = dict(attrs)
                if "id" in a:
                    self.ids.append(a["id"])
                if tag == "a" and a.get("href", "").startswith("#"):
                    self.links.append(a["href"][1:])
        cls.seen = Collect()
        cls.seen.feed(PAGE)

    def test_ids_are_unique(self):
        ids = [i for i in self.seen.ids]
        self.assertEqual([], sorted({i for i in ids if ids.count(i) > 1}))

    def test_links_lead_somewhere(self):
        self.assertEqual([], sorted(set(self.seen.links) - set(self.seen.ids)))

    def test_links_in_the_data_lead_somewhere(self):
        for name in ("timeline", "concepts"):
            text = json.dumps(json.loads((ROOT / "book" / f"{name}.json").read_text(encoding="utf-8")), ensure_ascii=False)
            self.assertEqual(set(), set(re.findall(r'href=\\"#([^"\\]+)', text)) - set(self.seen.ids))

    def test_figures_named_in_the_text_exist(self):
        count = len(re.findall(r'<p class="cap"><em>Figure \d+\.', PAGE))
        named = {int(n) for t in BOOK.values() for n in re.findall(r"\bFigure (\d+)\b", t)}
        self.assertLessEqual(max(named), count)

    def test_every_recording_has_a_script_and_a_file(self):
        import sys
        sys.path.insert(0, str(ROOT / "tools"))
        import narration
        for sid, e in narration.load().items():
            self.assertTrue((ROOT / "narration" / "audio" / narration.file_name(sid)).exists(), sid)
            self.assertEqual(len(e["starts"]), len(narration.script(sid)), sid)


class Words(unittest.TestCase):
    BRITISH = (r"\b(colou?r(?<=colour)\w*|behaviour\w*|centre\w*|neighbour\w*|labell\w*|travell\w*|modell\w*|orientat(?:ed|e)\b|"
               r"grey|analyse[sd]?|recognis\w*|organis\w*|realis\w*|minimis\w*|generalis\w*|quantis\w*|normalis\w*|favour\w*|honour\w*)\b")

    def test_spelling_is_american(self):
        """Titles in the Sources keep the spelling they were printed with."""
        for name, text in BOOK.items():
            if name != "Z-sources.md":
                prose = re.sub(r"\]\([^)]*\)|\*[^*\n]+\*", "", text)
                self.assertEqual([], re.findall(self.BRITISH, prose, re.I), name)


class Appendix(unittest.TestCase):
    """The counts and the worked example of Appendix A, computed again."""
    TEXT = BOOK["A-conservation-laws.md"]

    def test_counts(self):
        tables = [t for t in re.findall(r"(?m)(?:^\|.*\n)+", self.TEXT) if t.startswith("| conserved | by symmetry")]
        counts = []
        for t in tables:
            answers = [re.search(r"\| \*\*(alone|with a field equation|no)\*\*", row)[1] for row in t.splitlines()[2:]]
            counts.append([len(answers)] + [answers.count(a) for a in ("alone", "with a field equation", "no")])
        counts.append([sum(c) for c in zip(*counts)])
        table = next(t for t in re.findall(r"(?m)(?:^\|.*\n)+", self.TEXT) if t.startswith("| the laws of"))
        self.assertEqual(counts, [[int(x) for x in row.strip("| ").split(" | ")[1:]] for row in table.splitlines()[2:]])

    SPECIES = "p n e νe μ νμ π⁻ π⁰ γ".split()
    REACTIONS = [dict(n=-1, p=1, e=1, νe=-1), {"μ": -1, "e": 1, "νe": -1, "νμ": 1}, {"π⁻": -1, "μ": 1, "νμ": -1},
                 {"π⁻": -1, "p": -1, "π⁰": 1, "n": 1}, {"π⁰": -1, "γ": 2}, {"γ": 2}]
    CHARGES = {"charge": [1, 0, -1, 0, -1, 0, -1, 0, 0], "baryon": [1, 1, 0, 0, 0, 0, 0, 0, 0],
               "electron": [0, 0, 1, 1, 0, 0, 0, 0, 0], "muon": [0, 0, 0, 0, 1, 1, 0, 0, 0]}

    @staticmethod
    def rank(rows):
        rows, r = [[Fraction(x) for x in row] for row in rows], 0
        for c in range(len(rows[0])):
            i = next((i for i in range(r, len(rows)) if rows[i][c]), None)
            if i is None:
                continue
            rows[r], rows[i] = rows[i], rows[r]
            for k in range(len(rows)):
                if k != r and rows[k][c]:
                    f = rows[k][c] / rows[r][c]
                    rows[k] = [a - f * b for a, b in zip(rows[k], rows[r])]
            r += 1
        return r

    def kept(self, charge, reactions):
        return all(sum(q * r.get(s, 0) for q, s in zip(charge, self.SPECIES)) == 0 for r in reactions)

    def free(self, reactions):
        return len(self.SPECIES) - self.rank([[r.get(s, 0) for s in self.SPECIES] for r in reactions])

    def test_six_reactions_keep_exactly_four_numbers(self):
        Q = self.CHARGES
        self.assertEqual(4, self.free(self.REACTIONS))
        self.assertEqual(4, self.rank(list(Q.values())))
        self.assertTrue(all(self.kept(q, self.REACTIONS) for q in Q.values()))

    def test_oscillation_and_proton_decay_take_two_away(self):
        Q = self.CHARGES
        lepton = [a + b for a, b in zip(Q["electron"], Q["muon"])]
        less = self.REACTIONS + [{"νe": -1, "νμ": 1}]
        self.assertEqual(3, self.free(less))
        self.assertTrue(self.kept(lepton, less) and self.kept(Q["baryon"], less) and not self.kept(Q["electron"], less))
        least = less + [{"p": -1, "e": -1, "π⁰": 1}]
        self.assertEqual(2, self.free(least))
        self.assertTrue(self.kept([a - b for a, b in zip(Q["baryon"], lepton)], least) and not self.kept(Q["baryon"], least))

    def test_every_slice_counts_three(self):
        flow = {(0, 1): 2, (0, 2): 1, (1, 3): 2, (2, 3): 1}
        for early in ({0}, {0, 1}, {0, 2}, {0, 1, 2}):
            self.assertEqual(3, sum(v * ((a in early) - (b in early)) for (a, b), v in flow.items()))


if __name__ == "__main__":
    unittest.main()
