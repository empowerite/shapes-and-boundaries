#!/usr/bin/env python3
"""Build the book: book/*.md and everything it draws on, into dist/, a static site that any web server can serve.

    python3 tools/build.py [--out dist] [--no-media]

--no-media leaves out the recordings and the live voice, so that a build needs nothing from Git LFS.
"""
import argparse
import html
import json
import pathlib
import re
import shutil
import subprocess
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import lean_listing  # noqa: E402
import narration  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
BOOK, FIGURES, WEB = ROOT / "book", ROOT / "figures", ROOT / "web"

# Headings that carry no recording of their own: lists and tables, which nobody wants read out.
SILENT = {"sources", "contents", "assumptions", "concepts", "a-timeline", "copyright-and-colophon"}
NUMBERED = re.compile(r"(\d+)\. ")
LETTERED = re.compile(r"([A-Z])\. ")


def run(cmd, given=None):
    r = subprocess.run(cmd, input=given, capture_output=True, text=True, cwd=ROOT)
    if r.returncode:
        raise SystemExit(f"{cmd[0]} failed:\n{r.stderr or r.stdout}")
    return r.stdout


def pandoc(markdown):
    return run(["pandoc", "-f", "markdown+tex_math_dollars-yaml_metadata_block", "-t", "html", "--math-method=katex", "--wrap=none",
                "--lua-filter", "tools/filter.lua"], markdown)


def pandoc_inline(items):
    """Convert many short pieces of Markdown at once; each comes back without its paragraph."""
    out = pandoc("\n\n".join(f"::: piece\n{t or '&#8203;'}\n:::" for t in items))
    got = re.findall(r'<div class="piece">\n(.*?)\n</div>', out, re.S)
    if len(got) != len(items):
        raise SystemExit("a piece of Markdown in the data files does not convert on its own")
    return [re.sub(r"\A<p>|</p>\Z", "", g) if t else "" for g, t in zip(got, items)]


MATH = re.compile(r'<span class="math (inline|display)">(.*?)</span>', re.S)


def typeset(pages):
    """Replace every formula in a list of HTML strings by its typeset form."""
    want = {}
    for p in pages:
        for m in MATH.finditer(p):
            want.setdefault((m[1] == "display", html.unescape(m[2]).strip()), None)
    keys = list(want)
    done = dict(zip(keys, json.loads(run(["node", "tools/math.mjs"], json.dumps(keys)))))
    return [MATH.sub(lambda m: done[(m[1] == "display", html.unescape(m[2]).strip())], p) for p in pages]


def plain(h):
    """A heading as plain text, with its formulas in ordinary characters."""
    def tex(m):
        t = html.unescape(m[2])
        t = re.sub(r"\^\{?\\top\}?", "ᵀ", t)
        for a, b in ((r"\varnothing", "∅"), (r"\partial", "∂"), (r"\chi", "χ"), ("^2", "²"), ("^{2}", "²")):
            t = t.replace(a, b)
        if re.search(r"[\\{}^_]", t):
            raise SystemExit(f"plain(): no plain form for the formula {t!r} in a heading; add one in tools/build.py")
        return t
    t = html.unescape(re.sub(r"<[^>]+>", "", MATH.sub(tex, h)))
    return t.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')


def in_json(obj):
    return json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")


# ---------------------------------------------------------------------------------------------------------------------------------
# The outline

class Outline:
    """Parts, chapters and sections, read off the headings of the converted text."""

    def __init__(self, page):
        self.parts, self.chapters, self.sections, self.appendix = [], [], {}, None
        chapter = None
        for m in re.finditer(r'<h([123]) id="([^"]+)">(.*?)</h\1>', page, re.S):
            level, sid, title = m[1], m[2], plain(m[3])
            if level == "1":
                chapter = None
                if title.startswith(("Part ", "Appendix")):
                    self.parts.append({"title": title, "id": sid, "chapters": []})
            elif level == "2" and (NUMBERED.match(title) or LETTERED.match(title)):
                n = NUMBERED.match(title)
                chapter = {"n": int(n[1]) if n else LETTERED.match(title)[1], "title": title, "id": sid, "sections": []}
                self.chapters.append(chapter)
                self.parts[-1]["chapters"].append(chapter)
            elif level == "3" and chapter:
                chapter["sections"].append(sid)
                self.sections[sid] = {"title": title, "chapter": chapter}

    def numbered(self):
        return [c for c in self.chapters if isinstance(c["n"], int)]

    def where(self, sid):
        s = self.sections.get(sid)
        if not s:
            raise SystemExit(f"a data file names the section {sid!r}, which the book does not have")
        return s

    def label(self, sid):
        s = self.where(sid)
        return s["chapter"]["title"] + " · " + s["title"]


