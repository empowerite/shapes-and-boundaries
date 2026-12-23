# Shapes and Boundaries

*The identity behind conservation laws, from Kirchhoff to Yang–Mills, and an integer matrix that carries it.*

```{=html}
<p class="nle-byline">
Jeffrey Aguilera
</p>
```

{{title figure}}

<section class="nle-verso" id="copyright-and-colophon" aria-label="Copyright and colophon">

**Shapes and Boundaries**<br>*The identity behind conservation laws, from Kirchhoff to Yang–Mills, and an integer matrix that carries it.*<br>Draft of {{date}}.

© 2026 Jeffrey Aguilera.

The text, figures and narration are licensed under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/) (CC BY 4.0).
You may copy, share and adapt them for any purpose, provided you credit the author, link to the license and say what you changed.
The code of the interactive cards and of the reader on this page is released under the [MIT License](https://opensource.org/license/mit).
Results, quotations and names of other authors remain theirs; they are credited where they appear and in the [Sources](#sources).

#### Colophon

Written by Jeffrey Aguilera with Claude, Anthropic's AI model, which drafted the text, figures, interactive cards and narration scripts under his direction.

The text is written in Markdown and converted to HTML with [Pandoc](https://pandoc.org); the mathematics is typeset with [KaTeX](https://katex.org).
The figures are SVG drawn by Python scripts written for the book; the frontispiece is a random triangulation of the sphere, drawn as a circle packing computed in Python with NumPy and SciPy and animated in the browser.
The interactive cards and the reader are plain JavaScript.
The matrix computations quoted in the text were checked by running them in Python.

The narration is synthetic speech: the [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) v1.0 model with the voice am\_michael, run through kokoro-onnx, with pronunciations from misaki and espeak-ng. am\_michael is the recorded voice, and the one the player uses unless the reader picks another.
Each recording is checked against its script with OpenAI's Whisper large-v3-turbo (through mlx-whisper) and encoded as MP3 with LAME through FFmpeg.

The player's Voice menu can instead make the narration live, in the reader's browser, from the same pronunciations: the same model in its 8-bit ONNX form, run by onnxruntime-web, with a choice of am\_michael, af\_heart, af\_bella, bf\_emma, bm\_george or bm\_fable.
Where the browser is too slow for that, or the model cannot be loaded, the player goes back to the recording.

The source of the book, with its figures, recordings and build, is at [github.com/empowerite/shapes-and-boundaries](https://github.com/empowerite/shapes-and-boundaries).

</section>

## About this book

This book is a survey of results in topology and physics that rest on one identity, discovered by Henri Poincaré in 1895 and popularized by John Wheeler 77 years later.
Nothing in it is new mathematics: every theorem it states was proved by someone else, most of them long ago, and the text names them where they appear, with dates in [the timeline](#a-timeline) and references in the [Sources](#sources).
What the book adds is a way of reading the subject.
It writes that identity, the boundary of a boundary is zero, as one integer matrix $D$ with $D^2 = 0$, and reads the standard results of topology and physics as statements about that matrix, each worked by hand on a world small enough to check.
Where earlier attempts to build physics from counting stopped, it says what they assumed.
It argues for no program of its own.

The continuous form typically used in mathematics and physics is built from a linear boundary operator $\partial$ with $\partial\partial = 0$.
It takes a solid region to its bounding surface, a surface to its edge curve, and a curve to its two endpoints, each with a sign; applied twice it always gives nothing, because a boundary has no boundary of its own.
Its dual, the exterior derivative $d$ on differential forms, obeys $dd=0$, and Stokes' theorem ties the two together.
In three dimensions the same identity appears as curl grad = 0 and div curl = 0.
The matrix $D$ is this operator once a space is cut into finitely many cells: each column lists the boundary of one cell, and $D^2 = 0$ is $\partial\partial = 0$ checked entry by entry.

Most sections follow one pattern.
A short statement comes first, then **a small world that shows it**, worked by hand, then **how to compute it** on any world, and last, a line *in standard terms* for a reader who already knows the subject.
Under its title, each section from Chapter 3 on names the assumptions it uses, so that a reader can see exactly where each one enters.
The Contents button in the bar opens six views that stand outside the text: the contents, the [assumptions](#assumptions), the [concepts](#concepts) with what each idea rests on and leads to, the timeline, a list of the figures, and a list of the live demonstrations.
The figures marked *Live* can be tried in the page: press *Try it* to open each one, and the enlarge button to give it the whole window.
Every section can also be heard: the button beside each heading plays that section, the button beside a chapter plays the chapter, the button beside a part plays the part, and the button beside the title plays the entire book.
In the contents, a tick on any line adds it to what plays next.

## Contents

{{contents}}

## Assumptions

Every section from Chapter 3 to Chapter 19 names, in a line under its title, the assumptions it uses, and each name there links back here.
Some assumptions include others: grading includes order and parity, a cell complex includes grading, and a manifold includes a cell complex.

The figure below is a Venn diagram of kinds of world.
A region is the worlds that meet one assumption, and a region drawn inside another meets that one too: every graded world is ordered and has a parity.
Click a point, and every section that holds for all the worlds there takes the color of the strongest assumption it names; the rest are the reach of what those worlds lack.
Shift-click to add the worlds at another point.
The boxes for the empty cell, whole numbers, sizes, a group, smoothness, signature, dynamics and the quantum are independent of the rest, so a click switches each on or off.
Clicking an assumption in a line under a section title brings you here with it already picked.
The table after it says what each assumption asks, where the book defines it and the first section that names it, what it buys, and what is left without it.

::: {.demo card="blast" start="live" title="Kinds of world, and the sections that hold for them"}
Each square is a section.
:::

{{assumptions}}

## Concepts

Each idea of the book in a sentence or two, with the ideas it rests on and the ideas that rest on it.
Choose any idea to put it in the middle.

::: {.demo card="concepts" start="live" title="What each idea rests on, and what rests on it"}
:::

{{concepts}}
