// Chem Exam 3: equations with ions, unit-cancelling chains, ion tiles and typed answers. Load after engine.js, chem.js and rx.js.
'use strict';
const SOL = { x: 820, y: 456, w: 740, cls: 'side', maxH: 424 };
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.card.side .blanks .bline { flex-wrap: wrap; line-height: 46px; }
.card.side .blanks .brow { padding: 2px 0; }
.card.side .blanks .box { height: 42px; padding-top: 0; padding-bottom: 0; }
/* Bottom cards stack the prompt over the answers and grow upward, so wide fonts can never squeeze the prompt or push the answers away. */
.card.band { top: auto !important; bottom: 14px; max-height: 500px; overflow: auto; min-height: 0; padding-top: 16px; padding-bottom: 16px;
  grid-template-columns: auto minmax(0, 1fr); grid-template-areas: "pic head" "pic body" "pic fb" "pic acts"; row-gap: 10px; align-items: start; background: #22322d; }
.card.band .mascot { align-self: center; }
.card.band .head { align-self: start; }
.card.side { background: #22322d; }
` }));

// 'SO4^2-' → 'SO₄²⁻', '2(NH4)3PO4(aq)' → '2(NH₄)₃PO₄(aq)'. A leading coefficient stays full size.
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const fm = s => uf(s.replace(/\^(\d*)([+-])/g, (_, d, g) => [...d].map(c => SUPS[+c]).join('') + (g === '+' ? '⁺' : '⁻')));
// Upright chemistry inside math or blanks.
const FU = s => U(fm(s));
// Typed answers pass within 1%, so rounding and slightly different molar masses both work.
const near = (want, tol = .01) => vals => Math.abs(vals[0] - want) <= Math.abs(want) * tol;
const ansRow = (label, box, unit, want, why, hint, tol = .01) => ({ parts: [FU(label), ' = ', { box }, ' ', U(unit)], test: near(want, tol), why, hint });

// An equation as separate terms centred on (x, y): 'Zn(s) + Cu^2+(aq) → Cu(s)'. Coefficients in the task colour, states small and dim.
// Returns the row group with .sp (species terms, each with _w). t0 = null leaves it hidden. cols: { speciesIndex: colour }.
function eqn(p, str, x, y, t0, { size = 44, anchor = 'middle', cols = {}, fill = COL.chalk } = {}) {
  const row = G(p, { o: 0 }), parts = str.split(/\s+(\+|→)(?:\s+|$)/);
  const sp = []; let cx = 0;
  parts.forEach((piece, i) => {
    const g = G(row, { x: cx });
    if (i % 2) { T(g, piece, { x: size * .5, size, font: CFONT, fill: COL.dim }); g._w = cW(piece, size) + size; }
    else {
      const m = piece.trim().match(/^(\d*)(.*?)(\((?:s|l|g|aq)\))?$/), t = mk('text', { 'font-size': size, 'font-family': CFONT, fill: cols[sp.length] || fill }, g);
      t.style.whiteSpace = 'pre';
      const c = m[1], b = fm(m[2]), st = m[3] || '';
      if (c) mk('tspan', { fill: COL.task }, t).textContent = c;
      mk('tspan', {}, t).textContent = b;
      if (st) mk('tspan', { 'font-size': size * .5, fill: COL.dim }, t).textContent = st;
      g._w = cW(c + b, size) + cW(st, size * .5);
      g._size = size;
      sp.push(g);
    }
    cx += g._w;
  });
  put(row, { x: anchor === 'middle' ? x - cx / 2 : anchor === 'end' ? x - cx : x, y });
  row.sp = sp; row.w = cx;
  if (t0 !== null) show(row, t0);
  return row;
}
// Cross out a term of an eqn row.
function strike(term, t0, color = COL.bad) {
  const l = path(term, `M-4 ${-term._size * .28}H${term._w + 4}`, { stroke: color, 'stroke-width': 4 }, { d: 0 });
  draw(l, t0, .4);
}
// Ring a term of an eqn row.
function ringTerm(term, t0, color = COL.good) {
  const s = term._size, r = G(term, { o: 0 });
  mk('rect', { x: -8, y: -s * .95, width: term._w + 16, height: s * 1.35, rx: 10, fill: 'none', stroke: color, 'stroke-width': 3 }, r);
  show(r, t0);
}
// A tile holding an ion, centred on (x, y). Move it with tw(g, {x, y}).
function ionTile(p, f, x, y, color, { size = 40, o = 1, name = '' } = {}) {
  const g = G(p, { x, y, o, s: 1 }), str = fm(f), w = Math.max(96, cW(str, size) + 36), hh = size * 1.75;
  mk('rect', { x: -w / 2, y: -hh / 2, width: w, height: hh, rx: 14, fill: COL.board, stroke: color, 'stroke-width': 3.5 }, g);
  mk('rect', { x: -w / 2, y: -hh / 2, width: w, height: hh, rx: 14, fill: color, 'fill-opacity': .14 }, g);
  T(g, str, { y: size * .34, size, font: CFONT, anchor: 'middle' });
  if (name) T(g, name, { x: w / 2 + 16, y: size * .28, size: size * .72, fill: COL.chalk });
  g._w = w;
  return g;
}
// A charge block: width shows the size of the charge, so opposite charges balance when the two rows are equally long.
function chargeBlock(p, label, n, x, y, color, { unit = 72, o = 0, size = 30, h = 66 } = {}) {
  const g = G(p, { x, y, o, s: 1 }), w = n * unit;
  mk('rect', { x: 2, y: -h / 2, width: w - 4, height: h, rx: 10, fill: color, 'fill-opacity': .18, stroke: color, 'stroke-width': 3 }, g);
  T(g, fm(label), { x: w / 2, y: size * .34, size, font: CFONT, anchor: 'middle' });
  g._w = w;
  return g;
}
// A chain of unit fractions. items: [{ t: [number, unit], b?: [number, unit] }]; the last item is the result.
// Each item's group is hidden until shown: show(c.f[i].g, t0). c.cancel(i, 'top' | 'bot', t0) crosses out that unit.
function dimChain(p, items, x, y, { size = 32 } = {}) {
  const root = G(p), side = (g, [num, unit], cx, yy, color) => {
    const a = num + ' ', ws = cW(a, size), u = fm(unit), wu = cW(u, size), x0 = cx - (ws + wu) / 2;
    T(g, a, { x: x0, y: yy, size, font: CFONT, fill: color }); T(g, u, { x: x0 + ws, y: yy, size, font: CFONT, fill: color });
    return path(g, `M${x0 + ws - 3} ${yy - size * .3}L${x0 + ws + wu + 3} ${yy - size * .3}`, { stroke: COL.bad, 'stroke-width': 3.5 }, { d: 0 });
  };
  const width = it => Math.max(...[it.t, it.b].filter(Boolean).map(([n, u]) => cW(n + ' ' + fm(u), size))) + 20;
  const opW = size * 1.15, total = items.reduce((a, it) => a + width(it) + opW, -opW);
  let cx = x - total / 2;
  const f = items.map((it, i) => {
    const w = width(it), g = G(root, { o: 0 }), mid = cx + w / 2, last = i === items.length - 1, out = { g };
    if (i) T(g, last ? '=' : '×', { x: cx - opW / 2, y: y + size * .34, size, font: CFONT, fill: COL.dim, anchor: 'middle' });
    if (it.b) {
      out.top = side(g, it.t, mid, y - size * .45, COL.chalk);
      path(g, `M${cx} ${y}H${cx + w}`, { stroke: COL.chalk, 'stroke-width': 2.5 });
      out.bot = side(g, it.b, mid, y + size * 1.1, COL.chalk);
    } else out.top = side(g, it.t, mid, y + size * .34, last ? COL.task : COL.chalk);
    cx += w + opW;
    return out;
  });
  return { f, cancel: (i, where, t0) => draw(f[i][where], t0, .4) };
}
// The three-bridge map: grams A → moles A → moles B → grams B.
function bridgeMap(p, y, t0, step = .5, { a = 'A', b = 'B' } = {}) {
  const xs = [260, 620, 980, 1340], labs = [`grams ${a}`, `moles ${a}`, `moles ${b}`, `grams ${b}`], how = ['÷ molar mass', 'mole ratio', '× molar mass'];
  xs.forEach((x, i) => {
    const g = G(p, { o: 0 }), w = 230;
    mk('rect', { x: x - w / 2, y: y - 40, width: w, height: 80, rx: 16, fill: 'none', stroke: i < 2 ? COL.whole : COL.irr, 'stroke-width': 3 }, g);
    T(g, fm(labs[i]), { x, y: y + 11, size: 30, weight: 600, anchor: 'middle' });
    show(g, t0 + i * step);
    if (i < 3) {
      rxArrow(p, x + w / 2 + 6, y, xs[i + 1] - w / 2 - 6, y, t0 + (i + .5) * step, COL.task, 4);
      tx(p, how[i], (x + xs[i + 1]) / 2, y - 62, t0 + (i + .5) * step, { size: 24, fill: COL.task, anchor: 'middle', weight: 600 });
    }
  });
}
// Ring a landmark on a tableMap by symbol.
function ringSym(p, tb, sym, t0, color = COL.task) {
  const [, col, row] = LANDMARKS.find(l => l[0] === sym), [x, y] = tb.cell(col, row), g = G(p, { o: 0 });
  mk('circle', { cx: x, cy: y, r: tb.c * .62, fill: 'none', stroke: color, 'stroke-width': 3.5 }, g);
  show(g, t0);
  return g;
}
// A short exam answer written on the board: lines of text.
function writeThis(p, lines, x, y, t0, { size = 30, dy = 44, label = 'write this on the test:' } = {}) {
  tx(p, label, x, y, t0, { size: 24, fill: COL.task, weight: 700 });
  lines.forEach((l, i) => tx(p, l, x, y + 48 + i * dy, t0 + .25, { size }));
}
