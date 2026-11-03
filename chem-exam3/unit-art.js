// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Classes, styled in index.html: d draws in; t fades in; a faint chalk white; faint fainter; step pulses gently.
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}"/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const reset = s => { k = 0; return s; };
  window.UNIT_ART = [
    reset(P('M280 60h120v60h-120Z') + Tx(340, 100, 'SO₄²⁻', 28, 'step', 'middle') + P('M430 60h120v60h-120Z', 'a') + Tx(490, 100, 'NH₄⁺', 28, 'a', 'middle')),
    reset(Tx(300, 100, 'g', 28, 'a', 'middle') + P('M320 90H380M370 82L380 90L370 98') + Tx(420, 100, 'mol', 26, 'a', 'middle') + P('M455 90H500M490 82L500 90L490 98') + Tx(540, 100, 'g', 28, 'step', 'middle')),
    reset(Tx(250, 80, 'Zn²⁺ + SO₄²⁻', 24, 'a') + P('M250 72H420') + Tx(250, 130, 'Zn(s) stays whole', 24, 'step')),
    reset(P('M250 30h22v22h-22ZM524 30h22v22h-22ZM250 56h48v22h-48ZM416 56h130v22h-130ZM250 82h48v22h-48ZM416 82h130v22h-130ZM250 108h296v44h-296Z', 'a faint') + P('M280 140L520 46M504 44L520 46L512 60') + Tx(546, 18, 'IE, EN ↗', 18, '', 'end')),
    reset(P('M320 40h170v110h-170Z', 'a') + P('M345 75l14 14 24-30') + P('M400 80h60', 'a') + P('M345 118l14 14 24-30', 'step') + P('M400 122h60', 'a')),
  ];
})();
