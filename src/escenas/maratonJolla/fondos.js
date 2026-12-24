// Película 3, escenas 12 a 14: La Jolla con sus focas, el restaurante con
// vista al mar y la playa de Coronado. Pisan en y = 1540; en la mesa del
// restaurante, en y = 1590.
import { O } from '../../motor/dibujo.js';
import { MEDALLA } from '../maratonCarrera/objetos.js';
import {
  bancaDeParque,
  camaraDeMano,
  cielo,
  foquitos,
  mesaRestaurante,
  piso,
  sol,
  vaso,
} from '../comun/escenografia.js';

const ARRIBA_MESA = 1235;

// La banca donde se sientan. El frente solo se ve cuando están sentados:
// de pie, les taparía las piernas.
const BANCA = bancaDeParque(450, 1350, 560, 1645);

// La mesa de los viejitos está más atrás: más chica y más arriba, igual
// que ellos en guion.js.
const ESCALA_VIEJITOS = 0.66;
const ARRIBA_MESA_VIEJITOS = 1286;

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

export const FONDO_JOLLA = `${cielo(
  'cieloJolla',
  '#7fc8f0',
  '#dff3fb',
  900,
)}${sol(1100, 220)}${mar(900)}${ROCAS}<path d="M100 1220L120 1160
H780L800 1220Z" fill="#8a6a52"/>${piso(1300, '#b59a7e')}${BANCA.respaldo}<g id="gente"></g><g
id="frenteBanca" style="display:none">${BANCA.frente}</g>${MEDALLA}`;

const PASTEL = `<g id="pastel"><rect x="550" y="${ARRIBA_MESA - 80}"
width="120" height="80" rx="10" fill="#fbd3df" stroke="${O}"
stroke-width="4"/><path d="M610 ${ARRIBA_MESA - 80}V${ARRIBA_MESA - 120}"
stroke="#ffd27a" stroke-width="6"/><circle cx="610"
cy="${ARRIBA_MESA - 126}" r="8" fill="#ff8a2b"/></g>`;

export const FONDO_RESTAURANTE = `${cielo(
  'cieloRestaurante',
  '#ffb980',
  '#ffe7b8',
  900,
)}${sol(900, 760, 100)}${mar(900)}<rect x="-2000" y="1000"
width="5000" height="30" fill="#f4ece0"/>${foquitos(-500, 1500, 300, 60)}
${piso(1200, '#d9cbb8')}<g id="gente"></g>${mesaRestaurante(
  470,
  ARRIBA_MESA,
  560,
  '#fbf8f2',
)}${vaso(400, ARRIBA_MESA, '#e86f45')}${vaso(
  540,
  ARRIBA_MESA,
  '#e86f45',
)}${mesaRestaurante(
  1170,
  ARRIBA_MESA_VIEJITOS,
  480,
  '#fbf8f2',
  ESCALA_VIEJITOS,
)}${PASTEL}${MEDALLA}${camaraDeMano('camaraElena')}`;

export const FONDO_CORONADO = `${cielo(
  'cieloCoronado',
  '#ff9a6b',
  '#ffe0a8',
  1000,
)}${sol(450, 900, 130)}${mar(960)}${piso(
  1250,
  '#f2d9a6',
  '#d9bd85',
)}<rect x="200" y="1500" width="500" height="150"
rx="20" fill="#3fb0a8" opacity=".8"/><g id="gente"></g>${MEDALLA}`;
