// Biscuit, drawn live on canvas. Same drawing as the reels and the logo.
// Every <canvas data-cat="hero|block|mood|lock"> on the page is animated while it is on screen.
(function () {
"use strict";
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), seg = (t, a, b) => cl((t - a) / (b - a)), lerp = (a, b, u) => a + (b - a) * u, eo = x => 1 - Math.pow(1 - x, 3);
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
const ellipse = (g, x, y, a, b, c, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
const PALS = {
  white: { f0: '#ffffff', f1: '#fbf5ee', f2: '#dccfc6', limb: '#faf4ed', dk: '#8d7366', line: 'rgba(107,78,62,.85)', str: 'rgba(205,188,176,.62)', cream: '#ffffff', lid: '#efe4da', tuft: '#fbf5ee', tie: 1 },
  cocoa: { f0: '#c79a78', f1: '#a3744f', f2: '#7c5236', limb: '#a3744f', dk: '#59361f', line: 'rgba(74,42,24,.85)', str: 'rgba(105,66,40,.75)', cream: '#f5e3d0', lid: '#ac7d58', tuft: '#a3744f' } };
let C = PALS.white; const as = (p, f) => { const o = C; C = PALS[p]; f(); C = o; };
const P = s => new Path2D(s);
const EARS = P('M20 52L24 22L46 40ZM66 38L88 22L92 52Z'), EARIN = P('M27 44L28 30L39 39ZM73 38L85 30L86 44Z'), TIE = P('M44 99l13 7-13 7zM70 99l-13 7 13 7z');
const BODY = P('M10 172C-2 132 22 98 57 98C92 98 116 132 104 172C100 190 14 190 10 172Z'), TAIL = P('M92 176C128 186 146 158 136 128C130 112 138 100 148 98');
const BSTR = P('M9 138q12 2 18 9M6 154q12 1 18 7M105 138q-12 2-18 9M108 154q-12 1-18 7'), HSTR = P('M48 42q2 6 0 11M57 40v12M66 42q-2 6 0 11');
function fur(g, cx, cy, r) { const q = g.createRadialGradient(cx - r * .25, cy - r * .4, r * .1, cx, cy, r * 1.25); q.addColorStop(0, C.f0); q.addColorStop(.55, C.f1); q.addColorStop(1, C.f2); return q; }
function drawHead(g, o) {   // o: look [dx, dy], expr open|big|grumpy|side, blink 0-1
  const [lx, ly] = o.look || [0, 0]; g.lineJoin = g.lineCap = 'round'; g.strokeStyle = C.line; g.lineWidth = 2.5;
  g.fillStyle = fur(g, 57, 66, 42); g.save(); if (o.expr === 'grumpy') { g.translate(0, 5); } g.fill(EARS); g.stroke(EARS); g.fillStyle = 'rgba(247,163,179,.85)'; g.fill(EARIN); g.restore();
  g.fillStyle = fur(g, 57, 66, 42); g.beginPath(); g.ellipse(57, 70, 40, 33, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = C.str; g.lineWidth = 4; g.save(); g.translate(lx * .5, 0); g.stroke(HSTR); g.restore();
  g.save(); g.translate(lx, ly);
  ellipse(g, 57, 84, 16, 10, C.cream); ellipse(g, 30, 80, 7, 4, 'rgba(255,138,160,.42)'); ellipse(g, 84, 80, 7, 4, 'rgba(255,138,160,.42)');
  const e = o.expr || 'open', bl = o.blink || 0, rx = e === 'big' ? 8.5 : 6.4, ry = (e === 'big' ? 10 : 7.8) * (1 - bl * .94);
  for (const x of [45, 69]) {
    if (e === 'happy') { g.strokeStyle = '#2b2118'; g.lineWidth = 3.8; g.beginPath(); g.moveTo(x - 7.5, 72.5); g.quadraticCurveTo(x, 59.5, x + 7.5, 72.5); g.stroke(); ellipse(g, x < 57 ? 29.5 : 84.5, 80, 8, 5, 'rgba(255,110,140,.5)'); }
    else if (e === 'grumpy') { const m = x === 45 ? 1 : -1; g.save(); g.beginPath(); g.moveTo(x - 10 * m, 63.5); g.lineTo(x + 10 * m, 69); g.lineTo(x + 10 * m, 84); g.lineTo(x - 10 * m, 84); g.clip(); ellipse(g, x, 69, 7.4, 8 * (1 - bl * .94), '#2b2118'); ellipse(g, x + 1.6 + lx * .18, 69.8, 1.9, 1.9, '#fff'); g.restore(); g.strokeStyle = '#6b3a1c'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 9.5 * m, 62); g.lineTo(x + 9 * m, 68); g.stroke(); }
    else if (e === 'dead') { const ly2 = lerp(67.2, 72.5, bl); g.save(); g.beginPath(); g.ellipse(x, 69, 8, 9, 0, 0, 7); g.clip(); ellipse(g, x, 69, 8, 9, '#2b2118'); ellipse(g, x + 2.4 + lx * .3, 69.5 + ly * .3, 2.3, 2.3, '#fff'); ellipse(g, x - 2.6, 74, 1.1, 1.1, 'rgba(255,255,255,.8)'); g.fillStyle = C.lid; g.fillRect(x - 10, 58, 20, ly2 - 58 + 8 * seg(bl, .75, 1)); g.restore();
      const hw = 7.8; g.strokeStyle = '#6b3a1c'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x - hw - 1.4, ly2); g.quadraticCurveTo(x, ly2 + 5 * bl, x + hw + 1.4, ly2); g.stroke(); }
    else { ellipse(g, x, 69, rx, Math.max(1, ry), '#2b2118'); if (bl < .5) { ellipse(g, x + 2 + lx * .2, 65.6 + ly * .2, rx * .37, rx * .37, '#fff'); if (e === 'big') ellipse(g, x - 2.4, 73, 1.5, 1.5, '#fff'); } }
  }
  g.fillStyle = '#f08aa0'; g.strokeStyle = '#6b3a1c'; g.lineWidth = 1.5; const n = P('M53 78h8l-4 4z'); g.fill(n); g.stroke(n); g.lineWidth = 1.9; if (o.talk > .08) { const k = o.talk; g.fillStyle = '#7a2f3a'; g.beginPath(); g.ellipse(57, 86 + 2.5 * k, 5 + 2.2 * k, 1.5 + 5.5 * k, 0, 0, 7); g.fill(); g.stroke(); ellipse(g, 57, 88 + 5 * k, 3.2 + k, 1 + 1.8 * k, '#f08aa0'); } else if (e === 'happy') { const m = P('M48.5 84.5Q53 87.500 57 84.500Q61 87.500 65.500 84.500Q65 95 57 95Q49 95 48.500 84.500Z'); g.fillStyle = '#7a2f3a'; g.fill(m); g.save(); g.clip(m); ellipse(g, 57, 95, 5.5, 4, '#f08aa0'); g.restore(); g.stroke(m); } else
  g.stroke(P(e === 'dead' ? 'M57 82v4M50.5 87q6.5-1.6 13 0' : e === 'grumpy' ? 'M57 82v3M57 85q-4 0-7 4M57 85q4 0 7 4' : 'M57 82v3M57 85q-3 3-6 1M57 85q3 3 6 1'));
  g.strokeStyle = 'rgba(107,58,28,.5)'; g.lineWidth = 1.3; g.stroke(P('M36 83l-17-3M36 87l-16 3M78 83l17-3M78 87l16 3')); g.restore();
}
function drawCat(g, T, o) {  // feet at (x, y)
  g.save(); g.translate(o.x, o.y); g.scale(o.s * (o.sx || 1), o.s * (o.sy || 1)); g.translate(-57, -188); g.lineJoin = g.lineCap = 'round';
  if (!o.air) { g.save(); g.filter = 'blur(10px)'; ellipse(g, 57, 187, 58, 7, 'rgba(60,30,10,.4)'); g.restore(); }
  if (!o.noTail) { g.save(); g.translate(92, 176); g.rotate(Math.sin(T * 2.4) * .07 + (o.flick || 0)); g.translate(-92, -176); g.strokeStyle = C.dk; g.lineWidth = 21; g.stroke(TAIL); g.strokeStyle = C.limb; g.lineWidth = 16.5; g.stroke(TAIL); g.lineCap = 'butt'; g.strokeStyle = C.str; g.setLineDash([5, 11]); g.stroke(TAIL); g.setLineDash([]); g.lineCap = 'round'; g.restore(); }
  g.fillStyle = fur(g, 57, 140, 62); g.strokeStyle = C.line; g.lineWidth = 2.5; g.fill(BODY); g.stroke(BODY);
  const j = o.jig || 0; ellipse(g, 57 + j * 3, 150 + j * 2, 29 + j * 2, 32 - j * 2, C.cream); g.strokeStyle = C.str; g.lineWidth = 4.5; g.stroke(BSTR);
  for (const x of [38, 76]) { if (o.armUp && x === 76) continue; g.fillStyle = C.cream; g.strokeStyle = C.line; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, 183, 15, 8, 0, 0, 7); g.fill(); g.stroke(); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 5, 180); g.lineTo(x - 5, 186); g.moveTo(x + 5, 180); g.lineTo(x + 5, 186); g.stroke(); }
  g.save(); g.translate(57, 104); g.rotate(o.tilt || 0); g.translate(-57, -104); drawHead(g, o); g.restore();
  if (C.tie) { g.fillStyle = '#4f8fd6'; g.strokeStyle = C.line; g.lineWidth = 1.8; g.fill(TIE); g.stroke(TIE); g.fillStyle = '#3a6fb0'; g.beginPath(); g.arc(57, 106, 4, 0, 7); g.fill(); g.stroke(); } g.restore();
}
function flapTie(g, T, x, y, s) { const f = Math.sin(T * 4.1); g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = C.line; g.lineWidth = 1.8; g.lineJoin = 'round'; for (const m of [-1, 1]) { g.fillStyle = m > 0 ? '#4f8fd6' : '#5b9ae0'; g.save(); g.rotate(m * (-.32 + f * .2 * m)); g.scale(m, 1); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(9, -11 - f * 2, 20, -11); g.quadraticCurveTo(17, 0, 20, 9); g.quadraticCurveTo(9, 8 + f * 2, 0, 0); g.fill(); g.stroke(); g.restore(); } g.fillStyle = '#3a6fb0'; g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); g.stroke(); g.restore(); }
function heart(g, x, y, s, c, r) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(0, 24); g.bezierCurveTo(-42, -4, -26, -36, 0, -14); g.bezierCurveTo(26, -36, 42, -4, 0, 24); g.fill(); g.restore(); }
function padlock(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = 'round';
  for (const [c, w] of [['#6b4a2c', 22], ['#e9edf2', 13]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-26, -8); g.lineTo(-26, -28); g.arc(0, -28, 26, Math.PI, 0); g.lineTo(26, -8); g.stroke(); }
  const q = g.createLinearGradient(-40, -10, 40, 56); q.addColorStop(0, '#ffdc7a'); q.addColorStop(1, '#e8a02c'); g.fillStyle = q; g.strokeStyle = '#6b4a2c'; g.lineWidth = 5; rr(g, -46, -12, 92, 70, 18); g.fill(); g.stroke();
  ellipse(g, 0, 16, 9, 9, '#6b4a2c'); g.fillStyle = '#6b4a2c'; g.beginPath(); g.moveTo(-5, 18); g.lineTo(5, 18); g.lineTo(9, 40); g.lineTo(-9, 40); g.fill(); g.restore();
}
function yarn(g, x, y, r, rot, sq = 0) {
  g.save(); g.translate(x, y); g.scale(1 + sq * .25, 1 - sq * .28); g.rotate(rot); const q = g.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r * 1.1); q.addColorStop(0, '#ff9a9f'); q.addColorStop(.6, '#e8566b'); q.addColorStop(1, '#b83550');
  g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.save(); g.clip(); g.lineWidth = r * .07;
  for (const [a, c] of [[.2, 'rgba(255,214,214,.75)'], [1.25, 'rgba(150,32,62,.6)'], [2.3, 'rgba(255,200,205,.6)']]) { g.save(); g.rotate(a); g.strokeStyle = c; for (let i = -3; i <= 3; i++) { g.beginPath(); g.ellipse(i * r * .13, i * r * .3, r * 1.15, r * .5, 0, .2, 2.9); g.stroke(); } g.restore(); }
  g.restore(); g.strokeStyle = '#8e2742'; g.lineWidth = r * .06; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.restore();
}
const box = (g, x, y, w, h, r, c, ln, lw = 5) => { g.fillStyle = c; rr(g, x, y, w, h, r); g.fill(); if (ln) { g.strokeStyle = ln; g.lineWidth = lw; g.stroke(); } };
const flatPhone = (g, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); ellipse(g, 0, 14, 92, 10, 'rgba(40,20,50,.35)'); box(g, -84, -10, 168, 20, 9, '#231b3c', 'rgba(255,240,220,.5)', 3); padlock(g, 0, 4, .36); g.restore(); };

