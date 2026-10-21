// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in index.html:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter;  step  pulses gently
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const box = (x, y, s, cls = '') => P(`M${x} ${y}h44v44h-44Z`) + Tx(x + 22, y + 31, s, 22, cls, 'middle');
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // 1 Types of reactions: two tiles join into one product (synthesis).
    reset(box(230, 66, 'A') + Tx(298, 96, '+', 26, 'a', 'middle') + box(320, 66, 'B') +
      P('M392 88H450M440 80L450 88L440 96', 'a') + box(470, 66, 'A', 'step') + box(516, 66, 'B', 'step')),
    // 2 Predicting reactions: a short activity ladder; the free metal replaces one below it.
    reset(Tx(330, 40, 'Mg', 22, '', 'end') + Tx(330, 76, 'Zn', 22, 'a', 'end') + Tx(330, 112, 'Fe', 22, 'a', 'end') + Tx(330, 148, 'Cu', 22, 'a', 'end') +
      P('M346 34C390 34 390 106 352 106') + Tx(400, 80, '✓', 30, 'step') +
      Tx(450, 60, 'more active', 18, 'a') + P('M470 150V78M462 90L470 78L478 90', 'a')),
    // 3 Periodic trends: a table outline, radius growing to the bottom left and electronegativity to the top right.
    reset(P('M250 30h22v22h-22ZM524 30h22v22h-22ZM250 56h48v22h-48ZM416 56h130v22h-130ZM250 82h48v22h-48ZM416 82h130v22h-130ZM250 108h296v44h-296Z', 'a faint') +
      P('M280 140L520 46M504 44L520 46L512 60') + Tx(546, 18, 'IE, EN ↗', 18, '', 'end') + Tx(250, 176, 'radius ↙', 18, 'a', 'start')),
  ];
})();
