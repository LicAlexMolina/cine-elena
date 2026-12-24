// Película 2, escena 1: Val'Quirico de día. Calle empedrada, muros de
// piedra con arcos y una mesa; a la derecha, el celular grande del chat.
// Los de la mesa pisan en y = 1590.
import { O } from '../../motor/dibujo.js';
import {
  celularDeMano,
  cielo,
  foquitos,
  mesa,
  piso,
  vaso,
} from '../comun/escenografia.js';
import { celular } from '../comun/mensajes.js';

const ARRIBA_MESA = 1235;

// [x, ancho, color]: las fachadas de piedra del fondo.
const FACHADAS = [
  [-500, 520, '#d9b382'],
  [40, 460, '#c99a6b'],
  [520, 560, '#e0c194'],
];

const dibujarFachada = ([x, ancho, color]) => `<rect x="${x}" y="420"
width="${ancho}" height="760" fill="${color}" stroke="${O}"
stroke-width="5"/><path d="M${x + ancho / 2 - 90} 1180V900Q${x + ancho / 2}
800 ${x + ancho / 2 + 90} 900V1180Z" fill="#6b4a32" stroke="${O}"
stroke-width="5"/><rect x="${x + 40}" y="520" width="90" height="120"
rx="45" fill="#4a5a6b" stroke="${O}" stroke-width="4"/><rect
x="${x + ancho - 130}" y="520" width="90" height="120" rx="45"
fill="#4a5a6b" stroke="${O}" stroke-width="4"/>`;

const EMPEDRADO = `${piso(1180, '#a8937a')}${[1240, 1320, 1420, 1540]
  .map(
    (y) => `<path d="M-1500 ${y}H2500" stroke="#8f7b63" stroke-width="5"
stroke-dasharray="60 24"/>`,
  )
  .join('')}`;

const MESA = `${mesa(550, ARRIBA_MESA, 820, '#f4ece0')}${[300, 460, 620, 800]
  .map((x) => vaso(x, ARRIBA_MESA, '#e86f45'))
  .join('')}`;

export const FONDO = `${cielo('cieloValquirico', '#8fd0f2', '#d8f0fb')}
${FACHADAS.map(dibujarFachada).join('')}${foquitos(-500, 1100, 440)}
${EMPEDRADO}<g id="gente"></g>${MESA}${celularDeMano('celularAlex')}
${celular(1150, 380)}`;
