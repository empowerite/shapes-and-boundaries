(function () {
"use strict";
var NS = "http://www.w3.org/2000/svg";
var INK = "#1f2933", MUTE = "#5f6b7a", LINE = "#4a5560", BLUE = "#1d5fa8", RED = "#b3261e", GOLD = "#c79a1c", FACE = "#e8eef6", PURPLE = "#7b3fa0";
var FONT = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
var SUB = "₀₁₂₃₄₅₆₇₈₉";
function sub(t) { return String(t).replace(/[0-9]/g, function (d) { return SUB[+d]; }).replace(/'/g, "′"); }
function el(tag, attrs, parent) {
  var e = document.createElement(tag);
  for (var k in (attrs || {})) { if (k === "text") e.textContent = attrs[k]; else if (k === "html") e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (parent) parent.appendChild(e); return e;
}
function sv(tag, attrs, parent) {
  var e = document.createElementNS(NS, tag);
  for (var k in (attrs || {})) { if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (parent) parent.appendChild(e); return e;
}
function svgRoot(parent, w, h) { var s = sv("svg", { viewBox: "0 0 " + w + " " + h, width: w, height: h }, parent); return s; }
function txt(s, x, y, t, o) {
  o = o || {};
  return sv("text", { x: x, y: y, "font-family": FONT, "font-size": o.size || 13, fill: o.col || INK, "text-anchor": o.anchor || "middle", "font-weight": o.w || "600", text: t }, s);
}
function arrowLine(s, p, q, col, sw, r0, r1) {
  var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  var P = [p[0] + ux * r0, p[1] + uy * r0], Q = [q[0] - ux * r1, q[1] - uy * r1];
  sv("line", { x1: P[0], y1: P[1], x2: Q[0], y2: Q[1], stroke: col, "stroke-width": sw }, s);
  var hh = 8, nx = -uy, ny = ux;
  sv("polygon", { points: [Q[0] + ux * 2, Q[1] + uy * 2, Q[0] - ux * hh + nx * hh * 0.45, Q[1] - uy * hh + ny * hh * 0.45, Q[0] - ux * hh - nx * hh * 0.45, Q[1] - uy * hh - ny * hh * 0.45].join(","), fill: col }, s);
}
function fmt(x, d) {
  if (Math.abs(x) < 1e-9) x = 0;
  var r = Math.round(x * 1e6) / 1e6;
  var fr = [[1 / 3, "⅓"], [2 / 3, "⅔"], [1 / 2, "½"], [1 / 4, "¼"], [3 / 4, "¾"]];
  var s = r < 0 ? "−" : "", a = Math.abs(r), w = Math.floor(a + 1e-9), f = a - w;
  for (var i = 0; i < fr.length; i++) if (Math.abs(f - fr[i][0]) < 1e-6) return s + (w ? w : "") + fr[i][1];
  if (Math.abs(f) < 1e-9) return s + w;
  return s + a.toFixed(d === undefined ? 3 : d);
}

/* ---------- integer linear algebra: invariant factors by Smith normal form ---------- */
function invariantFactors(M) {
  var A = M.map(function (r) { return r.slice(); }), m = A.length, n = m ? A[0].length : 0, out = [];
  var t = 0;
  while (t < m && t < n) {
    var best = null;
    for (var i = t; i < m; i++) for (var j = t; j < n; j++) if (A[i][j] !== 0 && (best === null || Math.abs(A[i][j]) < Math.abs(A[best[0]][best[1]]))) best = [i, j];
    if (best === null) break;
    var tmp = A[t]; A[t] = A[best[0]]; A[best[0]] = tmp;
    for (var r = 0; r < m; r++) { var c = A[r][t]; A[r][t] = A[r][best[1]]; A[r][best[1]] = c; }
    var clean = false;
    while (!clean) {
      clean = true;
      for (var i2 = t + 1; i2 < m; i2++) { var q = Math.trunc(A[i2][t] / A[t][t]); if (q) for (var j2 = t; j2 < n; j2++) A[i2][j2] -= q * A[t][j2]; if (A[i2][t] !== 0) clean = false; }
      for (var j3 = t + 1; j3 < n; j3++) { var q2 = Math.trunc(A[t][j3] / A[t][t]); if (q2) for (var i3 = t; i3 < m; i3++) A[i3][j3] -= q2 * A[i3][t]; if (A[t][j3] !== 0) clean = false; }
      if (!clean) {
        var b2 = null;
        for (var i4 = t; i4 < m; i4++) if (A[i4][t] !== 0 && (b2 === null || Math.abs(A[i4][t]) < Math.abs(A[b2[0]][b2[1]]))) b2 = [i4, t];
        for (var j4 = t; j4 < n; j4++) if (A[t][j4] !== 0 && (b2 === null || Math.abs(A[t][j4]) < Math.abs(A[b2[0]][b2[1]]))) b2 = [t, j4];
        if (b2[0] !== t) { var tt = A[t]; A[t] = A[b2[0]]; A[b2[0]] = tt; }
        if (b2[1] !== t) for (var r2 = 0; r2 < m; r2++) { var c2 = A[r2][t]; A[r2][t] = A[r2][b2[1]]; A[r2][b2[1]] = c2; }
      } else {
        // make the pivot divide the rest of the matrix
        var bad = null;
        for (var i5 = t + 1; i5 < m && !bad; i5++) for (var j5 = t + 1; j5 < n; j5++) if (A[i5][j5] % A[t][t] !== 0) { bad = [i5, j5]; break; }
        if (bad) { for (var j6 = t; j6 < n; j6++) A[t][j6] += A[bad[0]][j6]; clean = false; }
      }
    }
    out.push(Math.abs(A[t][t])); t++;
  }
  return out;
}

/* ---------- the card frame: title bar, prose face, live face ---------- */
var BUILD = {};
function mount(root) {
  var kind = root.getAttribute("data-card"), title = root.getAttribute("data-title") || "";
  var prose = root.querySelector(".nc-prose");
  var dj = root.querySelector("script.nle-concepts-data"); if (dj) root._data = JSON.parse(dj.textContent);
  var pill = root.querySelector("button.say-card"), pillAudio = pill && pill.nextElementSibling;
  root.innerHTML = "";
  var bar = el("div", { "class": "nc-bar" }, root);
  var bmax = el("button", { "class": "nc-icon", title: "Enlarge", "aria-label": "Enlarge", html: "&#x2922;" }, bar);
  el("div", { "class": "nc-title", text: title }, bar);
  var bflip = el("button", { "class": "nc-flip", title: "Show the live figure", text: "Try it" }, bar);
  if (pill) { bar.insertBefore(pill, bflip); if (pillAudio && pillAudio.tagName === "AUDIO") bar.insertBefore(pillAudio, bflip); }
  if (prose) root.appendChild(prose); else prose = el("div", { "class": "nc-prose" }, root);
  var live = el("div", { "class": "nc-live" }, root);
  var controls = el("div", { "class": "nc-controls" }, live);
  var stage = el("div", { "class": "nc-stage" }, live);
  var status = el("div", { "class": "nc-status" }, live);
  var built = false;
  if (root.getAttribute("data-start") === "live") {
    root.classList.add("live"); bflip.style.display = "none"; built = true;
    try { BUILD[kind]({ root: root, controls: controls, stage: stage, status: status, data: root._data }); } catch (e) { status.textContent = "This figure could not start: " + e.message; }
  }
  bflip.addEventListener("click", function () {
    var on = !root.classList.contains("live");
    root.classList.toggle("live", on);
    bflip.textContent = on ? "Read" : "Try it"; bflip.title = on ? "Show the explanation" : "Show the live figure";
    if (on && !built) { built = true; try { BUILD[kind]({ root: root, controls: controls, stage: stage, status: status, data: root._data }); } catch (e) { status.textContent = "This figure could not start: " + e.message; } }
  });
  bmax.addEventListener("click", function () {
    var on = !root.classList.contains("max"); root.classList.toggle("max", on); document.body.classList.toggle("nc-dim", on);
    bmax.innerHTML = on ? "&#x2715;" : "&#x2922;"; bmax.title = on ? "Back to the page" : "Enlarge";
  });
}
window.__nleUnmax = function () { var c = document.querySelector(".nle-card.max"); if (!c) return null; c.classList.remove("max"); document.body.classList.remove("nc-dim");
  var m = c.querySelector(".nc-icon"); if (m) { m.innerHTML = "&#x2922;"; m.title = "Enlarge"; } return c; };
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest(".nle-card.max a[href^='#']"); if (a) window.__nleWasMax = window.__nleUnmax();
});
function btn(parent, label, fn) { var b = el("button", { text: label }, parent); b.addEventListener("click", fn); return b; }
function num(parent, label, value, step, fn) {
  var l = el("label", {}, parent); el("span", { text: label }, l);
  var i = el("input", { type: "number", value: value, step: step || 1 }, l); i.addEventListener("input", fn); return i;
}

/* ---------- 1. a world and its holes ---------- */
// a hollow polyhedron from its vertices and its faces, each face a cycle of vertices: edges run from the lower vertex to the higher,
// and a face's boundary is its edges, each with the sign of the way the cycle crosses it; D² = 0 holds because every vertex of the
// cycle is left once and entered once
function polyWorld(nv, faces, note) {
  var cells = ["∅"], depth = [-1], bd = {}, edges = {};
  for (var i = 0; i < nv; i++) { cells.push("v" + i); depth.push(0); bd["v" + i] = { "∅": 1 }; }
  faces.forEach(function (f) { f.forEach(function (a, k) { var b = f[(k + 1) % f.length], lo = Math.min(a, b), hi = Math.max(a, b), e = "e" + lo + hi;
    if (!edges[e]) { edges[e] = 1; cells.push(e); depth.push(1); bd[e] = {}; bd[e]["v" + lo] = -1; bd[e]["v" + hi] = 1; } }); });
  faces.forEach(function (f, n) { var nm = "f" + (n + 1); cells.push(nm); depth.push(2); bd[nm] = {};
    f.forEach(function (a, k) { var b = f[(k + 1) % f.length], e = "e" + Math.min(a, b) + Math.max(a, b); bd[nm][e] = (bd[nm][e] || 0) + (a < b ? 1 : -1); }); });
  // edges listed in the order of their names, so the blocks read cleanly
  var es = cells.filter(function (c) { return /^e/.test(c); }).sort(), fs = cells.filter(function (c) { return /^f/.test(c); });
  cells = ["∅"].concat(cells.filter(function (c) { return /^v/.test(c); }), es, fs);
  depth = cells.map(function (c) { return c === "∅" ? -1 : c[0] === "v" ? 0 : c[0] === "e" ? 1 : 2; });
  return { cells: cells, depth: depth, bd: bd, note: note };
}
var WORLDS = {
  "hollow triangle": { cells: ["∅", "v0", "v1", "v2", "e01", "e12", "e02"], depth: [-1, 0, 0, 0, 1, 1, 1],
    bd: { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, e01: { v0: -1, v1: 1 }, e12: { v1: -1, v2: 1 }, e02: { v0: -1, v2: 1 } } },
  "filled triangle": { cells: ["∅", "v0", "v1", "v2", "e01", "e12", "e02", "f012"], depth: [-1, 0, 0, 0, 1, 1, 1, 2],
    bd: { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, e01: { v0: -1, v1: 1 }, e12: { v1: -1, v2: 1 }, e02: { v0: -1, v2: 1 }, f012: { e01: 1, e12: 1, e02: -1 } } },
  "hollow tetrahedron": (function () {
    var c = ["∅", "v0", "v1", "v2", "v3"], d = [-1, 0, 0, 0, 0], bd = {}, V = [0, 1, 2, 3];
    V.forEach(function (i) { bd["v" + i] = { "∅": 1 }; });
    for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) { var e = "e" + i + j; c.push(e); d.push(1); bd[e] = {}; bd[e]["v" + i] = -1; bd[e]["v" + j] = 1; }
    [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]].forEach(function (t) {
      var f = "f" + t.join(""); c.push(f); d.push(2); bd[f] = {};
      bd[f]["e" + t[1] + t[2]] = 1; bd[f]["e" + t[0] + t[2]] = -1; bd[f]["e" + t[0] + t[1]] = 1;
    });
    return { cells: c, depth: d, bd: bd };
  })(),
  "square torus": { cells: ["∅", "v0", "e00", "e'00", "f"], depth: [-1, 0, 1, 1, 2], bd: { v0: { "∅": 1 } },
    note: "Both edges run from v₀ back to v₀, so each has boundary 0. The face is glued along e₀₀, e′₀₀, e₀₀ backward, e′₀₀ backward: every edge is met once each way, so its boundary is 0 too." },
  "Klein bottle, square form": { cells: ["∅", "v0", "e00", "e'00", "f"], depth: [-1, 0, 1, 1, 2], bd: { v0: { "∅": 1 }, f: { "e'00": 2 } },
    note: "The face is glued along e₀₀, e′₀₀, e₀₀ backward, e′₀₀ forward. It meets e₀₀ once each way, which cancels, so e₀₀'s entry is 0; it meets e′₀₀ twice the same way, which gives the 2. e₀₀ is still a cell of the world: it is the loop that bounds nothing." },
  "projective plane, square form": { cells: ["∅", "v0", "v1", "e01", "e10", "f"], depth: [-1, 0, 0, 1, 1, 2],
    bd: { v0: { "∅": 1 }, v1: { "∅": 1 }, e01: { v0: -1, v1: 1 }, e10: { v1: -1, v0: 1 }, f: { e01: 2, e10: 2 } } },
  "lens space L(3,1)": { cells: ["∅", "v0", "e00", "f", "s"], depth: [-1, 0, 1, 2, 3], bd: { v0: { "∅": 1 }, f: { e00: 3 } },
    note: "The face wraps the loop e₀₀ three times; the solid meets the face once each way, which cancels." },
  "hollow cube": polyWorld(8, [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]],
    "The dodecahedron and the icosahedron, with 62 cells each, are drawn with their matrices in Figure 8."),
  "hollow octahedron": polyWorld(6, [[0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2], [1, 4, 2], [1, 3, 4], [1, 5, 3], [1, 2, 5]],
    "The dodecahedron and the icosahedron, with 62 cells each, are drawn with their matrices in Figure 8."),
  "the cell with four ends": { cells: ["∅", "v0", "v1", "v2", "v3", "x"], depth: [-1, 0, 0, 0, 0, 1],
    bd: { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, v3: { "∅": 1 }, x: { v0: 1, v1: 1, v2: -1, v3: -1 } } }
};
function worldMatrix(W) {
  var n = W.cells.length, ix = {}, D = [];
  W.cells.forEach(function (c, i) { ix[c] = i; });
  for (var i = 0; i < n; i++) { D.push([]); for (var j = 0; j < n; j++) D[i].push(0); }
  W.cells.forEach(function (c, j) { var b = W.bd[c] || {}; for (var k in b) D[ix[k]][j] = b[k]; });
  return D;
}
function block(D, depth, k) {
  var rows = [], cols = [];
  depth.forEach(function (d, i) { if (d === k - 1) rows.push(i); if (d === k) cols.push(i); });
  return { M: rows.map(function (i) { return cols.map(function (j) { return D[i][j]; }); }), r: rows.length, c: cols.length };
}
function chainText(W, col) {
  var parts = [];
  W.cells.forEach(function (c, i) { var a = col[i]; if (!a) return; var nm = sub(c); var mag = Math.abs(a) === 1 ? "" : String(Math.abs(a));
    parts.push((parts.length ? (a < 0 ? " − " : " + ") : (a < 0 ? "−" : "")) + mag + nm); });
  return parts.length ? parts.join("") : "0";
}
BUILD.world = function (c) {
  var sel = el("select", {}, c.controls);
  Object.keys(WORLDS).forEach(function (k) { el("option", { value: k, text: k }, sel); });
  var picked = null;
  sel.addEventListener("change", function () { picked = null; render(); });
  function render() {
    var W = WORLDS[sel.value], D = worldMatrix(W), n = W.cells.length;
    c.stage.innerHTML = "";
    var head = el("div", { "class": "nc-holds" }, c.stage);   // what this world holds comes first, above its matrix
    var t = el("table", { "class": "nc-mat" }, c.stage), hr = el("tr", {}, t); el("th", {}, hr);
    W.cells.forEach(function (nm, j) {
      var th = el("th", { text: sub(nm) }, hr); if (j && W.depth[j] !== W.depth[j - 1]) th.className = "bl";
      th.addEventListener("click", function () { picked = j; render(); });
    });
    for (var i = 0; i < n; i++) {
      var tr = el("tr", {}, t), th = el("th", { text: sub(W.cells[i]) }, tr);
      (function (ii) { th.addEventListener("click", function () { picked = ii; render(); }); })(i);
      for (var j = 0; j < n; j++) {
        var v = D[i][j], cls = v > 0 ? "p" : v < 0 ? "m" : "z";
        if (j && W.depth[j] !== W.depth[j - 1]) cls += " bl";
        if (i && W.depth[i] !== W.depth[i - 1]) cls += " bt";
        if (picked === j) cls += " hc";
        if (picked === i) cls += " hr";
        el("td", { "class": cls, text: v < 0 ? "−" + (-v) : String(v) }, tr);
      }
    }
    var msg = [];
    if (picked !== null) {
      var col = D.map(function (r) { return r[picked]; }), row = D[picked], up = [];
      W.cells.forEach(function (nm, j) { if (row[j]) up.push((row[j] < 0 ? "−" : "") + sub(nm)); });
      msg.push("<b>∂" + sub(W.cells[picked]) + " = " + chainText(W, col) + "</b> (gold column); " + sub(W.cells[picked]) + " lies in the boundary of " + (up.length ? up.join(", ") : "no cell") + " (purple row).");
    }
    // the square and the holes are always shown; the holes only when the square is zero, since otherwise there are none to count
    var nz = 0; for (var a = 0; a < n; a++) for (var b2 = 0; b2 < n; b2++) { var s = 0; for (var k = 0; k < n; k++) s += D[a][k] * D[k][b2]; if (s) nz++; }
    msg.push(nz ? "<b>D² has " + nz + " nonzero entries</b>: not a world, so there are no holes to count." : "<b>D² = 0</b>: all " + n * n + " entries checked.");
    if (!nz) {
      var maxd = Math.max.apply(null, W.depth), parts = [];
      for (var d = -1; d <= maxd; d++) {
        var nk = W.depth.filter(function (x) { return x === d; }).length;
        var Bk = block(D, W.depth, d), Bk1 = block(D, W.depth, d + 1);
        var rk = d === -1 ? 0 : invariantFactors(Bk.M).length, inv = invariantFactors(Bk1.M), rk1 = inv.length;
        var beta = nk - rk - rk1, tor = inv.filter(function (x) { return x > 1; });
        var s2 = (beta ? beta + (beta === 1 ? " hole" : " holes") : "") + (tor.length ? (beta ? ", " : "") + "torsion of order " + tor.join(", ") : "");
        if (s2) parts.push("depth " + (d < 0 ? "−1" : d) + ": " + s2);
      }
      msg.push("<b>Holes</b>, with the empty cell: " + (parts.length ? parts.join("; ") : "none") + ".");
    }
    var clickMsg = picked !== null ? msg.shift() : null;
    head.innerHTML = "<b>What this world holds.</b> " + n + " cells. " + msg.join(" ");
    var low = [];
    if (clickMsg) low.push(clickMsg);
    if (W.note && picked === null) low.push(W.note);
    if (picked === null) low.push("Click a cell's name to see its column and its row.");
    c.status.innerHTML = low.join("<br>");
  }
  render();
};

/* ---------- 2. potentials and differences on a triangle ---------- */
var TRI = { v0: [90, 250], v1: [370, 250], v2: [230, 50] };
function drawTriangle(s, filled) {
  if (filled) sv("polygon", { points: [TRI.v0, TRI.v1, TRI.v2].map(function (p) { return p.join(","); }).join(" "), fill: FACE }, s);
  arrowLine(s, TRI.v0, TRI.v1, LINE, 1.8, 10, 10); arrowLine(s, TRI.v1, TRI.v2, LINE, 1.8, 10, 10); arrowLine(s, TRI.v0, TRI.v2, LINE, 1.8, 10, 10);
  ["v0", "v1", "v2"].forEach(function (v) { sv("circle", { cx: TRI[v][0], cy: TRI[v][1], r: 7, fill: INK }, s); });
}
function mid(p, q, off) { var m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); return [m[0] - dy / L * off, m[1] + dx / L * off]; }
BUILD.cobound = function (c) {
  var mode = "pot", filled = false;
  var bP = btn(c.controls, "Set potentials", function () { mode = "pot"; layout(); });
  var bD = btn(c.controls, "Set differences", function () { mode = "drop"; layout(); });
  var bF = btn(c.controls, "Fill the face", function () { filled = !filled; bF.classList.toggle("on", filled); draw(); });
  var box = el("span", {}, c.controls), inp = {};
  var phi = { v0: 0, v1: 3, v2: 5 }, om = { e01: 1, e12: 0, e02: 0 };
  function layout() {
    bP.classList.toggle("on", mode === "pot"); bD.classList.toggle("on", mode === "drop"); box.innerHTML = ""; inp = {};
    var keys = mode === "pot" ? ["v0", "v1", "v2"] : ["e01", "e12", "e02"], src = mode === "pot" ? phi : om;
    keys.forEach(function (k) { inp[k] = num(box, (mode === "pot" ? "φ(" : "ω(") + sub(k) + ")", src[k], 1, function () { src[k] = +inp[k].value || 0; draw(); }); });
    draw();
  }
  function draw() {
    c.stage.innerHTML = ""; var s = svgRoot(c.stage, 460, 300); drawTriangle(s, filled);
    var w = mode === "pot" ? { e01: phi.v1 - phi.v0, e12: phi.v2 - phi.v1, e02: phi.v2 - phi.v0 } : om;
    if (mode === "pot") { txt(s, TRI.v0[0] - 26, TRI.v0[1] + 6, fmt(phi.v0), { col: GOLD, size: 15 }); txt(s, TRI.v1[0] + 26, TRI.v1[1] + 6, fmt(phi.v1), { col: GOLD, size: 15 }); txt(s, TRI.v2[0], TRI.v2[1] - 16, fmt(phi.v2), { col: GOLD, size: 15 }); }
    var m1 = mid(TRI.v0, TRI.v1, 18), m2 = mid(TRI.v1, TRI.v2, 18), m3 = mid(TRI.v0, TRI.v2, -18);
    txt(s, m1[0], m1[1] + 6, fmt(w.e01), { col: BLUE, size: 15 }); txt(s, m2[0] + 6, m2[1], fmt(w.e12), { col: BLUE, size: 15 }); txt(s, m3[0] - 6, m3[1], fmt(w.e02), { col: BLUE, size: 15 });
    var loop = w.e01 + w.e12 - w.e02;
    if (filled) txt(s, 230, 190, "curl " + fmt(loop), { col: loop ? RED : MUTE, size: 14 });
    var msg = "Around the loop: " + fmt(w.e01) + " + " + fmt(w.e12) + " − " + fmt(w.e02) + " = <b>" + fmt(loop) + "</b>. ";
    if (mode === "pot") msg += "Differences that come from a potential always sum to zero around a loop: that is Stokes on a world.";
    else if (loop === 0) msg += "A potential exists: φ = (0, " + fmt(om.e01) + ", " + fmt(om.e01 + om.e12) + "), up to a constant.";
    else msg += filled ? "Not closed: the face records the curl, and no potential exists." : "Closed (there is no face to fail), but not exact: the loop is a hole, and no potential exists.";
    c.status.innerHTML = msg;
  }
  layout();
};

/* ---------- 3. holonomy around a triangle ---------- */
BUILD.holonomy = function (c) {
  var ang = { e01: 40, e12: 30, e02: -20 }, sl = {}, shown = 0, timer = null;
  ["e01", "e12", "e02"].forEach(function (k) {
    var l = el("label", {}, c.controls); el("span", { text: "U" + sub(k.slice(1)) + " turns" }, l);
    sl[k] = el("input", { type: "range", min: -180, max: 180, step: 5, value: ang[k] }, l);
    var o = el("span", { text: ang[k] + "°" }, l);
    sl[k].addEventListener("input", function () { ang[k] = +sl[k].value; o.textContent = ang[k] + "°"; shown = 0; draw(); });
    sl[k]._out = o;
  });
  btn(c.controls, "Carry it around", function () {
    if (timer) clearInterval(timer); shown = 0; draw();
    timer = setInterval(function () { shown++; draw(); if (shown >= 3) { clearInterval(timer); timer = null; } }, 480);
  });
  btn(c.controls, "Change frames", function () {
    var g = [0, 1, 2].map(function () { return Math.round((Math.random() * 120 - 60) / 5) * 5; });
    function wrap(a) { while (a > 180) a -= 360; while (a < -180) a += 360; return a; }
    ang.e01 = wrap(g[0] + ang.e01 - g[1]); ang.e12 = wrap(g[1] + ang.e12 - g[2]); ang.e02 = wrap(g[0] + ang.e02 - g[2]);
    ["e01", "e12", "e02"].forEach(function (k) { sl[k].value = ang[k]; sl[k]._out.textContent = ang[k] + "°"; }); shown = 0; draw();
  });
  function arrowAt(s, p, deg, col) { var r = deg * Math.PI / 180, L = 44; arrowLine(s, p, [p[0] + L * Math.cos(r), p[1] - L * Math.sin(r)], col, 2.6, 0, 0); }
  function draw() {
    c.stage.innerHTML = ""; var s = svgRoot(c.stage, 460, 300); drawTriangle(s, false);
    txt(s, TRI.v0[0] - 22, TRI.v0[1] + 24, "v₀"); txt(s, TRI.v1[0] + 22, TRI.v1[1] + 24, "v₁"); txt(s, TRI.v2[0] + 26, TRI.v2[1] + 4, "v₂");
    var a = ang.e01, b = ang.e12, cc = ang.e02, hol = a + b - cc;
    var steps = [[TRI.v0, 0, GOLD], [TRI.v1, a, BLUE], [TRI.v2, a + b, BLUE], [TRI.v0, hol, RED]];
    for (var i = 0; i <= Math.min(shown, 3); i++) arrowAt(s, steps[i][0], steps[i][1], steps[i][2]);
    var parts = ["Start: an arrow at v₀ pointing right (gold)."];
    if (shown >= 1) parts.push("After e₀₁: turned by " + a + "°.");
    if (shown >= 2) parts.push("After e₁₂: by " + (a + b) + "°.");
    if (shown >= 3) {
      var h = ((hol % 360) + 540) % 360 - 180;
      parts.push("Back along e₀₂, against its direction: <b>holonomy " + a + " + " + b + " − (" + cc + ") = " + hol + "°</b>" + (h !== hol ? ", that is " + h + "°" : "") + " (red). " +
        "The twisted coboundary squared multiplies by holonomy minus one, of size " + fmt(2 * Math.abs(Math.sin(hol * Math.PI / 360)), 3) + "; it is zero exactly when the holonomy is a whole number of turns.");
    }
    c.status.innerHTML = parts.join(" ");
  }
  draw();
};

