/* PLC basics, 60 s: scene animations. Helpers come from theme/lib.js. */
var HC = {};
function H(n, html, top, size, extra) { HC[n] = (HC[n] || 0) + 1; return el("div", { class: "h", id: "s" + n + "-h" + (HC[n] > 1 ? HC[n] : ""), style: Object.assign({ top: top + "px", fontSize: size + "px" }, extra || {}), html: html }, content(n)); }
function K(n, txt, top) { return el("div", { class: "k", id: "s" + n + "-k", style: { top: top + "px" } }, content(n), txt); }
function SVG(n, top, h) { return el("svg", { width: 1080, height: h, style: { position: "absolute", left: 0, top: top + "px" } }, content(n)); }
/* iso PLC rack: CPU + I/O cards on a base */
function plcRack(svg, o, id) {
  var g = el("g", { id: id }, svg);
  isoBox(g, -3, -1, 0, 6, 2, 0.4, ["#5C6670", "#4C5560", "#3E4650"], o);
  var cards = [];
  for (var i = 0; i < 6; i++) {
    var c = isoBox(g, -3 + i, -1, 0.4, 0.9, 1.6, i === 0 ? 3.2 : 2.6, i === 0 ? ["#8FB8E8", "#3F72A8", "#2F5A87"] : ["#B4B4B4", "#9A9A9A", "#6E6E6E"], o);
    cards.push(c);
  }
  return { g: g, cards: cards };
}