# ---------------------------------------------------------------------------------------------------------------------------------
# What is generated: the contents, the table of assumptions, the list of concepts, and the data the page's demonstrations read

def contents(o):
    def count(n, one):
        return f'<span class="b">{n} {one}{"" if n == 1 else "s"}</span>'

    def spoken(ids):
        return [i for i in ids if i not in SILENT]
    out = ['<div class="nle-toc">']
    for p in o.parts:
        ids = [c["id"] for c in p["chapters"]] + spoken(s for c in p["chapters"] for s in c["sections"])
        kind = "collection" if p["title"].startswith("Appendix") else "chapter"
        out.append(f'<details class="toc-part" open><summary><a href="#{p["id"]}">{html.escape(p["title"])}</a>{count(len(p["chapters"]), kind)}'
                   f'{count(len(ids) - len(p["chapters"]), "section")}<span class="b t" data-ids="{" ".join(ids)}"></span></summary>')
        for c in p["chapters"]:
            own = spoken(c["sections"])
            out.append(f'<details class="toc-ch"><summary><a href="#{c["id"]}">{html.escape(c["title"])}</a>{count(len(own), "section")}'
                       f'<span class="b t" data-ids="{" ".join([c["id"]] + own)}"></span></summary><ol>')
            out += [f'<li><a href="#{s}">{html.escape(o.sections[s]["title"])}</a><span class="b t" data-ids="{s}"></span></li>' for s in c["sections"]]
            out.append("</ol></details>")
        out.append("</details>")
    out.append('<div class="toc-src"><a href="#sources">Sources</a> · <a href="#copyright-and-colophon">Copyright and colophon</a></div></div>')
    return "\n".join(out)


def section_assumptions(page, o, known):
    """The assumptions named under each section's title, and everything they include."""
    includes = {a["key"]: a["includes"] for a in known}
    order = [a["key"] for a in known]

    def closure(keys):
        seen, todo = set(), list(keys)
        while todo:
            k = todo.pop()
            if k not in seen:
                seen.add(k)
                todo += includes[k]
        return [k for k in order if k in seen]
    out, sid = [], None
    for m in re.finditer(r'<h[123] id="([^"]+)">|<span class="assumes" data-a="([^"]*)"></span>', page):
        if m[1]:
            sid = m[1]
        elif sid in o.sections:
            keys = m[2].split()
            for k in keys:
                if k not in includes:
                    raise SystemExit(f"section {sid!r} names an unknown assumption: {k}")
            s = o.sections[sid]
            out.append({"id": sid, "t": s["title"], "c": s["chapter"]["n"], "as": keys, "cl": closure(keys)})
    return out


def assumptions_table(o, known, secs):
    name = {a["key"]: a["name"] for a in known}

    def link(sid):
        return f"[{o.where(sid)['title']}](#{sid})"
    L = ["| assumption | what it asks | defined in | first named | what it buys | without it | sections that use it |", "|:---|:---|:---|:---|:---|:---|:---|"]
    for a in known:
        k = a["key"]
        inc = [name[i] for i in a["includes"]]
        asks = a["asks"] + (f" Includes {' and '.join(inc)}." if inc else "")
        users = [s for s in secs if k in s["cl"]]
        chapters = [c for c in o.numbered() if any(s["c"] == c["n"] for s in users)]
        first = next(s["id"] for s in secs if k in s["as"])
        L.append(f"| **{a['name']}** | {asks} | {link(a['defined_in'])} | {link(first)} | {a['buys']} | {a['without']} | "
                 f"{len(users)} of {len(secs)}, in Chapters {', '.join('[%s](#%s)' % (c['n'], c['id']) for c in chapters)} |")
    return "\n".join(L)