/* ---------- 4. a circuit on a triangle ---------- */
BUILD.circuit = function (c) {
  var g = { e01: 1, e12: 1, e02: 1 }, inp = {};
  ["e01", "e12", "e02"].forEach(function (k) { inp[k] = num(c.controls, "conductance " + sub(k), g[k], 0.5, function () { g[k] = Math.max(0.01, +inp[k].value || 0.01); draw(); }); });
  el("span", { "class": "nc-note", text: "One unit of current fed in at v₂ and taken out at v₀, which is grounded." }, c.controls);
  function draw() {
    // Y = D1 G D1^T, ground v0: solve for v1, v2
    var a = g.e01, b = g.e12, d = g.e02;
    var Y11 = a + b, Y12 = -b, Y22 = b + d; // rows v1, v2
    var det = Y11 * Y22 - Y12 * Y12, s1 = 0, s2 = 1;
    var p1 = (s1 * Y22 - Y12 * s2) / det, p2 = (Y11 * s2 - Y12 * s1) / det, phi = [0, p1, p2];
    var J = { e01: -a * (phi[1] - phi[0]), e12: -b * (phi[2] - phi[1]), e02: -d * (phi[2] - phi[0]) };
    c.stage.innerHTML = ""; var s = svgRoot(c.stage, 460, 300);
    var E = { e01: [TRI.v0, TRI.v1], e12: [TRI.v1, TRI.v2], e02: [TRI.v0, TRI.v2] };
    for (var k in E) {
      var p = E[k][0], q = E[k][1], j = J[k];
      sv("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: "#c3cad3", "stroke-width": 1.4, "stroke-dasharray": "4 3" }, s);
      var from = j >= 0 ? p : q, to = j >= 0 ? q : p, w = 1.5 + 5 * Math.abs(j);
      if (Math.abs(j) > 1e-9) arrowLine(s, from, to, GOLD, w, 14, 14);
      var m = mid(p, q, k === "e02" ? -24 : 24);
      txt(s, m[0], m[1] + 5, "J = " + fmt(j), { col: j < 0 ? RED : BLUE, size: 13 });
    }
    ["v0", "v1", "v2"].forEach(function (v, i) { sv("circle", { cx: TRI[v][0], cy: TRI[v][1], r: 7, fill: INK }, s); });
    txt(s, TRI.v0[0] - 30, TRI.v0[1] + 24, "φ = 0"); txt(s, TRI.v1[0] + 30, TRI.v1[1] + 24, "φ = " + fmt(p1)); txt(s, TRI.v2[0], TRI.v2[1] - 16, "φ = " + fmt(p2));
    var bal = [-J.e01 - J.e02 - 1, J.e01 - J.e12, J.e12 + J.e02 + 1];
    c.status.innerHTML = "Effective resistance between v₀ and v₂: <b>" + fmt(p2) + "</b>. " +
      "Currents J = −G D₁ᵀφ, signed against each edge's direction (dashed); the gold arrows show where the current actually runs. " +
      "At each junction D₁J + s = (" + bal.map(function (x) { return fmt(x); }).join(", ") + ").";
  }
  draw();
};

/* ---------- 5. a pendulum's states ---------- */
BUILD.pendulum = function (c) {
  var N = 3000, q0 = 0, p0 = 1.3, R = 0.4, dt = 0.005, Q = [], P = [], t = 0, timer = null;
  for (var i = 0; i < N; i++) { var a = 2 * Math.PI * i / N; Q.push(q0 + R * Math.cos(a)); P.push(p0 + R * Math.sin(a)); }
  var tout = el("span", { text: "t = 0" }, c.controls);
  var bPlay = btn(c.controls, "Play", function () {
    if (timer) { clearInterval(timer); timer = null; bPlay.textContent = "Play"; return; }
    bPlay.textContent = "Pause";
    timer = setInterval(function () { advance(0.5); if (t >= 48 - 1e-9) { clearInterval(timer); timer = null; bPlay.textContent = "Play"; } }, 80);
  });
  btn(c.controls, "Step", function () { advance(0.5); });
  btn(c.controls, "Reset", function () { if (timer) { clearInterval(timer); timer = null; bPlay.textContent = "Play"; } Q = []; P = []; for (var i = 0; i < N; i++) { var a = 2 * Math.PI * i / N; Q.push(q0 + R * Math.cos(a)); P.push(p0 + R * Math.sin(a)); } t = 0; draw(); });
  function advance(T) {
    var steps = Math.round(T / dt);
    for (var k = 0; k < steps; k++) for (var i = 0; i < N; i++) { P[i] -= 0.5 * dt * Math.sin(Q[i]); Q[i] += dt * P[i]; P[i] -= 0.5 * dt * Math.sin(Q[i]); }
    t += T; draw();
  }
  function draw() {
    tout.textContent = "t = " + t.toFixed(1);
    c.stage.innerHTML = ""; var S0 = 440, W = S0 + 40, H = S0 + 30, s = svgRoot(c.stage, W, H), qmax = Math.PI, pmax = Math.PI;
    // the same scale on both axes, so that small swings, H ≈ (q² + p²)/2, are drawn as circles
    var X = function (q) { return 30 + (q + qmax) / (2 * qmax) * S0; }, Y = function (p) { return 10 + (pmax - p) / (2 * pmax) * S0; };
    sv("rect", { x: 30, y: 10, width: S0, height: S0, fill: "#fff", stroke: "#d5dbe2" }, s);
    var lp = txt(s, 14, 10 + S0 / 2, "momentum p", { col: MUTE, size: 11, w: "400" }); lp.setAttribute("transform", "rotate(-90 14 " + (10 + S0 / 2) + ")");
    [-0.75, -0.4, 0, 0.4, 1.0, 1.6, 2.4].forEach(function (E) { [1, -1].forEach(function (sg) {
      var pts = [];
      for (var i = 0; i <= 240; i++) { var q = -qmax + 2 * qmax * i / 240, v = 2 * (E + Math.cos(q)); if (v >= 0) pts.push(X(q).toFixed(1) + "," + Y(sg * Math.sqrt(v)).toFixed(1)); }
      if (pts.length > 1) sv("polyline", { points: pts.join(" "), fill: "none", stroke: E === 1.0 ? "#8a96a5" : "#d5dbe2", "stroke-width": E === 1.0 ? 1.3 : 1 }, s);
    }); });
    // draw the region, wrapping q into [-π, π) piece by piece
    var segs = [], cur = [], prevK = null;
    for (var i = 0; i <= N; i++) { var ii = i % N, k = Math.floor((Q[ii] + Math.PI) / (2 * Math.PI)), q = Q[ii] - 2 * Math.PI * k;
      if (prevK !== null && k !== prevK) { segs.push(cur); cur = []; } cur.push(X(q).toFixed(1) + "," + Y(P[ii]).toFixed(1)); prevK = k; }
    segs.push(cur);
    segs.forEach(function (sg) { if (sg.length > 1) sv("polyline", { points: sg.join(" "), fill: "none", stroke: GOLD, "stroke-width": 1.6 }, s); });
    txt(s, 30 + S0 / 2, H - 4, "angle q", { col: MUTE, size: 11, w: "400" });
    var A = 0, L = 0;
    for (var j = 0; j < N; j++) { var n2 = (j + 1) % N; A += Q[j] * P[n2] - Q[n2] * P[j]; L += Math.hypot(Q[n2] - Q[j], P[n2] - P[j]); }
    c.status.innerHTML = "Area enclosed: <b>" + Math.abs(A / 2).toFixed(4) + "</b> (the starting disc has " + (Math.PI * R * R).toFixed(4) + "). Perimeter: <b>" + L.toFixed(2) + "</b>. " +
      "The step used is the leapfrog step, which preserves area exactly; the small drift in the area shown comes from drawing the curve with " + N + " points.";
  }
  draw();
};

/* ---------- 6. ranking three teams ---------- */
BUILD.ranking = function (c) {
  var y = { e01: 2, e12: 1, e02: 4 }, inp = {};
  ["e01", "e12", "e02"].forEach(function (k) { inp[k] = num(c.controls, "margin on " + sub(k), y[k], 1, function () { y[k] = +inp[k].value || 0; draw(); }); });
  function draw() {
    var loop = y.e01 + y.e12 - y.e02, r = loop / 3;   // the residual is r times the loop (1, 1, −1), all weights 1
    var fit = { e01: y.e01 - r, e12: y.e12 - r, e02: y.e02 + r };
    var s0 = 0, s1 = fit.e01, s2 = fit.e01 + fit.e12, m = (s0 + s1 + s2) / 3;
    c.stage.innerHTML = ""; var s = svgRoot(c.stage, 460, 300); drawTriangle(s, false);
    var sc = [s0 - m, s1 - m, s2 - m];
    txt(s, TRI.v0[0] - 30, TRI.v0[1] + 24, "score " + fmt(sc[0]), { col: GOLD }); txt(s, TRI.v1[0] + 30, TRI.v1[1] + 24, "score " + fmt(sc[1]), { col: GOLD }); txt(s, TRI.v2[0], TRI.v2[1] - 16, "score " + fmt(sc[2]), { col: GOLD });
    var m1 = mid(TRI.v0, TRI.v1, 20), m2 = mid(TRI.v1, TRI.v2, 22), m3 = mid(TRI.v0, TRI.v2, -22);
    txt(s, m1[0], m1[1] + 6, fmt(y.e01) + " → " + fmt(fit.e01), { col: BLUE }); txt(s, m2[0] + 18, m2[1], fmt(y.e12) + " → " + fmt(fit.e12), { col: BLUE }); txt(s, m3[0] - 18, m3[1], fmt(y.e02) + " → " + fmt(fit.e02), { col: BLUE });
    c.status.innerHTML = "Margins around the loop add to <b>" + fmt(loop) + "</b>. Scores (mean zero) are the gradient part; the margins they explain are shown after each arrow. " +
      (loop ? "What is left is " + fmt(r) + " times the loop on every edge: one circulation, which no ranking can produce." : "The margins are consistent: a ranking explains them exactly.");
  }
  draw();
};


/* ---------- 8. gluing the sides of a square ---------- */
BUILD.glue = function (c) {
  // sides 0..3 run bottom, right, top, left, walked counterclockwise; side i goes from corner i to corner i + 1.
  // dir[i] = 1 when the side's arrow points the way of the walk. pair: which sides carry the same letter.
  var PAIRS = [["opposite sides", [0, 1, 0, 1]], ["bottom with right, top with left", [0, 0, 1, 1]], ["bottom with left, right with top", [0, 1, 1, 0]]];
  var pick = 0, dir = [1, 1, -1, -1], COL = [BLUE, RED], VC = [INK, "#2f7d4f", "#b86200", PURPLE];
  el("span", { "class": "nc-note", text: "Glue" }, c.controls);
  var bs = PAIRS.map(function (p, i) { return btn(c.controls, p[0], function () { pick = i; draw(); }); });
  var W = el("div", { "class": "gl-two" }, c.stage), left = el("div", {}, W), right = el("div", { "class": "gl-r" }, W);
  function draw() {
    bs.forEach(function (b, i) { b.classList.toggle("on", i === pick); });
    var L = PAIRS[pick][1], par = [0, 1, 2, 3], find = function (a) { while (par[a] !== a) a = par[a]; return a; };
    function join(a, b) { a = find(a); b = find(b); if (a !== b) par[Math.max(a, b)] = Math.min(a, b); }
    var st = function (i) { return dir[i] > 0 ? i : (i + 1) % 4; }, en = function (i) { return dir[i] > 0 ? (i + 1) % 4 : i; };
    [0, 1].forEach(function (k) { var s = [0, 1, 2, 3].filter(function (i) { return L[i] === k; }); join(st(s[0]), st(s[1])); join(en(s[0]), en(s[1])); });
    var roots = []; [0, 1, 2, 3].forEach(function (i) { var r = find(i); if (roots.indexOf(r) < 0) roots.push(r); });
    var vx = function (i) { return roots.indexOf(find(i)); }, V = roots.length, chi = V - 2 + 1;
    var sum = [0, 0]; L.forEach(function (k, i) { sum[k] += dir[i]; }); var ori = !sum[0] && !sum[1];
    var name = chi === 2 ? "a sphere" : chi === 1 ? "a projective plane" : ori ? "a torus" : "a Klein bottle";
    left.innerHTML = ""; var s = svgRoot(left, 330, 330), P = [[60, 270], [270, 270], [270, 60], [60, 60]];
    sv("polygon", { points: P.map(function (p) { return p.join(","); }).join(" "), fill: FACE }, s);
    [0, 1, 2, 3].forEach(function (i) {
      var a = P[i], b = P[(i + 1) % 4], k = L[i], g = sv("g", { style: "cursor:pointer", role: "button", tabindex: "0", "aria-label": "Reverse the arrow on the " + ["bottom", "right", "top", "left"][i] + " side" }, s);
      sv("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "transparent", "stroke-width": 34 }, g);
      sv("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: COL[k], "stroke-width": 4 }, g);
      var u = [(b[0] - a[0]) / 210 * dir[i], (b[1] - a[1]) / 210 * dir[i]], n = [-u[1], u[0]];
      for (var q = 0; q <= k; q++) { var m = [(a[0] + b[0]) / 2 + u[0] * (10 - 14 * q + 7 * k), (a[1] + b[1]) / 2 + u[1] * (10 - 14 * q + 7 * k)];
        sv("polygon", { points: [[m[0], m[1]], [m[0] - 15 * u[0] + 9 * n[0], m[1] - 15 * u[1] + 9 * n[1]], [m[0] - 15 * u[0] - 9 * n[0], m[1] - 15 * u[1] - 9 * n[1]]].map(function (p) { return p.join(","); }).join(" "), fill: COL[k] }, g); }
      var o = [[0, 30], [30, 6], [0, -20], [-30, 6]][i]; txt(g, (a[0] + b[0]) / 2 + o[0], (a[1] + b[1]) / 2 + o[1], "ab"[k], { size: 17, col: COL[k] });
      var f = function () { dir[i] = -dir[i]; draw(); }; g.addEventListener("click", f); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } });
    });
    [0, 1, 2, 3].forEach(function (i) { sv("circle", { cx: P[i][0], cy: P[i][1], r: 8, fill: VC[vx(i)] }, s); var o = [[-18, 20], [18, 20], [18, -12], [-18, -12]][i]; txt(s, P[i][0] + o[0], P[i][1] + o[1], "v" + SUB[vx(i)], { size: 14, col: VC[vx(i)] }); });
    // the world: the empty cell, the vertices, two edges, one face
    var cells = ["∅"]; for (var i = 0; i < V; i++) cells.push("v" + i);
    var ends = [0, 1].map(function (k) { var i = L.indexOf(k); return [vx(st(i)), vx(en(i))]; }), nm = ends.map(function (e) { return "e" + e[0] + e[1]; }); if (nm[0] === nm[1]) nm[1] += "'";
    cells = cells.concat(nm, ["f"]); var N = cells.length, D = cells.map(function () { return cells.map(function () { return 0; }); });
    for (i = 0; i < V; i++) D[0][1 + i] = 1; ends.forEach(function (e, k) { D[1 + e[1]][1 + V + k] += 1; D[1 + e[0]][1 + V + k] -= 1; D[1 + V + k][N - 1] = sum[k]; });
    right.innerHTML = '<div class="gl-n">This is ' + name + ".</div>"; var t = el("table", { "class": "nc-mat" }, right), hr = el("tr", {}, t); el("th", {}, hr);
    var dp = cells.map(function (x, j) { return j === 0 ? -1 : j <= V ? 0 : j < N - 1 ? 1 : 2; });
    cells.forEach(function (x, j) { el("th", { text: sub(x), "class": j && dp[j] !== dp[j - 1] ? "bl" : "" }, hr); });
    D.forEach(function (r, a) { var tr = el("tr", {}, t); el("th", { text: sub(cells[a]) }, tr); r.forEach(function (v, j) { el("td", { "class": (v > 0 ? "p" : v < 0 ? "m" : "z") + (j && dp[j] !== dp[j - 1] ? " bl" : "") + (a && dp[a] !== dp[a - 1] ? " bt" : ""), text: v < 0 ? "−" + -v : String(v) }, tr); }); });
    var word = L.map(function (k, i) { return "<i>" + "ab"[k] + "</i>" + (dir[i] < 0 ? "<sup>−1</sup>" : ""); }).join(" ");
    var d2 = invariantFactors([[sum[0]], [sum[1]]]), tor = d2.filter(function (x) { return x > 1; }), b1 = 2 - (V - 1) - d2.length, b2 = 1 - d2.length;
    var hl = []; if (b1) hl.push(b1 + (b1 > 1 ? " independent loops" : " independent loop")); if (tor.length) hl.push("a loop that bounds only when taken " + (tor[0] === 2 ? "twice" : tor[0] + " times")); if (b2) hl.push("the closed surface itself");
    el("p", { "class": "gl-p", html: "Gluing word, from the lower left corner: " + word + "<br><i>V</i> − <i>E</i> + <i>F</i> = " + V + " − 2 + 1 = " + chi + "<br>" + (ori ? "Orientable: each letter is walked once each way." : "Not orientable: " + (sum[0] && sum[1] ? "both letters are" : "<i>" + "ab"[sum[0] ? 0 : 1] + "</i> is") + " walked twice the same way.") + "<br>Holes: " + (hl.length ? hl.join("; ") : "none") + "." }, right);
    c.status.innerHTML = "Click a side to reverse its arrow. Sides of one color are glued so that their arrows match, and corners of one color become one vertex.";
  }
  draw();
};

/* ---------- 9. cutting a shape without changing its holes ---------- */
function rankMod(M) { // rank modulo a large prime: enough for boundary matrices of cells in the plane, which have no torsion
  var p = 32749, A = M.map(function (r) { return r.map(function (x) { return ((x % p) + p) % p; }); }), m = A.length, n = m ? A[0].length : 0, r = 0;
  function inv(a) { var t = 0, u = 1, q = p, b = a; while (b) { var k = Math.floor(q / b), x = t - k * u; t = u; u = x; x = q - k * b; q = b; b = x; } return (t % p + p) % p; }
  for (var c = 0; c < n && r < m; c++) { var i = r; while (i < m && !A[i][c]) i++; if (i === m) continue; var tmp = A[i]; A[i] = A[r]; A[r] = tmp; var v = inv(A[r][c]);
    for (i = r + 1; i < m; i++) if (A[i][c]) { var f = A[i][c] * v % p; for (var j = c; j < n; j++) if (A[r][j]) A[i][j] = (A[i][j] + p * p - f * A[r][j]) % p; } r++; }
  return r;
}
BUILD.cut = function (c) {
  function grid(w, h, out) { var P = [], F = [], id = {}, sx = 330 / w, sy = Math.min(sx, 250 / h), x0 = 230 - w * sy / 2, y0 = 150 - h * sy / 2;
    function v(i, j) { var k = i + "," + j; if (id[k] === undefined) { id[k] = P.length; P.push([x0 + i * sy, y0 + j * sy]); } return id[k]; }
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) if (!out(i, j)) F.push([v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1)]); return { P: P, F: F, E: [] }; }
  var T = [[230, 40], [380, 262], [80, 262]];
  var SH = { "a filled triangle": function () { return { P: T.map(function (p) { return p.slice(); }), F: [[0, 1, 2]], E: [] }; },
    "a hollow triangle": function () { return { P: T.map(function (p) { return p.slice(); }), F: [], E: [[0, 1], [1, 2], [2, 0]] }; },
    "a ring": function () { return grid(3, 3, function (i, j) { return i === 1 && j === 1; }); },
    "a sheet with two holes": function () { return grid(5, 3, function (i, j) { return j === 1 && (i === 1 || i === 3); }); },
    "two pieces": function () { var g = grid(5, 2, function (i) { return i === 2; }); return g; } };
  var sel = el("select", { "aria-label": "Shape" }, c.controls); Object.keys(SH).forEach(function (k) { el("option", { value: k, text: k }, sel); }); sel.value = "a ring";
  var S, hist, first, LIMIT = 420; sel.addEventListener("change", start);
  var bAll = btn(c.controls, "Cut everything", function () { save(); edges().forEach(function (e) { cutEdge(e[0], e[1]); }); S.F.slice().forEach(cone); draw(); }), bU = btn(c.controls, "Undo", function () { if (hist.length) { S = hist.pop(); draw(); } });
  btn(c.controls, "Start again", start);
  function save() { hist.push(JSON.parse(JSON.stringify(S))); }
  function edges() { var seen = {}, out = []; function add(a, b) { var k = Math.min(a, b) + "," + Math.max(a, b); if (!seen[k]) { seen[k] = 1; out.push([Math.min(a, b), Math.max(a, b)]); } } S.F.forEach(function (f) { f.forEach(function (a, i) { add(a, f[(i + 1) % f.length]); }); }); S.E.forEach(function (e) { add(e[0], e[1]); }); return out; }
  function cutEdge(a, b) { var m = S.P.length; S.P.push([(S.P[a][0] + S.P[b][0]) / 2, (S.P[a][1] + S.P[b][1]) / 2]);
    S.F.forEach(function (f) { for (var i = 0; i < f.length; i++) { var j = (i + 1) % f.length; if ((f[i] === a && f[j] === b) || (f[i] === b && f[j] === a)) { f.splice(i + 1, 0, m); return; } } });
    S.E = S.E.reduce(function (o, e) { return o.concat((e[0] === a && e[1] === b) || (e[0] === b && e[1] === a) ? [[e[0], m], [m, e[1]]] : [e]); }, []); }
  function cone(f) { var m = S.P.length, x = 0, y = 0; f.forEach(function (v) { x += S.P[v][0]; y += S.P[v][1]; }); S.P.push([x / f.length, y / f.length]); var k = S.F.indexOf(f); S.F.splice(k, 1); f.forEach(function (v, i) { S.F.push([v, f[(i + 1) % f.length], m]); }); }
  function count() { var E = edges(), V = S.P.length, F = S.F, ix = {}; E.forEach(function (e, i) { ix[e.join()] = i; });
    var D1 = S.P.map(function () { return new Array(E.length).fill(0); }); E.forEach(function (e, i) { D1[e[0]][i] = -1; D1[e[1]][i] = 1; });
    var D2 = E.map(function () { return new Array(F.length).fill(0); }); F.forEach(function (f, q) { f.forEach(function (a, i) { var b = f[(i + 1) % f.length]; D2[ix[Math.min(a, b) + "," + Math.max(a, b)]][q] += a < b ? 1 : -1; }); });
    var r1 = rankMod(D1), r2 = F.length ? rankMod(D2) : 0; return { V: V, E: E.length, F: F.length, p: V - r1, l: E.length - r1 - r2 }; }
  function start() { S = SH[sel.value](); hist = []; first = count(); draw(); }
  function draw() {
    c.stage.innerHTML = ""; var W = el("div", { "class": "gl-two" }, c.stage), a = el("div", {}, W), b = el("div", { "class": "gl-r" }, W), s = svgRoot(a, 460, 300), n = count(), E = edges(), full = n.V + n.E + n.F > LIMIT;
    bAll.disabled = n.V + n.E + n.F > LIMIT / 4; bU.disabled = !hist.length; var r = n.V > 60 ? 2.6 : n.V > 25 ? 4 : 6;
    S.F.forEach(function (f) { var q = sv("polygon", { points: f.map(function (v) { return S.P[v].join(","); }).join(" "), fill: FACE, "class": "ct-f" }, s); if (!full) q.addEventListener("click", function () { save(); cone(f); draw(); }); });
    E.forEach(function (e) { var p = S.P[e[0]], q = S.P[e[1]], g = sv("g", { "class": "ct-e" }, s); sv("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: "transparent", "stroke-width": Math.min(14, Math.hypot(p[0] - q[0], p[1] - q[1]) / 3) }, g); sv("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: LINE, "stroke-width": n.V > 60 ? 1 : 1.8, "class": "ct-l" }, g);
      if (!full) g.addEventListener("click", function () { save(); cutEdge(e[0], e[1]); draw(); }); });
    S.P.forEach(function (p) { sv("circle", { cx: p[0], cy: p[1], r: r, fill: INK, "pointer-events": "none" }, s); });
    var t = el("table", { "class": "ct-t" }, b), line = function (h, x, y, cls) { var tr = el("tr", { "class": cls || "" }, t); el("td", { html: h }, tr); el("td", { text: x }, tr); el("td", { text: y }, tr); };
    el("tr", { html: "<th></th><th>at the start</th><th>now</th>" }, t); line("vertices", first.V, n.V); line("edges", first.E, n.E); line("faces", first.F, n.F);
    line("<i>V</i> − <i>E</i> + <i>F</i>", first.V - first.E + first.F, n.V - n.E + n.F, "same"); line("pieces", first.p, n.p, "same"); line("loops that bound nothing", first.l, n.l, "same");
    c.status.innerHTML = full ? "That is " + (n.V + n.E + n.F) + " cells, as many as this figure takes. Undo a cut, or start again." : "Click an edge to cut it in two. Click a face to cut it into triangles from a new vertex at its center. The first three rows change with every cut; the last three never do.";
  }
  start();
};

/* ---------- 10. heat and waves on a graph ---------- */
function modesOf(M) { // Jacobi rotations: eigenvalues and orthonormal eigenvectors of a small symmetric matrix
  var n = M.length, A = M.map(function (r) { return r.slice(); }), Q = M.map(function (r, i) { return r.map(function (x, j) { return i === j ? 1 : 0; }); });
  for (var sweep = 0; sweep < 60; sweep++) { var off = 0; for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) { off += A[p][q] * A[p][q]; if (Math.abs(A[p][q]) < 1e-14) continue;
      var th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), co = 1 / Math.sqrt(t * t + 1), si = t * co;
      for (var k = 0; k < n; k++) { var x = A[k][p], y = A[k][q]; A[k][p] = co * x - si * y; A[k][q] = si * x + co * y; } for (k = 0; k < n; k++) { x = A[p][k]; y = A[q][k]; A[p][k] = co * x - si * y; A[q][k] = si * x + co * y; }
      for (k = 0; k < n; k++) { x = Q[k][p]; y = Q[k][q]; Q[k][p] = co * x - si * y; Q[k][q] = si * x + co * y; } } if (off < 1e-22) break; }
  var o = A.map(function (r, i) { return i; }).sort(function (a, b) { return A[a][a] - A[b][b]; }); return { w: o.map(function (i) { return Math.max(0, A[i][i]); }), v: o.map(function (i) { return Q.map(function (r) { return r[i]; }); }) };
}
BUILD.heat = function (c) {
  function dec(x) { var y = Math.round(x * 100) / 100; if (!y) y = 0; return (y < 0 ? "\u2212" : "") + (y === Math.round(y) ? Math.abs(y) : Math.abs(y).toFixed(2)); }
  function ring(n, R, cx, a0) { var P = []; for (var i = 0; i < n; i++) P.push([cx + R * Math.cos(a0 + 2 * Math.PI * i / n), 150 + R * Math.sin(a0 + 2 * Math.PI * i / n)]); return P; }
  function loop(n, s) { var E = []; for (var i = 0; i < n; i++) E.push([s + i, s + (i + 1) % n]); return E; }
  var G = { "a triangle": { P: ring(3, 100, 210, -Math.PI / 2), E: loop(3, 0) }, "a ring of eight": { P: ring(8, 112, 210, -Math.PI / 2), E: loop(8, 0) },
    "a line of six": { P: [0, 1, 2, 3, 4, 5].map(function (i) { return [50 + 64 * i, 150]; }), E: [0, 1, 2, 3, 4].map(function (i) { return [i, i + 1]; }) },
    "two pieces": { P: ring(3, 66, 105, -Math.PI / 2).concat(ring(4, 66, 310, -Math.PI / 4)), E: loop(3, 0).concat(loop(4, 3)) } };
  var sel = el("select", { "aria-label": "Graph" }, c.controls); Object.keys(G).forEach(function (k) { el("option", { value: k, text: k }, sel); }); sel.value = "a ring of eight";
  var mode = "heat", bH = btn(c.controls, "Heat", function () { set("heat"); }), bW = btn(c.controls, "Waves", function () { set("waves"); });
  var bP = btn(c.controls, "Play", function () { run = !run; last = null; bP.textContent = run ? "Pause" : "Play"; if (run) requestAnimationFrame(tick); }); btn(c.controls, "Start again", function () { t = 0; draw(); }); btn(c.controls, "Clear", function () { u0 = u0.map(function () { return 0; }); t = 0; draw(); });
  var g, L, ev, u0, t = 0, run = false, last = null, RATE = 0.45;
  function set(m) { mode = m; t = 0; bH.classList.toggle("on", m === "heat"); bW.classList.toggle("on", m === "waves"); draw(); }
  function pickG() { g = G[sel.value]; var n = g.P.length; L = g.P.map(function () { return new Array(n).fill(0); }); g.E.forEach(function (e) { L[e[0]][e[0]]++; L[e[1]][e[1]]++; L[e[0]][e[1]]--; L[e[1]][e[0]]--; }); ev = modesOf(L); u0 = new Array(n).fill(0); u0[0] = 4; if (n > 4) u0[4] = sel.value === "two pieces" ? 4 : 0; t = 0; draw(); }
  sel.addEventListener("change", pickG);
  function amp0() { return ev.v.map(function (v) { return v.reduce(function (s, x, i) { return s + x * u0[i]; }, 0); }); }
  function fac(w) { return mode === "heat" ? Math.exp(-w * t) : Math.cos(Math.sqrt(w) * t); }
  function now() { var a = amp0(); return u0.map(function (_, i) { return ev.v.reduce(function (s, v, k) { return s + a[k] * fac(ev.w[k]) * v[i]; }, 0); }); }
  function col(x) { var m = Math.max(-1, Math.min(1, x / 4)), a = m >= 0 ? [179, 38, 30] : [29, 95, 168], q = Math.pow(Math.abs(m), 0.75); return "rgb(" + a.map(function (v) { return Math.round(255 + (v - 255) * q); }).join(",") + ")"; }
  var W = el("div", { "class": "gl-two" }, c.stage), A = el("div", {}, W), B = el("div", { "class": "gl-r" }, W);
  function draw() {
    var u = now(), a = amp0(); A.innerHTML = ""; B.innerHTML = ""; var s = svgRoot(A, 420, 300);
    g.E.forEach(function (e) { sv("line", { x1: g.P[e[0]][0], y1: g.P[e[0]][1], x2: g.P[e[1]][0], y2: g.P[e[1]][1], stroke: LINE, "stroke-width": 2 }, s); });
    g.P.forEach(function (p, i) { var q = sv("g", { style: "cursor:pointer", role: "button", tabindex: "0", "aria-label": "Add 2 at vertex " + i }, s); sv("circle", { cx: p[0], cy: p[1], r: 22, fill: col(u[i]), stroke: INK, "stroke-width": 1.5 }, q); txt(q, p[0], p[1] + 4.5, dec(u[i]), { size: 13, col: Math.abs(u[i]) > 2.2 ? "#fff" : INK });
      var f = function (e) { if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return; e.preventDefault(); u0 = mode === "heat" ? now() : u0; if (mode === "heat") t = 0; u0[i] += e.shiftKey ? -2 : 2; draw(); }; q.addEventListener("click", f); q.addEventListener("keydown", f); });
    // how much of each mode is present: one bar for each eigenvalue, equal eigenvalues together
    var gr = []; ev.w.forEach(function (w, k) { var h = gr[gr.length - 1]; if (!h || Math.abs(h.w - w) > 1e-6) gr.push(h = { w: w, s: 0, n: 0 }); h.s += a[k] * a[k]; h.n++; });
    var mx = Math.max(1, Math.sqrt(Math.max.apply(null, gr.map(function (h) { return h.s; })))), H = 60 + 30 * gr.length, z = svgRoot(B, 330, H);
    txt(z, 0, 16, "How much of each mode is left", { anchor: "start", size: 13.5 }); txt(z, 0, 38, "eigenvalue", { anchor: "start", size: 12, col: MUTE, w: "500" });
    gr.forEach(function (h, k) { var y = 50 + 30 * k, x = Math.sqrt(h.s), f = fac(h.w), full = 200 * x / mx, zero = h.w < 1e-9; txt(z, 0, y + 14, dec(h.w) + (h.n > 1 ? "  × " + h.n : ""), { anchor: "start", size: 13, col: zero ? "#8a5a00" : INK });
      sv("rect", { x: 80, y: y, width: Math.max(1, full), height: 18, fill: "#eceff3", rx: 3 }, z); sv("rect", { x: 80, y: y, width: Math.max(0, full * Math.abs(f)), height: 18, fill: zero ? GOLD : BLUE, rx: 3 }, z); });
    var nz = gr[0].n, tot = u.reduce(function (x, y) { return x + y; }, 0);
    c.status.innerHTML = "Time " + t.toFixed(2) + ". Click a vertex to add 2 there; Shift-click takes 2 away. " + (mode === "heat" ? "Each mode shrinks at the rate of its eigenvalue. The zero mode, in gold, does not shrink: it is the constant temperature the graph settles to" + (nz > 1 ? ", one for each of its " + nz + " pieces." : ". The total stays at " + dec(tot) + ".") : "Each mode swings back and forth at a frequency that is the square root of its eigenvalue. The zero mode, in gold, does not swing: it is the average" + (nz > 1 ? ", one for each of the " + nz + " pieces." : "."));
  }
  function tick(ms) { if (!run) return; if (last !== null) t += Math.min(0.05, (ms - last) / 1000) * (mode === "heat" ? RATE : 1.6); last = ms; if (mode === "heat" && t > 30) { run = false; bP.textContent = "Play"; } if (c.root.offsetParent) draw(); requestAnimationFrame(tick); }
  bH.classList.add("on"); pickG();
};

/* ---------- 11. Smith normal form, one step at a time ---------- */
BUILD.snf = function (c) {
  var EX = { "a face wrapped twice: (2, 2)": [[2], [2]], "the Klein bottle's edges and face": [[0], [2]], "the hollow triangle's edges": [[-1, 0, -1], [1, -1, 0], [0, 1, 1]], "a matrix with factors 2 and 6": [[4, 6], [2, 6]], "three by three": [[2, 4, 4], [6, 6, 12], [4, 10, 16]] };
  var sel = el("select", { "aria-label": "Matrix" }, c.controls); Object.keys(EX).forEach(function (k) { el("option", { value: k, text: k }, sel); }); sel.value = "a matrix with factors 2 and 6"; sel.addEventListener("change", function () { M0 = EX[sel.value]; start(); });
  var bS = btn(c.controls, "Next step", step), bB = btn(c.controls, "Step back", function () { if (hist.length) { var h = hist.pop(); A = h.A; t = h.t; done = h.done; log.pop(); hot = null; draw(); } });
  btn(c.controls, "To the end", function () { for (var i = 0; i < 200 && !done; i++) one(); draw(); }); btn(c.controls, "Start again", start);
  btn(c.controls, "Random", function () { var m = 2 + Math.floor(Math.random() * 2), n = 2 + Math.floor(Math.random() * 2); M0 = []; for (var i = 0; i < m; i++) { M0.push([]); for (var j = 0; j < n; j++) M0[i].push(Math.floor(Math.random() * 13) - 6); } sel.selectedIndex = -1; start(); });
  var M0 = EX[sel.value], A, t, done, hist, log, hot;
  function start() { A = M0.map(function (r) { return r.slice(); }); t = 0; done = false; hist = []; log = []; hot = null; draw(); }
  function push() { hist.push({ A: A.map(function (r) { return r.slice(); }), t: t, done: done }); }
  function say(x, h) { log.push(x); hot = h; }
  var R = function (i) { return "row " + (i + 1); }, K = function (j) { return "column " + (j + 1); };
  function sgn(q, what, from) { return (q > 0 ? "Subtract " : "Add ") + (Math.abs(q) === 1 ? "" : Math.abs(q) + " times ") + what + (q > 0 ? " from " : " to ") + from + "."; }
  // one whole-number operation: bring the smallest entry to the corner, clear its column and row, make it divide what is left, fix its sign
  function one() {
    var m = A.length, n = A[0].length, i, j, b = null; if (done) return;
    while (t < Math.min(m, n)) {
      for (b = null, i = t; i < m; i++) for (j = t; j < n; j++) if (A[i][j] && (!b || Math.abs(A[i][j]) < Math.abs(A[b[0]][b[1]]))) b = [i, j];
      if (!b) { push(); done = true; say("Everything left is zero. Done.", null); return; }
      if (A[t][t] && Math.abs(A[t][t]) === Math.abs(A[b[0]][b[1]])) b = [t, t];
      if (b[0] !== t) { push(); var x = A[t]; A[t] = A[b[0]]; A[b[0]] = x; say("Swap " + R(t) + " and " + R(b[0]) + ", to bring the smallest entry up.", { r: [t, b[0]] }); return; }
      if (b[1] !== t) { push(); A.forEach(function (r) { var y = r[t]; r[t] = r[b[1]]; r[b[1]] = y; }); say("Swap " + K(t) + " and " + K(b[1]) + ", to bring the smallest entry to the corner.", { c: [t, b[1]] }); return; }
      var p = A[t][t], q;
      for (i = t + 1; i < m; i++) if (A[i][t]) { q = Math.round(A[i][t] / p); push(); for (j = 0; j < n; j++) A[i][j] -= q * A[t][j]; say(sgn(q, R(t), R(i)), { r: [i] }); return; }
      for (j = t + 1; j < n; j++) if (A[t][j]) { q = Math.round(A[t][j] / p); push(); for (i = 0; i < m; i++) A[i][j] -= q * A[i][t]; say(sgn(q, K(t), K(j)), { c: [j] }); return; }
      for (i = t + 1; i < m; i++) for (j = t + 1; j < n; j++) if (A[i][j] % p) { push(); for (var k = 0; k < n; k++) A[t][k] += A[i][k]; say("The corner, " + p + ", does not divide " + A[i][j] + ". Add " + R(i) + " to " + R(t) + ".", { r: [t] }); return; }
      if (p < 0) { push(); for (j = 0; j < n; j++) A[t][j] = -A[t][j]; say("Change the sign of " + R(t) + ".", { r: [t] }); return; }
      t++;
    }
    push(); done = true; say("The matrix is diagonal, and each entry divides the next. Done.", null);
  }
  function step() { one(); draw(); }
  function table(M, par, live) { var T = el("table", { "class": "nc-mat snf" }, par); M.forEach(function (r, i) { var tr = el("tr", {}, T); r.forEach(function (v, j) { var h = live && hot && ((hot.r && hot.r.indexOf(i) >= 0) || (hot.c && hot.c.indexOf(j) >= 0)); el("td", { "class": (v > 0 ? "p" : v < 0 ? "m" : "z") + (h ? " hc" : "") + (live && (done || i < t || j < t) && !(i === j && v) ? " dn" : ""), text: v < 0 ? "−" + -v : String(v) }, tr); }); }); return T; }
  function draw() {
    c.stage.innerHTML = ""; var W = el("div", { "class": "gl-two sn" }, c.stage), a = el("div", {}, W), b = el("div", { "class": "gl-r" }, W); bS.disabled = done; bB.disabled = !hist.length;
    el("div", { "class": "cx-h", text: "Start" }, a); table(M0, a, false); el("div", { "class": "cx-h", text: done ? "Smith normal form" : log.length ? "After " + log.length + " step" + (log.length > 1 ? "s" : "") : "Now" }, a); table(A, a, true);
    if (log.length) { var ol = el("ol", { "class": "sn-log" }, b); log.forEach(function (x) { el("li", { text: x }, ol); }); ol.scrollTop = 1e6; } else el("p", { "class": "gl-p", text: "Each step swaps two rows, adds a whole multiple of one row to another, or changes a row's sign, or does the same to columns. Every step can be undone with whole numbers, so none changes the holes." }, b);
    if (done) { var d = []; for (var i = 0; i < Math.min(A.length, A[0].length); i++) if (A[i][i]) d.push(A[i][i]); var tor = d.filter(function (x) { return x > 1; });
      c.status.innerHTML = "<b>Invariant factors: " + (d.join(", ") || "none") + ".</b> The rank is " + d.length + ". " + (tor.length ? "Read as a boundary matrix, this gives torsion of order " + tor.join(" and ") + "." : "No factor is above 1, so there is no torsion."); }
    else c.status.innerHTML = "The gold outline marks what the last step changed. Press Next step.";
  }
  start();
};

