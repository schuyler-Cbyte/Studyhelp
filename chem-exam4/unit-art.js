// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Classes, styled in index.html: d draws in; t fades in; a faint chalk white; faint fainter; step pulses gently.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}"/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const reset = s => { k = 0; return s; };
  window.UNIT_ART = [
    reset(P('M300 30V150H440V30', 'a') + P('M300 80H440', 'step') + P('M370 80V40') + Tx(470, 110, 'PV = nRT', 26, 'a')),
    reset(P('M300 40l8 8V150H420V48l8-8', 'a') + P('M308 110H420', 'step') + Tx(460, 110, 'M₁V₁ = M₂V₂', 24, 'a')),
    reset(P('M320 40h170v110h-170Z', 'a') + P('M345 75l14 14 24-30') + P('M400 80h60', 'a') + P('M345 118l14 14 24-30', 'step') + P('M400 122h60', 'a')),
  ];
})();
