# Shapes and Boundaries

*The identity behind conservation laws, from Kirchhoff to Yang–Mills, and an integer matrix that carries it.*

A book by Jeffrey Aguilera, as one web page with live figures and a narration of every section. It writes one
identity, the boundary of a boundary is zero, as an integer matrix $D$ with $D^2 = 0$, and reads the standard results
of topology and physics as statements about that matrix. Nothing in it is new mathematics.

## Read it

```sh
git lfs install
git clone https://github.com/empowerite/shapes-and-boundaries && cd shapes-and-boundaries
mise install && just setup
just serve          # http://localhost:8000
```

The recordings and the voice model, 240 MB, are in Git LFS. To work on the text without them, clone with
`GIT_LFS_SKIP_SMUDGE=1` set and use `just pages` in place of `just build`.

## What is here

| | |
| --- | --- |
| `book/` | the text, one Markdown file for each chapter, in the order in which they are read |
| `book/*.json` | the assumptions, the concepts, and the timeline, from which the page's views of them are made |
| `figures/` | the figures, as SVG |
| `lean/` | the machine-checked core, and the proofs that the page steps through |
| `narration/` | the script of each section, the lexicon, the recordings, and the tools that make them |
| `live/` | the voice that runs in the reader's browser |
| `web/` | the reader around the text, its demonstrations, and the styles |
| `tools/` | the build |
| `tests/` | checks on the text and on the built page |

## Change it

**Text.** Edit the chapter in `book/`. A section starts with `[]{.assumes a="order whole"}`, the assumptions it uses.
The contents, the table of assumptions, the counts, and the lists of figures and demonstrations are generated. `just
test` builds the page and checks that every link leads somewhere, that the formulas typeset, and that the
demonstrations open.

**Narration.** A changed section's play button turns amber: the recording reads an older text. Change its script in
`narration/scripts/` to match, then `just record SECTION`, which speaks it, encodes it, and transcribes it back to
compare with the script. `just narrator` sets this up, once; listening back needs a Mac with Apple silicon.

**Lean.** `just lean` checks the file. The listings in Chapter 20 are cut from it when the page is built.

**Figures.** These are edited as SVG. The programs that drew most of them no longer exist.

## Licenses

The text, figures, and narration are under [CC BY 4.0](LICENSE-TEXT), and the code is under the [MIT
License](LICENSE).

`live/` holds other people's work, under their own licenses: the
[Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) voice model and voices (Apache 2.0) and
[onnxruntime-web](https://github.com/microsoft/onnxruntime) (MIT). The build adds [KaTeX](https://katex.org) (MIT) and
its fonts.