/* ---------- 12. holes by cooling: random values on the edges, heat flow, and what survives ---------- */
BUILD.cool = function (c) {
  var w = 12, h = 8, M = 8, S = 33, x0 = 14, y0 = 14, H0 = 0.12;
  var sel = el("select", { "aria-label": "Shape" }, c.controls); ["a sheet", "a torus"].forEach(function (k) { el("option", { value: k, text: k }, sel); }); sel.addEventListener("change", function () { gone = {}; start(); });
  var bP = btn(c.controls, "Play", function () { run = !run; bP.textContent = run ? "Pause" : "Play"; if (run) requestAnimationFrame(tick); });
  btn(c.controls, "Start again", start); btn(c.controls, "Show another field", function () { f = (f + 1) % M; draw(); });
  var gone = { "3,3": 1, "8,4": 1 }, run = false, f = 0, t, X, G0, E, F, V, nV;
  // cells: vertices, edges as [tail, head], faces as four signed edges; on the torus the far sides are the near ones
  function build() {
    var T = sel.value === "a torus", vw = T ? w : w + 1, vh = T ? h : h + 1, id = {}, x, y; E = []; F = []; nV = vw * vh;
    function v(a, b) { return (b % vh) * vw + a % vw; }
    for (y = 0; y < vh; y++) for (x = 0; x < w; x++) { id["h" + x + "," + y] = E.length; E.push([v(x, y), v(x + 1, y), x, y, 0]); }
    for (y = 0; y < h; y++) for (x = 0; x < vw; x++) { id["v" + x + "," + y] = E.length; E.push([v(x, y), v(x, y + 1), x, y, 1]); }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) if (!gone[x + "," + y]) F.push([id["h" + x + "," + y], id["v" + ((x + 1) % vw) + "," + y], id["h" + x + "," + ((y + 1) % vh)], id["v" + x + "," + y]]);
  }
  function start() { build(); t = 0; X = []; for (var k = 0; k < M; k++) X.push(E.map(function () { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); })); G0 = sizes(); draw(); }
  // one step of the heat equation on edges: down to the vertices and back, up to the faces and back
  function step(z) { var a = new Float64Array(nV), i, e, q, o; for (i = 0; i < E.length; i++) { e = E[i]; a[e[1]] += z[i]; a[e[0]] -= z[i]; } o = E.map(function (e) { return a[e[1]] - a[e[0]]; });
    for (i = 0; i < F.length; i++) { e = F[i]; q = z[e[0]] + z[e[1]] - z[e[2]] - z[e[3]]; o[e[0]] += q; o[e[1]] += q; o[e[2]] -= q; o[e[3]] -= q; } for (i = 0; i < z.length; i++) z[i] -= H0 * o[i]; }
  // how many independent fields are left, and how large each is
  function sizes() { var A = X.map(function (a) { return X.map(function (b) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }); }); return modesOf(A).w.map(function (v) { return Math.sqrt(Math.max(0, v)); }).sort(function (a, b) { return b - a; }); }
  function holes() { var k = Object.keys(gone).length; return sel.value === "a torus" ? (k ? k + 1 : 2) : k; }
  var W = el("div", { "class": "gl-two" }, c.stage), A = el("div", {}, W), B = el("div", { "class": "gl-r" }, W);
  function draw() {
    A.innerHTML = ""; B.innerHTML = ""; var s = svgRoot(A, 2 * x0 + S * w, 2 * y0 + S * h), T = sel.value === "a torus", x, y;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) (function (k) { var on = !gone[k], q = sv("rect", { x: x0 + S * +k.split(",")[0], y: y0 + S * +k.split(",")[1], width: S, height: S, fill: "#ffffff", stroke: "#cdd5de", "stroke-width": 1, style: "cursor:pointer", role: "button", tabindex: "0", "aria-label": (on ? "Remove" : "Put back") + " face " + k }, s);
      function go(e) { if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return; e.preventDefault(); if (gone[k]) delete gone[k]; else if (holes() < M) gone[k] = 1; start(); } q.addEventListener("click", go); q.addEventListener("keydown", go);
      if (!on) sv("rect", { x: x0 + S * +k.split(",")[0] + 3, y: y0 + S * +k.split(",")[1] + 3, width: S - 6, height: S - 6, fill: "#fdf3dc", stroke: GOLD, "stroke-width": 1.5, "stroke-dasharray": "3 3", "pointer-events": "none" }, s); })(x + "," + y);
    var z = X[f], top = 0; z.forEach(function (v) { top = Math.max(top, Math.abs(v)); }); var big = top || 1;
    E.forEach(function (e, i) { var v = z[i] / big, m = Math.pow(Math.abs(v), 0.6), L = 5 + 23 * m, mx = x0 + S * (e[2] + (e[4] ? 0 : 0.5)), my = y0 + S * (e[3] + (e[4] ? 0.5 : 0)); if (Math.abs(v) < 0.02) return; var d = v > 0 ? 1 : -1, p = e[4] ? [mx, my - d * L / 2] : [mx - d * L / 2, my], q = e[4] ? [mx, my + d * L / 2] : [mx + d * L / 2, my];
      var u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], b = [q[0] - 6 * u[0], q[1] - 6 * u[1]], op = 0.35 + 0.65 * m; sv("path", { d: "M" + p + "L" + b, stroke: BLUE, "stroke-width": 2, opacity: op, "pointer-events": "none" }, s); sv("path", { d: "M" + q + "L" + (b[0] - 3.4 * u[1]) + "," + (b[1] + 3.4 * u[0]) + "L" + (b[0] + 3.4 * u[1]) + "," + (b[1] - 3.4 * u[0]) + "Z", fill: BLUE, opacity: op, "pointer-events": "none" }, s); });
    if (T) txt(s, x0 + S * w / 2, y0 + S * h + 12, "", { size: 11 });
    var g = sizes(), z2 = svgRoot(B, 330, 62 + 26 * M), left = g.filter(function (v) { return v > 1e-3 * G0[0]; }).length; txt(z2, 0, 16, "Independent fields left, of eight", { anchor: "start", size: 13.5 }); txt(z2, 0, 38, "each line is ten times smaller than the one to its right", { anchor: "start", size: 11.5, col: MUTE, w: "500" });
    [0, 1, 2, 3].forEach(function (k) { sv("line", { x1: 329 - 109 * k, y1: 48, x2: 329 - 109 * k, y2: 52 + 26 * M, stroke: "#e3e8ee" }, z2); });
    g.forEach(function (v, k) { var r = Math.max(1e-9, v / G0[0]), L = Math.max(2, 329 + 109 * Math.log10(r)); sv("rect", { x: 0, y: 54 + 26 * k, width: Math.max(2, L), height: 17, rx: 3, fill: k < left ? GOLD : BLUE }, z2); });
    var n = holes(), done = left === n && (n === M || g[n] < 1e-3 * G0[0]);
    c.status.innerHTML = "Step " + t + ". " + (t === 0 ? "Eight random fields on " + E.length + " edges; the picture shows one of them. Press Play to let them cool." : done ? "<b>" + (n ? n : "None") + (n === 1 ? " is" : n ? " are" : " is") + " left, and the shape has " + (n ? n + " hole" + (n > 1 ? "s" : "") : "no hole") + " of depth 1.</b> " + (n ? "What survives circulates around the holes." : "Everything random has faded away.") : left + " still above a thousandth. The rest have faded.") + " Click a square to remove it or put it back.";
  }
  function tick() { if (!run) return; if (c.root.offsetParent) { for (var i = 0; i < 6; i++, t++) X.forEach(step); draw(); } if (t > 2400) { run = false; bP.textContent = "Play"; } else requestAnimationFrame(tick); }
  start();
};

/* ---------- 13. three ways to solve a circuit, at equal work ---------- */
BUILD.solve = function (c) {
  var sel = el("select", { "aria-label": "Size of the grid" }, c.controls); [32, 64, 128, 256].forEach(function (n) { el("option", { value: n, text: n + " by " + n + " junctions" }, sel); }); sel.value = "128"; sel.addEventListener("change", start);
  var bP = btn(c.controls, "Play", function () { if (over()) start(); run = !run; bP.textContent = run ? "Pause" : "Play"; if (run) requestAnimationFrame(tick); }); btn(c.controls, "Start again", start);
  var NAME = ["Averaging", "Conjugate gradient", "Multigrid"], COL = ["#b42318", BLUE, "#2f855a"], TOL = 1e-6, n, src, K, run = false, W, sink = [0.7, 0.65];
  // the circuit's matrix on a grid that wraps around: four times a potential minus its four neighbors. Never stored
  function mul(p, n, o) { for (var y = 0; y < n; y++) { var a = y * n, u = ((y + n - 1) % n) * n, d = ((y + 1) % n) * n; for (var x = 0; x < n; x++) o[a + x] = 4 * p[a + x] - p[u + x] - p[d + x] - p[a + (x + 1) % n] - p[a + (x + n - 1) % n]; } return o; }
  function nrm(r) { var s = 0; for (var i = 0; i < r.length; i++) s += r[i] * r[i]; return Math.sqrt(s); }
  function smooth(y, s, n, tmp) { mul(y, n, tmp); for (var i = 0; i < y.length; i++) y[i] += 0.8 * (s[i] - tmp[i]) / 4; }
  function vcycle(s, n) {
    var y = new Float64Array(n * n), tmp = new Float64Array(n * n), i, x, k; if (n <= 4) { for (i = 0; i < 40; i++) smooth(y, s, n, tmp); return y; }
    smooth(y, s, n, tmp); smooth(y, s, n, tmp); mul(y, n, tmp); var m = n / 2, C = new Float64Array(m * m), r = tmp; for (i = 0; i < r.length; i++) r[i] = s[i] - r[i];
    function at(a, b) { return r[((b + n) % n) * n + (a + n) % n]; }
    for (k = 0; k < m; k++) for (x = 0; x < m; x++) { var X = 2 * x, Y = 2 * k; C[k * m + x] = at(X, Y) + 0.5 * (at(X + 1, Y) + at(X - 1, Y) + at(X, Y + 1) + at(X, Y - 1)) + 0.25 * (at(X + 1, Y + 1) + at(X - 1, Y + 1) + at(X + 1, Y - 1) + at(X - 1, Y - 1)); }
    var z = vcycle(C, m); for (k = 0; k < n; k++) for (x = 0; x < n; x++) { var a = x >> 1, b = k >> 1, a2 = (a + (x & 1)) % m, b2 = (b + (k & 1)) % m; y[k * n + x] += 0.25 * (z[b * m + a] + z[b * m + a2] + z[b2 * m + a] + z[b2 * m + a2]); }
    smooth(y, s, n, tmp); smooth(y, s, n, tmp); return y;
  }
  function start() {
    n = +sel.value; run = false; bP.textContent = "Play"; W = 0; src = new Float64Array(n * n); src[Math.floor(n / 4) * n + Math.floor(n / 4)] = 1; src[Math.min(n - 1, Math.floor(sink[1] * n)) * n + Math.min(n - 1, Math.floor(sink[0] * n))] -= 1; var r0 = nrm(src) || 1;
    K = NAME.map(function (_, k) { return { y: new Float64Array(n * n), h: [[0, 1]], w: 0, k: k, r: src.slice(), p: src.slice(), rr: r0 * r0, r0: r0, q: new Float64Array(n * n) }; }); draw();
  }
  // one step of a method, and how many passes over all the wires it costs
  function one(S) { var i, a, b;
    if (S.k === 0) { smooth(S.y, src, n, S.q); S.w += 1; mul(S.y, n, S.q); for (i = 0; i < S.r.length; i++) S.r[i] = src[i] - S.q[i]; }
    else if (S.k === 1) { mul(S.p, n, S.q); a = 0; for (i = 0; i < S.p.length; i++) a += S.p[i] * S.q[i]; a = S.rr / a; b = 0; for (i = 0; i < S.p.length; i++) { S.y[i] += a * S.p[i]; S.r[i] -= a * S.q[i]; b += S.r[i] * S.r[i]; } for (i = 0; i < S.p.length; i++) S.p[i] = S.r[i] + b / S.rr * S.p[i]; S.rr = b; S.w += 1; }
    else { var z = vcycle(S.r, n); for (i = 0; i < z.length; i++) S.y[i] += z[i]; mul(S.y, n, S.q); for (i = 0; i < z.length; i++) S.r[i] = src[i] - S.q[i]; S.w += 8; }
    S.h.push([S.w, nrm(S.r) / S.r0]); S.done = S.h[S.h.length - 1][1] < TOL; }
  function over() { return K.every(function (S) { return S.done; }) || W >= 600; }
  var R = el("div", { "class": "sv-row" }, c.stage), cv = NAME.map(function (t, k) { var d = el("div", { "class": "sv-p" }, R); el("div", { "class": "cx-h", text: t }, d); var q = el("canvas", { "class": "sv-c", "aria-label": t + ": the potentials so far. Click to move the point where the current leaves" }, d); q.addEventListener("click", function (e) { var b = q.getBoundingClientRect(); sink = [Math.max(0, Math.min(0.999, (e.clientX - b.left) / b.width)), Math.max(0, Math.min(0.999, (e.clientY - b.top) / b.height))]; start(); }); return q; }), Z = el("div", { "class": "sv-z" }, c.stage);
  function paint(q, S) { q.width = q.height = n; var g = q.getContext("2d"), im = g.createImageData(n, n), m = 0, i, a = 0; for (i = 0; i < S.y.length; i++) m += S.y[i]; m /= S.y.length; a = 0.55 + 0.05 * Math.log2(n / 32);
    for (i = 0; i < S.y.length; i++) { var v = Math.max(-1, Math.min(1, (S.y[i] - m) / a)), e = Math.pow(Math.abs(v), 0.6), C = v >= 0 ? [179, 38, 30] : [29, 95, 168]; for (var j = 0; j < 3; j++) im.data[4 * i + j] = 255 + (C[j] - 255) * e; im.data[4 * i + 3] = 255; } g.putImageData(im, 0, 0); }
  function draw() {
    K.forEach(function (S, k) { paint(cv[k], S); }); Z.innerHTML = ""; var nar = c.stage.clientWidth > 0 && c.stage.clientWidth < 560, PW = nar ? 270 : 540, s = svgRoot(Z, nar ? 360 : 790, nar ? 272 : 220), xm = Math.max(60, Math.ceil(W / 60) * 60), X = function (v) { return 74 + PW * Math.min(1, v / xm); }, Y = function (v) { return 24 + 26 * Math.min(6.2, -Math.log10(v)); };
    txt(s, nar ? 0 : 74, 12, nar ? "How far the current law is from holding" : "How far the current law still is from holding, as a share of the start", { anchor: "start", size: 12.5 }); for (var k = 0; k <= 6; k++) { sv("line", { x1: 74, y1: 24 + 26 * k, x2: 74 + PW, y2: 24 + 26 * k, stroke: k === 6 ? "#9fb0c3" : "#e3e8ee" }, s); txt(s, 66, 28 + 26 * k, k ? "1/" + ["", "10", "100", "1,000", "10,000", "100,000", "1,000,000"][k] : "1", { anchor: "end", size: 11, col: MUTE, w: "500" }); }
    for (k = 0; k <= 4; k++) txt(s, X(xm * k / 4), 202, String(Math.round(xm * k / 4)), { size: 11, col: MUTE, w: "500" }); txt(s, 74 + PW / 2, 218, "passes over all the wires", { size: 12, col: MUTE, w: "500" });
    var used = []; K.forEach(function (S) { var d = "M" + S.h.map(function (q) { return X(q[0]).toFixed(1) + "," + Y(Math.max(q[1], 1e-7)).toFixed(1); }).join("L"), z = S.h[S.h.length - 1], y = Y(Math.max(z[1], 1e-7)) + 4; sv("path", { d: d, fill: "none", stroke: COL[S.k], "stroke-width": 2.4 }, s); if (nar) { txt(s, 74, 236 + 16 * S.k, NAME[S.k] + (S.done ? ", done in " + S.w : ""), { anchor: "start", size: 12, col: COL[S.k] }); return; } while (used.some(function (u) { return Math.abs(u - y) < 15; })) y += y > 100 ? -15 : 15; used.push(y); txt(s, 622, y, NAME[S.k] + (S.done ? ": " + S.w : ""), { anchor: "start", size: 12, col: COL[S.k] }); });
    c.status.innerHTML = W === 0 ? "One unit of current enters the grid at the upper left and leaves where the blue point will form. Press Play: all three methods run side by side, at equal work." : "After " + W + " passes over the " + (2 * n * n).toLocaleString("en-US") + " wires: " + K.map(function (S) { var z = S.h[S.h.length - 1][1]; return NAME[S.k].toLowerCase() + (S.done ? " finished in " + S.w : " has " + (z > 0.1 ? "hardly begun" : "come down " + Math.round(1 / z).toLocaleString("en-US") + "-fold")); }).join("; ") + "." + (over() ? " <b>Done.</b>" : "") + " Click a picture to move the point where the current leaves.";
  }
  function tick() { if (!run) return; if (c.root.offsetParent) { W += n > 128 ? 2 : 1; K.forEach(function (S) { while (!S.done && S.w + (S.k === 2 ? 8 : 1) <= W) one(S); }); draw(); } if (over()) { run = false; bP.textContent = "Play"; } else requestAnimationFrame(tick); }
  start();
};

/* ---------- 14. a proof in Lean, one line at a time: the states are Lean's own, recorded when the file was compiled ---------- */
BUILD.proof = function (c) {
  var P = c.data.proofs, p = P[0], n = 0, sel = el("select", { "aria-label": "Proof" }, c.controls); P.forEach(function (q, i) { el("option", { value: i, text: q.t }, sel); });
  sel.addEventListener("change", function () { p = P[+sel.value]; n = 0; draw(); });
  var bN = btn(c.controls, "Next line", function () { if (n < p.steps.length) { n++; draw(); } }), bB = btn(c.controls, "Line before", function () { if (n) { n--; draw(); } }); btn(c.controls, "Start again", function () { n = 0; draw(); });
  var W = el("div", { "class": "pf" }, c.stage), A = el("div", { "class": "pf-a" }, W), B = el("div", { "class": "pf-b" }, W);
  // one goal: the lines of what is known, then what is to be shown
  function parse(t) { return t.split("\n\n").filter(Boolean).map(function (g) { var known = [], goal = "", on = false; g.split("\n").forEach(function (l) { if (l.indexOf("\u22a2") === 0) { on = true; goal = l.slice(1).trim(); } else if (on) goal += " " + l.trim(); else if (/^case /.test(l)) return; else if (/^\s/.test(l) && known.length) known[known.length - 1] += " " + l.trim(); else known.push(l); }); return { k: known, g: goal }; }); }
  function draw() {
    A.innerHTML = ""; B.innerHTML = ""; bB.disabled = !n; bN.disabled = n === p.steps.length;
    el("div", { "class": "cx-h", text: "The claim, and its proof" }, A); el("pre", { "class": "ln pf-h", text: p.head }, A);
    p.steps.forEach(function (t, i) { var b = el("button", { type: "button", "class": "pf-l" + (i < n - 1 ? " past" : i === n - 1 ? " on" : ""), text: t, "aria-current": i === n - 1 ? "step" : "false" }, A); b.addEventListener("click", function () { n = i + 1; draw(); }); });
    var now = parse(p.states[n]), was = n ? parse(p.states[n - 1]) : [], old = {}; was.forEach(function (g) { g.k.forEach(function (l) { old[l] = 1; }); }); var end = n === p.steps.length, last = was.length ? was[was.length - 1].g : "";
    if (!now.length) { el("div", { "class": "cx-h", text: "What is left to show" }, B); el("p", { "class": "pf-done", text: "Nothing. The proof is accepted." }, B); }
    now.forEach(function (g, i) {
      if (g.k.length) { el("div", { "class": "cx-h", text: "What is known" }, B); var d = el("div", { "class": "pf-k" }, B); g.k.forEach(function (l) { el("div", { "class": n && !old[l] ? "new" : "", text: l }, d); }); }
      el("div", { "class": "cx-h", text: now.length > 1 ? "To show, " + (i + 1) + " of " + now.length : "What is left to show" }, B); el("div", { "class": "pf-g" + (g.g !== last && n ? " new" : "") + (end && !p.ok ? " bad" : ""), text: g.g }, B); });
    c.status.innerHTML = "<b>" + (n ? "Line " + n + " of " + p.steps.length : "Before the first line") + ".</b> <span></span>"; c.status.lastChild.textContent = p.why[n];
  }
  draw();
};

/* ---------- 15. what can happen decides what is conserved ---------- */
BUILD.laws = function (c) {
  var SP = ["p", "n", "e⁻", "νₑ", "μ⁻", "ν_μ", "π⁻", "π⁰", "γ"], H = { "ν_μ": "ν<sub>μ</sub>" }, name = function (s) { return H[s] || s; };
  // each reaction: how it is written, its column (a particle made is +1, used up −1, an antiparticle counts as minus its particle)
  var RX = [
    ["seen", "n → p + e⁻ + ν̄ₑ", [1, -1, 1, -1, 0, 0, 0, 0, 0]], ["seen", "μ⁻ → e⁻ + ν̄ₑ + ν<sub>μ</sub>", [0, 0, 1, -1, -1, 1, 0, 0, 0]], ["seen", "π⁻ → μ⁻ + ν̄<sub>μ</sub>", [0, 0, 0, 0, 1, -1, -1, 0, 0]],
    ["seen", "π⁻ + p → π⁰ + n", [-1, 1, 0, 0, 0, 0, -1, 1, 0]], ["seen", "π⁰ → γ + γ", [0, 0, 0, 0, 0, 0, 0, -1, 2]], ["seen", "e⁻ + e⁺ → γ + γ", [0, 0, 0, 0, 0, 0, 0, 0, 2]],
    ["seen, in flight", "νₑ → ν<sub>μ</sub>", [0, 0, 0, -1, 0, 1, 0, 0, 0]],
    ["looked for, not seen", "μ⁻ → e⁻ + γ", [0, 0, 1, 0, -1, 0, 0, 0, 1]], ["looked for, not seen", "n + n → p + p + e⁻ + e⁻", [2, -2, 2, 0, 0, 0, 0, 0, 0]], ["looked for, not seen", "p → e⁺ + π⁰", [-1, 0, -1, 0, 0, 0, 0, 1, 0]]
  ];
  var KNOWN = [["electric charge", [1, 0, -1, 0, -1, 0, -1, 0, 0]], ["baryon number", [1, 1, 0, 0, 0, 0, 0, 0, 0]], ["electron number", [0, 0, 1, 1, 0, 0, 0, 0, 0]], ["muon number", [0, 0, 0, 0, 1, 1, 0, 0, 0]],
    ["lepton number", [0, 0, 1, 1, 1, 1, 0, 0, 0]], ["baryon − lepton", [1, 1, -1, -1, -1, -1, 0, 0, 0]], ["baryon − electron number", [1, 1, -1, -1, 0, 0, 0, 0, 0]]];
  var on = RX.map(function (r, i) { return i < 6; }), W = el("div", { "class": "lw" }, c.stage), L = el("div", { "class": "lw-l" }, W), R = el("div", { "class": "lw-r" }, W), last = -1;
  btn(c.controls, "The six of the text", function () { on = RX.map(function (r, i) { return i < 6; }); last = -1; draw(); });
  btn(c.controls, "None", function () { on = RX.map(function () { return false; }); last = -1; draw(); });
  btn(c.controls, "All", function () { on = RX.map(function () { return true; }); last = -1; draw(); });
  var bx = [], grp = null;
  RX.forEach(function (r, i) {
    if (r[0] !== grp) { grp = r[0]; el("div", { "class": "lw-h", text: grp }, L); }
    var lb = el("label", { "class": "lw-c" }, L), b = el("input", { type: "checkbox" }, lb); el("span", { html: r[1] }, lb);
    b.addEventListener("change", function () { on[i] = b.checked; last = i; draw(); }); bx.push(b);
  });
  function reduce(M, n) { // reduced row echelon form of small matrices of small numbers
    M = M.map(function (r) { return r.slice(); }); var p = [], r = 0;
    for (var j = 0; j < n && r < M.length; j++) { var k = r; while (k < M.length && Math.abs(M[k][j]) < 1e-9) k++; if (k === M.length) continue; var t = M[k]; M[k] = M[r]; M[r] = t; var v = M[r][j]; M[r] = M[r].map(function (x) { return x / v; });
      for (k = 0; k < M.length; k++) if (k !== r && Math.abs(M[k][j]) > 1e-9) { var f = M[k][j]; M[k] = M[k].map(function (x, q) { return x - f * M[r][q]; }); } p.push(j); r++; }
    return { M: M, p: p };
  }
  function kills(y, C) { return C.every(function (q) { return !q.reduce(function (s, x, i) { return s + x * y[i]; }, 0); }); }
  function find() {
    var C = RX.filter(function (r, i) { return on[i]; }).map(function (r) { return r[2]; }), E = reduce(C, 9), dim = 9 - E.p.length, out = [];
    function add(nm, y) { var t = out.map(function (o) { return o[1]; }).concat([y]); if (out.length < dim && kills(y, C) && reduce(t, 9).p.length === t.length) out.push([nm, y]); }
    KNOWN.forEach(function (k) { add(k[0], k[1]); });
    for (var j = 0; j < 9; j++) if (E.p.indexOf(j) < 0) { var y = SP.map(function (s, i) { return i === j ? 1 : 0; }); E.p.forEach(function (q, r) { y[q] = -E.M[r][j]; });
      for (var m = 1; m < 13; m++) if (y.every(function (x) { return Math.abs(x * m - Math.round(x * m)) < 1e-6; })) break; y = y.map(function (x) { return Math.round(x * m) + 0; });
      add(y.filter(Boolean).length === 1 ? "the number of " + name(SP[j]) : "a number with no name", y); }
    return { rank: E.p.length, dim: dim, out: out, C: C };
  }
  function draw() {
    bx.forEach(function (b, i) { b.checked = on[i]; }); var F = find(); R.innerHTML = "";
    el("div", { "class": "lw-h", text: "What none of them changes" }, R);
    var wrap = el("div", { "class": "lw-t" }, R), t = el("table", { "class": "nc-mat" }, wrap), hr = el("tr", {}, t); el("th", {}, hr); SP.forEach(function (s) { el("th", { html: name(s) }, hr); });
    F.out.forEach(function (o) { var tr = el("tr", {}, t); el("th", { "class": "lw-n", html: o[0] }, tr); o[1].forEach(function (v) { el("td", { "class": v > 0 ? "p" : v < 0 ? "m" : "z", text: v < 0 ? "−" + -v : String(v) }, tr); }); });
    var msg = "9 kinds of particle, minus rank " + F.rank + ", leaves <b>" + F.dim + " conserved number" + (F.dim === 1 ? "" : "s") + "</b>. ";
    var has = F.out.map(function (o) { return o[0]; });
    if (!F.C.length) msg += "When nothing happens, the number of each kind is conserved.";
    else if (last >= 0 && !on[last]) msg += "With one reaction fewer, the count can only go up or stay the same.";
    else if (last === 6) msg += "Neutrinos that change family leave only the sum of the electron and muon numbers.";
    else if (last === 7) msg += "This decay would leave only the sum of the electron and muon numbers.";
    else if (last === 8) msg += "It makes two electrons and no antineutrino, so electron number is lost.";
    else if (last === 9) msg += "A proton that decays loses one unit of baryon number and one of lepton number together, so their difference can survive.";
    else if (F.dim === 1 && has[0] === "electric charge") msg += "Electric charge is left alone by all of them.";
    c.status.innerHTML = msg;
  }
  draw();
};