def concepts_list(concepts):
    return "\n\n".join(f"{i}. **{c.get('name_md', c['name'])}**\n\n    {c['says']}" for i, c in enumerate(concepts, 1))


def concept_data(o, data, events, figures, demos):
    names = {c["name"]: i for i, c in enumerate(data["concepts"])}
    index = {f"{e['ys']}: {re.sub(r'<[^>]+>', '', e['short']).rstrip('.')}": i for i, e in enumerate(events)}
    for k in [x for c in data["concepts"] for x in c.get("timeline", [])]:
        if k not in index:
            raise SystemExit(f"book/concepts.json names a timeline entry that book/timeline.json does not have: {k}")
    out = []
    for c in data["concepts"]:
        s = o.where(c["introduced_in"])
        part = next(p for p in o.parts if s["chapter"] in p["chapters"])
        for u in c["used_in"]:
            o.where(u)
        out.append({"n": c["name"], "g": part["title"], "i": c["introduced_in"], "ic": s["chapter"]["n"], "u": c["used_in"],
                    "pre": [names[x] for x in c["rests_on"]], "as": c["assumes"],
                    "tl": [[index[k], *k.split(": ", 1)] for k in c.get("timeline", [])]})
    num = o.numbered()
    return {"concepts": out,
            "chapters": [{"n": c["n"], "t": c["title"], "id": c["id"]} for c in num],
            "parts": [{"t": p["title"], "id": p["id"], "ch": [c["n"] for c in p["chapters"]]} for p in o.parts if p["title"].startswith("Part ")],
            "sections": {k: {"t": s["title"], "c": s["chapter"]["n"]} for k, s in o.sections.items() if s["chapter"] in num},
            "figs": [{"n": n, "t": t, "c": [names[x] for x in data["figures"].get(t, [])]} for n, t in figures],
            "demos": [{"k": k, "c": [names[x] for x in data["demonstrations"].get(k, [])]} for k in demos]}


# ---------------------------------------------------------------------------------------------------------------------------------
# Finishing the page

def finish(page):
    """Figures inline, captions, tables without Pandoc's guessed widths, and the Lean listings."""
    def figure(m):
        f = FIGURES / m[1]
        if not f.exists():
            raise SystemExit(f"missing figure: figures/{m[1]}")
        return f.read_text(encoding="utf-8").strip().replace("<svg ", '<svg style="max-width:100%;height:auto" ', 1)
    page = re.sub(r'<img src="figures/([^"]+)"[^>]*>', figure, page)
    page = page.replace("<p><em>Figure ", '<p class="cap"><em>Figure ')
    page = re.sub(r"<colgroup>.*?</colgroup>\n?", "", page, flags=re.S)
    page = re.sub(r'<table style="width:\d+%;">', "<table>", page)
    source = (ROOT / "lean" / "ShapesAndBoundaries.lean").read_text(encoding="utf-8")

    def lean(m):
        pre = f'<pre class="ln" data-lean="{m[1]}">{lean_listing.listing(source, m[1])}</pre>'
        if m[1] == "*":
            pre = ('<details class="ln-all"><summary>ShapesAndBoundaries.lean</summary><button type="button" class="ln-copy">Copy the file</button>'
                   f"{pre}</details>")
        return pre
    return re.sub(r'<pre class="ln" data-lean="([^"]*)"></pre>', lean, page)


def section_html(page):
    """Each heading's own stretch of the page, up to the next heading, by id."""
    marks = list(re.finditer(r'<h([123]) id="([^"]+)">', page))
    return {m[2]: page[m.start():(marks[i + 1].start() if i + 1 < len(marks) else len(page))] for i, m in enumerate(marks)}


