// El cartel que Elena le hizo a Alex y la medalla del medio maratón. Cada
// uno es un <g> con id, para ponerlo en una mano o en el pecho.
import { O } from '../../motor/dibujo.js';
import { LETRA_CENTRADA } from '../comun/escenografia.js';

// Alex de niñito, en caricatura: cachetón, con chinos y lentes.
const ALEX_NINITO = `<g transform="translate(-80 10)"><circle r="48"
fill="#f3b48c" stroke="${O}" stroke-width="3"/>${[-36, -14, 10, 32]
  .map((x) => `<circle cx="${x}" cy="-40" r="16" fill="#2c1a16"/>`)
  .join('')}<circle cx="-16" cy="2" r="12" fill="#fff" stroke="${O}"
stroke-width="4"/><circle cx="16" cy="2" r="12" fill="#fff" stroke="${O}"
stroke-width="4"/><circle cx="-16" cy="3" r="5" fill="${O}"/><circle
cx="16" cy="3" r="5" fill="${O}"/><path d="M-14 24Q0 36 14 24"
stroke="${O}" stroke-width="4" fill="none"/><circle cx="-30" cy="18" r="7"
fill="#f0695c" opacity=".4"/><circle cx="30" cy="18" r="7" fill="#f0695c"
opacity=".4"/></g>`;

const cacahuate = (x, y, giro) => `<path transform="translate(${x} ${y})
rotate(${giro})" d="M-16 -6C-16 -16 -4 -16 0 -8 4 -16 16 -16 16 -6 16 4 4 4
0 0-4 4-16 4-16 -6Z" fill="#d9a35b" stroke="${O}" stroke-width="2.5"/>`;

/** El cartel, centrado en (0, 0). Sus textos se escriben con su id. */
export const CARTEL = `<g id="cartel"><path d="M0 110V260" stroke="#8a5a33"
stroke-width="12"/><rect x="-170" y="-110" width="340" height="230" rx="10"
fill="#fffaf0" stroke="${O}" stroke-width="5"/>${ALEX_NINITO}
<text id="cartel1" x="60" y="-40" font-size="28" fill="#c3213a"
${LETRA_CENTRADA}></text><text id="cartel2" x="60" y="10" font-size="34"
fill="#2f6fb5" ${LETRA_CENTRADA}></text>${cacahuate(20, 70, -20)}${cacahuate(
  70,
  80,
  15,
)}${cacahuate(120, 64, 40)}</g>`;

/** La medalla, colgando de su listón; (0, 0) es el cuello. */
export const MEDALLA = `<g id="medalla"><path d="M-30 -30L0 40 30 -30"
fill="none" stroke="#c3213a" stroke-width="10"/><circle cy="56" r="24"
fill="#f2c230" stroke="${O}" stroke-width="4"/><text y="64" font-size="20"
fill="#7a4a08" ${LETRA_CENTRADA}>21</text></g>`;
