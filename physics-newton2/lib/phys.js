// Newton's Second Law: helpers shared by every chapter. Load after engine.js.
'use strict';
const PRACT = 'Chapter practice';
const SRC_WS = 'From your worksheet: Newton’s Second Law Problem-Solving';
// The worksheet's four boxes: picture (top left), free-body diagram (top right), equations (bottom left), solutions (bottom right).
const SOL = { x: 820, y: 456, w: 740, cls: 'side', maxH: 424 };
const LOW = { x: 160, y: 600, w: 1280, cls: 'side', maxH: 290 };
// Force colours: one per force type, the same in every chapter. Net force: task orange, dashed.
const FC = { grav: COL.rat, norm: COL.whole, app: COL.irr, frict: COL.nat, tens: COL.irr, air: COL.real, net: COL.task };
const FN = { grav: 'grav', norm: 'norm', app: 'app', frict: 'frict', tens: 'tens', air: 'air', net: 'net' };
const FL = k => ['F', SB(FN[k])];               // math parts for F with its subscript
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.card.side .blanks .bline { flex-wrap: wrap; line-height: 46px; }
.card.side .blanks .brow { padding: 2px 0; }
.card.side .blanks .box { height: 42px; padding-top: 0; padding-bottom: 0; }
.card.side .head { margin-bottom: 0; }
.card.side .why { font-size: 20px; }
` }));

// "F_grav" in plain text: ft() makes HTML rich parts (prompts, feedback); subT() makes stage text with a lowered subscript.
const ft = str => typeof str !== 'string' ? str : str.split(/(F_[a-z]+)/).filter(Boolean).map(s => s.startsWith('F_') ? $m('F', SB(s.slice(2))) : s);
function subT(p, str, { x = 0, y = 0, size = 30, fill = COL.chalk, anchor = 'start', weight = 500, o = 1 } = {}) {
  const t = T(p, '', { x, y, size, fill, anchor, weight, o });
  for (const s of str.split(/(F_[a-z]+)/).filter(Boolean)) {
    if (s.startsWith('F_')) {
      mk('tspan', { 'font-family': MATH, 'font-style': 'italic' }, t).textContent = 'F';
      mk('tspan', { 'font-size': size * .62, dy: size * .22 }, t).textContent = s.slice(2);
      mk('tspan', { dy: -size * .22 }, t).textContent = '​';
    } else mk('tspan', {}, t).textContent = s;
  }
  return t;
}
// Text that fades in at t0.
const tx = (p, str, x, y, t0, { size = 30, fill = COL.chalk, anchor = 'start', weight = 500, font = UI } = {}) => {
  const e = T(p, str, { x, y, size, fill, anchor, weight, font, o: 0 }); show(e, t0); return e;
};
// Math (with U() units) that fades in at t0.
const mx = (p, parts, x, y, t0, { size = 36, fill = COL.chalk, anchor = 'start' } = {}) => {
  const e = M(p, parts, { x, y, size, fill, anchor, o: 0 }); show(e, t0); return e;
};
// A one-line note in the task colour.
const note = (p, str, t0, y = 120, x = 800, size = 30, fill = COL.task) => tx(p, str, x, y, t0, { size, fill, anchor: 'middle', weight: 600 });
function srcBadge(p, y, t0, text = SRC_WS, x = 800) {
  const n = G(p, { o: 0 }), w = uiW(text, 26) + 48;
  mk('rect', { x: x - w / 2, y: y - 34, width: w, height: 50, rx: 25, fill: 'none', stroke: COL.task, 'stroke-width': 2 }, n);
  T(n, text, { x, y, size: 26, fill: COL.task, weight: 600, anchor: 'middle' });
  show(n, t0);
  return n;
}
// The title card: kicker, title (one or two lines), purpose line and source badge.
function introCard(p, m, kicker, title, sub) {
  const two = Array.isArray(title), g = G(p, { o: 0, y: 24 });
  T(g, kicker, { x: 800, y: two ? 270 : 300, size: 28, fill: COL.dim, anchor: 'middle' });
  if (two) { T(g, title[0], { x: 800, y: 380, size: 84, weight: 600, anchor: 'middle' }); T(g, title[1], { x: 800, y: 470, size: 56, anchor: 'middle' }); }
  else T(g, title, { x: 800, y: 420, size: 84, weight: 600, anchor: 'middle' });
  tw(g, { o: 1, y: 0 }, .2, 1.1, out);
  tx(p, sub, 800, 570, m('sub', .2), { size: 34, fill: COL.dim, anchor: 'middle' });
  srcBadge(p, 680, m('src'));
}
// Three or four numbered takeaways.
function wrapList(p, m, items, y0 = 250, dy = 130, size = 34) {
  items.forEach(([str, mark], i) => {
    const g = G(p, { x: -16, y: y0 + i * dy, o: 0 });
    mk('circle', { cx: 200, cy: -12, r: 26, fill: COL.task }, g);
    T(g, String(i + 1), { x: 200, y: -1, size: 30, fill: COL.board, weight: 700, anchor: 'middle' });
    subT(g, str, { x: 260, size, weight: 600 });
    tw(g, { o: 1, x: 0 }, m(mark), .6);
  });
}

/* ---------- the four-box board ---------- */
// Draws the cross and the box titles. Returns the titles so a beat can dim one.
function board4(p, t0, titles = ['Draw the picture', 'Free-body diagram', 'Equations', 'Solutions'], quick = false) {
  const ln = path(p, 'M800 64V884M40 440H1560', { stroke: COL.faint, 'stroke-width': 2.5 }, { d: quick ? 1 : 0 });
  if (!quick) draw(ln, t0, .8);
  return titles.map((s, i) => tx(p, s, i % 2 ? 840 : 60, i < 2 ? 100 : 478, quick ? t0 : t0 + .3 + i * .12, { size: 22, fill: COL.faint, anchor: 'start', weight: 600 }));
}
// The givens of a problem, top-left under the picture or anywhere: lines of math parts.
function givens(p, lines, x, y, t0, { dy = 46, size = 30, step = .25, fill = COL.chalk } = {}) {
  return lines.map((parts, i) => mx(p, parts, x, y + i * dy, t0 + i * step, { size, fill }));
}
// Equation lines in the equations box, each appearing at its own time. lines: [[parts, t0, {fill}?]].
function eqs(p, lines, x = 70, y = 540, dy = 62, size = 34) {
  return lines.map(([parts, t0, o = {}], i) => mx(p, parts, x, y + i * dy, t0, { size, ...o }));
}

/* ---------- force arrows ---------- */
// A force arrow from (x, y). dir in degrees: 0 right, 90 down, 180 left, 270 up. label: math parts at the tip.
// a.set(L) redraws it with length L (label follows). Starts hidden; show(a, t0) or grow(a, t0).
function fArrow(p, x, y, dir, len, color, label = null, { w = 7, size = 30, dash = '', lab = 1 } = {}) {
  const g = G(p, { x, y, o: 0 }), rot = G(g, { r: dir });
  const sh = mk('path', { stroke: color, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': dash }, rot);
  const hd = mk('path', { stroke: color, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rot);
  const lg = label ? M(g, label, { size, fill: color, anchor: 'middle', o: lab }) : null;
  const c = Math.cos(dir * Math.PI / 180), s = Math.sin(dir * Math.PI / 180), k = 17;
  g.set = L => {
    g._len = L;
    sh.setAttribute('d', `M0 0H${Math.max(0, L - 4)}`);
    hd.setAttribute('d', L > 2 ? `M${L - k} ${-k * .62}L${L} 0L${L - k} ${k * .62}` : '');
    if (lg) {
      const horiz = Math.abs(c) > .7, lx = horiz ? (L + 14) * c + (lg._w / 2) * Math.sign(c) : 0, ly = horiz ? 10 : (L + 30) * s + (s > 0 ? 10 : 6);
      put(lg, { x: lx, y: ly });
    }
  };
  g.set(len);
  Object.assign(g, { _rot: rot, _dir: dir, _x: x, _y: y, _c: c, _s: s, _color: color, _lab: lg });
  return g;
}
// Fade in while the arrow grows from the dot to its length.
function grow(a, t0, dur = .7) { const L = a._len; show(a, t0, .2); prog(q => a.set(L * q), t0, dur, out); return a; }
// Change an arrow's length smoothly from one length to another.
function resize(a, from, L, t0, dur = .8) { prog(q => a.set(from + (L - from) * q), t0, dur); }
// A dot with arrows. forces: [[key, dir, len, label?]] (label defaults to F with its subscript). Returns { dot, key: arrow }.
function fbd(p, cx, cy, forces, t0, { step = .45, size = 30 } = {}) {
  const out = {};
  forces.forEach(([k, dir, len, label], i) => { out[k] = grow(fArrow(p, cx, cy, dir, len, FC[k], label === undefined ? FL(k) : label, { size }), t0 + i * step); });
  out.dot = mk('circle', { cx, cy, r: 13, fill: COL.chalk }, G(p, { o: 0 }));
  show(out.dot.parentNode, t0 - .2, .3);
  return out;
}
// The net force, found by placing the smaller opposite arrow at the tip of the bigger one: the overlap cancels.
// big, small: arrows on the same line, opposite directions. Leaves a dashed net arrow from the dot; returns it.
function netCancel(p, big, small, t0, label = FL('net')) {
  const L = big._len, l = small._len;
  const ghost = fArrow(p, small._x, small._y, small._dir, l, small._color, null);
  show(ghost, t0, .2);
  tw(ghost, { x: big._x + big._c * L, y: big._y + big._s * L }, t0 + .2, 1);   // tail to the big arrow's tip
  tw(big, { o: .35 }, t0 + 1.3, .5); tw(ghost, { o: .35 }, t0 + 1.3, .5);
  if (L - l < 1) return { ghost };   // balanced: nothing is left over
  const net = fArrow(p, big._x, big._y + (Math.abs(big._c) > .7 ? 34 : 0), big._dir, L - l, FC.net, label, { dash: '14 10' });
  if (Math.abs(big._c) <= .7) put(net, { x: big._x + 40 });
  grow(net, t0 + 1.6, .8);
  return Object.assign(net, { ghost });
}
// The sum: arrows placed tip to tail along one line make a longer one. parts: arrows to stack, in order. Returns the total arrow.
function stackSum(p, parts, x, y, dir, t0, color, label) {
  let along = 0;
  const c = Math.cos(dir * Math.PI / 180), s = Math.sin(dir * Math.PI / 180);
  parts.forEach((a, i) => {
    const gh = fArrow(p, a._x, a._y, dir, a._len, a._color, null);
    show(gh, t0 + i * .5, .2);
    tw(gh, { x: x + c * along, y: y + s * along }, t0 + i * .5 + .2, .9);
    along += a._len;
  });
  if (label === false) return null;   // just the stacked pieces
  const tot = fArrow(p, x, y + (Math.abs(c) > .7 ? 40 : 0), dir, along, color, label);
  if (Math.abs(c) <= .7) put(tot, { x: x + 44 });
  grow(tot, t0 + parts.length * .5 + 1, .8);
  return tot;
}

/* ---------- picture sketches (chalk lines) ---------- */
const chalk = (p, d, t0, { color = COL.chalk, w = 4, dur = .7 } = {}) => {
  const e = path(p, d, { stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, { d: 0 }); draw(e, t0, dur); return e;
};
// A floor from x1 to x2 at y, with hatching below.
function floorLine(p, x1, x2, y, t0, label = '') {
  let d = `M${x1} ${y}H${x2}`;
  for (let x = x1 + 16; x < x2; x += 34) d += `M${x} ${y + 4}l-16 18`;
  chalk(p, d, t0, { color: COL.dim, w: 3 });
  if (label) tx(p, label, (x1 + x2) / 2, y + 50, t0 + .3, { size: 22, fill: COL.dim, anchor: 'middle' });
}
// A crate centred at x with its bottom on y.
function crateBox(p, x, y, w, h, t0, label = '') {
  chalk(p, `M${x - w / 2} ${y}V${y - h}H${x + w / 2}V${y}ZM${x - w / 2} ${y - h}L${x + w / 2} ${y}M${x + w / 2} ${y - h}L${x - w / 2} ${y}`, t0, { w: 4 });
  if (label) tx(p, label, x, y - h - 16, t0 + .5, { size: 24, fill: COL.dim, anchor: 'middle' });
}
// A stick figure with its feet at (x, y), height h. pose: 'stand' | 'push' (leaning right, arms out) | 'arms' (arms up) | 'crouch'.
function stickman(p, x, y, h, t0, pose = 'stand', color = COL.chalk) {
  const r = h * .1, hip = [x, y - h * .45], neck = [x, y - h * .78];
  let d;
  if (pose === 'push') {
    const hp = [x - h * .12, y - h * .45], nk = [x + h * .12, y - h * .74];
    d = `M${x - h * .32} ${y}L${hp[0]} ${hp[1]}L${x - h * .02} ${y}M${hp[0]} ${hp[1]}L${nk[0]} ${nk[1]}M${nk[0]} ${nk[1] + h * .05}L${x + h * .42} ${y - h * .62}M${nk[0]} ${nk[1] + h * .08}L${x + h * .42} ${y - h * .5}`;
    return [chalk(p, d, t0, { color }), chalk(p, circ(nk[0] + h * .06, nk[1] - r, r), t0 + .2, { color })];
  }
  if (pose === 'crouch') {
    d = `M${x - h * .2} ${y}L${x - h * .02} ${y - h * .22}L${x - h * .1} ${y - h * .4}M${x + h * .2} ${y}L${x + h * .08} ${y - h * .22}L${x - h * .1} ${y - h * .4}` +
      `L${x} ${y - h * .7}M${x} ${y - h * .62}L${x - h * .25} ${y - h * .45}M${x} ${y - h * .62}L${x + h * .25} ${y - h * .45}`;
    return [chalk(p, d, t0, { color }), chalk(p, circ(x + h * .02, y - h * .7 - r, r), t0 + .2, { color })];
  }
  const arms = pose === 'arms' ? `M${neck[0]} ${neck[1] + h * .06}L${x - h * .26} ${y - h * 1.0}M${neck[0]} ${neck[1] + h * .06}L${x + h * .26} ${y - h * 1.0}`
    : `M${neck[0]} ${neck[1] + h * .06}L${x - h * .22} ${y - h * .5}M${neck[0]} ${neck[1] + h * .06}L${x + h * .22} ${y - h * .5}`;
  d = `M${x - h * .18} ${y}L${hip[0]} ${hip[1]}L${x + h * .18} ${y}M${hip[0]} ${hip[1]}L${neck[0]} ${neck[1]}` + arms;
  return [chalk(p, d, t0, { color }), chalk(p, circ(x, neck[1] - r, r), t0 + .2, { color })];
}
const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
// A small motion arrow (velocity or acceleration) with a label, dim chalk.
function motionArrow(p, x, y, dir, len, label, t0, color = COL.dim) {
  const a = fArrow(p, x, y, dir, len, color, null, { w: 4 });
  grow(a, t0, .5);
  if (label) tx(p, label, x + Math.cos(dir * Math.PI / 180) * len / 2, y + (Math.abs(Math.sin(dir * Math.PI / 180)) > .7 ? 0 : -16), t0 + .3, { size: 24, fill: color, anchor: 'middle' });
  return a;
}
// Answer line in the task colour with a box around it.
function answerBox(p, parts, x, y, t0, size = 40) {
  const g = G(p, { o: 0 }), m = M(g, parts, { x, y, size, fill: COL.task, anchor: 'start' });
  mk('rect', { x: x - 18, y: y - size * 1.05, width: m._w + 36, height: size * 1.6, rx: 12, fill: 'none', stroke: COL.task, 'stroke-width': 3 }, g);
  pop(g, t0);
  put(g, { s: .9 });
  return g;
}
// A tolerance check for typed answers (1% by default, so g = 9.8 or 9.81 and rounding both pass).
const near = (want, tol = .01) => vals => Math.abs(vals[0] - want) <= Math.abs(want) * tol;
// A one-box answer row: label parts, the expected value as typed by Show answer, units, and the true value for the 1% check.
const ansRow = (label, box, unit, want, why, hint, tol = .01) => ({ parts: [...label, ' = ', { box }, ' ', U(unit)], test: near(want, tol), why: ft(why), hint: ft(hint) });
// An elevator car hanging from its cable in a shaft: car centred at x, top at y.
function elevatorCar(p, x, y, w, h, t0) {
  chalk(p, `M${x - w / 2 - 30} 140V${y + h + 30}M${x + w / 2 + 30} 140V${y + h + 30}`, t0, { color: COL.faint, w: 3 });
  chalk(p, `M${x} 140V${y}`, t0 + .2, { color: COL.dim, w: 3 });
  chalk(p, `M${x - w / 2} ${y}H${x + w / 2}V${y + h}H${x - w / 2}ZM${x} ${y + 12}V${y + h}`, t0 + .3);
}
// A problem's opening on the board: the four boxes, givens (top left) and a "find" line. Returns the "find" text.
function setup(p, num, givenLines, find, t0, quick = false) {
  board4(p, t0, ['Draw the picture', 'Free-body diagram', 'Equations', 'Solutions'], quick);
  tx(p, `Problem ${num}`, 70, 150, quick ? t0 : t0 + .4, { size: 28, fill: COL.task, weight: 700 });
  givens(p, givenLines, 70, 200, quick ? t0 : t0 + .6, { size: 30, dy: 44, step: quick ? 0 : .3 });
  return mx(p, ['find  ', ...find], 70, 200 + givenLines.length * 44 + 8, quick ? t0 : t0 + .8 + givenLines.length * .3, { size: 30, fill: COL.task });
}
