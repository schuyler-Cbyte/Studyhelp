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
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // 1 The method: a dot with four force arrows.
    reset(P('M400 90H490M478 80L490 90L478 100') + P('M400 90H330M342 80L330 90L342 100', 'a') +
      P('M400 90V30M390 42L400 30L410 42', 'a') + P('M400 90V150M390 138L400 150L410 138', 'a') +
      Tx(400, 98, '●', 22, 't step', 'middle') + Tx(520, 96, 'ΣF = m·a', 22, 'a')),
    // 2 Worksheet problems: a crate pushed across a floor, and the net force left over.
    reset(P('M250 140H560', 'a faint') + P('M380 140V80H450V140ZM380 80L450 140M450 80L380 140', 'a') +
      P('M290 110H368M356 100L368 110L356 120') + Tx(470, 60, 'a', 24, 'step') + P('M466 70H530M520 62L530 70L520 78', 'step')),
  ];
})();