/* ---------- 7. the concept map ---------- */
BUILD.concepts = function (c) {
  // One idea at a time: what it says in the middle, the ideas it rests on at the left, the ideas that rest on it at the right, each split into
  // direct and indirect. Under them, every idea of the book by part and chapter, colored by where it stands to the one in the middle.
  var D = c.data, C = D.concepts, S = D.sections, N = C.length;
  var next = C.map(function () { return []; }); C.forEach(function (x, i) { x.pre.forEach(function (p) { next[p].push(i); }); });
  // names and statements are written in the page itself, so their mathematics is typeset with the rest
  var src = document.querySelector(".cx-src"), li = src ? src.querySelectorAll(":scope > ol > li") : [];
  C.forEach(function (x, i) { x.h = x.n; x.s = ""; if (!li[i]) return; var ps = li[i].querySelectorAll("p"), b = ps[0] && ps[0].querySelector("strong"); if (b) x.h = b.innerHTML; if (ps[1]) x.s = ps[1].innerHTML; });
  if (src) src.classList.add("cx-read");
  var cur = Math.max(0, C.map(function (x) { return x.n; }).indexOf("D\u00b2 = 0")), openL = false, openR = false;
  var search = el("input", { type: "search", placeholder: "Find an idea", "aria-label": "Find an idea", "class": "cx-find" }, c.controls);
  var bp = btn(c.controls, "\u25C0", function () { pick((cur + N - 1) % N); }), bn = btn(c.controls, "\u25B6", function () { pick((cur + 1) % N); });
  bp.title = "The idea before this one, in the order of the book"; bn.title = "The idea after this one, in the order of the book"; bp.setAttribute("aria-label", bp.title); bn.setAttribute("aria-label", bn.title);
  var three = el("div", { "class": "cx-three" }, c.stage), wires = sv("svg", { "class": "cx-wires", "aria-hidden": "true" }, three);
  var L = el("div", { "class": "cx-side cx-l" }, three), M = el("div", { "class": "cx-me" }, three), R = el("div", { "class": "cx-side cx-r" }, three);
  var key = el("div", { "class": "cx-key" }, c.stage), all = el("div", { "class": "cx-all" }, c.stage), pop = el("div", { "class": "cx-pop", role: "tooltip", hidden: "" }, document.body);
  // steps along direct links, and the idea each was reached through
  function reach(i, nb) { var d = {}, via = {}, q = [i]; d[i] = 0; while (q.length) { var u = q.shift(); nb(u).forEach(function (v) { if (d[v] === undefined) { d[v] = d[u] + 1; via[v] = u; q.push(v); } }); } delete d[i]; return { d: d, via: via }; }
  function up(i) { return C[i].pre; } function down(i) { return next[i]; }
  function b(i, cls) { return '<button type="button" class="cx-b ' + cls + '" data-i="' + i + '">' + C[i].h + "</button>"; }
  function a(id, t) { return '<a href="#' + id + '">' + t + "</a>"; }
  function side(box, rr, title, none, cls, isOpen) {
    var byStep = {}, tot = 0; Object.keys(rr.d).forEach(function (k) { var n = rr.d[k]; (byStep[n] = byStep[n] || []).push(+k); tot++; });
    var one = (byStep[1] || []).sort(function (x, y) { return x - y; }), rest = tot - one.length;
    var h = '<div class="cx-t">' + title + "</div>";
    if (!one.length) { box.innerHTML = h + '<p class="cx-none">' + none + "</p>"; return; }
    h += '<div class="cx-h">Directly</div>' + one.map(function (i) { return b(i, cls + " cx-1"); }).join("");
    if (rest) {
      h += '<div class="cx-h">Through ' + (one.length > 1 ? "those" : "that one") + "</div>";
      var shown = 0, cut = !isOpen && rest > 14, ks = Object.keys(byStep).map(Number).filter(function (n) { return n > 1; }).sort(function (x, y) { return x - y; });
      ks.forEach(function (n) { if (cut && shown >= 9) return; var v = byStep[n].sort(function (x, y) { return x - y; }); if (cut) v = v.slice(0, 12 - shown); shown += v.length;
        h += '<div class="cx-step"><span class="cx-n">' + n + " steps</span>" + v.map(function (i) { return b(i, cls + " cx-2"); }).join("") + "</div>"; });
      if (cut) h += '<button type="button" class="cx-more">Show the other ' + (rest - shown) + "</button>";
      else if (rest > 14) h += '<button type="button" class="cx-more">Show fewer</button>';
    }
    box.innerHTML = h;
  }
  function row(t, h) { return h ? '<div class="cx-row"><span class="cx-rt">' + t + "</span><div>" + h + "</div></div>" : ""; }
  // chapter numbers in order, with consecutive ones joined: 1, 2, 3, 5 reads 1\u20133, 5
  function runs(v) { var o = []; v.forEach(function (k) { var r = o[o.length - 1]; if (r && k === r[1] + 1) r[1] = k; else o.push([k, k]); }); return o.map(function (r) { return r[0] === r[1] ? r[0] : r[0] + "\u2013" + r[1]; }).join(", "); }
  function figAt(n) { var t = null; [].some.call(document.querySelectorAll("p.cap"), function (p) { if (new RegExp("^\\s*Figure\\s+" + n + "\\.").test(p.textContent)) { t = p.previousElementSibling; return true; } }); return t; }
  function middle() {
    var x = C[cur], s = S[x.i], h = '<h4 class="cx-name">' + (/^[a-z]/.test(x.h) ? x.h.charAt(0).toUpperCase() + x.h.slice(1) : x.h) + '</h4><p class="cx-say">' + x.s + "</p>";
    h += row("Introduced in", a(x.i, s ? s.t : x.i) + ", Chapter " + x.ic);
    if (x.as && x.as.length) h += row("Assumes", assumeChips(x.as));
    h += row("Seen in", D.figs.filter(function (f) { return f.c.indexOf(cur) >= 0; }).map(function (f) { return '<button type="button" class="cx-go" data-fig="' + f.n + '">Figure ' + f.n + ". " + f.t + "</button>"; }).join("<br>"));
    h += row("Try it", D.demos.filter(function (f) { return f.c.indexOf(cur) >= 0; }).map(function (f) { var e = document.querySelector('.nle-card[data-card="' + f.k + '"]'); return e ? '<button type="button" class="cx-go" data-demo="' + f.k + '">' + (e.getAttribute("data-title") || "").replace(/^Live:\s*/, "").replace(/^./, function (q) { return q.toUpperCase(); }) + "</button>" : ""; }).join("<br>"));
    h += row("Dates", x.tl.map(function (e) { return '<button type="button" class="cx-go" data-tl="' + e[0] + '"><b>' + e[1] + "</b> " + escH(e[2]) + "</button>"; }).join("<br>"));
    var by = {}; x.u.forEach(function (id) { var q = S[id]; if (q) (by[q.c] = by[q.c] || []).push(id); });
    var ch = Object.keys(by).map(Number).sort(function (p, q) { return p - q; }), n = ch.reduce(function (t, k) { return t + by[k].length; }, 0);
    if (n) h += row("Used in", '<details class="cx-used"><summary>' + n + " other section" + (n > 1 ? "s" : "") + ", in Chapter" + (ch.length > 1 ? "s " : " ") + runs(ch) + "</summary><ul>" + ch.map(function (k) { return "<li><b>Chapter " + k + ".</b> " + by[k].map(function (id) { return a(id, S[id].t); }).join(", ") + "</li>"; }).join("") + "</ul></details>");
    M.innerHTML = h;
  }
  var rl, rr;
  function paint() {
    rl = reach(cur, up); rr = reach(cur, down); middle();
    side(L, rl, "Rests on", "Nothing earlier. This is where the book starts.", "p", openL);
    side(R, rr, "Leads to", "No later idea in this list rests on it.", "s", openR);
    var np = Object.keys(rl.d).length, ns = Object.keys(rr.d).length;
    c.status.innerHTML = "<b>" + C[cur].h + "</b> rests on " + np + " idea" + (np === 1 ? "" : "s") + ", " + C[cur].pre.length + " of them directly. " + (ns ? ns + " idea" + (ns === 1 ? " rests" : "s rest") + " on it, " + next[cur].length + " of them directly." : "No other idea in the list rests on it.");
    [].forEach.call(all.querySelectorAll(".cx-b"), function (e) { var i = +e.getAttribute("data-i"), p = rl.d[i], q = rr.d[i];
      e.className = "cx-b " + (i === cur ? "me" : p === 1 ? "p cx-1" : p ? "p cx-2" : q === 1 ? "s cx-1" : q ? "s cx-2" : "o"); if (i === cur) e.setAttribute("aria-current", "true"); else e.removeAttribute("aria-current"); });
    wire(); filter();
  }
  // a line from each direct neighbor to the idea in the middle, where there is room for three columns
  function wire() {
    while (wires.firstChild) wires.removeChild(wires.firstChild);
    var o = three.getBoundingClientRect(), m = M.getBoundingClientRect(); if (!o.width || m.left - o.left < 40) return;
    var W = three.offsetWidth, H = three.offsetHeight; wires.setAttribute("viewBox", "0 0 " + W + " " + H); wires.setAttribute("width", W); wires.setAttribute("height", H);
    var y1 = Math.min(m.top + 26, m.bottom - 8) - o.top;
    [[L, 1, "#7b3fa0"], [R, -1, "#1d5fa8"]].forEach(function (q) { [].forEach.call(q[0].querySelectorAll(".cx-1"), function (e) { var r = e.getBoundingClientRect(), x0 = (q[1] > 0 ? r.right : r.left) - o.left, y0 = (r.top + r.bottom) / 2 - o.top, x1 = (q[1] > 0 ? m.left : m.right) - o.left, xm = (x0 + x1) / 2;
      sv("path", { d: "M" + x0 + " " + y0 + "C" + xm + " " + y0 + " " + xm + " " + y1 + " " + x1 + " " + y1, fill: "none", stroke: q[2], "stroke-width": 1.4, opacity: 0.55 }, wires); }); });
  }
  if (window.ResizeObserver) new ResizeObserver(wire).observe(three); else window.addEventListener("resize", wire);
  function plain(t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function filter() {
    var q = plain(search.value.trim()), n = 0;
    [].forEach.call(all.querySelectorAll(".cx-b"), function (e) { var x = C[+e.getAttribute("data-i")], on = !q || plain(x.n).indexOf(q) >= 0; e.classList.toggle("no", !on); if (on) n++; });
    all.classList.toggle("none", !n);
  }
  search.addEventListener("input", filter);
  search.addEventListener("keydown", function (e) { if (e.key !== "Enter" || !search.value.trim()) return; var f = all.querySelector(".cx-b:not(.no)"); if (f) { var i = +f.getAttribute("data-i"); search.value = ""; pick(i); } });
  function set(i) { if (i !== cur) { openL = openR = false; } cur = i; hide(); paint(); }
  // choosing an idea is a move, so Back returns to the idea before it
  function pick(i) {
    if (i === cur) { c.root.scrollIntoView({ block: "nearest" }); return; }
    var f = function () { set(i); var m = document.getElementById("nle-meta"), hd = m && m.querySelector(".nm-head"), t = c.root.getBoundingClientRect().top, lim = hd ? hd.getBoundingClientRect().bottom : 0;
      if (m && t < lim) m.scrollTop += t - lim - 10; };
    if (window.__nleJump) window.__nleJump(f); else f();
  }
  window.__nleConceptState = function (x) { if (!x) return { i: cur, l: openL, r: openR }; openL = x.l; openR = x.r; cur = x.i; hide(); paint(); };
  window.__nleConcept = function (i) { var f = function () { if (window.__nleMeta) window.__nleMeta("concepts"); set(i); }; if (window.__nleJump) window.__nleJump(f); else f(); };
  c.root.addEventListener("click", function (e) {
    var t = e.target.closest(".cx-b"); if (t) { pick(+t.getAttribute("data-i")); return; }
    t = e.target.closest(".cx-more"); if (t) { if (L.contains(t)) openL = !openL; else openR = !openR; paint(); return; }
    t = e.target.closest(".cx-go"); if (!t) return;
    if (t.hasAttribute("data-tl")) { if (window.__nleTimeline) window.__nleTimeline(+t.getAttribute("data-tl")); return; }
    var g = t.hasAttribute("data-fig") ? figAt(+t.getAttribute("data-fig")) : document.querySelector('.nle-card[data-card="' + t.getAttribute("data-demo") + '"]'); if (g && window.__nleGo) window.__nleGo(g);
  });
  // resting the pointer on an idea shows what it says, and the way to it
  var tm = 0; function hide() { clearTimeout(tm); pop.hidden = true; }
  function show(e) {
    var i = +e.getAttribute("data-i"), rrr = rl.d[i] ? rl : rr.d[i] ? rr : null, way = []; if (i === cur) return;
    if (rrr && rrr.d[i] > 1) { for (var u = rrr.via[i]; u !== cur; u = rrr.via[u]) way.push(C[u].h); if (rrr === rl) way.reverse(); }
    pop.innerHTML = '<div class="cx-pn">' + C[i].h + "</div><div>" + C[i].s + "</div>" + (way.length ? '<div class="cx-pw">' + (rrr === rl ? C[cur].h + " rests on it through " : "It rests on " + C[cur].h + " through ") + way.join(", then ") + "</div>" : "");
    pop.hidden = false; var r = e.getBoundingClientRect(), vw = document.documentElement.clientWidth, w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = Math.max(8, Math.min(vw - w - 8, r.left)) + "px"; pop.style.top = (r.bottom + h + 10 > window.innerHeight ? Math.max(8, r.top - h - 6) : r.bottom + 6) + "px";
  }
  c.root.addEventListener("mouseover", function (e) { var t = e.target.closest(".cx-b"); clearTimeout(tm); if (!t) { pop.hidden = true; return; } tm = setTimeout(function () { if (t.isConnected) show(t); }, 220); });
  c.root.addEventListener("mouseleave", hide); window.addEventListener("scroll", hide, { passive: true, capture: true });
  c.root.addEventListener("focusin", function (e) { var t = e.target.closest(".cx-b"); if (t && t.matches(":focus-visible")) show(t); }); c.root.addEventListener("focusout", hide);
  key.innerHTML = '<span class="cx-kt">All ' + N + ' ideas, in the order of the book</span><span class="cx-b p cx-1">it rests on, directly</span><span class="cx-b p cx-2">indirectly</span><span class="cx-b s cx-1">rests on it, directly</span><span class="cx-b s cx-2">indirectly</span>';
  var gs = [], h = ""; C.forEach(function (x, i) { var g = gs[gs.length - 1]; if (!g || g.t !== x.g) gs.push(g = { t: x.g, r: [] }); var r = g.r[g.r.length - 1]; if (!r || r.c !== x.ic) g.r.push(r = { c: x.ic, k: [] }); r.k.push(i); });
  gs.forEach(function (g) { h += '<div class="cx-g"><div class="cx-gt">' + g.t + "</div>" + g.r.map(function (r) { return '<div class="cx-gr"><span class="cx-n">Ch. ' + r.c + "</span><div>" + r.k.map(function (i) { return b(i, "o"); }).join("") + "</div></div>"; }).join("") + "</div>"; });
  all.innerHTML = h + '<p class="cx-none cx-nohit">No idea has that in its name.</p>';
  paint(); document.addEventListener("nle-meta", function (e) { if (e.detail.open && e.detail.view === "concepts") wire(); else hide(); });
};

/* ---------- assumptions: the line under each section title ---------- */
var ASSUME = { rule: ["∂∂ = 0", "#1f2933"], empty: ["∅", "#5f6b7a"], whole: ["whole numbers", "#8a5a00"],
  order: ["order", "#2f7d4f"], parity: ["parity", "#0f7c86"], grading: ["grading", "#1d5fa8"], complex: ["cell complex", "#7b3fa0"],
  manifold: ["manifold", "#b3261e"], sizes: ["sizes", "#b86200"], group: ["group", "#a0306e"], smooth: ["smoothness", "#4b5bb5"],
  signature: ["signature", "#795548"], dynamics: ["dynamics", "#d84315"], quantum: ["quantum", "#455a64"] };
var IMPLIES = { rule: [], empty: ["rule"], whole: ["rule"], order: ["rule"], parity: ["rule"], grading: ["order", "parity"],
  complex: ["grading"], manifold: ["complex"], sizes: [], group: [], smooth: [], signature: [], dynamics: [], quantum: [] };
function assumeClosure(keys) { var out = {}, st = keys.slice(); while (st.length) { var k = st.pop(); if (out[k] || !IMPLIES[k]) continue; out[k] = 1; st = st.concat(IMPLIES[k]); }
  return Object.keys(ASSUME).filter(function (k) { return out[k]; }); }
function assumeChips(keys, plain) {
  // with the "list every assumption" setting, each pill stands alone and everything it includes is listed beside it
  if (!plain && window.__nleFlat) { keys = assumeClosure(keys); plain = true; }
  // a pill that another pill already includes is left out: ∅ includes ∂∂ = 0, so ∂∂ = 0 is not shown beside it
  if (!plain) keys = keys.filter(function (k) { return !keys.some(function (j) { return j !== k && assumeClosure([j]).indexOf(k) >= 0; }); });
  return keys.map(function (k) { var a = ASSUME[k] || [k, MUTE], inc = plain ? [] : assumeClosure([k]).filter(function (x) { return x !== k; });
    var nm = function (x) { return (ASSUME[x] || [x])[0]; }, says = inc.length ? ", which includes " + inc.map(nm).join(", ") : "";
    return '<a class="as-chip' + (inc.length ? " inc" : "") + '" href="#assumptions" data-k="' + k + '"' + (inc.length ? ' data-inc="' + inc.join(" ") + '"' : "") +
      ' aria-label="' + a[0] + says + '" style="--c:' + a[1] + '">' + a[0] + (inc.length ? '<span class="as-car" aria-hidden="true">&#9662;</span>' : "") + "</a>"; }).join(" ");
}
/* a pill that includes other assumptions shows them on hover, or when its arrow is tapped */
(function () {
  var pop = null, tmr = 0;
  function make() { pop = el("div", { "class": "as-pop", role: "tooltip", hidden: "" }, document.body);
    pop.addEventListener("mouseenter", function () { clearTimeout(tmr); }); pop.addEventListener("mouseleave", hide); }
  function show(a) {
    if (!pop) make(); clearTimeout(tmr);
    var k = a.getAttribute("data-k"), inc = (a.getAttribute("data-inc") || "").split(" ").filter(Boolean); if (!inc.length) return;
    pop.innerHTML = '<div class="as-pop-h">' + (ASSUME[k] || [k])[0] + " includes</div>" + '<div class="as-pop-c">' + assumeChips(inc, true) + "</div>";
    pop.hidden = false; pop._a = a;
    var r = a.getBoundingClientRect(), w = pop.offsetWidth, vw = document.documentElement.clientWidth;
    pop.style.left = Math.max(8, Math.min(vw - w - 8, r.right - w)) + "px"; pop.style.top = (r.bottom + 6) + "px";
  }
  function hide() { clearTimeout(tmr); tmr = setTimeout(function () { if (pop) { pop.hidden = true; pop._a = null; } }, 160); }
  document.addEventListener("mouseover", function (e) { var a = e.target.closest && e.target.closest("a.as-chip.inc"); if (a && !(pop && pop.contains(a))) show(a); });
  document.addEventListener("mouseout", function (e) { var a = e.target.closest && e.target.closest("a.as-chip.inc"); if (a && !(e.relatedTarget && a.contains(e.relatedTarget))) hide(); });
  document.addEventListener("focusin", function (e) { var a = e.target.closest && e.target.closest("a.as-chip.inc"); if (a) show(a); });
  document.addEventListener("focusout", function (e) { if (e.target.closest && e.target.closest("a.as-chip.inc")) hide(); });
  document.addEventListener("click", function (e) { var c = e.target.closest && e.target.closest("a.as-chip.inc .as-car"); if (!c) return;
    e.preventDefault(); e.stopPropagation(); var a = c.parentNode; if (pop && !pop.hidden && pop._a === a) { pop.hidden = true; pop._a = null; } else show(a); }, true);
  window.addEventListener("scroll", function () { if (pop && !pop.hidden) { pop.hidden = true; pop._a = null; } }, { passive: true, capture: true });
})();
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a.as-chip[data-k]");
  if (a && window.__nleBlast) setTimeout(function () { window.__nleBlast([a.getAttribute("data-k")]); }, 0);
});
function assumesInit() {
  document.querySelectorAll("span.assumes").forEach(function (sp) {
    if (sp._i) return; sp._i = 1;
    var keys = (sp.getAttribute("data-a") || "").split(/\s+/).filter(Boolean), p = sp.parentNode;
    var h = p; while (h && h.previousElementSibling && !/^H[1-3]$/.test(h.tagName)) h = h.previousElementSibling;
    if (h && /^H[1-3]$/.test(h.tagName)) h.setAttribute("data-as", keys.join(" "));
    var box = el("span", { "class": "as-line", "aria-label": "Assumes", "data-keys": keys.join(" "), html: assumeChips(keys) });
    // the pills sit in the heading's own line, before its listen button; the paragraph that held them stays, empty and hidden, so block counts do not shift
    if (h && /^H[23]$/.test(h.tagName)) { sp.remove();
      var sb = h.querySelector(":scope > button.say"), au = sb && sb.nextElementSibling && sb.nextElementSibling.tagName === "AUDIO" ? sb.nextElementSibling : null;
      var end = el("span", { "class": "h-end" }); h.insertBefore(end, sb || null); end.appendChild(box); if (sb) end.appendChild(sb); if (au) end.appendChild(au);
      if (p && p.tagName === "P") p.classList.add("as-p", "as-gone"); }
    else if (p && p.tagName === "P") { p.classList.add("as-p"); p.replaceChild(box, sp); } else sp.replaceWith(box);
  });
}

/* ---------- what falls when an assumption goes ---------- */
BUILD.blast = function (c) {
  // A Venn diagram of kinds of world. A point of the diagram is a kind of world, and the regions around it are the assumptions it meets.
  // Clicking a point picks every world there; shift-click adds another point (a union). The boxes for the empty cell, whole numbers,
  // sizes, a group, smoothness, signature, dynamics and the quantum are independent of the rest, so they are switched on and off and cut every pick (an intersection).
  var D = c.data, A = D.as, S = D.secs, CH = D.chapters;
  var CHAIN = ["rule", "order", "parity", "grading", "complex", "manifold"], IND = ["empty", "whole", "sizes", "group", "smooth", "signature", "dynamics", "quantum"];
  var picks = [], tog = {}, regs = {}, NS = "http://www.w3.org/2000/svg", lastK = null;   // lastK: the region or box clicked last; the sections that hold take its color
  var lab = {}; A.forEach(function (a) { lab[a.k] = a; });
  var venn = el("div", { "class": "bl-venn" }, c.controls);
  var vs = sv("svg", { viewBox: "0 0 900 256", width: "100%", role: "group", "aria-label": "Kinds of world, and the assumptions they meet" }, venn);
  var defs = sv("defs", {}, vs), bg = sv("rect", { x: 0, y: 0, width: 900, height: 256, fill: "transparent" }, vs);
  var shadeG = sv("g", { "pointer-events": "none" }, vs), shapeG = sv("g", {}, vs), labelG = sv("g", { "pointer-events": "none" }, vs);
  var SH = {
    rule: ["rect", { x: 4, y: 4, width: 600, height: 248, rx: 14 }, 590, 30, "end"],
    empty: ["rect", { x: 14, y: 14, width: 120, height: 34, rx: 8 }, 74, 36],
    whole: ["rect", { x: 14, y: 208, width: 120, height: 34, rx: 8 }, 74, 230],
    order: ["ellipse", { cx: 260, cy: 128, rx: 170, ry: 112 }, 165, 133],
    parity: ["ellipse", { cx: 420, cy: 128, rx: 170, ry: 112 }, 515, 133],
    grading: ["rect", { x: 280, y: 66, width: 120, height: 124, rx: 10 }, 340, 84],
    complex: ["rect", { x: 290, y: 92, width: 100, height: 90, rx: 8 }, 340, 110],
    manifold: ["rect", { x: 300, y: 124, width: 80, height: 50, rx: 6 }, 340, 153],
    sizes: ["rect", { x: 620, y: 34, width: 136, height: 44, rx: 8 }, 688, 61],
    group: ["rect", { x: 620, y: 106, width: 136, height: 44, rx: 8 }, 688, 133],
    smooth: ["rect", { x: 620, y: 178, width: 136, height: 44, rx: 8 }, 688, 205],
    signature: ["rect", { x: 762, y: 34, width: 134, height: 44, rx: 8 }, 829, 61],
    dynamics: ["rect", { x: 762, y: 106, width: 134, height: 44, rx: 8 }, 829, 133],
    quantum: ["rect", { x: 762, y: 178, width: 134, height: 44, rx: 8 }, 829, 205]
  };
  function inside(k, x, y) {
    var t = SH[k][0], a = SH[k][1];
    if (t === "ellipse") { var dx = (x - a.cx) / a.rx, dy = (y - a.cy) / a.ry; return dx * dx + dy * dy <= 1; }
    return x >= a.x && x <= a.x + a.width && y >= a.y && y <= a.y + a.height;
  }
  Object.keys(SH).forEach(function (k) {
    var col = ASSUME[k][1], sh = SH[k], at = {}; for (var q in sh[1]) at[q] = sh[1][q];
    at.fill = col; at["fill-opacity"] = 0.04; at.stroke = col; at["stroke-width"] = 1.5;
    var s = sv(sh[0], at, shapeG);
    var cp = sv("clipPath", { id: "blc-" + k }, defs); sv(sh[0], sh[1], cp);
    var t = txt(labelG, sh[2], sh[3], ASSUME[k][0], { col: col, size: 13, anchor: sh[4] || "middle", w: "500" });
    var imp = (lab[k] && lab[k].imp) || [];
    sv("title", { text: ASSUME[k][0] + (imp.length ? ": inside " + imp.map(function (x) { return ASSUME[x][0]; }).join(" and ") : "") }, s);
    regs[k] = { s: s, t: t };
  });
  function pointAt(e) { var pt = vs.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; var m = vs.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
  vs.style.cursor = "pointer";
  vs.addEventListener("click", function (e) {
    var p = pointAt(e);
    var ind = IND.filter(function (k) { return inside(k, p.x, p.y); });
    if (ind.length) { ind.forEach(function (k) { tog[k] = !tog[k]; }); lastK = tog[ind[0]] ? ind[0] : (picks.length ? picks[picks.length - 1][picks[picks.length - 1].length - 1] : null); paint(); return; }
    var chain = CHAIN.filter(function (k) { return inside(k, p.x, p.y); });
    if (!chain.length) { picks = []; tog = {}; lastK = null; paint(); return; }
    var key = chain.join(" ");
    if (e.shiftKey || e.metaKey || e.ctrlKey) {
      var i = picks.map(function (q) { return q.join(" "); }).indexOf(key);
      if (i >= 0) picks.splice(i, 1); else picks.push(chain);
    } else picks = (picks.length === 1 && picks[0].join(" ") === key) ? [] : [chain];
    lastK = chain[chain.length - 1];
    paint();
  });
  window.__nleBlastState = function (x) { if (!x) return { p: picks.slice(), t: Object.assign({}, tog), k: lastK }; picks = x.p.slice(); tog = Object.assign({}, x.t); lastK = x.k; paint(); };
  window.__nleBlast = function (keys) {
    var cl = assumeClosure(keys), chain = CHAIN.filter(function (k) { return cl.indexOf(k) >= 0; });
    picks = chain.length ? [chain] : []; tog = {}; IND.forEach(function (k) { if (cl.indexOf(k) >= 0) tog[k] = true; });
    var own = (keys || []).filter(function (k) { return ASSUME[k]; }); lastK = own.length ? own[own.length - 1] : (chain.length ? chain[chain.length - 1] : null); paint();
  };
  // what every world in the picked set meets: the regions common to all picks, and the switched-on boxes
  function granted() {
    var g = null;
    picks.forEach(function (q) { g = g === null ? q.slice() : g.filter(function (k) { return q.indexOf(k) >= 0; }); });
    g = g || [];
    IND.forEach(function (k) { if (tog[k]) g.push(k); });
    return assumeClosure(g);
  }
  function shade() {
    while (shadeG.firstChild) shadeG.removeChild(shadeG.firstChild);
    picks.forEach(function (q) {
      var host = shadeG;
      q.forEach(function (k) { host = sv("g", { "clip-path": "url(#blc-" + k + ")" }, host); });
      var inner = q[q.length - 1]; sv("rect", { x: 0, y: 0, width: 900, height: 256, fill: ASSUME[inner][1], "fill-opacity": 0.26 }, host);
    });
    Object.keys(regs).forEach(function (k) {
      var o = IND.indexOf(k) >= 0 ? !!tog[k] : picks.some(function (q) { return q[q.length - 1] === k; });
      regs[k].s.setAttribute("stroke-width", o ? 3 : 1.5);
      if (IND.indexOf(k) >= 0) regs[k].s.setAttribute("fill-opacity", o ? 0.26 : 0.04);
      regs[k].t.setAttribute("font-weight", o ? "700" : "500");
    });
  }
  // the section under the pointer: the regions it needs are outlined (solid: named by the section; dashed: coming with them)
  function lit(cl, own) {
    Object.keys(regs).forEach(function (k) { var d = cl.indexOf(k) >= 0, o = own.indexOf(k) >= 0, r = regs[k];
      r.s.setAttribute("stroke-dasharray", d && !o ? "6 3" : "");
      if (d) r.s.setAttribute("stroke-width", o ? 4 : 3); });
    if (!cl.length) shade();
  }
  var byCh = {}; S.forEach(function (s) { (byCh[s.c] = byCh[s.c] || []).push(s); });
  var grid = el("div", { "class": "bl-grid" }, c.stage), boxes = [];
  var RANK = A.map(function (a) { return a.k; });
  CH.forEach(function (ch) {
    var ss = byCh[ch.n]; if (!ss) return;
    var row = el("div", { "class": "bl-row" }, grid);
    el("a", { "class": "bl-ch", href: "#" + ch.id, text: ch.t }, row);
    var cells = el("div", { "class": "bl-cells" }, row);
    ss.forEach(function (s) {
      var a = el("a", { "class": "bl-sq", href: "#" + s.id }, cells);
      a.addEventListener("mouseenter", function () { lit(s.cl, s.as); });
      a.addEventListener("mouseleave", function () { lit([], []); });
      boxes.push({ el: a, s: s });
    });
  });
  function names(ks) { return ks.map(function (k) { return ASSUME[k][0]; }); }
  function list(ks) { var n = names(ks); return n.length < 2 ? n.join("") : n.slice(0, -1).join(", ") + " and " + n[n.length - 1]; }
  function paint() {
    shade();
    var G = granted(), any = picks.length || IND.some(function (k) { return tog[k]; }), held = 0, miss = {};
    boxes.forEach(function (b) {
      var need = b.s.cl.filter(function (k) { return G.indexOf(k) < 0; }), ok = any && !need.length;
      var top = b.s.as.slice().sort(function (x, y) { return RANK.indexOf(y) - RANK.indexOf(x); })[0];
      b.el.classList.toggle("fall", ok); b.el.classList.toggle("out", any && !ok);
      var fillK = lastK && ASSUME[lastK] ? lastK : top; b.el.style.background = ok && fillK ? ASSUME[fillK][1] : "";
      b.el.title = b.s.t + ", Chapter " + b.s.c + (any ? (ok ? ": holds here" : ": also needs " + list(need)) : "");
      if (ok) held++; else if (any) need.forEach(function (k) { miss[k] = (miss[k] || 0) + 1; });
    });
    var msg;
    if (!any) msg = S.length + " sections, from Chapter 3 to Chapter 18. Click a point of the diagram to pick the worlds there: every section that holds for all of them takes the color of what you clicked. Shift-click to add more worlds; click a box on the edge to switch it on or off; click outside to start again.";
    else {
      var m = Object.keys(miss).sort(function (x, y) { return miss[y] - miss[x]; }).slice(0, 4);
      msg = "Every world picked meets " + list(G) + ". <b>" + held + " of " + S.length + " sections</b> hold for all of them. The other " + (S.length - held) + " need more" + (m.length ? ", most often " + m.map(function (k) { return ASSUME[k][0] + " (" + miss[k] + ")"; }).join(", ") : "") + ".";
    }
    c.status.innerHTML = msg;
  }
  paint();
};

/* ---------- holes with no depth ---------- */
var FREE = {
  "hollow triangle": [["∅", "v0", "v1", "v2", "e01", "e12", "e02"], { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, e01: { v0: -1, v1: 1 }, e12: { v1: -1, v2: 1 }, e02: { v0: -1, v2: 1 } }],
  "filled triangle": [["∅", "v0", "v1", "v2", "e01", "e12", "e02", "f"], { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, e01: { v0: -1, v1: 1 }, e12: { v1: -1, v2: 1 }, e02: { v0: -1, v2: 1 }, f: { e01: 1, e12: 1, e02: -1 } }],
  "a star: one cell with four ends": [["∅", "v0", "v1", "v2", "v3", "x"], { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, v3: { "∅": 1 }, x: { v0: -3, v1: 1, v2: 1, v3: 1 } }],
  "a square of two cells": [["∅", "v0", "v1", "v2", "v3", "x", "y"], { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, v3: { "∅": 1 }, x: { v0: -2, v1: 1, v2: 1 }, y: { v3: -2, v1: 1, v2: 1 } }],
  "a pair in its own boundary": [["x", "y"], { x: { x: 1, y: -1 }, y: { x: 1, y: -1 } }],
  "a mixed cell": [["∅", "v0", "v1", "v2", "e01", "e12", "e02", "x"], { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, e01: { v0: -1, v1: 1 }, e12: { v1: -1, v2: 1 }, e02: { v0: -1, v2: 1 }, x: { e01: 1, e12: 1, e02: -1, v0: 1, v1: -1 } }],
  "projective plane, square form": [["∅", "v0", "v1", "e01", "e10", "f"], { v0: { "∅": 1 }, v1: { "∅": 1 }, e01: { v0: -1, v1: 1 }, e10: { v1: -1, v0: 1 }, f: { e01: 2, e10: 2 } }],
  "breaks the rule: a cell that is its own boundary": [["x"], { x: { x: 1 } }],
  "breaks the rule: a square with a loose end": [["∅", "v0", "v1", "v2", "v3", "x", "y"], { v0: { "∅": 1 }, v1: { "∅": 1 }, v2: { "∅": 1 }, v3: { "∅": 1 }, x: { v0: -1, v1: 1, v2: 1 }, y: { v3: -2, v1: 1, v2: 1 }}]
};
function matMul(A, B) { var n = A.length, m = B[0].length, k = B.length, R = []; for (var i = 0; i < n; i++) { R.push([]); for (var j = 0; j < m; j++) { var s = 0; for (var t = 0; t < k; t++) s += A[i][t] * B[t][j]; R[i].push(s); } } return R; }
function transp(A) { return A[0].map(function (_, j) { return A.map(function (r) { return r[j]; }); }); }
function symEig(M) {   // Jacobi, for small symmetric matrices
  var n = M.length, A = M.map(function (r) { return r.slice(); });
  for (var sweep = 0; sweep < 80; sweep++) {
    var off = 0; for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) off += A[i][j] * A[i][j];
    if (off < 1e-18) break;
    for (var p = 0; p < n; p++) for (var q = p + 1; q < n; q++) {
      if (Math.abs(A[p][q]) < 1e-14) continue;
      var th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), cs = 1 / Math.sqrt(t * t + 1), sn = t * cs;
      for (var k = 0; k < n; k++) { var akp = A[k][p], akq = A[k][q]; A[k][p] = cs * akp - sn * akq; A[k][q] = sn * akp + cs * akq; }
      for (var k2 = 0; k2 < n; k2++) { var apk = A[p][k2], aqk = A[q][k2]; A[p][k2] = cs * apk - sn * aqk; A[q][k2] = sn * apk + cs * aqk; }
    }
  }
  return A.map(function (r, i) { return r[i]; }).sort(function (a, b) { return a - b; });
}
function parityOf(D) {
  var n = D.length, col = [];
  for (var s = 0; s < n; s++) {
    if (col[s] !== undefined) continue; col[s] = 1; var st = [s];
    while (st.length) { var i = st.pop();
      for (var j = 0; j < n; j++) { if (!(D[i][j] || D[j][i])) continue; if (j === i) return null;
        if (col[j] === undefined) { col[j] = -col[i]; st.push(j); } else if (col[j] === col[i]) return null; } }
  }
  return col;
}
BUILD.ungraded = function (c) {
  var sel = el("select", {}, c.controls);
  Object.keys(FREE).forEach(function (k) { el("option", { value: k, text: k }, sel); });
  btn(c.controls, "Reset", function () { load(); });
  el("span", { "class": "nc-note", text: "Click an entry to raise it; shift-click to lower it." }, c.controls);
  var cells, D;
  function load() { var w = FREE[sel.value]; cells = w[0]; var ix = {}; cells.forEach(function (x, i) { ix[x] = i; });
    D = cells.map(function () { return cells.map(function () { return 0; }); });
    cells.forEach(function (x, j) { var b = w[1][x] || {}; for (var k in b) D[ix[k]][j] = b[k]; }); render(); }
  sel.addEventListener("change", load);
  function render() {
    var n = cells.length, D2 = matMul(D, D), bad = 0, nz = 0;
    D2.forEach(function (r) { r.forEach(function (v) { bad += v * v; if (v) nz++; }); });
    c.stage.innerHTML = "";
    var wrap = el("div", { "class": "ug-wrap" }, c.stage);
    var t = el("table", { "class": "nc-mat" }, wrap), hr = el("tr", {}, t); el("th", {}, hr);
    cells.forEach(function (nm) { el("th", { text: sub(nm) }, hr); });
    for (var i = 0; i < n; i++) {
      var tr = el("tr", {}, t); el("th", { text: sub(cells[i]) }, tr);
      for (var j = 0; j < n; j++) (function (i, j) {
        var v = D[i][j], td = el("td", { "class": (v > 0 ? "p" : v < 0 ? "m" : "z") + (D2[i][j] ? " bad" : ""), text: v < 0 ? "−" + (-v) : String(v), style: "cursor:pointer" }, tr);
        td.addEventListener("click", function (e) { D[i][j] += e.shiftKey ? -1 : 1; render(); });
      })(i, j);
    }
    var pic = el("div", { "class": "ug-pic" }, wrap);
    if (bad) {
      var Df = D, L = matMul(D, transp(D)), R = matMul(transp(D), D), tL = 0, tK = 0;
      for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) { var dl = L[a][b] + R[a][b], dk = L[a][b] - R[a][b]; tL += dl * dl; tK += dk * dk; }
      pic.innerHTML = "<div class='ug-h'>Not a world</div><p>D² has " + nz + " nonzero " + (nz === 1 ? "entry" : "entries") + ", outlined in red.</p><p>‖D²‖² = " + bad + ", and tr Δ² − tr K² = " + tL + " − " + tK + " = " + (tL - tK) + " = 4 × " + bad + ".</p>";
      c.status.innerHTML = "<b>The rule fails.</b> Nothing is counted until it holds again.";
      return;
    }
    var inv = invariantFactors(D), r = inv.length, free = n - 2 * r, tor = inv.filter(function (d) { return d > 1; });
    var par = parityOf(D), sym = matMul(D, transp(D)), up = matMul(transp(D), D);
    var Lap = sym.map(function (row, a) { return row.map(function (v, b) { return v + up[a][b]; }); });
    var ev = symEig(Lap).map(function (x) { return Math.abs(x) < 1e-9 ? 0 : x; });
    var zeros = ev.filter(function (x) { return x === 0; }).length;
    // pairs and singles picture
    var W = 40 + 46 * (r + free), s = svgRoot(pic, Math.max(220, W), 120);
    var x = 26;
    inv.forEach(function (d) {
      var colr = d > 1 ? GOLD : "#9aa5b1";
      sv("circle", { cx: x, cy: 28, r: 9, fill: "#fff", stroke: colr, "stroke-width": 2 }, s);
      sv("circle", { cx: x, cy: 88, r: 9, fill: d > 1 ? "#fbf0cf" : "#fff", stroke: colr, "stroke-width": 2 }, s);
      arrowLine(s, [x, 28], [x, 88], colr, 1.6, 11, 11);
      txt(s, x + 11, 62, d > 1 ? "×" + d : "", { size: 12, col: "#8a6a00", anchor: "start" });
      x += 46;
    });
    for (var f = 0; f < free; f++) { sv("circle", { cx: x, cy: 58, r: 10, fill: BLUE }, s); txt(s, x, 84, "hole", { size: 10.5, col: BLUE }); x += 46; }
    txt(s, 8, 114, r + " pair" + (r === 1 ? "" : "s") + ", " + free + " single" + (free === 1 ? "" : "s"), { size: 11, col: MUTE, anchor: "start", w: "500" });
    var info = "<div class='ug-h'>A world: D² = 0</div>";
    info += "<p>" + n + " cells, rank " + r + ", so " + n + " − 2 × " + r + " = <b>" + free + "</b> " + (free === 1 ? "hole" : "holes") + " that fractions see.</p>";
    info += "<p>Invariant factors: " + (inv.length ? inv.join(", ") : "none") + (tor.length ? ". <b>Torsion</b> of order " + tor.join(", ") + "." : ". No torsion.") + "</p>";
    info += "<p>Parity: " + (par ? "yes; even cells minus odd cells is " + fmt(Math.abs(par.reduce(function (a, b) { return a + b; }, 0))) + ", up to sign." : "none in these cells.") + "</p>";
    info += "<p>Zero modes of Δ: " + zeros + ", the same as the free holes.</p>";
    var hd = el("div", { "class": "ug-info", html: info }, pic); pic.insertBefore(hd, pic.firstChild);
    c.status.innerHTML = "Each pair is a chain c and a cycle k with ∂c = d·k; gold pairs, with d > 1, are torsion. Each single is a hole.";
  }
  load();
};

