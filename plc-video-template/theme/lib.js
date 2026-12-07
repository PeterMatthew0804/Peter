/* PLC video template library: isometric grid, iso shapes, Studio 5000 style editors, scene/caption timing.
   Everything is built synchronously at load and driven by one paused GSAP timeline (HyperFrames contract). */
var NS = "http://www.w3.org/2000/svg";
function el(tag, at, parent, txt) {
  var e = /^(svg|g|path|rect|circle|ellipse|line|polygon|polyline|text|defs|linearGradient|stop|marker)$/.test(tag) ? document.createElementNS(NS, tag) : document.createElement(tag);
  for (var k in at || {}) { if (k === "html") e.innerHTML = at[k]; else if (k === "style" && typeof at[k] === "object") Object.assign(e.style, at[k]); else e.setAttribute(k, at[k]); }
  if (txt != null) e.textContent = txt;
  if (parent) parent.appendChild(e);
  return e;
}
function $(id) { return document.getElementById(id); }
function C(n) { return "#s" + n + " .scene-content"; }
function content(n) { return document.querySelector(C(n)); }

/* ---------- isometric projection ---------- */
var ISO = { ox: 540, oy: 980, s: 60 };
function iso(x, y, z, o) { o = o || ISO; return [o.ox + (x - y) * 0.8660254 * o.s, o.oy + (x + y) * 0.5 * o.s - (z || 0) * o.s]; }
function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }

/* full-canvas iso grid (static, behind all scenes) */
function isoGrid(svg, n, o) {
  var g = el("g", { stroke: "#4A5A6C", "stroke-width": 1.2, opacity: 0.45 }, svg);
  for (var i = -n; i <= n; i++) {
    var a = iso(i, -n, 0, o), b = iso(i, n, 0, o), c = iso(-n, i, 0, o), d = iso(n, i, 0, o);
    el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, g); el("line", { x1: c[0], y1: c[1], x2: d[0], y2: d[1] }, g);
  }
  return g;
}
/* iso cuboid: three shaded faces */
function isoBox(p, x, y, z, w, d, h, col, o) {
  col = col || ["#B4B4B4", "#9A9A9A", "#6E6E6E"];
  var g = el("g", {}, p);
  var A = iso(x, y, z + h, o), B = iso(x + w, y, z + h, o), Cc = iso(x + w, y + d, z + h, o), D = iso(x, y + d, z + h, o);
  var E = iso(x + w, y, z, o), F = iso(x + w, y + d, z, o), G = iso(x, y + d, z, o);
  el("polygon", { points: pts([A, B, Cc, D]), fill: col[0], stroke: "#1E2A36", "stroke-width": 1.5 }, g);
  el("polygon", { points: pts([D, Cc, F, G]), fill: col[1], stroke: "#1E2A36", "stroke-width": 1.5 }, g);
  el("polygon", { points: pts([B, E, F, Cc]), fill: col[2], stroke: "#1E2A36", "stroke-width": 1.5 }, g);
  return g;
}
/* iso silo (vertical cylinder + cone) at grid point; returns group with .top point */
function isoSilo(p, x, y, r, h, empty, o) {
  o = o || ISO; var g = el("g", {}, p);
  var c = iso(x, y, 0, o), rx = r * o.s * 1.0, ry = rx * 0.5, H = h * o.s, cone = rx * 0.9;
  var body = empty ? ["#5C6670", "#4C5560"] : ["#9A9A9A", "#6E6E6E"];
  el("path", { d: "M" + (c[0] - rx) + " " + (c[1] - H) + " L" + (c[0] - rx) + " " + c[1] + " A" + rx + " " + ry + " 0 0 0 " + (c[0] + rx) + " " + c[1] + " L" + (c[0] + rx) + " " + (c[1] - H) + " Z", fill: "url(#siloGrad" + (empty ? "E" : "") + ")", stroke: "#1E2A36", "stroke-width": 2 }, g);
  el("ellipse", { cx: c[0], cy: c[1] - H, rx: rx, ry: ry, fill: empty ? "#6A7480" : "#B4B4B4", stroke: "#1E2A36", "stroke-width": 2 }, g);
  el("path", { d: "M" + (c[0] - rx) + " " + (c[1] - H) + " L" + c[0] + " " + (c[1] - H - cone) + " L" + (c[0] + rx) + " " + (c[1] - H) + " A" + rx + " " + ry + " 0 0 1 " + (c[0] - rx) + " " + (c[1] - H) + " Z", fill: empty ? "#6A7480" : "#C2C2C2", stroke: "#1E2A36", "stroke-width": 2 }, g);
  g.top = [c[0], c[1] - H - cone]; g.base = c;
  return g;
}
function gradients(svg) {
  var d = el("defs", {}, svg);
  [["siloGrad", "#7A7A7A", "#B4B4B4", "#5E5E5E"], ["siloGradE", "#4C5560", "#6A7480", "#3E4650"]].forEach(function (q) {
    var lg = el("linearGradient", { id: q[0], x1: 0, x2: 1, y1: 0, y2: 0 }, d);
    el("stop", { offset: "0", "stop-color": q[1] }, lg); el("stop", { offset: "0.45", "stop-color": q[2] }, lg); el("stop", { offset: "1", "stop-color": q[3] }, lg);
  });
}