/* ---------- S1 hook (0-5) ---------- */
K(1, "INDUSTRIAL AUTOMATION", 200);
H(1, 'Every factory<br>has a <span class="hl">brain.</span>', 250, 110);
var r1 = plcRack(SVG(1, 0, 1920), { ox: 540, oy: 1060, s: 80 }, "s1-rack");
H(1, 'It\'s called a <span class="hl">PLC.</span>', 1330, 88, { textAlign: "center" });
tl.from("#s1-k", { autoAlpha: 0, x: -30, duration: 0.5, ease: "power2.out" }, 0.1);
tl.from("#s1-h", { y: 60, autoAlpha: 0, duration: 0.9, ease: "power3.out" }, 0.2);
tl.from(r1.cards.map(function (c) { return c; }), { y: -120, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)", stagger: 0.15 }, 0.9);
tl.from("#s1-rack", { autoAlpha: 0, duration: 0.4 }, 0.8);
tl.from(content(1).lastChild, { scale: 0.9, autoAlpha: 0, duration: 0.7, ease: "expo.out" }, 2.6);
tl.to("#s1-rack", { y: -12, duration: 1, ease: "sine.inOut", yoyo: true, repeat: 1 }, 2.7);

/* ---------- S2 what (5-10) ---------- */
H(2, '<span class="hl" style="font-size:220px">PLC</span>', 220, 220);
H(2, "Programmable<br>Logic<br>Controller", 480, 80);
var r2 = plcRack(SVG(2, 0, 1920), { ox: 600, oy: 1250, s: 62 }, "s2-rack");
el("div", { class: "chip", id: "s2-c", style: { top: "1400px", left: "84px" } }, content(2), "rugged · built for the plant floor");
tl.from("#s2-h", { yPercent: 40, autoAlpha: 0, duration: 0.7, ease: "power4.out" }, 5.15);
tl.from("#s2-h2", { x: -60, autoAlpha: 0, duration: 0.7, ease: "power2.out" }, 5.6);
tl.from("#s2-rack", { autoAlpha: 0, y: 60, duration: 0.8, ease: "power3.out" }, 6.2);
tl.from("#s2-c", { autoAlpha: 0, y: 20, duration: 0.5, ease: "back.out(1.6)" }, 7.0);
tl.to(r2.cards[0], { y: -14, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, 7.6);

/* ---------- S3 I/O (10-15) ---------- */
H(3, 'Inputs <span class="hl">→</span> Logic <span class="hl">→</span> Outputs', 220, 76);
var o3 = { ox: 540, oy: 900, s: 70 }, sv3 = SVG(3, 0, 1920);
var lines3 = [[[-4, -2], [0, 0]], [[-4, 1], [0, 0]], [[0, 0], [4, -2]], [[0, 0], [4, 1]]];
lines3.forEach(function (l, i) { var a = iso(l[0][0], l[0][1], 0, o3), b = iso(l[1][0], l[1][1], 0, o3); el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#8FB8E8", "stroke-width": 4, "stroke-dasharray": "10 10", class: "s3-w" }, sv3); });
var ins = [isoBox(sv3, -4.4, -2.4, 0, 0.8, 0.8, 0.8, null, o3), isoBox(sv3, -4.4, 0.6, 0, 0.8, 0.8, 0.5, null, o3)];
var plc3 = isoBox(sv3, -0.8, -0.8, 0, 1.6, 1.6, 2, ["#8FB8E8", "#3F72A8", "#2F5A87"], o3);
var outs = [isoBox(sv3, 3.6, -2.4, 0, 0.8, 0.8, 1.2, null, o3), isoBox(sv3, 3.6, 0.6, 0, 0.8, 0.8, 0.9, null, o3)];
[["Sensor", -4, -2], ["Button", -4, 1], ["Motor", 4, -2], ["Valve", 4, 1], ["PLC", 0, 0]].forEach(function (t) {
  var p = iso(t[1], t[2], t[0] === "PLC" ? 2.6 : 1.7, o3); el("text", { x: p[0], y: p[1], "text-anchor": "middle", "font-size": 34, "font-weight": 800, fill: "#FFFFFF" }, sv3, t[0]);
});
tl.from(content(3).firstChild, { y: 40, autoAlpha: 0, duration: 0.6, ease: "power3.out" }, 10.15);
tl.from(ins, { y: -80, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)", stagger: 0.2 }, 10.5);
tl.from(plc3, { y: -80, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)" }, 10.9);
tl.from(outs, { y: -80, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)", stagger: 0.2 }, 11.3);
tl.fromTo(".s3-w", { strokeDashoffset: 0 }, { strokeDashoffset: -160, duration: 3.6, ease: "none" }, 11.2);
tl.to(outs, { y: -14, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 3, stagger: 0.2 }, 12.2);

/* ---------- S4 scan cycle (15-23) ---------- */
H(4, 'The <span class="hl">scan cycle</span>', 220, 96);
var o4 = { ox: 540, oy: 960, s: 95 }, sv4 = SVG(4, 0, 1920);
var ring = []; for (var a = 0; a <= 360; a += 6) { var q = a * Math.PI / 180; ring.push(iso(3 * Math.cos(q), 3 * Math.sin(q), 0, o4)); }
el("polyline", { points: pts(ring), fill: "none", stroke: "#4A5A6C", "stroke-width": 16 }, sv4);
var arc = el("polyline", { points: pts(ring), fill: "none", stroke: "#8FB8E8", "stroke-width": 16, "stroke-linecap": "round", "stroke-dasharray": "260 2000", id: "s4-arc" }, sv4);
var steps = ["1 Read inputs", "2 Run logic", "3 Write outputs"], nodes4 = [];
steps.forEach(function (s, i) {
  var q = (-135 + i * 120) * Math.PI / 180, p = [3 * Math.cos(q), 3 * Math.sin(q)];
  var b = isoBox(sv4, p[0] - 0.45, p[1] - 0.45, 0, 0.9, 0.9, 0.6, ["#5C6670", "#4C5560", "#3E4650"], o4); b.setAttribute("class", "s4-n"); nodes4.push(b);
  var t = iso(p[0], p[1], 1.6, o4); el("text", { x: t[0], y: t[1], "text-anchor": "middle", "font-size": 40, "font-weight": 800, fill: "#FFFFFF" }, sv4, s);
});
var c4 = iso(0, 0, 0, o4); el("text", { x: c4[0], y: c4[1] + 14, "text-anchor": "middle", "font-size": 46, "font-family": "PLC Mono", fill: "#9FB0C2" }, sv4, "a few ms");
tl.from("#s4-h", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power3.out" }, 15.15);
tl.from(nodes4, { y: -60, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)", stagger: 0.25 }, 15.4);
var L4 = 0; for (var i = 1; i < ring.length; i++) L4 += Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]);
tl.fromTo("#s4-arc", { strokeDashoffset: 0 }, { strokeDashoffset: -L4 * 5, duration: 6.6, ease: "none" }, 16.2);
for (var r = 0; r < 15; r++) { var n = nodes4[r % 3], t0 = 16.2 + r * 0.44; tl.to(n, { y: -16, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1 }, t0); }

/* ---------- S5 languages (23-28) ---------- */
K(5, "THE STANDARD", 200);
H(5, '<span class="hl">IEC 61131-3</span>', 250, 118);
var langs = [["LD", "Ladder Diagram"], ["ST", "Structured Text"], ["FBD", "Function Block Diagram"], ["SFC", "Sequential Function Chart"]];
var cards5 = langs.map(function (l, i) {
  return el("div", { class: "chip", style: { top: 520 + i * 190 + "px", left: 84 + i * 40 + "px", width: "780px", height: "150px", display: "flex", alignItems: "center", gap: "36px", fontSize: "44px", padding: "0 36px", boxShadow: "18px 18px 0 #16202A" }, html: '<span style="color:#8FB8E8;width:130px;font-size:52px">' + l[0] + '</span><span style="font-family:var(--font);font-weight:800">' + l[1] + "</span>" }, content(5));
});
tl.from("#s5-k", { autoAlpha: 0, duration: 0.4 }, 23.1);
tl.from("#s5-h", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power4.out" }, 23.15);
tl.from(cards5, { x: 160, autoAlpha: 0, duration: 0.5, ease: "power2.out", stagger: 0.25 }, 23.6);
tl.to(cards5, { borderColor: "#8FB8E8", duration: 0.25, ease: "none", stagger: { each: 0.5, yoyo: true, repeat: 1 } }, 25.0);

/* ---------- S6 ladder, Studio 5000 look (28-33) ---------- */
K(6, "LADDER DIAGRAM", 200);
H(6, 'Start. Stop. <span class="hl">Seal-in.</span>', 250, 80);
var lad = el("div", { class: "lad", style: { top: "400px", height: "980px" } }, content(6));
el("div", { class: "ed", style: { position: "relative", left: 0, right: 0, border: 0 }, html: '<div class="tb"><i></i>MainProgram - MainRoutine</div>' }, lad);
var sv6 = el("svg", { width: 966, height: 920 }, lad);
el("line", { x1: 70, y1: 20, x2: 70, y2: 900, stroke: "#000", "stroke-width": 3 }, sv6);
el("line", { x1: 940, y1: 20, x2: 940, y2: 900, stroke: "#000", "stroke-width": 3 }, sv6);
[["0", 140], ["1", 560], ["2", 800]].forEach(function (r) { el("text", { x: 22, y: r[1] + 8, "font-size": 24, fill: "#555" }, sv6, r[0]); });
/* rung 0: XIC Start (|| XIC Motor) XIO Stop OTE Motor */
wire(sv6, [[70, 140], [120, 140]], "w0"); ladEl(sv6, 120, 140, "XIC", "Start"); wire(sv6, [[180, 140], [400, 140]], "w0");
ladEl(sv6, 400, 140, "XIO", "Stop"); wire(sv6, [[460, 140], [760, 140]], "w0"); ladEl(sv6, 760, 140, "OTE", "Motor"); wire(sv6, [[820, 140], [940, 140]], "w0");
wire(sv6, [[100, 140], [100, 300], [120, 300]], "w0b"); ladEl(sv6, 120, 300, "XIC", "Motor"); wire(sv6, [[180, 300], [220, 300], [220, 140]], "w0b");
/* rung 1: XIC Motor -> TON Fan_Delay */
wire(sv6, [[70, 560], [120, 560]], "w1"); ladEl(sv6, 120, 560, "XIC", "Motor"); wire(sv6, [[180, 560], [430, 560]], "w1");
ladBox(sv6, 430, 470, 380, "TON", [["Timer", "Fan_Delay"], ["Preset", "5000"], ["Accum", "0"]]);
var acc = sv6.querySelectorAll("text"); var accT = acc[acc.length - 1];
wire(sv6, [[810, 560], [940, 560]], "w1");
/* rung 2: XIC Fan_Delay.DN OTE Fan */
wire(sv6, [[70, 800], [120, 800]], "w2"); ladEl(sv6, 120, 800, "XIC", "Fan_Delay.DN"); wire(sv6, [[180, 800], [760, 800]], "w2"); ladEl(sv6, 760, 800, "OTE", "Fan"); wire(sv6, [[820, 800], [940, 800]], "w2");
var hots = sv6.querySelectorAll(".hot");
tl.from("#s6-h", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power3.out" }, 28.15);
tl.from(lad, { y: 60, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 28.4);
tl.to([hots[0], hots[1], hots[2]], { opacity: 0.55, duration: 0.2, ease: "none", stagger: 0.3 }, 29.3);
tl.to(sv6.querySelectorAll(".w0"), { stroke: "#22C55E", duration: 0.2, ease: "none", stagger: 0.15 }, 29.3);
tl.to([hots[3]], { opacity: 0.55, duration: 0.2 }, 30.2);
tl.to(sv6.querySelectorAll(".w0b"), { stroke: "#22C55E", duration: 0.2, ease: "none", stagger: 0.15 }, 30.2);
tl.to(hots[0], { opacity: 0, duration: 0.2 }, 30.8);
tl.to([hots[4]], { opacity: 0.55, duration: 0.2 }, 30.9);
tl.to(sv6.querySelectorAll(".w1"), { stroke: "#22C55E", duration: 0.2, ease: "none", stagger: 0.15 }, 30.9);
var ac = { v: 0 }; tl.to(ac, { v: 5000, duration: 1.5, ease: "none", onUpdate: function () { accT.textContent = String(Math.round(ac.v)); } }, 31.0);
tl.to([hots[5], hots[6]], { opacity: 0.55, duration: 0.2, stagger: 0.15 }, 32.5);
tl.to(sv6.querySelectorAll(".w2"), { stroke: "#22C55E", duration: 0.2, ease: "none", stagger: 0.1 }, 32.5);

/* ---------- S7 Structured Text, Studio 5000 look (33-38) ---------- */
K(7, "STRUCTURED TEXT", 200);
H(7, 'Same logic. <span class="hl">Fewer lines.</span>', 250, 80);
var ed7 = stEditor(content(7), 480, "Program - MotorControl", [
  [1, "// Start/Stop with seal-in"], [2, "Motor := (Start OR Motor) AND NOT Stop;"], [3, ""],
  [4, "// Fan starts 5 s after the motor"], [5, "Fan_Delay.PRE := 5000;"], [6, "Fan_Delay.TimerEnable := Motor;"],
  [7, "TONR(Fan_Delay);"], [8, "Fan := Fan_Delay.DN;"]]);
el("div", { class: "chip", id: "s7-c", style: { top: "890px", left: "84px" } }, content(7), "Ladder TON  ⇄  ST TONR");
tl.from("#s7-h", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power3.out" }, 33.15);
tl.from(ed7.box, { x: -60, autoAlpha: 0, duration: 0.5, ease: "power2.out" }, 33.5);
tl.from(ed7.box.querySelectorAll(".ln"), { autoAlpha: 0, x: 20, duration: 0.3, ease: "power2.out", stagger: 0.15 }, 33.8);
tl.to(ed7.bar, { opacity: 1, duration: 0.2 }, 35.0);
[[1, 35.0], [4, 35.7], [5, 36.2], [6, 36.7], [7, 37.2]].forEach(function (s) { tl.to(ed7.bar, { top: ed7.y(s[0]) + "px", duration: 0.25, ease: "power2.out" }, s[1]); });
tl.from("#s7-c", { autoAlpha: 0, y: 20, duration: 0.4, ease: "back.out(1.6)" }, 35.5);

/* ---------- S8 vendors (38-44) ---------- */
K(8, "MANY BRANDS", 200);
H(8, 'Every brand,<br><span class="hl">its own tool.</span>', 250, 88);
var V = [["Siemens", "TIA Portal"], ["Rockwell", "Studio 5000"], ["Mitsubishi", "GX Works3"], ["Omron", "Sysmac Studio"], ["Keyence", "KV STUDIO"], ["LS Electric", "XG5000"]];
var sv8 = SVG(8, 0, 1920), o8 = { ox: 540, oy: 820, s: 62 }, tiles = [];
V.forEach(function (v, i) {
  var x = (i % 2) * 4.2 - 2.6, y = Math.floor(i / 2) * 3.0 - 1.6 + (i % 2) * 1.4;
  var g = el("g", {}, sv8); tiles.push(g);
  isoBox(g, x - 1.4, y - 0.9, 0, 2.8, 1.8, 0.35, ["#2E3D4F", "#4A5A6C", "#3A4A5C"], o8);
  var p = iso(x, y, 0.35, o8);
  el("text", { x: p[0], y: p[1] - 6, "text-anchor": "middle", "font-size": 32, "font-weight": 800, fill: "#FFFFFF" }, g, v[0]);
  el("text", { x: p[0], y: p[1] + 32, "text-anchor": "middle", "font-size": 26, "font-family": "PLC Mono", fill: "#8FB8E8" }, g, v[1]);
});
tl.from("#s8-h", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power3.out" }, 38.15);
tl.from(tiles, { y: -90, autoAlpha: 0, duration: 0.45, ease: "back.out(1.6)", stagger: 0.25 }, 38.7);
tl.to(tiles, { y: -12, duration: 0.3, ease: "sine.inOut", stagger: { each: 0.3, yoyo: true, repeat: 1 } }, 41.2);

/* ---------- S9 first-scan flag (44-49) ---------- */
K(9, "FIRST-SCAN FLAG", 200);
H(9, 'Same idea.<br><span class="hl">New dialect.</span>', 250, 88);
var sv9 = el("div", { class: "lad", style: { top: "520px", height: "720px" } }, content(9));
var s9 = el("svg", { width: 966, height: 720 }, sv9);
[["Rockwell", "S:FS"], ["Siemens", "OB100 Startup"], ["Mitsubishi", "SM402"], ["Omron", "P_First_Cycle"]].forEach(function (d, i) {
  var y = 120 + i * 170, g = el("g", { class: "s9-r" }, s9);
  el("text", { x: 30, y: y - 50, "font-size": 24, fill: "#555" }, g, d[0]);
  el("line", { x1: 30, y1: y - 30, x2: 30, y2: y + 30, stroke: "#000", "stroke-width": 3 }, g);
  wire(g, [[30, y], [300, y]]); ladEl(g, 300, y, "XIC", d[1]); wire(g, [[360, y], [600, y]]);
  ladBox(g, 600, y - 34, 300, "CLR", [["Dest", "Step"]]);
});
tl.from("#s9-h", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power3.out" }, 44.15);
tl.from(sv9, { autoAlpha: 0, y: 40, duration: 0.5, ease: "power2.out" }, 44.5);
tl.from(s9.querySelectorAll(".s9-r"), { x: -60, autoAlpha: 0, duration: 0.4, ease: "back.out(1.6)", stagger: 0.3 }, 44.8);
tl.to(s9.querySelectorAll(".hot"), { opacity: 0.55, duration: 0.2, ease: "none", stagger: { each: 0.4, yoyo: true, repeat: 1 } }, 46.4);

/* ---------- S10 ISA-88 (49-54) ---------- */
K(10, "STRUCTURE", 200);
H(10, '<span class="hl">ISA-88</span>', 250, 118);
var sv10 = SVG(10, 0, 1920), o10 = { ox: 470, oy: 1280, s: 58 }, lay = [];
[["Process Cell", 4.2], ["Unit", 3.4], ["Equipment Module", 2.6], ["Control Module", 1.8]].forEach(function (l, i) {
  var w = l[1], z = i * 0.9, g = el("g", {}, sv10); lay.push(g);
  isoBox(g, -w, -w, z, 2 * w, 2 * w, 0.5, i === 3 ? ["#8FB8E8", "#3F72A8", "#2F5A87"] : ["#5C6670", "#4C5560", "#3E4650"], o10);
  var p = iso(w, -w, z + 0.5, o10), cy = 860 - i * 90;
  el("line", { x1: 640, y1: cy + 10, x2: p[0], y2: p[1], stroke: "#8FB8E8", "stroke-width": 2 }, g);
  el("circle", { cx: p[0], cy: p[1], r: 6, fill: "#8FB8E8" }, g);
  el("text", { x: 650, y: cy + 12, "font-size": 34, "font-weight": 800, fill: "#FFFFFF" }, g, l[0]);
});
el("div", { class: "chip", id: "s10-c", style: { top: "1390px", left: "84px" } }, content(10), "control module = one motor or valve");
tl.from("#s10-h", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power4.out" }, 49.15);
tl.from(lay, { y: -120, autoAlpha: 0, duration: 0.5, ease: "expo.out", stagger: 0.35 }, 49.6);
tl.from("#s10-c", { autoAlpha: 0, y: 20, duration: 0.4, ease: "back.out(1.6)" }, 51.4);
tl.to(lay[3], { y: -16, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 3 }, 51.8);

/* ---------- S11 close (54-60) ---------- */
var sv11 = SVG(11, 0, 1920), o11 = { ox: 540, oy: 820, s: 70 };
isoBox(sv11, -6, -0.7, 0, 12, 1.4, 0.4, ["#5C6670", "#4C5560", "#3E4650"], o11);
var bx = el("g", { id: "s11-b" }, sv11);
for (var j = 0; j < 6; j++) isoBox(bx, -7 + j * 2.4, -0.45, 0.4, 0.9, 0.9, 0.8, null, o11);
isoBox(sv11, -0.8, -3.6, 0, 1.6, 1.4, 2.4, ["#8FB8E8", "#3F72A8", "#2F5A87"], o11);
H(11, '<span style="color:#9FB0C2;font-size:58px">Safe. Fast. Repeatable.</span>', 1060, 58);
H(11, 'Industrial automation<br><span class="hl">starts here.</span>', 1170, 96);
var hs = content(11).querySelectorAll(".h");
tl.fromTo("#s11-b", { x: 0, y: 0 }, { x: 2.4 * 0.866 * 70 * 2, y: 2.4 * 0.5 * 70 * 2, duration: 6, ease: "none" }, 54);
tl.from(hs[0], { y: 30, autoAlpha: 0, duration: 0.6, ease: "power2.out" }, 55.0);
tl.from(hs[1], { y: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, 56.0);