def block_texts(section):
    """The words of each block of a section, in the order in which the page's script counts blocks: the heading, then
    each child, with a list counted item by item."""
    from html.parser import HTMLParser
    void = {"br", "img", "input", "hr", "wbr", "path", "circle", "line", "rect", "polygon", "polyline", "use", "ellipse", "stop"}

    class Walk(HTMLParser):
        def __init__(self):
            super().__init__()
            self.stack, self.out, self.hush = [], [], 0

        def handle_starttag(self, tag, attrs):
            depth = len(self.stack)
            if (depth == 0 and tag not in ("ul", "ol")) or (depth == 1 and tag == "li" and self.stack[0] in ("ul", "ol")):
                self.out.append("")
            if tag in void:
                return
            self.stack.append(tag)

        def handle_startendtag(self, tag, attrs):
            if not self.stack:
                self.out.append("")

        def handle_endtag(self, tag):
            while self.stack and self.stack.pop() != tag:
                pass

        def handle_data(self, data):
            if self.stack and self.out and not {"script", "style", "svg", "audio"} & set(self.stack):
                self.out[-1] += " " + data
    w = Walk()
    w.feed(section)
    return w.out


def add_audio(page, texts, typeset_page):
    """The play buttons, and the table that lets the page follow the reading."""
    have = narration.load()
    stale, missing, follows = [], [], {}
    blocks = section_html(typeset_page)

    def head(m):
        sid = m[2]
        if sid in SILENT or m[1] == "1":
            return m[0]
        e, now = have.get(sid), narration.text_hash(texts[sid])
        if e is None:
            missing.append(sid)
        elif e["text"] != now:
            stale.append(sid)
        if e:
            follows[sid] = narration.follow(e["starts"], narration.script(sid), block_texts(blocks[sid]))
        label = html.escape(html.unescape(re.sub(r"<[^>]+>", "", m[3])))
        return f'<h{m[1]} id="{sid}">{m[3]}{narration.pill(sid, e, now, label)}</h{m[1]}>'
    page = re.sub(r'<h([123]) id="([^"]+)">(.*?)</h\1>', head, page, flags=re.S)

    def card(m):
        sid = "card-" + m[2]
        body = texts[sid]
        e, now = have.get(sid), narration.text_hash(body)
        if e and e["text"] != now:
            stale.append(sid)
        return m[1] + narration.pill(sid, e, now, "", card=True)
    page = re.sub(r'(<div class="nle-card" data-card="([^"]+)"[^>]*>)', card, page)
    return page, follows, stale, missing


def card_texts(page):
    return {"card-" + m[1]: m[2] for m in re.finditer(r'<div class="nle-card" data-card="([^"]+)"[^>]*><div class="nc-prose">(.*?)</div></div>', page, re.S)}


def draft_date():
    """The day the book last changed, from Git; the date does not move because the site was rebuilt."""
    r = subprocess.run(["git", "log", "-1", "--format=%cd", "--date=format:%B %d, %Y", "--", "book", "figures"], capture_output=True, text=True, cwd=ROOT)
    if r.returncode == 0 and r.stdout.strip():
        return re.sub(r" 0(\d),", r" \1,", r.stdout.strip())
    import datetime
    return datetime.date.today().strftime("%B %-d, %Y")


def converted():
    return pandoc("\n\n".join(p.read_text(encoding="utf-8") for p in sorted(BOOK.glob("*.md"))))


def spoken_texts(page):
    """What each section and each demonstration says now, by the id of its recording."""
    return section_html(page) | card_texts(page)


