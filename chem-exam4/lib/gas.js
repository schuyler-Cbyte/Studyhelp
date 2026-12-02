// Chem Exam 4: gases and solutions. Load after engine.js, chem.js, rx.js and exam3.js.
'use strict';
const SRC_WS = 'From your gas laws worksheet';
const SRC_SL = 'From your Ch. 11 and Nov 30 slides';
const SRC_PK = 'From your solution stoichiometry packet';
const SRC_MD = 'From your 11/9 molarity deck';
const SRC_AB = 'From your acid–base reactions deck';
const SRC_N4 = 'From your Exam 4 notes';

// Typed answers: right within 1.5% of the exact value (so 273 or 273.15, 0.0821 or 0.08206 both pass),
// or equal to the answer key's rounded value when the key rounds to significant figures.
const nearOr = (want, key = null, tol = .015) => vals => Math.abs(vals[0] - want) <= Math.abs(want) * tol || (key !== null && Math.abs(vals[0] - key) <= Math.abs(key) * .005);
// label: a formula string ('NaOH') or math parts (['V', SB('2')]).
const ansK = (label, box, unit, want, why, hint, key = null, tol = .015) =>
  ({ parts: [...(Array.isArray(label) ? label : [FU(label)]), ' = ', { box }, ' ', U(unit)], test: nearOr(want, key, tol), why, hint });
// Math parts for a variable with a subscript: v('P', 1) → P₁.
const v = (a, s) => [a, SB(String(s))];

