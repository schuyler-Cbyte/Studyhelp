// Chalk sketches for the unit headers on the contents page, one per unit.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}"/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const reset = s => { k = 0; return s; };
  window.UNIT_ART = [
    reset(Tx(300, 100, '0.00<tspan class="step">420</tspan>', 40, 'a')),
    reset(Tx(260, 100, 'g', 28, 'a', 'middle') + P('M280 90H340M330 82L340 90L330 98') + Tx(390, 100, 'mol', 26, 'a', 'middle') + P('M425 90H485M475 82L485 90L475 98') + Tx(520, 100, 'g', 28, 'step', 'middle')),
    reset(Tx(260, 100, '2H₂ + O₂ → 2H₂O', 30, 'a')),
    reset(Tx(260, 100, 'Fe₂(SO₄)₃', 34, 'a') + Tx(260, 140, 'iron(III) sulfate', 22, 'step')),
    reset(Tx(260, 100, 'PO₄³⁻  SO₄²⁻  NH₄⁺', 32, 'a') + Tx(260, 140, 'NO₃⁻  OH⁻  CN⁻', 26, 'step')),
    reset(Tx(260, 100, '1s² 2s² 2p⁴', 32, 'a') + P('M480 70h36v36h-36ZM520 70h36v36h-36ZM560 70h36v36h-36Z', 'step')),
    reset(P('M260 70h40v20h-40ZM260 100h40v20h-40ZM320 85h40v20h-40Z', 'a') + Tx(400, 104, 'left over', 22, 'step')),
    reset(P('M300 40l8 8V150H420V48l8-8', 'a') + P('M308 110H420', 'step') + Tx(460, 110, 'mol = M × L', 24, 'a')),
    reset(P('M320 40h170v110h-170Z', 'a') + P('M345 75l14 14 24-30') + P('M400 80h60', 'a') + P('M345 118l14 14 24-30', 'step') + P('M400 122h60', 'a')),
  ];
})();
