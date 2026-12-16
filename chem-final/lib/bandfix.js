// Chem Final: chapters borrowed from Exam 2 and the 152 Review load this after their own engine.
// Bottom cards stack the prompt over the answers and grow upward (same fix as Chem Exam 3), so a phone or wide fonts never squeeze the prompt or push the answers under the player bar.
'use strict';
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.card.band { top: auto !important; bottom: 14px; max-height: 500px; overflow: auto; min-height: 0; padding-top: 16px; padding-bottom: 16px;
  grid-template-columns: auto minmax(0, 1fr); grid-template-areas: "pic head" "pic body" "pic fb" "pic acts"; row-gap: 10px; align-items: start; background: #22322d; }
.card.band .mascot { align-self: center; }
.card.band .head { align-self: start; }
.card.side { background: #22322d; }
` }));
