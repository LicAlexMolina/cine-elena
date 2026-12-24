// Película 3, escena 3: Tacos del Sam, un localito verde con blanco. La
// mesa va encima de ellos: pisan en y = 1590.
import { O } from '../../motor/dibujo.js';
import { letrero, mesa, piso } from '../comun/escenografia.js';

const ARRIBA_MESA = 1235;

const PAREDES = `<rect x="-2000" y="-1000" width="5000" height="2400"
fill="#fbf8f2"/><rect x="-2000" y="900" width="5000" height="300"
fill="#2f8a57"/><path d="M-2000 900H3000" stroke="#1f6b40"
stroke-width="12"/>`;

const TACOS = [380, 560]
  .map(
    (x) => `<ellipse cx="${x}" cy="${ARRIBA_MESA - 6}" rx="70" ry="14"
fill="#fff" stroke="${O}" stroke-width="3"/><path d="M${x - 40}
${ARRIBA_MESA - 10}Q${x} ${ARRIBA_MESA - 60} ${x + 40} ${ARRIBA_MESA - 10}Z"
fill="#f2d48a" stroke="${O}" stroke-width="3"/>`,
  )
  .join('');

export const FONDO_TACOS = `${PAREDES}${letrero(
  'letreroTacos',
  450,
  400,
  640,
  '#2f8a57',
  '#fbf8f2',
)}${piso(1200, '#d9d2c4')}<g id="gente"></g>
${mesa(470, ARRIBA_MESA, 560, '#2f8a57')}${TACOS}`;