/* ---------- Studio 5000 style Structured Text editor ---------- */
var KW = /^(if|then|else|elsif|end_if|for|to|by|do|end_for|while|end_while|repeat|until|end_repeat|case|of|end_case|and|or|not|xor|mod|exit|return)$/i;
var FN = /^(MID|STOD|DTOS|CONCAT|FIND|DELETE|INSERT|UPPER|LOWER|MOV|COP|CLR|ABS|SQRT|TON|TOF|RTO|ONS|OSRI)$/;
function stHtml(line) {
  var out = "", m, re = /(\/\/.*$|\(\*.*?\*\))|([A-Za-z_][A-Za-z0-9_]*)|([0-9]+)|(\s+)|(.)/g;
  while ((m = re.exec(line))) {
    var t = m[0].replace(/&/g, "&amp;").replace(/</g, "&lt;");
    if (m[1]) out += '<span class="cm">' + t + "</span>";
    else if (m[2]) out += KW.test(m[2]) ? '<span class="kw">' + t + "</span>" : FN.test(m[2]) ? '<span class="fn">' + t + "</span>" : '<span class="tg">' + t + "</span>";
    else if (m[3]) out += '<span class="nu">' + t + "</span>";
    else out += t;
  }
  return out;
}
/* lines: [[lineNo, text], ...]; returns {box, bar, lineY(i)} */
function stEditor(parent, top, title, lines) {
  var box = el("div", { class: "ed", style: { top: top + "px" } }, parent);
  el("div", { class: "tb", html: "<i></i>" + title }, box);
  var body = el("div", { class: "body" }, box);
  var bar = el("div", { class: "hlbar", style: { top: "14px", opacity: 0 } }, body);
  lines.forEach(function (l) { el("div", { class: "ln", html: "<u>" + l[0] + "</u>" + stHtml(l[1]) }, body); });
  return { box: box, bar: bar, y: function (i) { return 14 + i * 36; } };
}

