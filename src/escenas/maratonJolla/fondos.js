// Película 3, escena 12: La Jolla con sus focas. Pisan en y = 1540.
import { O } from '../../motor/dibujo.js';
import { MEDALLA } from '../maratonCarrera/objetos.js';
import { bancaDeParque, cielo, piso, sol } from '../comun/escenografia.js';
import { GRUPO_ACOSTADA } from './acostada.js';

// La banca es larga: ella se acuesta y él va sentado en la orilla.
const BANCA = bancaDeParque(460, 1395, 720, 1645);

const mar = (desde) => `<rect x="-2000" y="${desde}" width="5000"
height="600" fill="#2f8fc0"/><g class="olas">${[0, 60, 130]
  .map(
    (dy) => `<path d="M-2000 ${desde + 30 + dy}H3000" stroke="#bfe8f7"
stroke-width="6" stroke-dasharray="60 90"/>`,
  )
  .join('')}</g>`;

const foca = (x, y, giro = 0) => `<g transform="translate(${x} ${y})
rotate(${giro})"><ellipse rx="90" ry="34" fill="#8d8279" stroke="${O}"
stroke-width="4"/><circle cx="76" cy="-24" r="28" fill="#8d8279"
stroke="${O}" stroke-width="4"/><circle cx="84" cy="-30" r="4"
fill="${O}"/><path d="M-90 0L-120 -20M-90 0L-120 18" stroke="#8d8279"
stroke-width="14" stroke-linecap="round"/></g>`;

const ROCAS = `<path d="M-600 1150Q-300 960 0 1050T600 1040T1300 1150V1700
H-600Z" fill="#a8937a" stroke="${O}" stroke-width="5"/>${foca(
  -200,
  1080,
  -8,
)}${foca(1050, 1100, 6)}`;

const VISTA_AL_MAR = `${cielo(
  'cieloJolla',
  '#7fc8f0',
  '#dff3fb',
  900,
)}${sol(1100, 220)}${mar(900)}${ROCAS}<path d="M100 1220L120 1160
H780L800 1220Z" fill="#8a6a52"/>${piso(1300, '#b59a7e')}`;

export const FONDO_JOLLA = `${VISTA_AL_MAR}<g id="gente"></g>${MEDALLA}`;

export const FONDO_BANCA = `${VISTA_AL_MAR}${BANCA}<g
id="gente"></g>${GRUPO_ACOSTADA}${MEDALLA}`;
