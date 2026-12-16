// Chem Exam 3: helpers shared by every chapter. Load after engine.js and chem.js.
'use strict';
const PRACT = 'Chapter practice';
const SRC_EX = 'From your Exam 3 practice sheet and class notes';
const SRC_ION = 'From your handwritten ion chart';
const SRC_TR = 'From your periodic trends worksheet';
const SRC_NOTE = 'From your class notes and activity series chart';
const WIDE = { x: 160, y: 300, w: 1280, cls: 'side', maxH: 560 };
const LOW = { x: 160, y: 600, w: 1280, cls: 'side', maxH: 290 };
// Wider equation column for grids in practice screens.
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.screen .grid.text .row { grid-template-columns: minmax(0, 1fr) auto 40px; }
.screen .grid.text .num { font-size: 26px; }
.rxs { font-size: .62em; color: var(--dim); }
` }));

// Text that fades in at t0.
const tx = (p, str, x, y, t0, { size = 30, fill = COL.chalk, anchor = 'start', weight = 500, font = UI } = {}) => {
  const e = T(p, str, { x, y, size, fill, anchor, weight, font, o: 0 }); show(e, t0); return e;
};

// Formula text with Unicode subscripts for prompts and options: uf('Zn(NO3)2(aq)') → 'Zn(NO₃)₂(aq)'.
// A leading coefficient stays full size; digits after a letter or ')' become subscripts.
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const uf = str => str.replace(/([A-Za-z)])(\d+)/g, (_, a, d) => a + [...d].map(c => SUBS[+c]).join(''))
  .replace(/\((s|l|g|aq)\)/g, '($1)');

// Split one species: coefficient, formula body, state. Plain words (energy, N/R, 1,625 kJ) come back as { plain }.
function rxSpecies(s) {
  s = s.trim();
  if (/\s|\/|^[a-z]/.test(s) || /^\d[\d,]*$/.test(s)) return { plain: s };
  const m = s.match(/^(\d*)(.*?)(\((?:s|l|g|aq)\))?$/);
  return { coef: m[1], body: m[2], state: m[3] || '' };
}
// A whole equation as one SVG text centred on (x, y): '2Mg(s) + O2(g) → 2MgO(s)'.
// Coefficients in the task colour, subscripts lowered, states small and dim. cols: { speciesIndex: colour }.
function rxEq(p, str, x, y, { size = 52, fill = COL.chalk, anchor = 'middle', o = 0, cols = {}, states = true } = {}) {
  const t = mk('text', { 'font-size': size, 'font-family': CFONT, 'text-anchor': anchor, fill }, p);
  t.style.whiteSpace = 'pre';
  const d = size * .22, parts = str.split(/\s+(\+|→)(?:\s+|$)/);   // a trailing "→" leaves an empty last species
  let k = 0;
  const span = (txt, attrs = {}) => { const e = mk('tspan', attrs, t); e.textContent = txt; return e; };
  parts.forEach((piece, i) => {
    if (i % 2) { span(`  ${piece}  `, { fill: COL.dim }); return; }
    const sp = rxSpecies(piece), c = cols[k++];
    if (sp.plain) { span(sp.plain, { fill: c || COL.task }); return; }
    if (sp.coef) span(sp.coef, { fill: COL.task });
    for (const m of sp.body.matchAll(/([^\d]+|\d+)/g)) {
      const seg = m[1];
      if (/^\d+$/.test(seg)) { span(seg, { 'font-size': size * .62, dy: d, ...(c ? { fill: c } : {}) }); span('​', { dy: -d }); }
      else span(seg, c ? { fill: c } : {});
    }
    if (states && sp.state) span(sp.state, { 'font-size': size * .5, fill: COL.dim });
  });
  return put(t, { x, y, o });
}
const rxShow = (p, str, x, y, t0, opts) => { const e = rxEq(p, str, x, y, opts); show(e, t0); return e; };

// The title card: kicker, title (one or two lines), purpose line and source badge.
function introCard(p, m, kicker, title, sub, src) {
  const two = Array.isArray(title), g = G(p, { o: 0, y: 24 });
  T(g, kicker, { x: 800, y: two ? 270 : 300, size: 28, fill: COL.dim, anchor: 'middle' });
  if (two) { T(g, title[0], { x: 800, y: 380, size: 84, weight: 600, anchor: 'middle' }); T(g, title[1], { x: 800, y: 470, size: 56, anchor: 'middle' }); }
  else T(g, title, { x: 800, y: 420, size: 84, weight: 600, anchor: 'middle' });
  tw(g, { o: 1, y: 0 }, .2, 1.1, out);
  tx(p, sub, 800, 570, m('sub', .2), { size: 34, fill: COL.dim, anchor: 'middle' });
  srcBadge(p, 680, m('src'), src);
}
// Three or four numbered takeaways.
function wrapList(p, m, items, y0 = 250, dy = 130, size = 34) {
  items.forEach(([str, mark], i) => {
    const g = G(p, { x: -16, y: y0 + i * dy, o: 0 });
    mk('circle', { cx: 200, cy: -12, r: 26, fill: COL.task }, g);
    T(g, String(i + 1), { x: 200, y: -1, size: 30, fill: COL.board, weight: 700, anchor: 'middle' });
    T(g, str, { x: 260, size, weight: 600 });
    tw(g, { o: 1, x: 0 }, m(mark), .6);
  });
}
// A one-line note in the task colour.
const note = (p, str, t0, y = 120, x = 800, size = 30, fill = COL.task) => tx(p, str, x, y, t0, { size, fill, anchor: 'middle', weight: 600 });

/* ---------- element tiles: the book's recurring picture (atoms and ion groups that join, split and swap) ---------- */
// A tile centred on (x, y) with a symbol or group ('Zn', 'SO4', 'NO3'); width grows with the label. Move it with tw(g, {x, y}).
function eTile(p, sym, x, y, color, { size = 46, hh = 92, o = 1, minW = 92 } = {}) {
  const g = G(p, { x, y, o, s: 1 });
  const w = Math.max(minW, cW(sym.replace(/\d/g, ''), size) + cW(sym.replace(/\D/g, ''), size * .62) + 34);
  mk('rect', { x: -w / 2, y: -hh / 2, width: w, height: hh, rx: 14, fill: COL.board, stroke: color, 'stroke-width': 4 }, g);
  mk('rect', { x: -w / 2, y: -hh / 2, width: w, height: hh, rx: 14, fill: color, 'fill-opacity': .14 }, g);
  const parts = [...sym.matchAll(/([^\d]+)(\d*)/g)].map(m => [m[1], m[2]]);
  cFormula(g, parts, 0, size * .34, { size, o: 1 });
  g._w = w; g._h = hh;
  return g;
}
// Tiles side by side, touching, centred on (x, y): a compound. Returns the tiles (each with ._x), plus .w.
function eRow(p, syms, x, y, colors, opts = {}) {
  const ts = syms.map((s, i) => eTile(p, s, 0, y, colors[i], opts));
  const total = ts.reduce((a, t) => a + t._w, 0) + 4 * (ts.length - 1);
  let cx = x - total / 2;
  ts.forEach(t => { t._x = cx + t._w / 2; put(t, { x: t._x }); cx += t._w + 4; });
  ts.w = total;
  return ts;
}
// Element colours: metals warm, hydrogen yellow, nonmetals cool, ion groups green, oxygen pink.
const EC = { metal: COL.nat, H: COL.int, non: COL.whole, grp: COL.irr, O: COL.rat, C: COL.real };

/* ---------- atoms (chapters 6-7) ---------- */
// A shell model centred on (x, y): nucleus labelled with its protons, electrons on rings. shells: electrons per ring.
function bohr(p, x, y, protons, shells, rOuter, { color = COL.whole, o = 0, label = '' } = {}) {
  const g = G(p, { x, y, o });
  const n = shells.length, r0 = rOuter * .32;
  shells.forEach((ne, i) => {
    const r = n === 1 ? rOuter : r0 + (rOuter - r0) * (i + 1) / n;
    mk('circle', { r, fill: 'none', stroke: COL.faint, 'stroke-width': 2 }, g);
    for (let k = 0; k < ne; k++) {
      const a = -Math.PI / 2 + k * 2 * Math.PI / ne + i * .3;
      mk('circle', { cx: r * Math.cos(a), cy: r * Math.sin(a), r: 7, fill: color }, g);
    }
  });
  mk('circle', { r: r0 * .7, fill: COL.nat, 'fill-opacity': .3, stroke: COL.nat, 'stroke-width': 3 }, g);
  T(g, `${protons}p`, { y: 9, size: 26, anchor: 'middle', weight: 700, fill: COL.chalk });
  if (label) T(g, label, { y: rOuter + 56, size: 40, font: CFONT, anchor: 'middle' });
  g._r = rOuter;
  return g;
}
// A small periodic table outline (18 groups × 7 periods) with its top-left at (x, y). Returns { g, cell(col, row) → centre }.
function miniTable(p, x, y, c = 34, { o = 0, stroke = COL.faint } = {}) {
  const g = G(p, { o }), has = (col, row) => row === 1 ? col === 1 || col === 18 : row <= 3 ? col <= 2 || col >= 13 : true;
  for (let row = 1; row <= 7; row++) for (let col = 1; col <= 18; col++) if (has(col, row))
    mk('rect', { x: x + (col - 1) * c, y: y + (row - 1) * c, width: c - 3, height: c - 3, rx: 3, fill: 'none', stroke, 'stroke-width': 1.5 }, g);
  return { g, c, x, y, cell: (col, row) => [x + (col - 1) * c + (c - 3) / 2, y + (row - 1) * c + (c - 3) / 2] };
}
// A straight arrow from (x1, y1) to (x2, y2) that draws on at t0.
function rxArrow(p, x1, y1, x2, y2, t0, color = COL.task, w = 5) {
  const a = Math.atan2(y2 - y1, x2 - x1), k = 18;
  const d = `M${x1} ${y1}L${x2} ${y2}M${x2 - k * Math.cos(a - .45)} ${y2 - k * Math.sin(a - .45)}L${x2} ${y2}L${x2 - k * Math.cos(a + .45)} ${y2 - k * Math.sin(a + .45)}`;
  const e = path(p, d, { stroke: color, 'stroke-width': w }, { d: 0 });
  draw(e, t0, .6);
  return e;
}
// Landmark symbols for tableMap: [symbol, group, period].
const LANDMARKS = [['H', 1, 1], ['He', 18, 1], ...['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'].map((s, i) => [s, i < 2 ? i + 1 : i + 11, 2]),
  ...['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'].map((s, i) => [s, i < 2 ? i + 1 : i + 11, 3]), ['K', 1, 4], ['Ca', 2, 4], ['Ga', 13, 4], ['As', 15, 4], ['Rb', 1, 5], ['Sr', 2, 5], ['Cs', 1, 6], ['Ba', 2, 6], ['Br', 17, 4], ['I', 17, 5]];
// The periodic table with a few landmark symbols.
function tableMap(p, t0, c = 40, x = 440, y = 270) {
  const tb = miniTable(p, x, y, c, { o: 0 });
  for (const [s, col, row] of LANDMARKS) {
    const [cx, cy] = tb.cell(col, row);
    T(tb.g, s, { x: cx, y: cy + 7, size: 19, font: CFONT, anchor: 'middle', fill: COL.chalk });
  }
  show(tb.g, t0);
  return tb;
}
