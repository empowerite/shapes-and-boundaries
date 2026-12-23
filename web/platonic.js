// The five Platonic solids of Figure 7, turning.
(function(){
var gs = document.querySelectorAll("g.plat"); if (!gs.length) return;
var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var S = [];
gs.forEach(function(g){
  var o = {g: g, V: JSON.parse(g.dataset.v), E: JSON.parse(g.dataset.e), EF: JSON.parse(g.dataset.ef), FV: JSON.parse(g.dataset.fv), VF: JSON.parse(g.dataset.vf),
           cx: +g.dataset.cx, cy: +g.dataset.cy, sc: +g.dataset.sc, a: +g.dataset.a, b: +g.dataset.b,
           L: g.querySelectorAll("line"), C: g.querySelectorAll("circle")};
  S.push(o);
});
function frame(t){
  S.forEach(function(o){
    var a = o.a + (still ? 0 : t * 0.00016), b = o.b, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    var Q = o.V.map(function(v){ var x = v[0] * ca + v[2] * sa, z = -v[0] * sa + v[2] * ca, y = v[1] * cb - z * sb; z = v[1] * sb + z * cb; return [x, y, z]; });
    var fz = o.FV.map(function(f){ var s = 0; f.forEach(function(v){ s += Q[v][2]; }); return s; });
    o.E.forEach(function(e, k){
      var l = o.L[k], p = Q[e[0]], q = Q[e[1]], back = o.EF[k].every(function(f){ return fz[f] < 0; });
      l.setAttribute("x1", (o.cx + o.sc * p[0]).toFixed(1)); l.setAttribute("y1", (o.cy - o.sc * p[1]).toFixed(1));
      l.setAttribute("x2", (o.cx + o.sc * q[0]).toFixed(1)); l.setAttribute("y2", (o.cy - o.sc * q[1]).toFixed(1));
      l.setAttribute("stroke-width", back ? 1 : 1.6); l.setAttribute("opacity", back ? 0.55 : 1);
      if (back) l.setAttribute("stroke-dasharray", "3 3"); else l.removeAttribute("stroke-dasharray");
    });
    Q.forEach(function(p, v){
      var c = o.C[v], back = o.VF[v].every(function(f){ return fz[f] < 0; });
      c.setAttribute("cx", (o.cx + o.sc * p[0]).toFixed(1)); c.setAttribute("cy", (o.cy - o.sc * p[1]).toFixed(1));
      c.setAttribute("r", back ? 2 : 2.6); c.setAttribute("opacity", back ? 0.45 : 1);
    });
  });
  if (!still) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