/* ---------- the timeline ---------- */
BUILD.timeline = function (c) {
  var E = c.data.events, KC = { "mathematics": "#1d5fa8", "physics": "#b3261e", "computation": "#2f7d4f", "other fields": "#7b3fa0" };
  var on = { "mathematics": true, "physics": true, "computation": true, "other fields": true }, cur = 0;
  var chips = el("div", { "class": "tl-chips" }, c.controls);
  Object.keys(KC).forEach(function (k) {
    var b = el("button", { type: "button", "class": "tl-chip on", text: k, style: "--c:" + KC[k] }, chips);
    b.addEventListener("click", function () { on[k] = !on[k]; b.classList.toggle("on", on[k]); draw(); });
  });
  var bp = btn(c.controls, "◀", function () { step(-1); }), bn = btn(c.controls, "▶", function () { step(1); });
  bp.title = "earlier"; bn.title = "later";
  // one view: the chart, and under it every shown entry in date order; picking in either picks in both
  var track = el("div", { "class": "tl-track" }, c.stage), list = el("div", { "class": "tl-rows", role: "list", "aria-label": "The entries, in date order" }, c.stage), listKey = "";
  function row(i, selc) { var f = E[i];
    return '<div class="tl-row' + (selc ? " on" : "") + '" role="listitem" tabindex="0" data-i="' + i + '" style="--c:' + KC[f.k] + '"><div class="tl-ry">' + f.ys + '</div><div class="tl-rb"><div class="tl-rw">' + f.who + '</div><div class="tl-what">' + f.what + "</div>" +
      (f.f ? "<div class='tl-f'>" + f.f + "</div>" : "") +
      // where the book takes the result up: links into the text, then the outside sources
      (f["in"] && f["in"].length ? "<div class='tl-in'><span>In this book:</span> " + f["in"].map(function (x) { return '<a href="#' + x[0] + '">' + escH(x[1]) + "</a>"; }).join(" <span class='tl-sep'>·</span> ") + "</div>" : "") +
      (f.links ? "<div class='tl-links'>" + f.links + "</div>" : "") + "</div></div>"; }
  function listDraw(v, from) {
    var key = v.join(",");
    if (key !== listKey) { listKey = key; list.innerHTML = v.length ? v.map(function (i) { return row(i, i === cur); }).join("") : '<div class="tl-none">Every field is switched off.</div>'; }
    else { var old = list.querySelector(".tl-row.on"); if (old && +old.getAttribute("data-i") !== cur) { var t = document.createElement("div"); t.innerHTML = row(+old.getAttribute("data-i"), false); old.replaceWith(t.firstChild); }
      var nw = list.querySelector('.tl-row[data-i="' + cur + '"]'); if (nw && !nw.classList.contains("on")) { var t2 = document.createElement("div"); t2.innerHTML = row(cur, true); nw.replaceWith(t2.firstChild); } }
    var r = list.querySelector(".tl-row.on");
    if (r && from !== "list") { var top = r.offsetTop; if (top < list.scrollTop || top + r.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = Math.max(0, top - list.clientHeight / 3); }
  }
  list.addEventListener("click", function (e) { if (e.target.closest("a")) return; var r = e.target.closest(".tl-row"); if (!r) return; tip.style.display = "none"; cur = +r.getAttribute("data-i"); draw("list"); });
  list.addEventListener("keydown", function (e) { var r = e.target.closest(".tl-row"); if (!r) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cur = +r.getAttribute("data-i"); draw("list"); r = list.querySelector('.tl-row[data-i="' + cur + '"]'); if (r) r.focus(); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); var n = e.key === "ArrowDown" ? r.nextElementSibling : r.previousElementSibling; if (n) n.focus(); } });
  var tip = el("div", { "class": "tl-tip" }, c.root);
  var y0 = 1620, y1 = 2030, Wd = 900, Ht = 470, Lx = 24, Rx = 876, AX = 418;
  function X(y) { return Lx + (Rx - Lx) * (y - y0) / (y1 - y0); }
  function vis() { return E.map(function (e, i) { return i; }).filter(function (i) { return on[E[i].k]; }); }
  function tint(h, a) { var cc = [1, 3, 5].map(function (k) { return parseInt(h.substr(k, 2), 16); }), w = [247, 248, 250]; return "rgb(" + cc.map(function (v, i) { return Math.round(w[i] + a * (v - w[i])); }).join(",") + ")"; }
  function draw(from) {
    track.innerHTML = "";
    var s = sv("svg", { viewBox: "0 0 " + Wd + " " + Ht, width: "100%", role: "img", "aria-label": "timeline" }, track);
    var v = vis(); if (v.indexOf(cur) < 0 && v.length) cur = v[0];
    var rank = {}, cnt = {}, mx = 1;
    v.forEach(function (i) { var k = E[i].k; rank[i] = cnt[k] || 0; cnt[k] = rank[i] + 1; mx = Math.max(mx, cnt[k]); });
    var stp = mx > 1 ? (AX - 34) / (mx - 1) : 0, Y = function (i) { return AX - 14 - rank[i] * stp + (E[i].k === "other fields" ? stp / 2 : 0); };   // half a step lower, so its dots stay clear of the others
    var e = E[cur];
    sv("line", { x1: Lx - 8, x2: Rx + 8, y1: AX, y2: AX, stroke: "#8a96a5", "stroke-width": 1.5 }, s);
    for (var y = y0; y <= y1; y += 10) {
      var maj = y % 50 === 0;
      sv("line", { x1: X(y), x2: X(y), y1: AX, y2: AX + (maj ? 12 : 6), stroke: maj ? "#5f6b7a" : "#9aa5b1", "stroke-width": maj ? 1.4 : 1 }, s);
      if (maj) txt(s, X(y) + 4, AX + 24, String(y), { size: 12.5, col: MUTE, anchor: "start", w: "500" });
    }
    if (v.length && e.life) {
      var b = e.life[0], d = e.life[1] || new Date().getFullYear(), col = KC[e.k];
      if (e.life[1]) sv("rect", { x: X(b), y: AX - 5, width: X(d) - X(b), height: 10, rx: 5, fill: tint(col, 0.3), stroke: col, "stroke-width": 1.2 }, s);
      else {
        // a living person: a rounded start, and no end cap; the bar runs to the present and fades out there
        var xb = X(b), xd = X(d), gid = "tl-alive-" + cur, gr = sv("linearGradient", { id: gid, gradientUnits: "userSpaceOnUse", x1: xb, x2: xd, y1: 0, y2: 0 }, sv("defs", {}, s));
        sv("stop", { offset: Math.max(0, 1 - 60 / Math.max(1, xd - xb)), "stop-color": col, "stop-opacity": 1 }, gr);
        sv("stop", { offset: 1, "stop-color": col, "stop-opacity": 0 }, gr);
        var gf = sv("linearGradient", { id: gid + "f", gradientUnits: "userSpaceOnUse", x1: xb, x2: xd, y1: 0, y2: 0 }, gr.parentNode);
        sv("stop", { offset: gr.firstChild.getAttribute("offset"), "stop-color": tint(col, 0.3), "stop-opacity": 1 }, gf);
        sv("stop", { offset: 1, "stop-color": tint(col, 0.3), "stop-opacity": 0 }, gf);
        sv("path", { d: "M" + xd + " " + (AX - 5) + "H" + (xb + 5) + "A5 5 0 0 0 " + (xb + 5) + " " + (AX + 5) + "H" + xd + "Z", fill: "url(#" + gid + "f)", stroke: "none" }, s);
        sv("path", { d: "M" + xd + " " + (AX - 5) + "H" + (xb + 5) + "A5 5 0 0 0 " + (xb + 5) + " " + (AX + 5) + "H" + xd, fill: "none", stroke: "url(#" + gid + ")", "stroke-width": 1.2 }, s);
      }
      txt(s, Math.max(Lx + 60, Math.min(Rx - 60, (X(b) + X(d)) / 2)), AX + 44, e.wp + (e.life[1] ? ", " + b + "–" + e.life[1] : ", born " + b), { size: 11.5, col: col });
    }
    var pts = v.map(function (i) { return [X(E[i].y), Y(i)]; });
    var ci = v.indexOf(cur);
    if (ci >= 0) sv("line", { x1: pts[ci][0], x2: pts[ci][0], y1: pts[ci][1], y2: AX, stroke: KC[e.k], "stroke-width": 1.2, "stroke-dasharray": "3 3" }, s);
    v.forEach(function (i, k) {
      var f = E[i], selc = i === cur;
      var dot = sv("circle", { cx: pts[k][0], cy: pts[k][1], r: selc ? 7 : 4.2, fill: KC[f.k], stroke: "#fff", "stroke-width": 1.4 }, s);
      dot.style.cursor = "pointer";
      dot.addEventListener("mouseenter", function () { tip.innerHTML = "<b>" + f.y + " · " + f.wp + "</b><br>" + f.what; tip.style.display = "block";
        var r = c.root.getBoundingClientRect(), dr = dot.getBoundingClientRect(), w = Math.min(320, r.width - 16);
        tip.style.width = w + "px"; tip.style.left = Math.max(8, Math.min(r.width - w - 8, dr.left - r.left - w / 2)) + "px"; tip.style.top = (dr.bottom - r.top + 8) + "px"; });
      dot.addEventListener("mouseleave", function () { tip.style.display = "none"; });
      dot.addEventListener("click", function () { tip.style.display = "none"; cur = i; draw(); });
    });
    listDraw(v, from);
    c.status.innerHTML = v.length ? (v.length === E.length ? "All " + E.length + " entries are shown" : v.length + " of the " + E.length + " entries are shown") + "; the picked one, " + E[cur].ys + ", is number " + (ci + 1) + ". Each field climbs its own staircase: every event sits one step above the field's previous one. Hover a dot for a summary; click a dot or a line of the list to pick an entry, and step with ◀ and ▶ or the left and right arrow keys." : "";
  }
  window.__nleTimelineState = function (i) { if (i === undefined) return cur; if (!on[E[i].k]) show1(); cur = i; draw(); };
  function show1() { Object.keys(on).forEach(function (k) { on[k] = true; }); [].forEach.call(chips.children, function (b) { b.classList.add("on"); }); }
  window.__nleTimeline = function (i) { var f = function () { if (window.__nleMeta) window.__nleMeta("timeline"); show1(); cur = i; draw(); }; if (window.__nleJump) window.__nleJump(f); else f(); };
  // the left and right arrow keys step through the entries while the timeline is the open view
  document.addEventListener("keydown", function (e) { if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (!window.__nleMetaOpen || window.__nleMetaOpen() !== "timeline") return; e.preventDefault(); step(e.key === "ArrowLeft" ? -1 : 1); });
  function step(d) { tip.style.display = "none"; var v = vis(), p = v.indexOf(cur); if (p < 0) return; p = Math.max(0, Math.min(v.length - 1, p + d)); cur = v[p]; draw(); }
  draw();
};