// ---------------- the four places Biscuit appears ----------------
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = { x: null, y: null }, S = { mood: 0, drop: -9, cheer: -9, start: 0 };
const blink = (t, every, at) => { const u = ((t + at) % every); return Math.max(0, 1 - Math.abs(u - .1) / .09); };
function look(cv, fx, fy, max) { // where the eyes point: towards the pointer
  if (mouse.x === null) return null; const r = cv.getBoundingClientRect(), dx = mouse.x - (r.left + r.width * fx), dy = mouse.y - (r.top + r.height * fy), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 220);
  return [dx / d * max * k, dy / d * max * .7 * k];
}
function tear(g, x, y, u) { g.globalAlpha = Math.sin(u * 3.14); g.fillStyle = "#8fd0f5"; g.beginPath(); g.moveTo(x, y - 5 + u * 22); g.quadraticCurveTo(x + 4.5, y + 2 + u * 22, x, y + 4 + u * 22); g.quadraticCurveTo(x - 4.5, y + 2 + u * 22, x, y - 5 + u * 22); g.fill(); g.globalAlpha = 1; }
// ---------------- happy: the pointer (or the keyboard) is on an email form ----------------
// k is 0 (his usual face) to 1 (delighted). The usual eyes close first, then open into a smile.
const face = (k, usual, bl) => k > .5 ? { expr: "happy", blink: 0 } : { expr: usual, blink: Math.max(bl, k * 2) };
const hop = (t, speed) => still ? 0 : Math.abs(Math.sin(t * speed));
function star(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - r); for (let i = 1; i < 5; i++) { const a = i * Math.PI / 2 - Math.PI / 2; g.quadraticCurveTo(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }
function rays(g, x, y, r, t, k) { // a slow sunburst that fades out before it reaches the edge
  const paintRay = c => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},.75)`); q.addColorStop(.55, `rgba(${c},.5)`); q.addColorStop(1, `rgba(${c},0)`); return q; };
  const cols = [paintRay("255,133,160"), paintRay("255,190,84")]; g.save(); g.globalAlpha = k;
  for (let i = 0; i < 14; i++) { const a = t * .22 + i * Math.PI / 7, w = .13; g.fillStyle = cols[i % 2]; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, a - w, a + w); g.fill(); } g.restore();
}
function burst(g, x, y, r0, r1, n, s, t, k, box, sq = 1) { // hearts and sparkles streaming out from behind him
  for (let i = 0; i < n; i++) {
    const u = (t * (.34 + .05 * (i % 3)) + i * .618) % 1, a = i * 2.399 + .25 * Math.sin(t + i), r = lerp(r0, r1, eo(u)), px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * sq - 26 * u * s;
    g.globalAlpha = k * Math.min(1, u * 6) * Math.min(1, (1 - u) * 2.2) * cl((Math.min(px - box[0], box[1] - px, py - box[2]) - 24 * s) / (30 * s)); // gone before the edge of the canvas
    if (i % 3 === 2) star(g, px, py, s * (15 + 7 * Math.sin(t * 7 + i)), i % 2 ? "#ffffff" : "#ffcf5c"); else heart(g, px, py, s * (.5 + .22 * (i % 4)), ["#ff7f9f", "#e8566b", "#ffb3c6"][i % 3 === 0 ? i % 2 : 2], .35 * Math.sin(t * 2 + i));
  } g.globalAlpha = 1;
}
function ring(g, x, y, r, age) { if (still || age < 0 || age > .6) return; const u = eo(age / .6); g.globalAlpha = 1 - u; g.strokeStyle = "#ffffff"; g.lineWidth = 16 * (1 - u) + 1; g.beginPath(); g.arc(x, y, r * (.35 + .65 * u), 0, 7); g.stroke(); g.globalAlpha = 1; }
const DRAW = {
  // rooftop: 720 x 640. Biscuit drops onto the phone, Golu wants it back.
  hero(g, t, s, cv) {
    const fall = still ? 1 : seg(t - s.t0, .25, .72), y = lerp(-560, 566, fall * fall), hit = t - s.t0 - .72, q = still || hit < 0 ? 0 : Math.exp(-hit * 6) * Math.cos(hit * 17), cheer = Math.max(0, 1 - (t - S.cheer) / 2.4);
    const k = s.k;
    if (k > .01) { rays(g, 272, 330, 262, t, k); ring(g, 272, 330, 250, t - s.joyAt); burst(g, 272, 330, 80, 300, 17, 1.25, t, k, [0, 720, 0]); }
    flatPhone(g, 272, 590, 1.75);
    const l = look(cv, .42, .32, 4.5) || [3.2 * Math.sin(t * .8), 0], breathe = .009 * Math.sin(t * 2.3);
    as("white", () => drawCat(g, t, { x: 272, y: y + 12 - 20 * k * hop(t, 5.4), s: 2.62, air: true, ...face(k, "dead", Math.max(blink(t, 4.3, 0), cheer > 0 ? .9 : 0)), look: l, tilt: .06 * k * Math.sin(t * 2.7), sx: 1 + .13 * q - .025 * k * (hop(t, 5.4) - .5), sy: 1 - .15 * q + breathe + .04 * k * (hop(t, 5.4) - .5), flick: .1 * Math.sin(t * 1.7) + .14 * k * Math.sin(t * 8) }));
    const up = hit > 0 && !still ? Math.exp(-hit * 5) * Math.abs(Math.sin(hit * 11)) * 46 : 0;
    as("cocoa", () => drawCat(g, t + 1, { x: 540, y: 600 - up - 24 * k * hop(t + .2, 6.1), s: 1.75, air: true, expr: "big", look: [-5, 2 + Math.sin(t * 1.3)], tilt: -.05 + .04 * Math.sin(t * 1.1), blink: blink(t, 3.6, 1.7) }));
    yarn(g, 54, 578, 30, .6 + .1 * Math.sin(t * .9));
    for (let i = 0; i < 3; i++) { const u = ((t * .28 + i / 3) % 1); g.globalAlpha = Math.sin(u * 3.14) * .9; heart(g, 440 + 16 * Math.sin(u * 7 + i), 330 - 120 * u, .42 + .16 * i, "#ff9ab4", .2 * Math.sin(t + i)); } g.globalAlpha = 1;
  },
  // app demo: 300 x 320. He lands on the app you tapped.
  block(g, t, s, cv) {
    const a = t - S.drop, fall = still ? 1 : seg(a, 0, .3), y = lerp(-120, 300, fall * fall), h = a - .3, q = still || h < 0 ? 0 : Math.exp(-h * 7) * Math.cos(h * 18);
    as("white", () => drawCat(g, t, { x: 142, y, s: 1.42, air: true, expr: "dead", look: look(cv, .5, .4, 4) || [2.4 * Math.sin(t * .9), 0], blink: blink(t, 3.9, .8), sx: 1 + .16 * q, sy: 1 - .2 * q + .01 * Math.sin(t * 2.4), flick: .12 * Math.sin(t * 1.9) }));
  },
  // limit slider: 240 x 220. The longer the limit, the sadder the cat.
  mood(g, t, s, cv) {
    const m = S.mood, l = look(cv, .5, .5, 3) || [2 * Math.sin(t * .8), 0]; g.save(); g.translate(120, 118 + (m === 0 ? -3 * Math.abs(Math.sin(t * 3)) : 0)); g.scale(2.1, 2.1); g.rotate(m >= 5 ? .03 * Math.sin(t * 16) : .03 * Math.sin(t * 1.2)); g.translate(-57, -66);
    as("white", () => { drawHead(g, { expr: m <= 1 ? "big" : m <= 3 ? "open" : "dead", look: m >= 3 ? [l[0] * .4, 3] : l, blink: m === 0 ? .96 : m >= 5 ? .55 : blink(t, 3.4, .4) }); flapTie(g, .4, 57, 105, 1.05); });
    if (m >= 3) { const n = m >= 6 ? 3 : m >= 5 ? 2 : 1; for (let i = 0; i < n; i++) for (const x of [44, 70]) if (x === 44 || m >= 4) tear(g, x + (i - 1) * 2, 78, (t * (.5 + .12 * m) + i / n + (x > 50 ? .4 : 0)) % 1); }
    g.restore();
  },
  // the logo as the front door: the logo's own 1024 x 800, with 140 more on each side for the hearts
  lock(g, t, s, cv) {
    const c = t - S.cheer, q = c > 0 && c < 2 && !still ? Math.exp(-c * 3) * Math.sin(c * 15) : 0; g.save(); g.translate(140, 0); g.save(); g.translate(0, -26 * q); const j = s.k; if (j > .01) burst(g, 512, 440, 330, 610, 20, 1.7, t, j, [-140, 1164, 0], .86); // from behind the padlock
    g.save(); g.beginPath(); g.moveTo(182, 800); g.lineTo(182, 500); g.arc(512, 500, 330, Math.PI, 0); g.lineTo(842, 800); g.clip();
    const k = g.createLinearGradient(0, 170, 0, 800); k.addColorStop(0, "#4a4a98"); k.addColorStop(.5, "#a97ab8"); k.addColorStop(1, "#f5b98f"); g.fillStyle = k; g.fillRect(150, 150, 724, 660); const w = g.createRadialGradient(512, 430, 60, 512, 430, 420); w.addColorStop(0, "rgba(255,232,170,.75)"); w.addColorStop(1, "rgba(255,232,170,0)"); g.fillStyle = w; g.fillRect(150, 150, 724, 660);
    if (j > .01) { rays(g, 512, 470, 330, t, j); ring(g, 512, 470, 330, t - s.joyAt); burst(g, 512, 470, 150, 300, 9, 1.5, t + 4, j, [0, 1024, 0]); } g.restore();
    g.lineCap = "butt"; for (const [col, wd] of [["#6b4e3e", 116], ["#f2c14e", 84]]) { g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(182, 800); g.lineTo(182, 500); g.arc(512, 500, 330, Math.PI, 0); g.lineTo(842, 800); g.stroke(); }
    g.strokeStyle = "#ffe9ae"; g.lineWidth = 20; g.lineCap = "round"; g.beginPath(); g.moveTo(162, 690); g.lineTo(162, 500); g.arc(512, 500, 350, Math.PI, -2.3); g.stroke(); g.restore();
    const l = look(cv, .5, .6, 4.5) || [2.5 * Math.sin(t * .7), 0]; g.save(); g.translate(512, 470 + 5 * Math.sin(t * 1.9) - 30 * q - 26 * j * hop(t, 5.4)); g.scale(6.9, 6.9); g.rotate(.02 * Math.sin(t * 1.1) + .05 * j * Math.sin(t * 2.7)); g.translate(-57, -70); as("white", () => drawHead(g, { ...face(j, "big", Math.max(blink(t, 4, 1), c > 0 && c < 2.4 ? .96 : 0)), look: l })); g.restore();
    if (c > 0 && c < 3) for (let i = 0; i < 7; i++) { const u = seg(c, i * .12, 1.8 + i * .12); if (u > 0 && u < 1) { g.globalAlpha = 1 - u; heart(g, 512 + (i - 3) * 120 + 20 * Math.sin(u * 8 + i), 420 - 380 * eo(u), 1.5 + (i % 3) * .4, i % 2 ? "#ff9ab4" : "#e8566b", .3 * Math.sin(i)); g.globalAlpha = 1; } }
    g.restore();
  }
};

// ---------------- one loop for all of them ----------------
const items = []; let raf = 0, last = 0;
const now = () => performance.now() / 1000;
function paint(it, t) {
  const cv = it.cv, w = cv.clientWidth; if (!w) return; const d = Math.min(2, devicePixelRatio || 1), pw = Math.round(w * d), ph = Math.round(w * d * it.h / it.w);
  if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
  const g = cv.getContext("2d"); g.setTransform(pw / it.w, 0, 0, pw / it.w, 0, 0); g.clearRect(0, 0, it.w, it.h); const dt = Math.min(.05, Math.max(0, t - it.seen)); it.seen = t;
  it.k = still ? it.joy : it.k + (it.joy - it.k) * (1 - Math.exp(-dt * 11)); it.draw(g, t, it, cv);
}
function loop(ms) { raf = 0; const t = now(); if (ms - last > 15) { last = ms; for (const it of items) if (it.on) paint(it, t); } if (items.some(i => i.on)) raf = requestAnimationFrame(loop); }
const wake = () => { if (still) items.forEach(i => paint(i, 1.5)); else if (!raf) raf = requestAnimationFrame(loop); };
document.querySelectorAll("canvas[data-cat]").forEach(cv => {
  const it = { cv, w: +cv.getAttribute("width"), h: +cv.getAttribute("height"), draw: DRAW[cv.dataset.cat], on: false, t0: now(), k: 0, joy: 0, joyAt: -9, seen: 0 }; items.push(it);
  new IntersectionObserver(e => { it.on = e[e.length - 1].isIntersecting; wake(); }, { rootMargin: "80px" }).observe(cv);
});
addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
addEventListener("resize", wake);
window.Biscuit = {
  land() { S.drop = now(); wake(); },          // drop onto the tapped app
  mood(level) { S.mood = level; wake(); },     // 0 proud ... 6 sobbing
  cheer() { S.cheer = now(); wake(); },        // someone joined the list
  joy(name, on) { for (const it of items) if (it.cv.dataset.cat === name && it.joy !== +on) { it.joy = +on; if (on) it.joyAt = now(); wake(); } } // delighted while true
};
})();