/* ---------- moving gas particles ---------- */
const tri = x => { x = ((x % 2) + 2) % 2; return x < 1 ? x : 2 - x; };
const rnd = (i, k) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
// A cylinder with a movable lid and n bouncing particles; bottom-left at (x, yb), inside width w, gas height h.
// The particles move for dur seconds from t0. box.to(h0, h1, t, d) moves the lid; box.heat(t) turns the particles warm.
function gasBox(p, x, yb, w, h, n, t0, dur, { color = COL.whole, r = 8, speed = 1, lid = true, top = 0 } = {}) {
  const g = G(p, { o: 0 }), wallTop = yb - (top || h + 90);
  path(g, `M${x} ${wallTop}V${yb}H${x + w}V${wallTop}`, { stroke: COL.dim, 'stroke-width': 5 });
  const lidG = G(g);
  if (lid) {
    mk('rect', { x: x + 3, y: -14, width: w - 6, height: 14, rx: 3, fill: COL.dim }, lidG);
    path(lidG, `M${x + w / 2} -14V-60`, { stroke: COL.dim, 'stroke-width': 6 });
  } else path(g, `M${x} ${yb - h}H${x + w}`, { stroke: COL.dim, 'stroke-width': 5 });
  const dots = Array.from({ length: n }, () => mk('circle', { r, fill: color }, g));
  const box = { g, H: h, T: 0, dots };
  box.draw = () => {
    dots.forEach((d, i) => {
      const vx = .6 + rnd(i, 1), vy = .6 + rnd(i, 2), k = speed * box.T * .45;
      d.setAttribute('cx', x + r + 4 + tri(rnd(i, 3) * 2 + vx * k) * (w - 2 * r - 8));
      d.setAttribute('cy', yb - r - 4 - tri(rnd(i, 4) * 2 + vy * k) * Math.max(0, box.H - 2 * r - 22));
    });
    put(lidG, { y: yb - box.H });
  };
  box.draw();
  show(g, t0);
  prog(q => { box.T = q * dur; box.draw(); }, t0, Math.max(dur, .1), lin);
  box.to = (h0, h1, t, d = 1.4) => prog(q => { box.H = h0 + (h1 - h0) * q; box.draw(); }, t, d);
  box.heat = (t, c = COL.nat) => dots.forEach(d => tw(d, { c_fill: c }, t, 1));
  return box;
}
// A value that counts from a to b: text centred at (x, y).
function counter(p, a, b, x, y, t0, dur, fmt, { size = 40, fill = COL.chalk, anchor = 'middle', show0 = 0 } = {}) {
  const t = T(p, fmt(a), { x, y, size, fill, font: CFONT, anchor, o: 0 });
  show(t, show0 === 0 ? t0 - .3 : show0);
  prog(q => { t.textContent = fmt(a + (b - a) * q); }, t0, dur);
  return t;
}
// A horizontal bar that grows from x: width w, at y.
function growBar(p, x, y, w, color, t0, { h = 46, dur = .8, label = '', size = 28 } = {}) {
  const b = mk('rect', { x, y: y - h / 2, width: 1, height: h, rx: 6, fill: color, 'fill-opacity': .55, stroke: color, 'stroke-width': 2 }, p);
  prog(q => b.setAttribute('width', Math.max(1, w * q)), t0, dur, out);
  if (label) tx(p, label, x + w / 2, y + size * .35, t0 + dur * .6, { size, anchor: 'middle', font: CFONT, weight: 600 });
  return b;
}
// A beaker with liquid of height h (px) and n solute particles spread through the liquid. bk.fill(h0, h1, t, d) changes the level.
function beaker(p, x, yb, w, h, n, t0, { color = COL.whole, dot = COL.nat, wall = 300 } = {}) {
  const g = G(p, { o: 0 });
  const liq = mk('rect', { x: x + 4, width: w - 8, fill: color, 'fill-opacity': .18 }, g);
  const dots = Array.from({ length: n }, () => mk('circle', { r: 8, fill: dot }, g));
  path(g, `M${x - 8} ${yb - wall}L${x} ${yb - wall + 10}V${yb}H${x + w}V${yb - wall + 10}L${x + w + 8} ${yb - wall}`, { stroke: COL.chalk, 'stroke-width': 4 });
  const bk = { g, H: h };
  bk.draw = () => {
    liq.setAttribute('y', yb - bk.H); liq.setAttribute('height', bk.H);
    dots.forEach((d, i) => { d.setAttribute('cx', x + 18 + rnd(i, 5) * (w - 36)); d.setAttribute('cy', yb - 14 - rnd(i, 6) * Math.max(0, bk.H - 28)); });
  };
  bk.draw();
  show(g, t0);
  bk.fill = (h0, h1, t, d = 1.4) => prog(q => { bk.H = h0 + (h1 - h0) * q; bk.draw(); }, t, d);
  return bk;
}
// A U-tube manometer: gas bulb on the left; mercury level difference h (px), positive when the gas-side level is lower.
function manometer(p, x, y, h, t0, { open = true, label = '' } = {}) {
  const g = G(p, { o: 0 }), w = 120, base = y + 260, lvl = y + 130;
  mk('circle', { cx: x - 90, cy: y + 40, r: 70, fill: COL.whole, 'fill-opacity': .12, stroke: COL.chalk, 'stroke-width': 4 }, g);
  T(g, 'gas', { x: x - 90, y: y + 50, size: 30, anchor: 'middle', fill: COL.whole });
  path(g, `M${x - 20} ${y + 40}H${x}V${base}Q${x} ${base + 40} ${x + w / 2} ${base + 40}Q${x + w} ${base + 40} ${x + w} ${base}V${y - 60}` + (open ? '' : `H${x + w - 30}`), { stroke: COL.chalk, 'stroke-width': 4 });
  path(g, `M${x + 30} ${base}V${y + 40}`, { stroke: COL.chalk, 'stroke-width': 4 });
  path(g, `M${x + w - 30} ${base}V${y - 60}`, { stroke: COL.chalk, 'stroke-width': 4 });
  const left = lvl + h / 2, right = lvl - h / 2;
  mk('path', { d: `M${x + 3} ${left}V${base}Q${x + 3} ${base + 37} ${x + w / 2} ${base + 37}Q${x + w - 3} ${base + 37} ${x + w - 3} ${base}V${right}H${x + w - 27}V${base}Q${x + w - 27} ${base + 10} ${x + w / 2} ${base + 10}Q${x + 27} ${base + 10} ${x + 27} ${base}V${left}Z`, fill: COL.dim, 'fill-opacity': .7 }, g);
  T(g, open ? 'open to air' : 'closed (vacuum)', { x: x + w + 10, y: y - 70, size: 24, fill: COL.dim });
  if (h) {
    path(g, `M${x + w + 30} ${left}V${right}`, { stroke: COL.task, 'stroke-width': 3 });
    path(g, `M${x + 20} ${left}H${x + w + 40}M${x + w - 20} ${right}H${x + w + 40}`, { stroke: COL.task, 'stroke-width': 2, 'stroke-dasharray': '6 6' });
    T(g, 'h', { x: x + w + 48, y: (left + right) / 2 + 10, size: 34, fill: COL.task, font: MATH });
  }
  if (label) T(g, label, { x: x + 20, y: base + 90, size: 28, anchor: 'middle', fill: COL.task, weight: 600 });
  show(g, t0);
  return g;
}
// A 22.4 L box: one mole of any gas at STP.
function molarCube(p, x, y, s, t0, label = '22.4 L') {
  const g = G(p, { o: 0 }), d = s * .35;
  path(g, `M${x} ${y}h${s}v${s}h${-s}ZM${x} ${y}l${d} ${-d}h${s}l${-d} ${d}M${x + s} ${y + s}l${d} ${-d}v${-s}`, { stroke: COL.irr, 'stroke-width': 4 });
  T(g, label, { x: x + s / 2, y: y + s / 2 + 14, size: 40, anchor: 'middle', font: CFONT, fill: COL.irr });
  show(g, t0);
  return g;
}
// Text in the math serif (formulas with Unicode subscripts such as V₁/T₁) that fades in at t0.
const MX = (p, str, x, y, t0, { size = 40, fill = COL.chalk, anchor = 'middle', weight = 400 } = {}) => tx(p, str, x, y, t0, { size, fill, anchor, font: CFONT, weight });
// A typed-answer row with a plain-text label: 'V₂' = [box] mL.
const qrow = (lab, box, unit, want, why, hint, key = null, tol = .015) => ({ parts: [U(lab + ' = '), { box }, ' ', U(unit)], test: nearOr(want, key, tol), why, hint });
