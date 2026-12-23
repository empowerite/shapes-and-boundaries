"""Listings of lean/ShapesAndBoundaries.lean for the page, cut from the file itself so that the two cannot drift apart."""
import html
import re

KEYWORDS = ("abbrev at by congr constructor decide def else end exact example fun funext have if induction infixl infixr instance "
            "intro namespace omega only refine rfl rw show simp split then theorem with").split()
TOKEN = re.compile(r"/-.*?-/|--[^\n]*|(?<![\w.«])(?:" + "|".join(KEYWORDS) + r")(?![\w'.])", re.S)


def highlight(code):
    """Comments in italics, keywords in bold. A blank line holds a zero-width space, so that a copy keeps it."""
    out, at = [], 0
    for m in TOKEN.finditer(code):
        out.append(html.escape(code[at:m.start()], quote=False))
        tag = "i" if m[0].startswith(("/-", "--")) else "b"
        out.append(f"<{tag}>{html.escape(m[0], quote=False)}</{tag}>")
        at = m.end()
    out.append(html.escape(code[at:], quote=False))
    return re.sub(r"(?m)^$", "&#8203;", "".join(out))


def blocks(source):
    """The file as blocks separated by blank lines, by name; the examples are example1, example2, and so on."""
    named, examples = {}, 0
    for block in re.split(r"\n[ \t]*\n", source):
        m = re.search(r"(?m)^(?:abbrev|def|theorem) (\S+)", block)
        if m:
            named[m[1]] = block
        elif re.search(r"(?m)^example\b", block):
            examples += 1
            named[f"example{examples}"] = block
    return named


def listing(source, show):
    """`show` is a list of names; NAME:statement stops before the proof. A single * means the whole file."""
    if show.strip() == "*":
        return highlight(source.rstrip("\n"))
    named, out = blocks(source), []
    for name in show.split():
        name, _, part = name.partition(":")
        if name not in named:
            raise SystemExit(f"lean listing: no {name!r} in the Lean file")
        block = named[name].strip("\n")
        if part == "statement":
            block = re.sub(r"\s*:=\s*by\b.*\Z", "", block, flags=re.S)
        out.append(highlight(block))
    return "\n&#8203;\n".join(out)