/* ---------- the bar at the top: where you are, back and forward, and settings ---------- */
function cardSayInit() {
  document.querySelectorAll("button.say-card").forEach(function (b) {
    var a = b.nextElementSibling, t = b.querySelector(".say-t"), tot = t.getAttribute("data-total");
    var ip = b.querySelector(".i-play"), ia = b.querySelector(".i-pause");
    function show(on) { b.classList.toggle("on", on); ip.style.display = on ? "none" : ""; ia.style.display = on ? "" : "none"; }
    function left() { var r = Math.max(0, Math.round((a.duration || 0) - a.currentTime)); t.textContent = a.duration ? Math.floor(r / 60) + ":" + ("0" + r % 60).slice(-2) : tot; }
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!a.src) { var s = a.getAttribute("data-src"), d = a.getAttribute("data-b64"); a.src = s ? s : "data:audio/mpeg;base64," + d; }
      if (a.paused) {
        document.querySelectorAll("audio").forEach(function (o) { if (o !== a && !o.paused) o.pause(); });
        a.play(); show(true);
      } else { a.pause(); show(false); }
    });
    a.addEventListener("timeupdate", left);
    a.addEventListener("pause", function () { show(false); });
    a.addEventListener("ended", function () { show(false); a.currentTime = 0; t.textContent = tot; });
  });
}
function followInit() {
  var dj = document.getElementById("say-follow"), F = {};
  try { F = dj ? JSON.parse(dj.textContent) : {}; } catch (e) {}
  function blocksOf(h) {
    var out = [h], e = h.nextElementSibling;
    while (e && !/^H[123]$/.test(e.tagName)) {
      if (e.tagName === "UL" || e.tagName === "OL") [].forEach.call(e.children, function (li) { if (li.tagName === "LI") out.push(li); });
      else out.push(e);
      e = e.nextElementSibling;
    }
    return out;
  }
  // read aloud from a block: the narration of its section, from the first paragraph spoken at or after it
  window.__nleReadFrom = function (blk) {
    if (!blk) return;
    // a click inside a block (an equation inside its paragraph, say) reads the block the section is made of,
    // starting from the clicked part
    var orig = blk;
    while (blk.parentElement && blk.parentElement !== document.body && blk.tagName !== "LI" && !(blk.classList && blk.classList.contains("nle-card"))) blk = blk.parentElement;
    var card = blk.classList && blk.classList.contains("nle-card") ? blk : null;
    if (card && card.querySelector("button.say-card")) { card.querySelector("button.say-card").click(); return; }
    var top = blk.tagName === "LI" ? blk.parentElement : blk, h = /^H[123]$/.test(top.tagName) ? top : null, e = top;
    while (!h && e) { e = e.previousElementSibling; if (e && /^H[123]$/.test(e.tagName)) h = e; }
    if (!h) return;
    var b = h.querySelector("button.say:not(.none)"); if (!b) return;
    // with the live voice, read whole paragraphs: from the first spoken at or after the block to the first of the next block
    if (window.__sayLive && window.__sayLive.on()) {
      var tlL = F[h.id] || [], blL = blocksOf(h), jL = blL.indexOf(blk), p0 = 0, p1 = Infinity;
      if (tlL.length) { p0 = -1; for (var iL = 0; iL < tlL.length; iL++) if (tlL[iL][1] >= jL) { p0 = iL; break; } if (p0 < 0) p0 = tlL.length - 1;
        for (var iL2 = p0 + 1; iL2 < tlL.length; iL2++) if (tlL[iL2][1] > tlL[p0][1]) { p1 = iL2; break; } }
      var frac = null;
      if (!tlL.length && jL > 0) { var wL = blL.map(function (x) { return (x.textContent || "").split(/\s+/).filter(Boolean).length + 1; }), WL = wL.reduce(function (p, q) { return p + q; }, 0), bL = 0; for (var qL = 0; qL < jL; qL++) bL += wL[qL]; frac = bL / WL; }
      [].forEach.call(document.querySelectorAll("audio"), function (o) { if (!o.paused) o.pause(); });
      window.__sayLive.read(b, p0, p1, frac); return;
    }
    // only this block: from its first spoken paragraph to the start of the next block's
    var a = b.nextElementSibling, tl = F[h.id] || [], bl = blocksOf(h), j = bl.indexOf(blk), t = 0, t1 = Infinity, k = -1;
    for (var i = 0; i < tl.length; i++) if (tl[i][1] >= j) { k = tl[i][1]; t = tl[i][0]; break; }
    if (k >= 0) for (var i2 = 0; i2 < tl.length; i2++) if (tl[i2][1] > k) { t1 = tl[i2][0]; break; }
    // no paragraph timings for this recording (it predates the current text): place the block by its share of the
    // section's words, so a click still starts near the block and stops after it, never at the top of the section
    if (!tl.length && j > 0) {
      var w = bl.map(function (x) { return (x.textContent || "").split(/\s+/).filter(Boolean).length + 1; }),
          W = w.reduce(function (p, q) { return p + q; }, 0), m = (b.querySelector(".say-t") && b.querySelector(".say-t").getAttribute("data-total") || "").split(":"),
          T = m.length === 2 ? (+m[0]) * 60 + (+m[1]) : 0, before = 0;
      for (var q = 0; q < j; q++) before += w[q];
      if (T && W) { t = Math.max(0, T * before / W - 1.5); t1 = T * (before + w[j]) / W + 1.5; }
    }
    if (orig !== blk && blk.contains(orig)) {
      var words = function (n) { var c = n.cloneNode(true); [].forEach.call(c.querySelectorAll ? c.querySelectorAll(".katex-mathml") : [], function (x) { x.remove(); }); return (c.textContent || "").split(/\s+/).filter(Boolean).length; };
      var rg = document.createRange(); rg.setStart(blk, 0); rg.setEndBefore(orig);
      var nb = words(rg.cloneContents()), nt = words(blk), end = t1 < Infinity ? t1 : (function () { var m2 = (b.querySelector(".say-t") && b.querySelector(".say-t").getAttribute("data-total") || "").split(":"); return m2.length === 2 ? (+m2[0]) * 60 + (+m2[1]) : t; })();
      if (nt && end > t) t = Math.max(t, t + (end - t) * nb / nt - 0.8);
    }
    [].forEach.call(document.querySelectorAll("audio"), function (o) { if (!o.paused) o.pause(); });
    if (a.__stopAt) a.removeEventListener("timeupdate", a.__stopAt);
    a.__stopAt = function () { if (a.currentTime >= t1 - 0.15) { a.pause(); a.removeEventListener("timeupdate", a.__stopAt); a.__stopAt = null; } };
    function seek() { a.removeEventListener("playing", seek); if (Math.abs(a.currentTime - t) > 0.4) a.currentTime = t; if (t1 < Infinity) a.addEventListener("timeupdate", a.__stopAt); }
    a.addEventListener("playing", seek);
    window.__nleReading = true; b.click(); window.__nleReading = false;
  };
  // pressing a section's own play button plays on as usual
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button.say"); if (!b || window.__nleReading) return;
    var a = b.nextElementSibling; if (a && a.__stopAt) { a.removeEventListener("timeupdate", a.__stopAt); a.__stopAt = null; }
  }, true);
  var cur = null;
  // the live voice says which paragraph it has reached
  window.__nleFollowLive = function (h, p) { var tl = F[h.id], bl = blocksOf(h), j = tl && tl[p] ? tl[p][1] : 0, target = bl[j] || h; if (target !== cur && window.__nleHere) { cur = target; window.__nleHere(target, true); } };
  document.addEventListener("timeupdate", function (ev) {
    var a = ev.target;
    if (!a.classList || !a.classList.contains("say-audio") || a.paused || !window.__nleHere) return;
    var b = a.previousElementSibling, target = null;
    if (b && b.classList.contains("say-card")) target = b.closest(".nle-card");
    else {
      var h = a.closest("h1, h2, h3"); if (!h) return;
      var tl = F[h.id], bl = blocksOf(h), j = 0;
      if (tl) for (var i = 0; i < tl.length; i++) { if (tl[i][0] <= a.currentTime + 0.1) j = tl[i][1]; else break; }
      target = bl[j] || h;
    }
    if (target && target !== cur) { cur = target; window.__nleHere(target, true); }
  }, true);
}
function linksInit() {
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    a.classList.add("ext"); a.target = "_blank"; a.rel = "noopener";
    if (!a.title) a.title = "Opens outside the book: " + a.hostname.replace(/^www\./, "");
  });
}
function navInit() {
  if (document.getElementById("nle-top")) return;
  var heads = [].slice.call(document.querySelectorAll("h1[id],h2[id],h3[id]")).filter(function (h) { return !h.closest("#nle-meta"); });
  if (!heads.length) return;
  var TT = {}; [].forEach.call(document.querySelectorAll('.nle-toc summary>a[href^="#"],.nle-toc li>a[href^="#"]'), function (x) { var id = decodeURIComponent(x.getAttribute("href").slice(1)); if (!TT[id]) TT[id] = x.textContent.replace(/\s+/g, " ").trim(); });
  function label(h) { if (TT[h.id]) return TT[h.id]; var c = h.cloneNode(true); [].slice.call(c.querySelectorAll("button,audio,.say-t,.katex-mathml")).forEach(function (x) { x.remove(); }); return c.textContent.replace(/\s+/g, " ").trim(); }
  var titleH = heads[0];
  var bar = el("div", { id: "nle-top", role: "navigation", "aria-label": "Book navigation" }, document.body);
  var row = el("div", { "class": "nt-row" }, bar);
  // icons are drawn as strokes, like the section's listen button
  function ico(d, w) { return '<svg class="nt-i" viewBox="0 0 24 24" width="' + (w || 20) + '" height="' + (w || 20) + '" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  var I_BACK = "M15 5l-7 7 7 7", I_FWD = "M9 5l7 7-7 7",
      I_TOC = "M4 6h2 M9 6h11 M4 12h2 M9 12h11 M4 18h2 M9 18h11",
      I_FIND = "M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13 M15.5 15.5L20 20",
      I_AS = "M3.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0 M9.5 12a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0",
      I_LISTEN = "M4 9v6h4l5 4V5L8 9H4z M16 8.5a4.5 4.5 0 0 1 0 7 M18.5 6a8 8 0 0 1 0 12",
      I_SET = "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6 M12 2.5v3 M12 18.5v3 M2.5 12h3 M18.5 12h3 M5.3 5.3l2.1 2.1 M16.6 16.6l2.1 2.1 M5.3 18.7l2.1-2.1 M16.6 7.4l2.1-2.1";
  var bBack = el("button", { type: "button", "class": "nt-ic nt-hist nt-back", title: "Back", "aria-label": "Back", html: ico(I_BACK, 16) }, row);
  var bFwd = el("button", { type: "button", "class": "nt-ic nt-hist nt-fwd", title: "Forward", "aria-label": "Forward", html: ico(I_FWD, 16) }, row);
  // the tools: an icon over a short label, which a setting can hide; a badge in the corner says what is going on
  function tool(cls, name, icon, title) {
    return el("button", { type: "button", "class": "nt-tool " + cls, title: title, "aria-label": name,
      html: ico(icon) + '<span class="nt-l">' + name + '</span><span class="nt-badge" hidden></span>' }, row);
  }
  var bHome = tool("nt-home", "Home", "M3.5 11.5L12 4l8.5 7.5 M6 9.8V20h4.2v-5.5h3.6V20H18V9.8", "Go to the beginning of the book");
  var bToc = tool("nt-toc", "Contents", I_TOC, "Contents");
  // search: headings first, then text, across the whole book
  var find = el("div", { "class": "nt-find", role: "search" }, row);
  find.innerHTML = '<span class="nt-find-i">' + ico(I_FIND, 16) + '</span><input type="search" placeholder="Search the book" aria-label="Search the book" autocomplete="off" spellcheck="false"><kbd>/</kbd><div class="nt-res" role="listbox" hidden></div>';
  var crumbs = el("div", { "class": "nt-crumbs" }, row);
  var bAs = tool("nt-as", "Assumes", I_AS, "Show the assumptions in force here");
  var bListen = tool("nt-listen", "Listen", I_LISTEN, "Show or hide the player");
  var bSet = tool("nt-set", "Settings", I_SET, "Settings");
  bAs.setAttribute("aria-pressed", "false"); bListen.setAttribute("aria-pressed", "false");
  // the breadcrumbs get a row of their own under the tools
  var rowc = el("div", { "class": "nt-rowc" }); bar.insertBefore(rowc, row); rowc.appendChild(crumbs);
  var row2 = el("div", { "class": "nt-row2", hidden: "" }, rowc);
  function updRowc() { rowc.hidden = store.crumbs === false && row2.hidden; }
  var menu = el("div", { "class": "nt-menu", hidden: "" }, row);
  var store = {}; try { store = JSON.parse(localStorage.getItem("nle-settings") || "{}") || {}; } catch (e) { store = {}; }
  function saveSet() { try { localStorage.setItem("nle-settings", JSON.stringify(store)); } catch (e) {} }
  menu.innerHTML = '<div class="nt-mrow"><span>Text size</span><button type="button" data-s="smaller">A−</button><button type="button" data-s="larger">A+</button></div>' +
    '<label class="nt-mrow"><input type="checkbox" data-s="labels"> Show labels under the bar\'s icons</label>' +
    '<label class="nt-mrow"><input type="checkbox" data-s="crumbs"> Show breadcrumbs at the top of the bar</label>' +
    '<label class="nt-mrow"><input type="checkbox" data-s="pills"> Show play buttons beside headings</label>' +
    '<label class="nt-mrow"><input type="checkbox" data-s="aslines"> Show assumptions beside section titles</label>' +
    '<label class="nt-mrow"><input type="checkbox" data-s="flatten"> Show every assumption, not only the ones a section names</label>' +
    '<label class="nt-mrow"><input type="checkbox" data-s="asbar"> Show assumptions at the top of the bar from the start</label>' +
    '<div class="nt-mrow"><button type="button" data-s="reset">Reset settings</button></div>';
  function applySet() {
    var z = store.size || 100; document.documentElement.style.fontSize = z === 100 ? "" : z + "%";
    document.body.classList.toggle("nt-no-as", store.aslines === false);
    document.body.classList.toggle("nt-no-pills", store.pills === false);
    document.body.classList.toggle("nt-nolabels", store.labels === false);
    menu.querySelector('[data-s=labels]').checked = store.labels !== false;
    document.body.classList.toggle("nt-nocrumbs", store.crumbs === false);
    menu.querySelector('[data-s=crumbs]').checked = store.crumbs !== false; updRowc();
    menu.querySelector('[data-s=aslines]').checked = store.aslines !== false;
    menu.querySelector('[data-s=pills]').checked = store.pills !== false;
    menu.querySelector('[data-s=asbar]').checked = !!store.asbar;
    if (store.asbar) showRow2(true);
    menu.querySelector('[data-s=flatten]').checked = !!store.flatten;
    if (!!window.__nleFlat !== !!store.flatten) { window.__nleFlat = !!store.flatten;
      document.querySelectorAll(".as-line[data-keys]").forEach(function (b) { b.innerHTML = assumeChips(b.getAttribute("data-keys").split(" ").filter(Boolean)); });
      lastKey = ""; where(); }
  }
  menu.addEventListener("click", function (e) {
    var b = e.target.closest("[data-s]"); if (!b) return; var k = b.getAttribute("data-s");
    if (k === "smaller") store.size = Math.max(80, (store.size || 100) - 10);
    else if (k === "larger") store.size = Math.min(140, (store.size || 100) + 10);
    else if (k === "reset") store = {};
    else if (b.type === "checkbox") { store[k] = b.checked; if (k === "asbar") showRow2(b.checked); }
    saveSet(); applySet(); pad();
  });
  bSet.addEventListener("click", function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; menu.style.right = Math.max(0, row.getBoundingClientRect().right - bSet.getBoundingClientRect().right) + "px"; });
  document.addEventListener("click", function (e) { if (!menu.hidden && !menu.contains(e.target) && e.target !== bSet) menu.hidden = true; });
  var lastH = 0;
  function pad() {
    var h = bar.getBoundingClientRect().height; if (Math.abs(h - lastH) < 0.5) return;
    var dh = lastH ? h - lastH : 0; lastH = h;
    document.documentElement.style.setProperty("--nt-h", h + "px"); document.body.style.paddingTop = (h + 8) + "px";
    if (dh && window.scrollY > 0) window.scrollBy(0, dh);
  }
  function showRow2(v) { row2.hidden = !v; bAs.setAttribute("aria-pressed", String(v)); bAs.classList.toggle("on", v); updRowc(); pad(); where(); }
  bAs.addEventListener("click", function () { showRow2(row2.hidden); });
  // the player
  // the player lives in the bar, as a row of its own; showing or hiding it never stops the narration
  var sbEl = document.getElementById("say-bar");
  if (sbEl) bar.appendChild(sbEl);
  bListen.addEventListener("click", function () {
    var sb = document.getElementById("say-bar"); if (!sb) return;
    sb.hidden = !sb.hidden; sb.__userHid = sb.hidden;

    sync();
  });
  function sync() {
    var sb = document.getElementById("say-bar"), on = sb && !sb.hidden;
    var lvs = window.__sayLive ? window.__sayLive.state() : {};
    var playing = lvs.playing || [].some.call(document.querySelectorAll("audio.say-audio"), function (x) { return !x.paused; });
    bListen.classList.toggle("on", !!on); bListen.setAttribute("aria-pressed", String(!!on));
    // the badge: a pulsing dot while the narration plays, a quiet one while it is paused partway
    var paused = !playing && (lvs.paused || [].some.call(document.querySelectorAll("audio.say-audio"), function (x) { return x.paused && x.currentTime > 0.5 && !x.ended; }));
    var lb = bListen.querySelector(".nt-badge"); lb.hidden = !(playing || paused); lb.className = "nt-badge dot" + (playing ? " live" : "");
    bListen.title = playing && !on ? "The narration is playing; show the player" : on ? "Hide the player; the narration keeps playing" : "Show the player";
  }
  if (sbEl && window.MutationObserver) new MutationObserver(sync).observe(sbEl, { attributes: true, attributeFilter: ["hidden"] });
  ["play", "pause", "ended"].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target.classList && e.target.classList.contains("say-audio")) sync(); }, true); });
  document.addEventListener("say-live", sync);
  if (window.ResizeObserver) new ResizeObserver(function () { pad(); placeMark(); }).observe(bar);
  // where the reader is
  var lastKey = "";
  // a marker in the left margin by the block last clicked; while it is on screen, the bar describes that place
  var mark = el("div", { id: "nt-mark", role: "button", tabindex: "0", title: "Read this aloud", "aria-label": "Read this aloud", text: "\u27a4" }, document.body), here = null;
  function readHere(e) { e.preventDefault(); e.stopPropagation(); if (window.__nleReadFrom) window.__nleReadFrom(here); }
  mark.addEventListener("click", readHere);
  mark.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") readHere(e); });
  var BLOCK = "li, p, h1, h2, h3, h4, table, figure, .nle-card, blockquote, pre, details, .math.display";
  function colLeft() { var p = document.querySelector("body > p"); return p ? p.getBoundingClientRect().left : 40; }
  // the first thing a reader sees in a block: its first line of text, or the top of a picture that comes before any text;
  // inside a drawing, its first label (a drawing's title sits below its top margin)
  function firstLine(b) {
    var w = document.createTreeWalker(b, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1) {
          if (/^(STYLE|SCRIPT|TITLE|DESC|DEFS|AUDIO|TEMPLATE|BUTTON)$/i.test(n.tagName) || n.getAttribute("role") === "button" || n.hidden || n.getAttribute("aria-hidden") === "true") return NodeFilter.FILTER_REJECT;
          var cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden") return NodeFilter.FILTER_REJECT;
          return /^(IMG|CANVAS|VIDEO|IFRAME)$/i.test(n.tagName) || (n.tagName.toLowerCase() === "svg" && !n.querySelector("text")) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        }
        return /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      } });
    for (var n = w.nextNode(); n; n = w.nextNode()) {
      var q;
      if (n.nodeType === 1) q = n.getBoundingClientRect();
      else if (n.parentNode.namespaceURI === "http://www.w3.org/2000/svg") q = n.parentNode.getBoundingClientRect();
      else { var g = document.createRange(); g.selectNodeContents(n); var rs = g.getClientRects(); q = rs.length ? rs[0] : null; }
      if (q && q.height > 0 && q.width > 0) return { top: q.top, h: n.nodeType === 1 ? Math.min(q.height, 24) : q.height };
    }
    return null;
  }
  function placeMark() {
    if (!here || !document.body.contains(here) || !here.getClientRects().length) { mark.style.display = "none"; return; }
    var r = here.getBoundingClientRect(), lh = parseFloat(getComputedStyle(here).lineHeight) || 22, f = firstLine(here);
    var y = f ? f.top + f.h / 2 : r.top + Math.min(lh, r.height) / 2;
    mark.style.display = "block";
    mark.style.left = (Math.max(2, Math.min(r.left, colLeft()) - 26) + window.scrollX) + "px";
    mark.style.top = (y + window.scrollY - 12) + "px";
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t.closest || t.closest("a, button, input, select, textarea, label, summary, #nle-top, #say-bar, .nc-live, .nc-bar")) return;
    if (String(window.getSelection && window.getSelection()).length) return;
    var b = t.closest(".nle-card") || t.closest(BLOCK);
    if (!b || b === document.body) return;
    here = b; placeMark(); lastKey = ""; where();
  });
  // the narration moves the marker too, and keeps the block being read on screen while the reader is following it
  // the page stops following when the reader goes elsewhere (Back, a link, a view), and takes it up again once the block being read is on screen
  var narr = null, wander = false;
  window.__nleFollowing = function () { return !wander && (!narr || seenBlock(narr)); };
  function seenBlock(e) { if (!e || !document.body.contains(e)) return false; var t = (bar.getBoundingClientRect().height || 44) + 8, r = e.getBoundingClientRect(); return r.bottom > t && r.top < window.innerHeight; }
  window.__nleHere = function (b, follow) {
    if (wander && (seenBlock(b) || seenBlock(narr))) wander = false;
    narr = b; if (wander) follow = false;
    var prev = here, top = (bar.getBoundingClientRect().height || 44) + 8;
    function seen(e) { if (!e || !document.body.contains(e)) return false; var r = e.getBoundingClientRect(); return r.bottom > top && r.top < window.innerHeight; }
    var wasSeen = !prev || seen(prev);
    here = b; placeMark(); lastKey = ""; where();
    if (follow && wasSeen) { var r = b.getBoundingClientRect(); if (r.top < top || r.bottom > window.innerHeight - 40) b.scrollIntoView({ behavior: "smooth", block: r.height > window.innerHeight * 0.6 ? "start" : "center" }); }
  };
  function anchorY() {
    var top = (bar.getBoundingClientRect().height || 44) + 12;
    if (here && document.body.contains(here)) { var r = here.getBoundingClientRect(); if (r.bottom > top && r.top < window.innerHeight) return r.top + 1; }
    return top;
  }
  function where() {
    var y = anchorY(), part = null, chap = null, sec = null;
    for (var i = 0; i < heads.length; i++) { var h = heads[i]; if (h.getBoundingClientRect().top > y) break;
      if (h.tagName === "H1") { if (h !== titleH) part = h; chap = null; sec = null; } else if (h.tagName === "H2") { chap = h; sec = null; } else sec = h; }
    var mv = window.__nleMetaOpen && window.__nleMetaOpen();
    var key = mv ? "meta:" + mv : [part, chap, sec].map(function (h) { return h ? h.id : ""; }).join("|") + (row2.hidden ? "" : "+");
    if (key === lastKey) return; lastKey = key;
    // while a view outside the text is open, the bar describes that view, not the page under it
    bar.classList.toggle("nt-inmeta", !!mv); bAs.disabled = !!mv;
    if (mv) {
      var vn = (META_V.filter(function (v) { return v[0] === mv; })[0] || [0, mv])[1];
      crumbs.innerHTML = '<a href="#" class="nt-cback" title="Back to the book">' + label(titleH) + '</a><span class="nt-sep">›</span><span class="nt-cview">' + vn + "</span>";
      bAs.querySelector(".nt-badge").hidden = true; bAs.title = "Assumptions belong to a place in the text; go back to the book to see them";
      pad(); return;
    }
    var parts = ['<a href="#' + titleH.id + '" data-id="' + titleH.id + '">' + label(titleH) + "</a>"]; trail = [titleH, part, chap, sec].filter(Boolean);
    [part, chap, sec].forEach(function (h) { if (h) parts.push('<a href="#' + h.id + '" data-id="' + h.id + '">' + label(h) + "</a>"); });
    crumbs.innerHTML = parts.join('<span class="nt-sep">›</span>');
    // the assumptions badge counts what is in force where the reader is
    var asrc = sec || chap, akeys = asrc && asrc.getAttribute("data-as") ? asrc.getAttribute("data-as").split(" ") : [], ab = bAs.querySelector(".nt-badge");
    var an = akeys.length ? assumeClosure(akeys).length : 0; ab.hidden = !an; ab.textContent = an; ab.className = "nt-badge as";
    bAs.title = an ? an + " assumption" + (an > 1 ? "s" : "") + " in force here; show them" : "No assumptions stated here";
    if (!row2.hidden) {
      var src = sec || chap, keys = src && src.getAttribute("data-as") ? src.getAttribute("data-as").split(" ") : null;
      row2.innerHTML = keys ? assumeChips(keys) : '<span class="nt-note">no assumptions stated here</span>';
      row2.setAttribute("aria-label", "Assumed here");
      pad();
    }
  }
  // hovering a breadcrumb lists what is under it: the book's parts, a part's chapters, a chapter's sections
  var trail = [], kids = new Map(), stk = [];
  heads.forEach(function (h) { var lv = h === titleH ? 0 : h.tagName === "H1" ? 1 : h.tagName === "H2" ? 2 : 3;
    while (stk.length && stk[stk.length - 1].lv >= lv) stk.pop();
    if (stk.length) { var pa = stk[stk.length - 1].h; if (!kids.has(pa)) kids.set(pa, []); kids.get(pa).push(h); }
    stk.push({ h: h, lv: lv }); });
  var cpop = el("div", { "class": "nt-cpop", role: "menu", hidden: "" }, document.body), ctmr = 0;
  function cshow(a) {
    var h = document.getElementById(a.getAttribute("data-id")), ks = h && kids.get(h); clearTimeout(ctmr);
    if (!ks || !ks.length) { cpop.hidden = true; return; }
    cpop.innerHTML = ks.map(function (k) { return '<a role="menuitem" href="#' + k.id + '" data-id="' + k.id + '"' + (trail.indexOf(k) >= 0 ? ' class="on"' : "") + ">" + label(k) + "</a>"; }).join("");
    cpop.hidden = false; cpop._a = a;
    var r = a.getBoundingClientRect(), vw = document.documentElement.clientWidth, w = cpop.offsetWidth;
    cpop.style.left = Math.max(8, Math.min(vw - w - 8, r.left - 10)) + "px"; cpop.style.top = (r.bottom + 4) + "px";
    var on = cpop.querySelector("a.on"); if (on) cpop.scrollTop = on.offsetTop - cpop.clientHeight / 3;
  }
  function chide() { clearTimeout(ctmr); ctmr = setTimeout(function () { cpop.hidden = true; cpop._a = null; }, 180); }
  crumbs.addEventListener("mouseover", function (e) { var a = e.target.closest("a[data-id]"); if (a && a !== cpop._a) cshow(a); else if (a) clearTimeout(ctmr); });
  crumbs.addEventListener("mouseleave", chide);
  crumbs.addEventListener("focusin", function (e) { var a = e.target.closest("a[data-id]"); if (a) cshow(a); });
  cpop.addEventListener("mouseenter", function () { clearTimeout(ctmr); });
  cpop.addEventListener("mouseleave", chide);
  cpop.addEventListener("click", function (e) { var a = e.target.closest("a[data-id]"); if (!a) return; e.preventDefault(); e.stopPropagation(); cpop.hidden = true; cpop._a = null; var h = document.getElementById(a.getAttribute("data-id")); if (h) window.__nleGo(h); });
  cpop.addEventListener("keydown", function (e) { var it = [].slice.call(cpop.querySelectorAll("a")), k = it.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); (it[k + 1] || it[0]).focus(); } else if (e.key === "ArrowUp") { e.preventDefault(); (it[k - 1] || it[it.length - 1]).focus(); } else if (e.key === "Escape") { var a = cpop._a; cpop.hidden = true; cpop._a = null; if (a) a.focus(); } });
  crumbs.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" && !cpop.hidden) { e.preventDefault(); var f = cpop.querySelector("a.on") || cpop.querySelector("a"); if (f) f.focus(); } });
  window.addEventListener("scroll", function () { if (!cpop.hidden && !cpop.matches(":hover")) { cpop.hidden = true; cpop._a = null; } }, { passive: true });
  var tick = false; window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; where(); }); } }, { passive: true });
  window.addEventListener("resize", function () { pad(); placeMark(); where(); });
  // history of jumps inside the book
  // each entry is where the reader was: the place in the text, and the view open over it (and how far it was scrolled), if any
  var back = [], fwd = [];
  function state() { bBack.disabled = !back.length; bFwd.disabled = !fwd.length; }
  // Every move the reader makes (a link, a menu, a tab, Home, "Back to the book", Esc, search, the player) goes through jump(), so Back always
  // returns to the place it was made from. A place is: the block of text just under the bar and how far from it (not a pixel count, which
  // goes wrong when something above changes height), the view open over the text, how far it and the lists in it were scrolled, the pick in
  // the Assumptions diagram, and a card that was enlarged.
  function topBlock() {
    var lim = bar.getBoundingClientRect().bottom + 1, k = document.body.children;
    for (var i = 0; i < k.length; i++) { var e = k[i]; if (e.id === "nle-top" || e.id === "nle-meta" || e.id === "nt-mark" || /^(SCRIPT|STYLE)$/.test(e.tagName)) continue;
      var r = e.getBoundingClientRect(); if (r.height > 0 && r.bottom > lim && getComputedStyle(e).position !== "fixed" && getComputedStyle(e).position !== "absolute") return { el: e, off: r.top - lim }; }
    return null;
  }
  function spot() {
    pad();   // a row may just have appeared in the bar: let the text make room before measuring
    var v = window.__nleMetaOpen && window.__nleMetaOpen(), p = { y: window.scrollY, at: window.scrollY > 0 ? topBlock() : null, v: v || null, ms: v && window.__nleMetaScroll ? window.__nleMetaScroll() : 0, sub: [] };
    if (v) [].forEach.call(document.querySelectorAll("#nle-meta .nm-view.on .tl-rows"), function (e) { if (e.scrollTop) p.sub.push([e, e.scrollTop]); });
    if (v === "assumptions" && window.__nleBlastState) p.bl = window.__nleBlastState();
    if (v === "concepts" && window.__nleConceptState) p.cx = window.__nleConceptState();
    if (v === "timeline" && window.__nleTimelineState) p.tl = window.__nleTimelineState();
    return p;
  }
  // do a move, and record where it started, unless it went nowhere (Home at the top of the book, a link to where you already are)
  function jump(move, from) {
    var a = from || spot(); wander = true; a.max = window.__nleWasMax || null; window.__nleWasMax = null;
    move(); var b = spot();
    if (a.v === b.v && Math.abs(a.y - b.y) < 4 && Math.abs(a.ms - b.ms) < 4 && !a.max && (!a.cx || a.cx.i === b.cx.i)) return;
    back.push(a); fwd = []; state();
  }
  window.__nleJump = jump; window.__nleSpot = spot;
  function toText(p) { pad(); window.scrollTo({ top: p.at && p.at.el.isConnected ? Math.max(0, p.at.el.getBoundingClientRect().top + window.scrollY - p.at.off - (bar.getBoundingClientRect().bottom + 1)) : p.y, behavior: "instant" }); }
  function goTo(p) {
    wander = true;
    if (window.__nleUnmax) window.__nleUnmax();
    if (p.v) { toText(p); window.__nleMeta(p.v); if (p.bl && window.__nleBlastState) window.__nleBlastState(p.bl); if (p.cx && window.__nleConceptState) window.__nleConceptState(p.cx); if (p.tl !== undefined && window.__nleTimelineState) window.__nleTimelineState(p.tl); window.__nleMetaScroll(p.ms); p.sub.forEach(function (q) { q[0].scrollTop = q[1]; }); }
    else { if (window.__nleMetaOpen && window.__nleMetaOpen()) window.__nleMeta(false); toText(p); }
    if (p.max && p.max.isConnected) { var m = p.max.querySelector(".nc-icon"); if (m && !p.max.classList.contains("max")) m.click(); }
  }
  function go(el) { if (window.__nleMeta && window.__nleMeta(null, el)) return; if (window.__nleMeta) window.__nleMeta(false); var d = el; while (d) { if (d.tagName === "DETAILS") d.open = true; d = d.parentElement; }
    // jump at once, not by a long smooth scroll, and mark the place landed on for a moment
    var y = el.getBoundingClientRect().top + window.scrollY - (bar.getBoundingClientRect().height + 10); window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
    el.classList.remove("nt-landed"); void el.offsetWidth; el.classList.add("nt-landed");
    setTimeout(function () { el.classList.remove("nt-landed"); }, 1600); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || a.target === "_blank" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = decodeURIComponent(a.getAttribute("href").slice(1)), t = id && document.getElementById(id); if (!t) return;
    if (e.defaultPrevented) return; e.preventDefault();
    jump(function () { go(t); });
  });
  bBack.addEventListener("click", function () { if (!back.length) return; fwd.push(spot()); goTo(back.pop()); state(); });
  bFwd.addEventListener("click", function () { if (!fwd.length) return; back.push(spot()); goTo(fwd.pop()); state(); });
  // home: the top of the book, closing any view that stands outside the text; Back returns to where you were
  bHome.addEventListener("click", function () { jump(function () {
    if (window.__nleMetaOpen && window.__nleMetaOpen() && window.__nleMeta) window.__nleMeta(false); window.scrollTo({ top: 0, behavior: "instant" }); }); });
  window.__nleGo = function (t, from) { jump(function () { go(t); }, from); };
  // Contents opens a menu of the four views that stand outside the text
  bToc.classList.add("nt-drop"); bToc.setAttribute("aria-haspopup", "menu"); bToc.setAttribute("aria-expanded", "false");
  // the button's word names the view last chosen (Contents at first), and keeps it after going back to the book;
  // its underline, when a view is open, runs exactly under that word
  function tocLabel(name) { bToc.querySelector(".nt-l").innerHTML = '<span class="nt-lw">' + name + '</span><span class="nt-caret" aria-hidden="true">&#9662;</span>'; ulPos(); }
  function ulPos() {
    var wd = bToc.querySelector(".nt-lw");
    if (!wd || !wd.offsetWidth) { bToc.style.removeProperty("--ul-l"); bToc.style.removeProperty("--ul-w"); return; }
    var br = bToc.getBoundingClientRect(), wr = wd.getBoundingClientRect();
    bToc.style.setProperty("--ul-l", (wr.left - br.left) + "px"); bToc.style.setProperty("--ul-w", wr.width + "px");
  }
  tocLabel("Contents"); window.addEventListener("resize", ulPos);
  var vmenu = el("div", { "class": "nt-vmenu", role: "menu", hidden: "" }, row);
  vmenu.innerHTML = '<button type="button" role="menuitem" class="nt-vi" data-v="book"><b>The book</b><span>The text itself, at the place you left it.</span></button>' + META_V.filter(function (v) { return document.querySelector('#nle-meta .nm-view[data-v="' + v[0] + '"]'); }).map(function (v) {
    return '<button type="button" role="menuitem" class="nt-vi" data-v="' + v[0] + '"><b>' + v[1] + '</b><span>' + v[3] + '</span></button>'; }).join("");
  function vmenuShow(on) { vmenu.hidden = !on; bToc.setAttribute("aria-expanded", String(on));
    if (on) { var cv = window.__nleMetaOpen && window.__nleMetaOpen(); [].forEach.call(vmenu.querySelectorAll(".nt-vi"), function (b) { b.classList.toggle("on", b.getAttribute("data-v") === (cv || "book")); });
      var r = bToc.getBoundingClientRect(), rr = row.getBoundingClientRect(); vmenu.style.left = Math.max(0, r.left - rr.left) + "px"; var f = vmenu.querySelector(".nt-vi"); if (f) f.focus(); } }
  bToc.addEventListener("click", function (e) { e.stopPropagation(); vmenuShow(vmenu.hidden); });
  vmenu.addEventListener("click", function (e) { var b = e.target.closest(".nt-vi"); if (!b) return; vmenuShow(false); var v = b.getAttribute("data-v"); if (v === (window.__nleMetaOpen() || "book")) return; jump(function () { window.__nleMeta(v === "book" ? false : v); }); });
  vmenu.addEventListener("keydown", function (e) { var it = [].slice.call(vmenu.querySelectorAll(".nt-vi")), k = it.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); it[(k + 1) % it.length].focus(); } else if (e.key === "ArrowUp") { e.preventDefault(); it[(k - 1 + it.length) % it.length].focus(); } else if (e.key === "Escape") { e.stopPropagation(); vmenuShow(false); bToc.focus(); } });
  document.addEventListener("click", function (e) { if (!vmenu.hidden && !vmenu.contains(e.target)) vmenuShow(false); });
  document.addEventListener("nle-meta", function (e) {
    if (e.detail.open && e.detail.view) { var vv = META_V.filter(function (v) { return v[0] === e.detail.view; })[0]; if (vv) tocLabel(vv[1]); }
    bToc.classList.toggle("on", !!e.detail.open); ulPos(); lastKey = ""; where(); });
  crumbs.addEventListener("click", function (e) { if (e.target.closest(".nt-cback")) { e.preventDefault(); e.stopPropagation(); jump(function () { window.__nleMeta(false); }); } }, true);
  document.addEventListener("keydown", function (e) { if (e.altKey && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { if (e.key === "ArrowLeft") { bBack.click(); e.preventDefault(); } else if (e.key === "ArrowRight") { bFwd.click(); e.preventDefault(); } } });
  // search
  var fin = find.querySelector("input"), res = find.querySelector(".nt-res"), IDX = null, hits = [], sel = -1, lastQ = "", mode = "res";
  // recent searches: kept in this browser, newest first, shown when the field is empty
  var HKEY = "nle-search-history", I_CLOCK = "M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17 M12 7.5v4.8l3.2 2";
  function loadHist() { try { var h = JSON.parse(localStorage.getItem(HKEY) || "[]"); return Array.isArray(h) ? h.filter(function (x) { return typeof x === "string"; }) : []; } catch (e) { return []; } }
  function saveHist(h) { try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch (e) {} }
  function remember(q) { q = q.trim(); if (q.length < 2) return; var f = fold(q); saveHist([q].concat(loadHist().filter(function (x) { return fold(x) !== f; })).slice(0, 12)); }
  function showHist() {
    var H = loadHist(); mode = "hist"; hits = []; sel = -1;
    if (!H.length) { res.hidden = true; return; }
    res.innerHTML = '<div class="nt-rnote nt-rhead"><span>Recent searches</span><button type="button" class="nt-hclear">Clear</button></div>' +
      H.map(function (q, i) { return '<div class="nt-hit nt-hq" role="option" data-q="' + i + '"><span class="nt-hqi">' + ico(I_CLOCK, 15) + '</span><span class="nt-hqt">' + esc(q) + '</span><button type="button" class="nt-hx" title="Remove from recent searches" aria-label="Remove ' + esc(q) + ' from recent searches">×</button></div>'; }).join("");
    res.hidden = false;
  }
  function pickHist(i) { var H = loadHist(); if (!H[i]) return; fin.value = lastQ = H[i]; search(fin.value); fin.focus(); }
  function fold(t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function plain(e) { var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll(".katex-mathml, button, audio, script, style, .nc-live, .nt-badge"), function (x) { x.remove(); });
    [].forEach.call(c.querySelectorAll("li, p, div, td, th, tr, dt, dd, br"), function (x) { x.appendChild(document.createTextNode(" ")); });
    return c.textContent.replace(/\s+/g, " ").trim(); }
  function buildIdx() {
    IDX = []; var chapT = "";
    // the front matter's lists repeat the book's own words, so they are left out of the search
    var SKIP = { contents: 1, assumptions: 1, concepts: 1 };
    heads.forEach(function (h) {
      if (SKIP[h.id]) return;
      if (h.tagName === "H2") chapT = label(h);
      if (h.tagName === "H1") chapT = "";
      var blocks = [], e = h.nextElementSibling;
      while (e && !/^H[123]$/.test(e.tagName)) { if (!/^(SCRIPT|STYLE)$/.test(e.tagName)) blocks.push({ el: e, t: plain(e) }); e = e.nextElementSibling; }
      blocks.forEach(function (b) { b.f = fold(b.t); });
      var t = label(h); IDX.push({ h: h, t: t, f: fold(t), where: h.tagName === "H3" ? chapT : "", blocks: blocks });
    });
  }
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function marked(t, f, q) { var i = f.indexOf(q); if (i < 0) return esc(t); return esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length)); }
  function search(raw) {
    var q = fold(raw.trim()); if (q.length < 2) { hits = []; draw(raw); return; }
    if (!IDX) buildIdx();
    var top = [], body = [];
    IDX.forEach(function (s) {
      var ti = s.f.indexOf(q);
      if (ti >= 0) { top.push({ s: s, score: ti === 0 ? 0 : 1, blk: null }); return; }
      for (var i = 0; i < s.blocks.length; i++) { var b = s.blocks[i], k = b.f.indexOf(q); if (k >= 0) {
        var a = Math.max(0, k - 48), z = Math.min(b.t.length, k + q.length + 60);
        body.push({ s: s, blk: b, snip: (a ? "… " : "") + b.t.slice(a, z) + (z < b.t.length ? " …" : ""), sf: (a ? "… " : "") + b.f.slice(a, z) + (z < b.t.length ? " …" : ""), n: s.blocks.reduce(function (m, x) { return m + (x.f.split(q).length - 1); }, 0) }); break; } }
    });
    top.sort(function (x, y) { return x.score - y.score; });
    hits = top.concat(body); draw(raw, q);
  }
  function draw(raw, q) {
    sel = hits.length ? 0 : -1;
    if (!raw.trim()) { showHist(); return; }
    mode = "res";
    if (!q) { res.innerHTML = '<div class="nt-rnote">Type two letters or more.</div>'; res.hidden = false; return; }
    var shown = hits.slice(0, 40);
    res.innerHTML = (hits.length ? '<div class="nt-rnote">' + hits.length + " section" + (hits.length > 1 ? "s" : "") + (hits.length > 40 ? ", the first 40 shown" : "") + '</div>' : '<div class="nt-rnote">Nothing found.</div>') +
      shown.map(function (h, i) {
        return '<div class="nt-hit' + (i === sel ? " sel" : "") + '" role="option" data-i="' + i + '"><div class="nt-ht">' + marked(h.s.t, h.s.f, q) + (h.s.where ? '<span class="nt-hw">' + esc(h.s.where) + "</span>" : "") + "</div>" +
          (h.snip ? '<div class="nt-hs">' + marked(h.snip, h.sf, q) + (h.n > 1 ? ' <span class="nt-hn">' + h.n + " times here</span>" : "") + "</div>" : "") + "</div>";
      }).join("");
    res.hidden = false;
  }
  function mark1(i) { sel = i; [].forEach.call(res.querySelectorAll(".nt-hit"), function (d, k) { d.classList.toggle("sel", k === sel); if (k === sel) d.scrollIntoView({ block: "nearest" }); }); }
  function lightUp(blk, q) {
    // every occurrence in the block the search landed on, marked for a few seconds where the browser can
    if (!window.CSS || !CSS.highlights || !window.Highlight || !q) return;
    var rs = [], w = document.createTreeWalker(blk, NodeFilter.SHOW_TEXT);
    for (var n = w.nextNode(); n; n = w.nextNode()) {
      if (n.parentNode.closest && n.parentNode.closest(".katex-mathml")) continue;
      var f = fold(n.nodeValue), k = f.indexOf(q);
      while (k >= 0) { var r = document.createRange(); r.setStart(n, k); r.setEnd(n, Math.min(n.nodeValue.length, k + q.length)); rs.push(r); k = f.indexOf(q, k + q.length); }
    }
    if (!rs.length) return;
    CSS.highlights.set("nt-found", new Highlight(rs)); clearTimeout(lightUp.t); lightUp.t = setTimeout(function () { CSS.highlights.delete("nt-found"); }, 4000);
  }
  function choose(i) {
    var h = hits[i]; if (!h) return;
    var target = h.blk ? h.blk.el : h.s.h, q = fold(fin.value.trim()); remember(fin.value);
    res.hidden = true; fin.blur(); find.classList.remove("open");
    var d = target; while (d) { if (d.tagName === "DETAILS") d.open = true; d = d.parentElement; }
    jump(function () { go(target); });
    if (h.blk) { here = target; placeMark(); lastKey = ""; where(); lightUp(target, q); }
  }
  var tq = null;
  fin.addEventListener("input", function () { clearTimeout(tq); tq = setTimeout(function () { if (fin.value !== lastQ) { lastQ = fin.value; search(fin.value); } }, 120); });
  fin.addEventListener("focus", function () { find.classList.add("open"); if (fin.value.trim()) { search(fin.value); } else showHist(); });
  fin.addEventListener("click", function () { if (res.hidden && !fin.value.trim()) showHist(); });
  fin.addEventListener("keydown", function (e) {
    var nItems = res.hidden ? 0 : res.querySelectorAll(".nt-hit").length;
    if (e.key === "ArrowDown") { e.preventDefault(); if (res.hidden && !fin.value.trim()) { showHist(); return; } if (nItems) mark1(Math.min(sel + 1, nItems - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (nItems) mark1(Math.max(sel - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); if (sel >= 0) { if (mode === "hist") pickHist(sel); else choose(sel); } }
    else if (e.key === "Escape") { res.hidden = true; fin.blur(); find.classList.remove("open"); }
  });
  res.addEventListener("mousedown", function (e) {
    if (e.target.closest(".nt-hclear")) { e.preventDefault(); saveHist([]); showHist(); return; }
    var x = e.target.closest(".nt-hx"), d = e.target.closest(".nt-hit");
    if (x && d) { e.preventDefault(); var H = loadHist(); H.splice(+d.getAttribute("data-q"), 1); saveHist(H); showHist(); return; }
    if (!d) return; e.preventDefault();
    if (d.hasAttribute("data-q")) pickHist(+d.getAttribute("data-q")); else choose(+d.getAttribute("data-i"));
  });
  find.querySelector(".nt-find-i").addEventListener("click", function () { fin.focus(); });
  document.addEventListener("click", function (e) { if (!find.contains(e.target)) { res.hidden = true; find.classList.remove("open"); } });
  document.addEventListener("keydown", function (e) {
    var tgt = e.target, typing = /INPUT|SELECT|TEXTAREA/.test(tgt.tagName) || tgt.isContentEditable;
    if (!typing && (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"))) { e.preventDefault(); fin.focus(); fin.select(); }
  });
  state(); applySet(); sync(); pad(); where();
}
/* ---------- the views that stand outside the text: contents, assumptions, concepts, timeline ---------- */
var META_V = [
  ["contents", "Contents", "contents", "Parts, chapters and sections, with listening times. Ticks choose what plays."],
  ["assumptions", "Assumptions", "assumptions", "What each assumption asks and buys, and the sections that use it."],
  ["concepts", "Concepts", "concepts", "What each idea says, what it rests on, and what rests on it."],
  ["timeline", "Timeline", "a-timeline", "The dates of the results the book uses, from Descartes to the present."],
  ["figures", "Figures", null, "Every figure in the book, with the section it belongs to."],
  ["demos", "Demonstrations", null, "The live figures you can change, with the section each belongs to."]];
/* the figures and the demonstrations are listed from the text itself, in reading order */
function metaList(kind) {
  var sel = kind === "figures" ? "figure" : ".nle-card[data-card]", items = [], ch = "", sec = "", n = 0;
  [].forEach.call(document.querySelectorAll("h2[id], h3[id], " + sel), function (e) {
    if (e.closest("#nle-meta") || e.closest(".nle-title, .nle-title-fig") || e.classList.contains("nle-title-fig")) return;
    var tx = function (h) { var c = h.cloneNode(true); [].forEach.call(c.querySelectorAll(".h-end, .say, audio, .nle-kat-src"), function (x) { x.remove(); }); return c.textContent.replace(/\s+/g, " ").trim(); };
    if (e.tagName === "H2") { ch = tx(e); sec = ""; return; }
    if (e.tagName === "H3") { sec = tx(e); return; }
    if (kind === "figures" && e.closest(".nle-card")) return;
    n++; items.push({ el: e, n: n, ch: ch, sec: sec });
  });
  if (!items.length) return null;
  var CI = null; try { CI = JSON.parse(document.querySelector('.nle-card[data-card="concepts"] script').textContent); } catch (e) {}
  var box = el("section", { "class": "nm-view nm-gen", "data-v": kind });
  el("p", { "class": "nm-intro", text: kind === "figures" ? items.length + " figures, in reading order. Choose one to go to it." : items.length + " live figures, in reading order. Each can be changed by hand, and each has a short spoken explanation. Choose one to go to it." }, box);
  var ol = el("ol", { "class": "nm-glist" + (kind === "figures" ? " nm-figs" : "") }, box);
  items.forEach(function (it) {
    var li = el("li", {}, ol), b = el("button", { type: "button", "class": "nm-gi" }, li);
    if (kind === "figures") {
      var sv = it.el.querySelector("svg"), th = el("span", { "class": "nm-th", "aria-hidden": "true" }, b);
      if (sv) { var c = sv.cloneNode(true); c.removeAttribute("id"); if (!c.getAttribute("viewBox")) { var w = parseFloat(sv.getAttribute("width")) || sv.getBoundingClientRect().width, hh = parseFloat(sv.getAttribute("height")) || sv.getBoundingClientRect().height; if (w && hh) c.setAttribute("viewBox", "0 0 " + w + " " + hh); } c.removeAttribute("width"); c.removeAttribute("height"); [].forEach.call(c.querySelectorAll("script, foreignObject"), function (x) { x.remove(); }); th.appendChild(c); }
    }
    var tx = el("span", { "class": "nm-gt" }, b);
    var cap = kind === "figures" ? (it.el.querySelector("figcaption") || {}).textContent || "" : (it.el.getAttribute("data-title") || "").replace(/^Live:\s*/, "");
    cap = cap.replace(/\s+/g, " ").trim(); cap = cap.charAt(0).toUpperCase() + cap.slice(1);
    // a figure keeps the number its caption in the text gives it ("Figure 3."), so the list and the book always agree
    var fn = "";
    if (kind === "figures") { var pc = it.el.nextElementSibling; var m = pc && pc.classList.contains("cap") && /^\s*Figure\s+(\d+)\./.exec(pc.textContent); fn = m ? m[1] : ""; }
    el("b", { text: (fn ? "Figure " + fn + ". " : "") + cap }, tx);
    if (kind !== "figures") { var p = it.el.querySelector(".nc-intro, .nc-try + p, p"); var d = p ? p.textContent.replace(/\s+/g, " ").trim() : ""; if (d) el("span", { "class": "nm-gd", text: d.length > 150 ? d.slice(0, 147).replace(/\s\S*$/, "") + "\u2026" : d }, tx); }
    el("span", { "class": "nm-gw", text: it.ch + (it.sec ? " \u00b7 " + it.sec : "") }, tx);
    b.addEventListener("click", function () { if (window.__nleGo) window.__nleGo(it.el); });
    // the ideas it shows, each a link to that idea in the Concepts view
    var id = CI ? (kind === "figures" ? CI.figs.filter(function (f) { return String(f.n) === fn; }) : CI.demos.filter(function (f) { return f.k === it.el.getAttribute("data-card"); }))[0] : null;
    if (id) { var w = el("div", { "class": "nm-gc" }, li); el("span", { text: id.c.length > 1 ? "Ideas:" : "Idea:" }, w);
      id.c.forEach(function (k) { var q = el("button", { type: "button", text: CI.concepts[k].n }, w); q.addEventListener("click", function () { if (window.__nleConcept) window.__nleConcept(k); }); }); }
  });
  return box;
}
function metaInit() {
  if (document.getElementById("nle-meta")) return;
  var panel = el("div", { id: "nle-meta", role: "dialog", "aria-label": "Contents, assumptions, concepts, timeline, figures and demonstrations", "aria-hidden": "true" }, document.body);
  var inner = el("div", { "class": "nm-in" }, panel);
  var head = el("div", { "class": "nm-head" }, inner);
  var tabs = el("div", { "class": "nm-tabs", role: "tablist" }, head);
  var bx = el("button", { type: "button", "class": "nm-x", title: "Back to the book (Esc)", "aria-label": "Back to the book", html: "Back to the book <span aria-hidden=\"true\">&#10005;</span>" }, head);
  var views = {}, tabB = {}, cur = null;
  function moved(f) { if (window.__nleJump) window.__nleJump(f); else f(); }   // a move by the reader: recorded, so Back undoes it
  META_V.forEach(function (v) {
    if (!v[2]) { var g = metaList(v[0]); if (!g) return; inner.appendChild(g); views[v[0]] = g;
      tabB[v[0]] = el("button", { type: "button", role: "tab", "class": "nm-tab", text: v[1], "aria-selected": "false" }, tabs);
      tabB[v[0]].addEventListener("click", function () { moved(function () { show(v[0]); panel.scrollTop = 0; }); }); return; }
    var h = document.getElementById(v[2]); if (!h) return;
    var stop = h.tagName === "H2" ? /^H[12]$/ : /^H[123]$/, nodes = [h], e = h.nextElementSibling;
    while (e && !stop.test(e.tagName) && e.id !== "nle-top") { nodes.push(e); e = e.nextElementSibling; }
    var sec = el("section", { "class": "nm-view", "data-v": v[0] }, inner);
    nodes.forEach(function (n) { sec.appendChild(n); });
    h.classList.add("nm-h");
    views[v[0]] = sec;
    tabB[v[0]] = el("button", { type: "button", role: "tab", "class": "nm-tab", text: v[1], "aria-selected": "false" }, tabs);
    tabB[v[0]].addEventListener("click", function () { moved(function () { show(v[0]); panel.scrollTop = 0; }); });
  });
  function show(v) {
    cur = v; Object.keys(views).forEach(function (k) { var on = k === v; views[k].classList.toggle("on", on); tabB[k].classList.toggle("on", on); tabB[k].setAttribute("aria-selected", String(on)); });
    document.dispatchEvent(new CustomEvent("nle-meta", { detail: { view: v, open: panel.classList.contains("open") } }));
  }
  function open(v, target) {
    if (!views[v]) return;
    panel.classList.add("open"); panel.setAttribute("aria-hidden", "false"); show(v);
    if (target && target !== views[v].firstElementChild) {
      var d = target; while (d && d !== panel) { if (d.tagName === "DETAILS") d.open = true; d = d.parentElement; }
      panel.scrollTop = target.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - head.offsetHeight - 10;
      target.classList.remove("nt-landed"); void target.offsetWidth; target.classList.add("nt-landed");
      setTimeout(function () { target.classList.remove("nt-landed"); }, 1600);
    } else panel.scrollTop = 0;
  }
  function close() { if (!panel.classList.contains("open")) return; panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true"); document.dispatchEvent(new CustomEvent("nle-meta", { detail: { view: cur, open: false } })); }
  bx.addEventListener("click", function () { moved(close); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open") && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) moved(close); });
  window.__nleMeta = function (v, target) { if (v === false) { close(); return; } if (!v) { var mv = target && target.closest && target.closest(".nm-view"); if (!mv) return false; v = mv.getAttribute("data-v"); } open(v, target); return true; };
  window.__nleMetaOpen = function () { return panel.classList.contains("open") ? cur : null; };
  window.__nleMetaScroll = function (y) { if (y === undefined) return panel.scrollTop; panel.scrollTop = y; };
  // the cards inside are drawn while every view is laid out; then only the chosen view shows
  window.__nleMetaSettle = function () { panel.classList.add("settled"); show(cur || "contents"); };
}

/* ---------- the title figure, animated: four faces come apart, each walks its own edge, and they close again, every edge walked once each way ---------- */
function titleAnimInit() {
  // The frontispiece: random triangulations of a sphere, turning slowly. Each begins as its circle packing on the round
  // sphere, where it is conformal. Then the circles pop one at a time, each on its own random clock; every edge at a
  // popped vertex is pulled toward the geometric mean of the popped edges (rate proportional to log(length / mean)), the popped
  // surface is kept from passing through itself, and the sphere crumples. The boundary matrix is
  // the same throughout: only the metric changes. Then the next triangulation. (Data: frontispiece_data.js.)
  var fig = document.querySelector("figure.nle-title-fig"), F = window.__NLE_FRONTIS;
  if (!fig || fig._a || !F || !F.k || !window.atob || !window.Float64Array) return; fig._a = 1;
  var old = fig.querySelector("svg"); if (!old || !document.createElement("canvas").getContext) return;
  var label = "Random triangulations of a sphere, turning slowly. Each starts as a circle packing on the round sphere. After half a turn the circles pop one at a time; the popped vertices repel one another like charges while their edges hold them together, so the sphere opens into branches and settles. Circles, edges and faint faces keep the color of where they lay on the sphere at the start, so the colors show where each part ends up. After another full turn, a new triangulation.";
  var VB = { x: -1.08, y: -1.08, w: 2.16, h: 2.16 };
  var wrap = document.createElement("div"); wrap.className = "tfa-wrap tfa-sq";
  var cv = document.createElement("canvas"); cv.setAttribute("role", "img"); cv.setAttribute("aria-label", label); wrap.appendChild(cv);
  fig.replaceChild(wrap, old);
  var ctx = cv.getContext("2d"), dpr = 1, sc = 1;
  function size() { dpr = Math.min(2, window.devicePixelRatio || 1); var w = cv.clientWidth || 560; sc = w / VB.w; cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr); }
  var pb = document.createElement("button"); pb.type = "button"; pb.className = "tfa-pp"; wrap.appendChild(pb);
  var IP = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg>',
      IZ = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg>';
  var still = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var t = 0, last = null, run = !still, seen = true, raf = 0;
  function setBtn() { pb.innerHTML = run ? IZ : IP; pb.title = run ? "Pause the animation" : "Play the animation"; pb.setAttribute("aria-label", pb.title); }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function bytes(b) { var s = atob(b), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; }
  function prng(a) { return function () { a = (a + 0x6D2B79F5) | 0; var q = Math.imul(a ^ (a >>> 15), 1 | a); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }
  // timing (seconds within one triangulation's run): fade in, hold the sphere, pop, settle
  var DBG0 = /debug/i.test(location.search + location.hash) && !/nodebug/i.test(location.search + location.hash);   // debug mode (see debugStrip): add "debug" to the address
  var TURN = 40, SPIN = 2 * Math.PI / TURN, FADE = 2, POP0 = FADE + (DBG0 ? 0 : TURN / 2), POPD = 18, T = POP0 + POPD + TURN;   // half a turn before the pops (the whole sphere has been seen), a full turn after
  var DT = 1 / 30, ITER = 4, OMEGA = 0.9, REP = 0.6, FLASH = 0.45, KAP = 0.02, FRT = 0.02, FRCOOL = 15, DAMP = 0.85;
  var TILT = 0.34, NB = 7, K = F.k.length, W = [];
  function tri(k) {
    if (W[k]) return W[k];
    var d = F.k[k], n = d.n, f = new Uint16Array(bytes(d.f)), par = new Uint16Array(bytes(d.p)), off = new Float32Array(bytes(d.o)), th = new Float32Array(bytes(d.t));
    var P0 = new Float64Array(3 * n), i, j;
    // positions: each vertex an offset from its parent in a shortest spanning tree, so tiny clusters keep their shape
    P0[0] = off[0]; P0[1] = off[1]; P0[2] = off[2];
    for (i = 1; i < n; i++) for (j = 0; j < 3; j++) P0[3 * i + j] = P0[3 * par[i] + j] + off[3 * i + j];
    var seenE = {}, ea = [], eb = [];
    for (i = 0; i < f.length; i += 3) for (j = 0; j < 3; j++) { var u = f[i + j], v = f[i + (j + 1) % 3], lo = Math.min(u, v), hi = Math.max(u, v), key = lo * n + hi; if (!seenE[key]) { seenE[key] = 1; ea.push(lo); eb.push(hi); } }
    var m = ea.length, A = new Int32Array(ea), B = new Int32Array(eb), rest0 = new Float64Array(m), deg = new Float64Array(n);
    for (i = 0; i < m; i++) { var dx = P0[3 * B[i]] - P0[3 * A[i]], dy = P0[3 * B[i] + 1] - P0[3 * A[i] + 1], dz = P0[3 * B[i] + 2] - P0[3 * A[i] + 2]; rest0[i] = Math.sqrt(dx * dx + dy * dy + dz * dz); deg[A[i]]++; deg[B[i]]++; }
    // neighbours, for telling apart the pairs that repulsion skips
    var no = new Int32Array(n + 1), nb = new Int32Array(2 * m), fill = new Int32Array(n);
    for (i = 0; i < n; i++) no[i + 1] = no[i] + deg[i];
    for (i = 0; i < m; i++) { nb[no[A[i]] + fill[A[i]]++] = B[i]; nb[no[B[i]] + fill[B[i]]++] = A[i]; }
    var S = new Float32Array(n), Co = new Float32Array(n), rad = new Float64Array(n);
    for (i = 0; i < n; i++) { rad[i] = th[i]; S[i] = Math.sin(th[i]); Co[i] = Math.cos(th[i]); }
    var L = Math.sqrt(4 * Math.PI / (Math.sqrt(3) / 4 * (f.length / 3)));  // spacing that keeps popped vertices apart: equilateral triangles with the sphere's area
    var LMIN = Infinity; for (i = 0; i < m; i++) if (rest0[i] < LMIN) LMIN = rest0[i];   // the shortest edge of the packing
    var HS = 4096;
    var w = { n: n, m: m, A: A, B: B, f: f, P0: P0, rest0: rest0, deg: deg, no: no, nb: nb, tp: new Float64Array(n), rad: rad, wt: new Float64Array(n), seed: 1013 + 7919 * k, S: S, Co: Co, L: L, LMIN: LMIN,
      P: new Float64Array(3 * n), acc: new Float64Array(3 * n), cnt: new Float64Array(n), Nv: new Float64Array(3 * n),
      head: new Int32Array(HS), next: new Int32Array(n), X: new Float32Array(3 * n), comp: new Int32Array(n), cl: new Int32Array(n), co: [], cq: [], cR: [], vq: new Float64Array(4 * n), vR: new Float64Array(9 * n), dirty: true, ts: 0, zoom: 1, popped: 0, br: -1 };
    reset(w); return (W[k] = w);
  }
  function reset(w) { if (w.Vv) w.Vv.fill(0); w.lo = 0; w.hi = 0; w.P.set(w.P0); w.ts = 0; w.zoom = 1; w.popped = 0; w.tp.fill(Infinity); w.rnd = prng(w.seed); w.dirty = true;
    for (var i = 0; i < w.n; i++) { w.vq[4 * i] = 1; w.vq[4 * i + 1] = w.vq[4 * i + 2] = w.vq[4 * i + 3] = 0; for (var j = 0; j < 9; j++) w.vR[9 * i + j] = j % 4 === 0 ? 1 : 0; } }
  // the pieces not yet popped: connected sets of unpopped circles, each moved as one rigid body (shape matching)
  function pieces(w) {
    var n = w.n, tp = w.tp, no = w.no, nb = w.nb, comp = w.comp, cl = w.cl, i, q, k = 0, top = 0;
    comp.fill(-1); w.co = []; w.cq = []; w.cR = [];
    for (i = 0; i < n; i++) {
      if (tp[i] <= w.ts || comp[i] >= 0) continue;
      var start = top; comp[i] = k; cl[top++] = i;
      for (var h = start; h < top; h++) { var v = cl[h]; for (q = no[v]; q < no[v + 1]; q++) { var u = nb[q]; if (comp[u] < 0 && tp[u] > w.ts) { comp[u] = k; cl[top++] = u; } } }
      w.co.push(start); w.cq.push([w.vq[4 * i], w.vq[4 * i + 1], w.vq[4 * i + 2], w.vq[4 * i + 3]]); w.cR.push(new Float64Array(9)); k++;
    }
    w.co.push(top); w.dirty = false;
  }
  function qmat(q, R) { var a = q[0], b = q[1], c = q[2], d = q[3];
    R[0] = a * a + b * b - c * c - d * d; R[1] = 2 * (b * c - a * d); R[2] = 2 * (b * d + a * c);
    R[3] = 2 * (b * c + a * d); R[4] = a * a - b * b + c * c - d * d; R[5] = 2 * (c * d - a * b);
    R[6] = 2 * (b * d - a * c); R[7] = 2 * (c * d + a * b); R[8] = a * a - b * b - c * c + d * d; }
  // the rotation nearest to A (Muller, Bender, Chentanez and Macklin 2016), started from the piece's last rotation
  function nearestRot(A, q, R) {
    var q0 = q[0], q1 = q[1], q2 = q[2], q3 = q[3];
    for (var it = 0; it < 12; it++) {
      qmat(q, R);
      var ox = 0, oy = 0, oz = 0, dd = 0;
      for (var c = 0; c < 3; c++) { var rx = R[c], ry = R[3 + c], rz = R[6 + c], ax = A[c], ay = A[3 + c], az = A[6 + c];
        ox += ry * az - rz * ay; oy += rz * ax - rx * az; oz += rx * ay - ry * ax; dd += rx * ax + ry * ay + rz * az; }
      var s = 1 / (Math.abs(dd) + 1e-12); ox *= s; oy *= s; oz *= s;
      var wn = Math.sqrt(ox * ox + oy * oy + oz * oz); if (wn < 1e-10) break;
      var h = 0.5 * wn, sh = Math.sin(h) / wn, p0 = Math.cos(h), p1 = ox * sh, p2 = oy * sh, p3 = oz * sh;
      var a = q[0], b = q[1], cc = q[2], d = q[3];
      q[0] = p0 * a - p1 * b - p2 * cc - p3 * d; q[1] = p0 * b + p1 * a + p2 * d - p3 * cc; q[2] = p0 * cc - p1 * d + p2 * a + p3 * b; q[3] = p0 * d + p1 * cc - p2 * b + p3 * a;
      var qn = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]); q[0] /= qn; q[1] /= qn; q[2] /= qn; q[3] /= qn;
      if (!(isFinite(q[0]) && isFinite(q[1]) && isFinite(q[2]) && isFinite(q[3]))) { q[0] = q0; q[1] = q1; q[2] = q2; q[3] = q3; break; }  // keep the last good rotation
    }
    qmat(q, R);
  }
  var Am = new Float64Array(9);
  function rigid(w) {
    var P = w.P, P0 = w.P0, cl = w.cl, co = w.co, K = co.length - 1;
    for (var k = 0; k < K; k++) {
      var a0 = co[k], a1 = co[k + 1], cnt = a1 - a0, h, i, cx = 0, cy = 0, cz = 0, rx = 0, ry = 0, rz = 0;
      for (h = a0; h < a1; h++) { i = cl[h]; cx += P[3 * i]; cy += P[3 * i + 1]; cz += P[3 * i + 2]; rx += P0[3 * i]; ry += P0[3 * i + 1]; rz += P0[3 * i + 2]; }
      cx /= cnt; cy /= cnt; cz /= cnt; rx /= cnt; ry /= cnt; rz /= cnt;
      var R = w.cR[k];
      if (cnt < 2) { qmat(w.cq[k], R); continue; }
      Am.fill(0);
      for (h = a0; h < a1; h++) { i = cl[h]; var px = P[3 * i] - cx, py = P[3 * i + 1] - cy, pz = P[3 * i + 2] - cz, qx = P0[3 * i] - rx, qy = P0[3 * i + 1] - ry, qz = P0[3 * i + 2] - rz;
        Am[0] += px * qx; Am[1] += px * qy; Am[2] += px * qz; Am[3] += py * qx; Am[4] += py * qy; Am[5] += py * qz; Am[6] += pz * qx; Am[7] += pz * qy; Am[8] += pz * qz; }
      nearestRot(Am, w.cq[k], R);
      for (h = a0; h < a1; h++) { i = cl[h]; var ux = P0[3 * i] - rx, uy = P0[3 * i + 1] - ry, uz = P0[3 * i + 2] - rz;
        P[3 * i] = cx + R[0] * ux + R[1] * uy + R[2] * uz; P[3 * i + 1] = cy + R[3] * ux + R[4] * uy + R[5] * uz; P[3 * i + 2] = cz + R[6] * ux + R[7] * uy + R[8] * uz; }
    }
  }
  function keepRot(w) { // each unpopped circle remembers its piece's rotation, for drawing and for when pieces split
    var cl = w.cl, co = w.co, K = co.length - 1;
    for (var k = 0; k < K; k++) { var R = w.cR[k], q = w.cq[k]; for (var h = co[k]; h < co[k + 1]; h++) { var i = cl[h]; for (var j = 0; j < 9; j++) w.vR[9 * i + j] = R[j]; for (j = 0; j < 4; j++) w.vq[4 * i + j] = q[j]; } }
  }
  // the k-th pop is due at this time: the rate rises steadily through the run
  function due(w, k) { return POP0 + POPD * Math.sqrt((k + 1) / w.n); }
  // which circle pops: chosen with probability proportional to its number of edges, a count read off the boundary matrix
  function popSome(w) {
    var n = w.n, P = w.P, tp = w.tp, rad = w.rad, wt = w.wt, no = w.no, nb = w.nb, i, q, tot = 0, left = 0;
    if (w.popped >= n || due(w, w.popped) > w.ts) return;
    for (i = 0; i < n; i++) {
      if (tp[i] <= w.ts) { wt[i] = 0; continue; }
      left++; wt[i] = no[i + 1] - no[i]; tot += wt[i];
    }
    while (w.popped < n && due(w, w.popped) <= w.ts) {
      var pick = -1, x = w.rnd() * tot;
      if (tot > 0) { for (i = 0; i < n; i++) if (wt[i] > 0) { x -= wt[i]; pick = i; if (x <= 0) break; } }
      if (pick < 0) { var c = Math.floor(w.rnd() * left); for (i = 0; i < n; i++) if (tp[i] > w.ts && c-- === 0) { pick = i; break; } }
      tp[pick] = w.ts; tot -= wt[pick]; wt[pick] = 0; left--; w.popped++;
      w.dirty = true;
    }
  }
  var HM = 4095;
  function cell(x, y, z) { return ((Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & HM); }
  function adjacent(w, i, j) { for (var q = w.no[i]; q < w.no[i + 1]; q++) if (w.nb[q] === j) return true; return false; }
  function step(w) {
    w.ts += DT;
    var n = w.n, m = w.m, A = w.A, B = w.B, P = w.P, acc = w.acc, cnt = w.cnt, tp = w.tp, L = w.L, ts = w.ts, i, j, q;
    popSome(w); var pc = w.popped; if (w.dirty) pieces(w);
    // the typical popped edge now (geometric mean), which sets how far apart popped vertices keep
    var lg = 0, ln_ = 0;
    for (q = 0; q < m; q++) if (tp[A[q]] <= ts || tp[B[q]] <= ts) { var gx = P[3 * B[q]] - P[3 * A[q]], gy = P[3 * B[q] + 1] - P[3 * A[q] + 1], gz = P[3 * B[q] + 2] - P[3 * A[q] + 2]; lg += Math.log(Math.sqrt(gx * gx + gy * gy + gz * gz) || 1e-300); ln_++; }
    var Lt = ln_ ? Math.exp(lg / ln_) : 1; w.Lt = Lt;
    // the common length that popped edges are pulled toward: their own geometric mean, so no length is imposed; only
    // ratios matter, and the view rescales to fit
    var Lc = Lt; w.Lc = Lc;
    // after the last pop the balance keeps shifting, so the spread of lengths keeps shrinking instead of freezing:
    // the pull grows stronger and the keep-apart distance fades to nothing in the first ten seconds of the final turn
    var after = Math.max(0, ts - POP0 - POPD), fr_ = 1 - ease(after / FRCOOL), kap = KAP * (1 + Math.max(0, after - FRCOOL)), rep_ = REP * (1 - Math.min(1, after / 10));
    // the spring-electrical layout (Fruchterman-Reingold, as in standard graph drawing) for the popped vertices: every
    // pair of popped vertices repels with strength k^2/d, every edge at a popped vertex attracts with strength d^2/k,
    // k being the typical popped edge (scale-free); each vertex moves along its net force, at most a 'temperature'
    if (pc && fr_ > 0) {
      // as in the standard algorithm: a fixed natural length k = 2 / sqrt(n) (the sphere has radius 1), repulsion k^2/d,
      // and a temperature that cools steadily to nothing from the first pop to FRCOOL seconds after the last
      var Fv = w.Fv || (w.Fv = new Float64Array(3 * n)), kk = 2 / Math.sqrt(n), k2 = kk * kk; Fv.fill(0);
      for (i = 0; i < n; i++) {
        if (!(tp[i] <= ts)) continue;
        var xi = P[3 * i], yi = P[3 * i + 1], zi = P[3 * i + 2], fx = 0, fy = 0, fz = 0;
        for (j = i + 1; j < n; j++) {
          if (!(tp[j] <= ts)) continue;
          var ex_ = xi - P[3 * j], ey_ = yi - P[3 * j + 1], ez_ = zi - P[3 * j + 2], dd = ex_ * ex_ + ey_ * ey_ + ez_ * ez_ + 1e-30, fq = k2 / dd;   // k^2/d along the unit vector
          fx += fq * ex_; fy += fq * ey_; fz += fq * ez_; Fv[3 * j] -= fq * ex_; Fv[3 * j + 1] -= fq * ey_; Fv[3 * j + 2] -= fq * ez_;
        }
        Fv[3 * i] += fx; Fv[3 * i + 1] += fy; Fv[3 * i + 2] += fz;
      }
      for (q = 0; q < m; q++) { var a1 = A[q], b1 = B[q]; if (!(tp[a1] <= ts || tp[b1] <= ts)) continue;
        var gx = P[3 * b1] - P[3 * a1], gy = P[3 * b1 + 1] - P[3 * a1 + 1], gz = P[3 * b1 + 2] - P[3 * a1 + 2], dl = Math.sqrt(gx * gx + gy * gy + gz * gz), fa = dl / kk;   // d^2/k along the unit vector
        Fv[3 * a1] += fa * gx; Fv[3 * a1 + 1] += fa * gy; Fv[3 * a1 + 2] += fa * gz; Fv[3 * b1] -= fa * gx; Fv[3 * b1 + 1] -= fa * gy; Fv[3 * b1 + 2] -= fa * gz; }
      var temp = FRT * Math.max(0, 1 - (ts - POP0) / (POPD + FRCOOL));
      for (i = 0; i < n; i++) { if (!(tp[i] <= ts)) continue;
        var fm = Math.sqrt(Fv[3 * i] * Fv[3 * i] + Fv[3 * i + 1] * Fv[3 * i + 1] + Fv[3 * i + 2] * Fv[3 * i + 2]); if (!(fm > 0)) continue;
        // the move is smoothed over recent steps (a damped velocity), so a force that flips back and forth cancels out
        // instead of shaking the vertex, while a steady force still carries it along
        var mv = Math.min(fm, temp) / fm, Vv = w.Vv || (w.Vv = new Float64Array(3 * n));
        for (var cpt = 0; cpt < 3; cpt++) { Vv[3 * i + cpt] = DAMP * Vv[3 * i + cpt] + (1 - DAMP) * mv * Fv[3 * i + cpt]; P[3 * i + cpt] += Vv[3 * i + cpt]; } }
    }
    // each vertex's own scale: the mean length of its edges; popped vertices keep non-neighbours REP times that apart
    var sc_ = w.sc || (w.sc = new Float64Array(n)), smax = 0; sc_.fill(0);
    for (q = 0; q < m; q++) { var hx = P[3 * B[q]] - P[3 * A[q]], hy = P[3 * B[q] + 1] - P[3 * A[q] + 1], hz = P[3 * B[q] + 2] - P[3 * A[q] + 2], hl = Math.sqrt(hx * hx + hy * hy + hz * hz); sc_[A[q]] += hl; sc_[B[q]] += hl; }
    for (i = 0; i < n; i++) { sc_[i] /= w.deg[i]; if (tp[i] <= ts && sc_[i] > smax) smax = sc_[i]; }
    for (var it = 0; it < ITER; it++) {
      acc.fill(0); cnt.set(w.deg);
      for (q = 0; q < m; q++) {
        var a = A[q], b = B[q], dx = P[3 * b] - P[3 * a], dy = P[3 * b + 1] - P[3 * a + 1], dz = P[3 * b + 2] - P[3 * a + 2];
        var ln = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-300, c;
        if (tp[a] <= ts || tp[b] <= ts) {   // a popped edge shrinks toward the shortest edge, at a rate proportional to log(length / shortest)
          // pulled toward the common length at a rate proportional to log(length / common length), in proportion to its own length
          var pull = kap * ln * Math.log(ln / Lc) * ((tp[a] <= ts && tp[b] <= ts) ? 0 : 1);   // edges between popped vertices belong to the layout alone c = (pull > 0 ? Math.min(pull, 0.45 * ln) : Math.max(pull, -0.45 * ln)) / ln;
        } else c = 0.5 * (ln - w.rest0[q]) / ln;
        if (!isFinite(c)) continue;
        acc[3 * a] += c * dx; acc[3 * a + 1] += c * dy; acc[3 * a + 2] += c * dz; acc[3 * b] -= c * dx; acc[3 * b + 1] -= c * dy; acc[3 * b + 2] -= c * dz;
      }
      if (pc && it === 0 && rep_ > 0) {
        // a popped vertex keeps a little apart from every vertex that is not its neighbour (a spatial hash finds the near ones)
        var h = rep_ * Math.min(smax, 4 * Lt) || rep_ * Lt, head = w.head, nx = w.next; head.fill(-1);
        for (i = 0; i < n; i++) { var hc = cell(Math.floor(P[3 * i] / h), Math.floor(P[3 * i + 1] / h), Math.floor(P[3 * i + 2] / h)); nx[i] = head[hc]; head[hc] = i; }
        for (i = 0; i < n; i++) {
          var cx = Math.floor(P[3 * i] / h), cy = Math.floor(P[3 * i + 1] / h), cz = Math.floor(P[3 * i + 2] / h), pi = tp[i] <= ts;
          for (var ox = -1; ox <= 1; ox++) for (var oy = -1; oy <= 1; oy++) for (var oz = -1; oz <= 1; oz++) {
            for (j = head[cell(cx + ox, cy + oy, cz + oz)]; j >= 0; j = nx[j]) {
              if (j <= i || !(pi || tp[j] <= ts)) continue;
              var ex = P[3 * j] - P[3 * i], ey = P[3 * j + 1] - P[3 * i + 1], ez = P[3 * j + 2] - P[3 * i + 2], d2 = ex * ex + ey * ey + ez * ez;
              var hij = rep_ * Math.min(sc_[i], sc_[j]);
              if (d2 >= hij * hij || adjacent(w, i, j)) continue;
              var dl = Math.sqrt(d2) || 1e-300, cc = 0.5 * (dl - hij) / dl; if (!isFinite(cc)) continue;
              acc[3 * i] += cc * ex; acc[3 * i + 1] += cc * ey; acc[3 * i + 2] += cc * ez; acc[3 * j] -= cc * ex; acc[3 * j + 1] -= cc * ey; acc[3 * j + 2] -= cc * ez; cnt[i]++; cnt[j]++;
            }
          }
        }
      }
      for (i = 0; i < n; i++) { var s = OMEGA / cnt[i]; P[3 * i] += s * acc[3 * i]; P[3 * i + 1] += s * acc[3 * i + 1]; P[3 * i + 2] += s * acc[3 * i + 2]; }
      if (pc) rigid(w);
    }
    if (pc) keepRot(w);
    // once every circle has popped, no edge may leave the range of lengths it had a step ago: edges outside it are put
    // back (a few sweeps, one edge at a time), so longest / shortest can only fall
    if (false) {   // (the equal-length stage, no longer used: the figure ends on the branched shape)
      var lo = w.lo, hi = w.hi, sw, mn2 = Infinity, mx2 = 0;
      if (lo > 0) for (sw = 0; sw < 6; sw++) {
        var moved = false;
        for (q = 0; q < m; q++) {
          var a2 = A[q], b2 = B[q], ux = P[3 * b2] - P[3 * a2], uy = P[3 * b2 + 1] - P[3 * a2 + 1], uz = P[3 * b2 + 2] - P[3 * a2 + 2], l2 = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1e-300;
          var tgt = l2 > hi ? hi : l2 < lo ? lo : 0; if (!tgt) continue;
          var cf = 0.5 * (l2 - tgt) / l2; P[3 * a2] += cf * ux; P[3 * a2 + 1] += cf * uy; P[3 * a2 + 2] += cf * uz; P[3 * b2] -= cf * ux; P[3 * b2 + 1] -= cf * uy; P[3 * b2 + 2] -= cf * uz; moved = true;
        }
        if (!moved) break;
      }
      for (q = 0; q < m; q++) { var vx = P[3 * B[q]] - P[3 * A[q]], vy = P[3 * B[q] + 1] - P[3 * A[q] + 1], vz = P[3 * B[q] + 2] - P[3 * A[q] + 2], l3 = Math.sqrt(vx * vx + vy * vy + vz * vz); if (l3 < mn2) mn2 = l3; if (l3 > mx2) mx2 = l3; }
      // the band for the next step: never wider than this one
      w.lo = lo > 0 ? Math.max(lo, mn2) : mn2; w.hi = hi > 0 ? Math.min(hi, mx2) : mx2;
    }
    // keep the centre fixed, and zoom smoothly to fit the 95th-percentile distance from it (one far tip does not
    // make the whole view pulse); a little margin keeps the rest in frame
    var mx = 0, my = 0, mz = 0; for (i = 0; i < n; i++) { mx += P[3 * i]; my += P[3 * i + 1]; mz += P[3 * i + 2]; }
    mx /= n; my /= n; mz /= n;
    var rr = w.rr || (w.rr = new Float64Array(n));
    for (i = 0; i < n; i++) { P[3 * i] -= mx; P[3 * i + 1] -= my; P[3 * i + 2] -= mz; rr[i] = P[3 * i] * P[3 * i] + P[3 * i + 1] * P[3 * i + 1] + P[3 * i + 2] * P[3 * i + 2]; }
    var rs = Array.prototype.slice.call(rr).sort(function (x, y) { return x - y; }), R95 = Math.sqrt(rs[Math.floor(0.95 * (n - 1))]) * 1.15, Rmax = Math.sqrt(rs[n - 1]);
    var R = Math.max(R95, Rmax / 1.05);   // and the farthest vertex always stays inside the frame
    if (R > 0 && isFinite(R)) w.zoom *= Math.pow(1 / R / w.zoom, 0.04);
  }
  function simTo(w, tau, force) { if (tau < w.ts - 1e-9) reset(w); var k = 0; while (w.ts + DT <= tau + 1e-9 && (force || k < 8)) { step(w); k++; } }
  var R = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  function rot(phi) { var c = Math.cos(phi), s = Math.sin(phi), ct = Math.cos(TILT), st = Math.sin(TILT); R = [c, 0, s, st * s, ct, -st * c, -ct * s, st, ct * c]; }
  // colours by place: each edge keeps the colour of where its midpoint lay on the sphere at the start. The sphere is
  // painted onto a ball in OKLab (hue around the axis, lightness a little higher toward one pole): a flat slice of
  // one lightness cannot take a sphere without two opposite points sharing a colour (Borsuk-Ulam). NCOL places,
  // spread evenly (a Fibonacci lattice), each edge given the nearest.
  var NCOL = 120, CEN = new Float64Array(3 * NCOL), COLS = [];
  (function () {
    function srgb(L, A, Bb) {
      var l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * Bb, 3), m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * Bb, 3), q = Math.pow(L - 0.0894841775 * A - 1.2914855480 * Bb, 3);
      return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * q, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * q, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * q];
    }
    function gam(x) { x = Math.max(0, Math.min(1, x)); return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055)); }
    for (var c = 0; c < NCOL; c++) {
      var y = 1 - 2 * (c + 0.5) / NCOL, r = Math.sqrt(1 - y * y), ph = c * Math.PI * (3 - Math.sqrt(5)), x = r * Math.cos(ph), zz = r * Math.sin(ph);
      CEN[3 * c] = x; CEN[3 * c + 1] = y; CEN[3 * c + 2] = zz;
      var L = 0.55 + 0.08 * y, k = 0.15, rgb;
      for (;;) { rgb = srgb(L, k * x, k * zz); if (rgb.every(function (v) { return v >= -1e-4 && v <= 1.0001; }) || k < 0.01) break; k -= 0.004; }  // pull in to the screen's gamut
      COLS.push("rgb(" + rgb.map(gam).join(",") + ")");
    }
  })();
  function nearestCol(x, y, z) { var best = -9, bi = 0; for (var c = 0; c < NCOL; c++) { var d = x * CEN[3 * c] + y * CEN[3 * c + 1] + z * CEN[3 * c + 2]; if (d > best) { best = d; bi = c; } } return bi; }
  function edgeColours(w) {
    var m = w.m, A = w.A, B = w.B, P0 = w.P0, ec = new Uint8Array(m);
    for (var e = 0; e < m; e++) ec[e] = nearestCol(P0[3 * A[e]] + P0[3 * B[e]], P0[3 * A[e] + 1] + P0[3 * B[e] + 1], P0[3 * A[e] + 2] + P0[3 * B[e] + 2]);
    return ec;
  }
  function faceColours(w) {
    var f = w.f, nf = f.length / 3, P0 = w.P0, ec = new Uint8Array(nf);
    for (var e = 0; e < nf; e++) {
      var a = f[3 * e], b = f[3 * e + 1], cc = f[3 * e + 2];
      var x = P0[3 * a] + P0[3 * b] + P0[3 * cc], y = P0[3 * a + 1] + P0[3 * b + 1] + P0[3 * cc + 1], z = P0[3 * a + 2] + P0[3 * b + 2] + P0[3 * cc + 2], best = -9, bi = 0;
      for (var c = 0; c < NCOL; c++) { var d = x * CEN[3 * c] + y * CEN[3 * c + 1] + z * CEN[3 * c + 2]; if (d > best) { best = d; bi = c; } }
      ec[e] = bi;
    }
    return ec;
  }
  // depth of field, a subtle cue: of the NB depth bands (measured from the figure's centroid), the farthest two get a
  // 0.8-pixel Gaussian blur, the next one 0.4 pixels, and the rest (the centroid's band and everything nearer) stay sharp
  var LAYERS = [[0, 2, 0.8], [2, 3, 0.4], [3, NB, 0]];
  function project(w) {
    var n = w.n, P = w.P, X = w.X, z = w.zoom;
    for (var i = 0; i < n; i++) { var x = P[3 * i] * z, y = P[3 * i + 1] * z, q = P[3 * i + 2] * z;
      X[3 * i] = R[0] * x + R[1] * y + R[2] * q; X[3 * i + 1] = -(R[3] * x + R[4] * y + R[5] * q); X[3 * i + 2] = R[6] * x + R[7] * y + R[8] * q; }
    // depth is measured from the figure's own centroid, in units of its own depth spread (twice the root mean square),
    // so the soft far half is always the far side of the figure, however it is turned or shaped
    var zc = 0, zv = 0; for (i = 0; i < n; i++) zc += X[3 * i + 2]; zc /= n;
    for (i = 0; i < n; i++) { var dz_ = X[3 * i + 2] - zc; zv += dz_ * dz_; }
    var zs = 2 * Math.sqrt(zv / n) || 1; w.zc = zc; w.zs = zs;
    function band(zz) { return Math.max(0, Math.min(NB - 1, Math.floor(((zz - zc) / zs + 1) * 0.5 * NB))); }
    // sort the faces by depth band and colour (a counting sort)
    var f = w.f, nf = f.length / 3, NK = NB * NCOL;
    if (!w.ec) { w.ec = faceColours(w); w.sk = new Int32Array(nf); w.kc = new Int32Array(NK + 1); w.sx = new Int32Array(nf); }
    var sk = w.sk, kc = w.kc, ec = w.ec, sx = w.sx; kc.fill(0);
    for (var e = 0; e < nf; e++) {
      var j = band((X[3 * f[3 * e] + 2] + X[3 * f[3 * e + 1] + 2] + X[3 * f[3 * e + 2] + 2]) / 3);
      sk[e] = j * NCOL + ec[e]; kc[sk[e] + 1]++;
    }
    for (e = 0; e < NK; e++) kc[e + 1] += kc[e];
    var pos = kc.slice(0, NK); for (e = 0; e < nf; e++) sx[pos[sk[e]]++] = e;
    // and the edges, the same way
    var m = w.m, A = w.A, B = w.B;
    if (!w.eec) { w.eec = edgeColours(w); w.esk = new Int32Array(m); w.ekc = new Int32Array(NK + 1); w.esx = new Int32Array(m); }
    var esk = w.esk, ekc = w.ekc, eec = w.eec, esx = w.esx; ekc.fill(0);
    for (e = 0; e < m; e++) { var j2 = band((X[3 * A[e] + 2] + X[3 * B[e] + 2]) * 0.5); esk[e] = j2 * NCOL + eec[e]; ekc[esk[e] + 1]++; }
    for (e = 0; e < NK; e++) ekc[e + 1] += ekc[e];
    var pos2 = ekc.slice(0, NK); for (e = 0; e < m; e++) esx[pos2[esk[e]]++] = e;
  }
  // one depth layer of one triangulation: the far bands (back) or the near ones, into the context g
  function drawLayer(w, wt, k, g, j0, j1) {   // the depth bands j0 .. j1-1; the circles go with the nearest layer
    var back = j1 < NB;
    var n = w.n, X = w.X, z = w.zoom, i, j, ts = w.ts, tp = w.tp;
    if (!back) {
      var fr = 1 - ease((ts - POP0) / 2);   // the sphere's outline fades as the first circles pop
      if (fr > 0.01) { g.globalAlpha = wt * 0.3 * fr; g.strokeStyle = "#3e4c59"; g.lineWidth = 1.1 / k; g.beginPath(); g.arc(0, 0, z, 0, 2 * Math.PI); g.stroke(); }
      // the circles not yet popped, carried with their pieces, each in the colour of its centre at the start;
      // a popping circle swells and fades. Grouped by facing (three bands) and colour, so each group is one stroke.
      if (!w.vc) { w.vc = new Uint8Array(n); for (i = 0; i < n; i++) w.vc[i] = nearestCol(w.P0[3 * i], w.P0[3 * i + 1], w.P0[3 * i + 2]); }
      var P0 = w.P0, S = w.S, Co = w.Co, Q = w.vR, vc = w.vc, CK = 3 * NCOL;
      if (!w.ck) { w.ck = new Int32Array(CK + 1); w.ckey = new Int32Array(n); w.cord = new Int32Array(n); w.cgeo = new Float64Array(6 * n); }
      var ckc = w.ck, ckey = w.ckey, cord = w.cord, geo = w.cgeo, flashes = []; ckc.fill(0);
      for (i = 0; i < n; i++) {
        ckey[i] = -1;
        var age = ts - tp[i], grow = 1, fade = 1;
        if (age >= FLASH) continue;
        if (age >= 0) { var gg = age / FLASH; grow = 1 + 0.6 * gg; fade = 1 - gg; }
        var r = S[i] * z * grow; if (r * k < 0.7) continue;
        var b9 = 9 * i, n0 = P0[3 * i], n1 = P0[3 * i + 1], n2 = P0[3 * i + 2];
        var nx = Q[b9] * n0 + Q[b9 + 1] * n1 + Q[b9 + 2] * n2, ny = Q[b9 + 3] * n0 + Q[b9 + 4] * n1 + Q[b9 + 5] * n2, nz = Q[b9 + 6] * n0 + Q[b9 + 7] * n1 + Q[b9 + 8] * n2;
        var mx = R[0] * nx + R[1] * ny + R[2] * nz, my = -(R[3] * nx + R[4] * ny + R[5] * nz), mz = R[6] * nx + R[7] * ny + R[8] * nz;
        if (mz <= 0.03) continue;
        var o6 = 6 * i; geo[o6] = (mx * Co[i] - mx) * z + X[3 * i]; geo[o6 + 1] = (my * Co[i] - my) * z + X[3 * i + 1]; geo[o6 + 2] = r * mz; geo[o6 + 3] = r; geo[o6 + 4] = Math.atan2(my, mx); geo[o6 + 5] = mz;
        if (age >= 0) { flashes.push(i, fade); continue; }
        ckey[i] = Math.min(2, Math.floor(mz * 3)) * NCOL + vc[i]; ckc[ckey[i] + 1]++;
      }
      for (i = 0; i < CK; i++) ckc[i + 1] += ckc[i];
      var cpos = ckc.slice(0, CK); for (i = 0; i < n; i++) if (ckey[i] >= 0) cord[cpos[ckey[i]]++] = i;
      g.lineWidth = 0.8 / k;
      function ell(i) { var o = 6 * i; g.moveTo(geo[o] + geo[o + 2] * Math.cos(geo[o + 4]), geo[o + 1] + geo[o + 2] * Math.sin(geo[o + 4])); g.ellipse(geo[o], geo[o + 1], geo[o + 2], geo[o + 3], geo[o + 4], 0, 2 * Math.PI); }
      for (var key = 0; key < CK; key++) {
        var c0 = ckc[key], c1 = ckc[key + 1]; if (c0 === c1) continue;
        var band = Math.floor(key / NCOL); g.strokeStyle = COLS[key % NCOL]; g.globalAlpha = wt * (0.18 + 0.14 * band); g.beginPath();
        for (var hh = c0; hh < c1; hh++) ell(cord[hh]);
        g.stroke();
      }
      for (var fi = 0; fi < flashes.length; fi += 2) { i = flashes[fi]; g.strokeStyle = COLS[vc[i]]; g.globalAlpha = wt * 0.5 * flashes[fi + 1] * (0.4 + 0.6 * geo[6 * i + 5]); g.beginPath(); ell(i); g.stroke(); }
    }
    // faces, translucent, each in the colour of its place at the start; far bands first, so near ones lie on top
    var f = w.f, kc = w.kc, sx = w.sx;
    for (j = j0; j < j1; j++) {
      var ff = j / (NB - 1); g.globalAlpha = wt * (0.012 + 0.035 * ff);
      for (var c = 0; c < NCOL; c++) {
        var key = j * NCOL + c, s0 = kc[key], s1 = kc[key + 1]; if (s0 === s1) continue;
        g.fillStyle = COLS[c];
        for (var h = s0; h < s1; h++) { var e = sx[h], a = f[3 * e], b = f[3 * e + 1], cc = f[3 * e + 2];
          g.beginPath(); g.moveTo(X[3 * a], X[3 * a + 1]); g.lineTo(X[3 * b], X[3 * b + 1]); g.lineTo(X[3 * cc], X[3 * cc + 1]); g.closePath(); g.fill(); }
      }
      // the edges of this band over its faces, in the same colours
      var EA = w.A, EB = w.B, ekc = w.ekc, esx = w.esx; g.lineWidth = 0.65 / k; g.globalAlpha = wt * Math.min(1, 0.06 + 0.55 * ff * ff);
      for (c = 0; c < NCOL; c++) {
        var key2 = j * NCOL + c, t0 = ekc[key2], t1 = ekc[key2 + 1]; if (t0 === t1) continue;
        g.strokeStyle = COLS[c]; g.beginPath();
        for (h = t0; h < t1; h++) { e = esx[h]; g.moveTo(X[3 * EA[e]], X[3 * EA[e] + 1]); g.lineTo(X[3 * EB[e]], X[3 * EB[e] + 1]); }
        g.stroke();
      }
    }
  }
  // depth of field: the far layer is drawn at reduced resolution and laid down slightly blurred behind the near one
  var offs = [], canBlur = "filter" in ctx;
  function layerCanvas(i) { if (!offs[i]) { var c = document.createElement("canvas"); offs[i] = { c: c, g: c.getContext("2d") }; } var o = offs[i]; if (o.c.width !== cv.width) { o.c.width = cv.width; o.c.height = cv.height; } return o; }
  // debug: a strip of distributions under the frontispiece, shown when the address contains "debug" (Alt-click toggles it)
  var dbg = DBG0;
  var dbgBr = null, dcv = document.createElement("canvas"), dctx = dcv.getContext("2d"); dcv.className = "tfa-dbg"; dcv.setAttribute("aria-hidden", "true");
  dcv.style.cssText = "display:block;width:100%;height:auto;aspect-ratio:560/150";
  function dbgShow() { if (dbg && !dcv.parentNode) wrap.insertBefore(dcv, cv.nextSibling); if (!dbg && dcv.parentNode) dcv.parentNode.removeChild(dcv); }
  dbgShow();
  cv.addEventListener("click", function (e) { if (e.altKey) { dbg = !dbg; dbgShow(); draw(true); } });
  function debugStrip(w, k) {
    var m = w.m, A = w.A, B = w.B, P = w.P, f = w.f, nf = f.length / 3, NBIN = 40, i, q;
    var lens = new Float64Array(m), lg = 0, lmin = Infinity, lmax = 0;
    for (q = 0; q < m; q++) { var dx = P[3 * B[q]] - P[3 * A[q]], dy = P[3 * B[q] + 1] - P[3 * A[q] + 1], dz = P[3 * B[q] + 2] - P[3 * A[q] + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz);
      lens[q] = l; lg += Math.log(l || 1e-300); if (l < lmin) lmin = l; if (l > lmax) lmax = l; }
    var gm = Math.exp(lg / m), sd = 0; for (q = 0; q < m; q++) { var u = Math.log((lens[q] || 1e-300) / gm); sd += u * u; } sd = Math.sqrt(sd / m);
    var hl = new Int32Array(NBIN), ha = new Int32Array(NBIN), RL = Math.max(Math.log10(gm / lmin), Math.log10(lmax / gm));
    RL = RL > 1 ? Math.ceil(RL) : Math.ceil(RL * 10) / 10 || 0.1;   // the length axis spans +-RL decades, narrowing as the spread does
    for (q = 0; q < m; q++) { var b = Math.floor((Math.log10((lens[q] || 1e-300) / gm) + RL) / (2 * RL) * NBIN); hl[Math.max(0, Math.min(NBIN - 1, b))]++; }
    function len(a, b) { var dx = P[3 * b] - P[3 * a], dy = P[3 * b + 1] - P[3 * a + 1], dz = P[3 * b + 2] - P[3 * a + 2]; return Math.sqrt(dx * dx + dy * dy + dz * dz); }
    for (q = 0; q < nf; q++) { var a = f[3 * q], b2 = f[3 * q + 1], c = f[3 * q + 2], la = len(b2, c), lb = len(a, c), lc = len(a, b2);
      [[la, lb, lc], [lb, la, lc], [lc, la, lb]].forEach(function (t3) { var cs = (t3[1] * t3[1] + t3[2] * t3[2] - t3[0] * t3[0]) / (2 * t3[1] * t3[2] || 1e-300);
        var ang = Math.acos(Math.max(-1, Math.min(1, cs))) * 180 / Math.PI; ha[Math.max(0, Math.min(NBIN - 1, Math.floor(ang / 180 * NBIN)))]++; }); }
    // drawn on its own strip under the figure, in device pixels, with proper axes
    var W = cv.width, d = dpr, H = Math.round(W * 150 / 560); if (dcv.width !== W || dcv.height !== H) { dcv.width = W; dcv.height = H; }
    dcv.style.aspectRatio = "560/150";
    var ctx = dctx, ml = 48 * d, gap = 26 * d, top = 26 * d, ph = 70 * d, pw = (W - ml - gap - ml - 40 * d) / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
    ctx.font = (10 * d) + "px ui-monospace, Menlo, monospace"; ctx.fillStyle = "#1f2933"; ctx.textBaseline = "alphabetic";
    ctx.fillText("t " + w.ts.toFixed(1) + " s   popped " + w.popped + "/" + w.n + "   longest/shortest " + (lmax / lmin).toPrecision(3) + "   sd(ln length) " + sd.toFixed(3), 10 * d, 13 * d);
    function niceUp(v) { if (v <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), r = v / p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * p; }
    // a histogram with a count axis on the left and labelled ticks underneath; xt holds [fraction along, label]
    function hist(h, x0, title, xt, refs, unit) {
      var mx = 0, j; for (j = 0; j < NBIN; j++) if (h[j] > mx) mx = h[j];
      var ym = niceUp(mx), base = top + ph;
      ctx.fillStyle = "#f0f2f5"; ctx.fillRect(x0, top, pw, ph);
      ctx.strokeStyle = "#d5dbe2"; ctx.lineWidth = d; ctx.beginPath();
      [0.5, 1].forEach(function (yf) { var y = Math.round(base - yf * ph) + 0.5; ctx.moveTo(x0, y); ctx.lineTo(x0 + pw, y); }); ctx.stroke();
      ctx.fillStyle = "#3e4c59";
      for (j = 0; j < NBIN; j++) { var bh = h[j] / ym * ph; ctx.fillRect(x0 + j * pw / NBIN + 0.5 * d, base - bh, pw / NBIN - d, bh); }
      refs.forEach(function (r) { ctx.fillStyle = "#b3261e"; ctx.fillRect(x0 + r * pw - 0.5 * d, top, d, ph); });
      // axes
      ctx.strokeStyle = "#52606d"; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0, base); ctx.lineTo(x0 + pw, base); ctx.stroke();
      ctx.fillStyle = "#52606d"; ctx.textAlign = "right";
      [[0, "0"], [0.5, String(ym / 2)], [1, String(ym)]].forEach(function (yt) { var y = base - yt[0] * ph; ctx.fillRect(x0 - 3 * d, y, 3 * d, d); ctx.fillText(yt[1], x0 - 5 * d, y + 3.5 * d); });
      ctx.textAlign = "center";
      xt.forEach(function (tk) { var x = x0 + tk[0] * pw; ctx.fillRect(x - 0.5 * d, base, d, 3 * d); ctx.fillText(tk[1], x, base + 13 * d); });
      ctx.textAlign = "left"; ctx.fillText(title, x0, base + 27 * d);
      ctx.save(); ctx.translate(x0 - 38 * d, top + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = "center"; ctx.fillText(unit, 0, 0); ctx.restore(); ctx.textAlign = "left";
    }
    // length ticks, evenly spaced on the log axis: plain numbers when the range is narrow, powers of ten when wide
    var lt = [], nt, ti;
    if (RL <= 2) { for (ti = -2; ti <= 2; ti++) { var lv = ti * RL / 2; lt.push([(lv + RL) / (2 * RL), String(Number(Math.pow(10, lv).toPrecision(2)))]); } }
    else { var st = Math.max(1, Math.ceil(RL / 3)); for (ti = -Math.floor(RL / st) * st; ti <= RL; ti += st) lt.push([(ti + RL) / (2 * RL), ti === 0 ? "1" : "10^" + ti]); }
    hist(hl, ml, "edge length / geometric mean (log scale)", lt, [0.5], "edges");
    var at = []; for (ti = 0; ti <= 180; ti += 30) at.push([ti / 180, ti + "\u00b0"]);
    hist(ha, ml + pw + gap + ml - 10 * d, "corner angle (60\u00b0 equilateral)", at, [1 / 3], "corners");
  }
  function draw(force) {
    // debug: stop on the last frame of the triangulation that was playing, rather than going on to the next
    if (dbg && run && !force) { var cbr = Math.floor(t / T); if (dbgBr === null) dbgBr = cbr; if (cbr > dbgBr) { t = (dbgBr + 1) * T - 1e-6; run = false; last = null; setBtn(); } }   // just before the end, never earlier than the simulation has reached
    var br = Math.floor(t / T), u = t - br * T, k = sc * dpr;
    rot(still ? 0.6 : SPIN * t);
    var cur = tri(br % K); if (cur.br !== br) { reset(cur); cur.br = br; } simTo(cur, u, force);
    var f = br > 0 && u < FADE ? ease(u / FADE) : 1, prev = null;
    if (f < 1) { prev = tri((br - 1) % K); if (prev.br !== br - 1) { reset(prev); prev.br = br - 1; } simTo(prev, T, true); }
    if (prev) project(prev); project(cur);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.globalAlpha = 1;
    // everything at full resolution; the far layers are drawn apart, then laid down with their blur, far first
    for (var li = 0; li < LAYERS.length; li++) {
      var Ly = LAYERS[li], blur = canBlur ? Ly[2] : 0, g = ctx, o = null;
      if (blur) { o = layerCanvas(li); g = o.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, o.c.width, o.c.height); }
      g.setTransform(k, 0, 0, k, -VB.x * k, -VB.y * k); g.lineCap = "round";
      if (prev) drawLayer(prev, 1 - f, k, g, Ly[0], Ly[1]); drawLayer(cur, f, k, g, Ly[0], Ly[1]);
      g.globalAlpha = 1;
      if (blur) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = "blur(" + (blur * dpr) + "px)"; ctx.drawImage(o.c, 0, 0); ctx.filter = "none"; }
    }
    ctx.globalAlpha = 1;
    if (dbg) debugStrip(cur, k);
  }
  var lastDraw = 0;
  function tick() { var now = performance.now(); if (last !== null) t += Math.min(0.25, (now - last) / 1000); last = now; if (now - lastDraw < 28) return; lastDraw = now; draw(false); }
  function frame() { raf = 0; tick(); if (run && seen) raf = requestAnimationFrame(frame); else last = null; }
  function go() { if (!raf && run && seen) raf = requestAnimationFrame(frame); }
  setInterval(function () { if (run && seen && performance.now() - lastDraw > 80) tick(); }, 40);
  pb.addEventListener("click", function () { run = !run; if (!run) last = null;
    // debug: after a stop on a last frame, play goes on to the next triangulation
    if (run && dbg) { var nb_ = Math.floor(t / T); if (t - nb_ * T > T - 0.1) t = (nb_ + 1) * T; dbgBr = Math.floor(t / T); }
    setBtn(); go(); });
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; go(); }).observe(wrap);
  window.addEventListener("resize", function () { size(); draw(true); });
  fig.__at = function (x) { t = x; draw(true); };
  size(); setBtn(); draw(true); go();
}
/* ---------- the contents chooses what plays: a tick on each part, chapter and section, and a play button ---------- */
function tocPlayInit() {
  var S = window.__say, t = document.querySelector("#nle-meta .nle-toc") || document.querySelector(".nle-toc");
  if (!S || !t || t._p) return; t._p = 1;
  var idx = {}; for (var i = 0; i < S.n; i++) { var id = S.idOf(i); if (id) idx[id] = i; }
  var I_PLAY = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg>';
  var rows = [];
  function idsIn(box) { return [].slice.call(box.querySelectorAll('a[href^="#"]')).map(function (a) { return decodeURIComponent(a.getAttribute("href").slice(1)); }); }
  function addRow(host, box, own) {
    var a = host.querySelector(':scope > a[href^="#"]'); if (!a) return;
    var list = idsIn(box).map(function (id) { return idx[id]; }).filter(function (v) { return v !== undefined; });
    list = list.filter(function (v, k) { return list.indexOf(v) === k; });
    if (!list.length) return;
    var cb = document.createElement("input"); cb.type = "checkbox"; cb.className = "toc-cb"; cb.title = "Play this in turn"; cb.setAttribute("aria-label", "Queue " + a.textContent);
    host.insertBefore(cb, a);
    var pb = document.createElement("button"); pb.type = "button"; pb.className = "toc-play"; pb.title = "Play from here"; pb.setAttribute("aria-label", "Play from " + a.textContent); pb.innerHTML = I_PLAY;
    host.appendChild(pb);
    var r = { host: host, cb: cb, list: list, own: own !== undefined ? idx[own] : (list.length === 1 ? list[0] : -1) }; rows.push(r);
    cb.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); var v = !r.list.every(function (i) { return S.sel(i); }); r.list.forEach(function (i) { S.sel(i, v); }); S.prime(); setTimeout(S.paint, 0); });
    pb.addEventListener("click", function (e) { e.stopPropagation(); e.preventDefault(); S.play(r.list[0]); });
  }
  t.querySelectorAll("summary").forEach(function (sm) { addRow(sm, sm.parentElement, decodeURIComponent((sm.querySelector('a[href^="#"]') || { getAttribute: function () { return "#"; } }).getAttribute("href").slice(1))); });
  t.querySelectorAll("li").forEach(function (li) { addRow(li, li); });
  // a line above the tree
  var ctl = document.createElement("div"); ctl.className = "toc-q";
  ctl.innerHTML = '<span class="toc-qh">Ticked sections play in order; &#9654; starts at a line.</span>';
  t.insertBefore(ctl, t.firstChild);
  S.hook = function () {
    var c = S.cur(), n = 0, T = 0; for (var i = 0; i < S.n; i++) if (S.sel(i)) { n++; T += S.secs(i); }
    rows.forEach(function (r) { var k = r.list.filter(function (i) { return S.sel(i); }).length; r.cb.checked = k === r.list.length; r.cb.indeterminate = k > 0 && k < r.list.length; r.host.classList.toggle("toc-cur", r.own >= 0 && r.own === c); });
  };
  S.hook();
}
function escH(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
/* ---------- the contents tree ---------- */
function tocInit() {
  document.querySelectorAll(".nle-toc").forEach(function (t) {
    if (t._i) return; t._i = 1;
    // the whole book as the top line of the tree: its tick takes every section, its time is the book's, its play starts at the top
    var parts = [].slice.call(t.querySelectorAll(":scope > details.toc-part")), h1 = document.querySelector("h1[id]");
    if (parts.length && h1 && !t.querySelector("details.toc-root")) {
      var ids = document.getElementById("about-this-book") ? ["about-this-book"] : []; parts.forEach(function (p) { var b = p.querySelector(":scope > summary .b.t"); if (b) ids = ids.concat((b.getAttribute("data-ids") || "").split(" ").filter(Boolean)); });
      var root = document.createElement("details"); root.className = "toc-root"; root.open = true;
      var sm = document.createElement("summary"), ra = document.createElement("a"); ra.href = "#" + h1.id; ra.textContent = [].slice.call(h1.childNodes).filter(function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join("").trim() || h1.id; sm.appendChild(ra);
      var rb = document.createElement("span"); rb.className = "b t"; rb.setAttribute("data-ids", ids.join(" ")); sm.appendChild(rb);
      root.appendChild(sm); t.insertBefore(root, parts[0]); parts.forEach(function (p) { root.appendChild(p); });
    }
    function secs(id) { var h = document.getElementById(id); if (!h) return 0; var b = h.querySelector(".say-t"); if (!b) return 0; var m = (b.getAttribute("data-total") || "").split(":"); return m.length === 2 ? (+m[0]) * 60 + (+m[1]) : 0; }
    t.querySelectorAll(".b.t").forEach(function (b) {
      var T = 0; (b.getAttribute("data-ids") || "").split(" ").forEach(function (id) { if (id) T += secs(id); });
      if (!T) { b.remove(); return; }
      b.textContent = T >= 3600 ? Math.floor(T / 3600) + " h " + ("0" + Math.floor(T % 3600 / 60)).slice(-2) + " min" : T >= 60 ? Math.round(T / 60) + " min" : T + " s";
      b.title = "listening time";
    });
    t.querySelectorAll("summary a").forEach(function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); var id = decodeURIComponent(a.getAttribute("href").slice(1)), h = document.getElementById(id); if (h && window.__nleGo) { window.__nleGo(h); return; } if (h) { h.scrollIntoView({ behavior: "instant", block: "start" }); history.replaceState(null, "", "#" + id); } });
    });
    t.querySelectorAll(".toc-ctl button").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-a");
        t.querySelectorAll("details.toc-part").forEach(function (d) { d.open = a !== "close"; });
        t.querySelectorAll("details.toc-ch").forEach(function (d) { d.open = a === "open"; });
      });
    });
  });
}