def build(out, media=True):
    page = converted()
    o = Outline(page)
    known = json.loads((BOOK / "assumptions.json").read_text(encoding="utf-8"))
    ideas = json.loads((BOOK / "concepts.json").read_text(encoding="utf-8"))
    events = json.loads((BOOK / "timeline.json").read_text(encoding="utf-8"))["events"]
    proofs = json.loads((ROOT / "lean" / "proofs.json").read_text(encoding="utf-8"))

    secs = section_assumptions(page, o, known)
    figures = []
    for m in re.finditer(r"<figcaption[^>]*>(.*?)</figcaption>\s*</figure>\s*<p><em>Figure (\d+)\.", page, re.S):
        figures.append((int(m[2]), plain(m[1])))
    if [n for n, _ in figures] != list(range(1, len(figures) + 1)):
        raise SystemExit(f"the figures are not numbered in order: {[n for n, _ in figures]}")
    views = {"blast", "concepts", "timeline"}
    demos = [k for k in re.findall(r'data-card="([^"]+)"', page) if k not in views]

    # the pieces of the data files that hold formulas or Markdown
    shorts = [i for i, e in enumerate(events) if e.get("short_md")]
    pieces = pandoc_inline([e["formula"] for e in events] + [events[i]["short_md"] for i in shorts])
    for e, f in zip(events, pieces):
        e["f"] = f
    for i, s in zip(shorts, pieces[len(events):]):
        events[i]["short"] = s

    texts = spoken_texts(page)
    fill = {"contents": contents(o), "assumptions": pandoc(assumptions_table(o, known, secs)),
            "concepts": f'<div class="cx-src">\n{pandoc(concepts_list(ideas["concepts"]))}</div>',
            "title figure": f'<figure class="nle-title-fig">{(FIGURES / "title.svg").read_text(encoding="utf-8").strip()}</figure>',
            "date": draft_date()}
    page = re.sub(r"<p>\{\{([a-z ]+)\}\}</p>|\{\{([a-z ]+)\}\}", lambda m: fill[m[1] or m[2]], page)

    page, *formulas = typeset([page] + [e["f"] for e in events] + [e["short"] for e in events])
    for e, f, s in zip(events, formulas, formulas[len(events):]):
        e["f"], e["short"] = f, s
    timeline = {"events": [{k: e[k] for k in ("y", "ys", "k", "who", "wp", "what", "short", "f", "life", "links")} |
                           {"in": [[s, o.label(s)] for s in e["in"]]} for e in events]}
    data = {"blast": {"as": [{"k": a["key"], "l": a["name"], "imp": a["includes"]} for a in known], "secs": secs,
                      "chapters": [{"n": c["n"], "t": c["title"], "id": c["id"]} for c in o.numbered()]},
            "concepts": concept_data(o, ideas, events, figures, demos), "timeline": timeline, "proof": proofs}
    page = finish(page)
    page, follows, stale, missing = add_audio(page, texts, page)
    for k, v in data.items():
        page, n = re.subn(r'(<div class="nle-card" data-card="%s"[^>]*>.*?<div class="nc-prose">.*?</div>)' % k,
                          lambda m: m[1].replace('<div class="nc-prose">\n</div>', '') + f'<script type="application/json" class="nle-concepts-data">{in_json(v)}</script>', page, count=1, flags=re.S)
        if n != 1:
            raise SystemExit(f"the page has no demonstration called {k}")
    left = re.findall(r"\{\{[^}]*\}\}", page)
    if left:
        raise SystemExit(f"nothing fills {left}")
    page = (WEB / "page.html").read_text(encoding="utf-8").replace("<!-- book -->", page).replace(
        "<!-- player -->", (WEB / "player.html").read_text(encoding="utf-8").strip()).replace("<!-- follow -->", in_json(follows))

    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    (out / "index.html").write_text(page, encoding="utf-8")
    for f in WEB.iterdir():
        if f.suffix in (".css", ".js", ".svg"):
            shutil.copy(f, out / f.name)
    katex = ROOT / "node_modules" / "katex" / "dist"
    (out / "katex" / "fonts").mkdir(parents=True)
    shutil.copy(katex / "katex.min.css", out / "katex")
    for f in (katex / "fonts").glob("*.woff2"):
        shutil.copy(f, out / "katex" / "fonts")
    (out / "ShapesAndBoundaries.lean").write_text((ROOT / "lean" / "ShapesAndBoundaries.lean").read_text(encoding="utf-8"), encoding="utf-8")
    if media:
        (out / "audio").mkdir()
        for sid in narration.load():
            shutil.copy(ROOT / "narration" / "audio" / narration.file_name(sid), out / "audio")
        shutil.copytree(ROOT / "live", out / "live")
    print(f"{out.name}/index.html: {len(o.parts)} parts, {len(o.chapters)} chapters, {len(o.sections)} sections, {len(figures)} figures, "
          f"{len(demos)} demonstrations, {len(page) / 1e6:.1f} MB")
    if stale:
        print(f"recordings that read an older text ({len(stale)}): {' '.join(stale)}")
    if missing:
        print(f"sections with no recording ({len(missing)}): {' '.join(missing)}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default="dist", type=pathlib.Path)
    ap.add_argument("--no-media", action="store_true")
    a = ap.parse_args()
    build(ROOT / a.out, media=not a.no_media)