/* ---------- Studio 5000 style ladder ---------- */
/* instruction box: name + rows [[label,value],...] */
function ladBox(svg, x, y, w, name, rows, cls) {
  var g = el("g", { class: cls || "" }, svg), h = 40 + rows.length * 34;
  el("rect", { x: x, y: y, width: w, height: h, fill: "#FFFFFF", stroke: "#000", "stroke-width": 2 }, g);
  el("rect", { x: x, y: y, width: w, height: 30, fill: "#E9EEF4", stroke: "#000", "stroke-width": 2 }, g);
  el("text", { x: x + 10, y: y + 23, "font-size": 22, "font-weight": 800, fill: "#000" }, g, name);
  rows.forEach(function (r, i) {
    el("text", { x: x + 10, y: y + 62 + i * 34, "font-size": 20, fill: "#555" }, g, r[0]);
    el("text", { x: x + w - 10, y: y + 62 + i * 34, "font-size": 20, fill: "#000", "text-anchor": "end", "font-family": "PLC Mono" }, g, r[1]);
  });
  g.h = h; return g;
}
/* bracket element: LBL / JMP / NOP / contact label */
function ladTag(svg, x, y, kind, tag) {
  var g = el("g", {}, svg);
  el("text", { x: x + 40, y: y - 26, "font-size": 21, fill: "#000", "text-anchor": "middle" }, g, tag || "");
  var s = kind === "JMP" ? "–(JMP)–" : kind === "LBL" ? "[ LBL ]" : kind === "NOP" ? "[ NOP ]" : kind;
  el("rect", { x: x - 2, y: y - 18, width: 86, height: 34, fill: "#fff" }, g);
  el("text", { x: x + 40, y: y + 8, "font-size": 22, "font-weight": 800, fill: "#000", "text-anchor": "middle", "font-family": "PLC Mono" }, g, s);
  return g;
}

/* ---------- scene + caption wiring ---------- */
function wireScenes(tl, scenes, total) {
  scenes.forEach(function (s, i) {
    if (i > 0) tl.set("#s" + (i + 1), { autoAlpha: 1 }, s[0]);
    if (s[1] < total) tl.set("#s" + (i + 1), { autoAlpha: 0 }, s[1]);
  });
}
function wireCaptions(tl, caps, total) {
  var box = $("cap");
  caps.forEach(function (c, i) {
    el("span", { id: "c" + i, style: { visibility: "hidden" }, html: "<b>" + c[2] + "</b>" }, box);
    tl.set("#c" + i, { autoAlpha: 1 }, c[0]);
    if (c[1] < total) tl.set("#c" + i, { autoAlpha: 0 }, c[1]);
  });
}

/* ladder contact / coil in Logix style: type XIC "] [", XIO "]/[", OTE "( )"; returns group with .wire (x0,x1) */
function ladEl(svg, x, y, type, tag) {
  var g = el("g", { class: "lad-el" }, svg), s = "#000";
  el("text", { x: x + 30, y: y - 26, "font-size": 22, fill: "#000", "text-anchor": "middle" }, g, tag);
  if (type === "OTE") {
    el("path", { d: "M" + (x + 14) + " " + (y - 16) + " A22 22 0 0 0 " + (x + 14) + " " + (y + 16) + " M" + (x + 46) + " " + (y - 16) + " A22 22 0 0 1 " + (x + 46) + " " + (y + 16), stroke: s, "stroke-width": 3, fill: "none" }, g);
  } else {
    el("line", { x1: x + 18, y1: y - 18, x2: x + 18, y2: y + 18, stroke: s, "stroke-width": 3 }, g);
    el("line", { x1: x + 42, y1: y - 18, x2: x + 42, y2: y + 18, stroke: s, "stroke-width": 3 }, g);
    if (type === "XIO") el("line", { x1: x + 22, y1: y + 16, x2: x + 38, y2: y - 16, stroke: s, "stroke-width": 3 }, g);
  }
  var hot = el("rect", { x: x + 12, y: y - 22, width: 36, height: 44, fill: "#22C55E", opacity: 0, class: "hot" }, g);
  g.insertBefore(hot, g.firstChild);
  return g;
}
function wire(svg, pts_, cls) { return el("polyline", { points: pts_.map(function (p) { return p.join(","); }).join(" "), fill: "none", stroke: "#000", "stroke-width": 3, class: cls || "" }, svg); }