// the live figures in the text are numbered through the book, like the figures: "Demonstration 3. A circuit of three resistors"
function demoNumbers() {
  var k = 0;
  document.querySelectorAll(".nle-card[data-card]").forEach(function (r) {
    if (r._dn || !r.querySelector(":scope > button.say-card")) return; r._dn = 1; k++;
    var t = (r.getAttribute("data-title") || "").replace(/^Live:\s*/, "").trim();
    r.setAttribute("data-num", k); r.setAttribute("data-title", "Demonstration " + k + ". " + t.charAt(0).toUpperCase() + t.slice(1));
  });
}
// numbers line up on their last digit: a column whose entries are all numbers is set flush right, its heading too
function numAlign() {
  var NUM = /^[\u2212\-+]?\d[\d\u202f\u2009 ,.\/]*$/, DASH = /^[\u2013\u2014\-]?$/;
  document.querySelectorAll("table").forEach(function (t) {
    if (t._na || t.closest(".nle-card, #nle-meta .nle-toc")) return; t._na = 1;
    var rows = [].slice.call(t.querySelectorAll("tbody tr")); if (!rows.length) return;
    var n = Math.max.apply(null, rows.map(function (r) { return r.children.length; }));
    for (var j = 0; j < n; j++) {
      var cells = rows.map(function (r) { return r.children[j]; }).filter(Boolean), seen = 0, ok = cells.length > 0;
      cells.forEach(function (c) { var x = c.textContent.replace(/\s+/g, " ").trim(); if (NUM.test(x)) seen++; else if (!DASH.test(x)) ok = false; });
      if (!ok || !seen) continue;
      cells.forEach(function (c) { c.style.textAlign = "right"; c.style.fontVariantNumeric = "tabular-nums"; });
      var h = t.querySelector("thead tr"); if (h && h.children[j]) h.children[j].style.textAlign = "right";
    }
  });
}
function start() { demoNumbers(); numAlign(); titleAnimInit(); tocInit(); assumesInit(); metaInit(); navInit(); linksInit(); cardSayInit(); followInit(); document.querySelectorAll(".nle-card[data-card]").forEach(function (r) { if (!r._m) { r._m = 1; mount(r); } }); if (window.__nleMetaSettle) window.__nleMetaSettle(); tocPlayInit(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".ln-copy"); if (!b) return; var pre = b.parentNode.querySelector("pre.ln"), t = pre.textContent.replace(/\u200b/g, "");
  function say(x) { b.textContent = x; setTimeout(function () { b.textContent = "Copy the file"; }, 1800); }
  function byHand() { var a = document.createElement("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (x) {} a.remove(); say(ok ? "Copied" : "Select the text and copy it"); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say("Copied"); }, byHand); else byHand(); });
