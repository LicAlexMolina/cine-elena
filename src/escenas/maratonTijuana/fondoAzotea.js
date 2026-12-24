// Película 3, escena 5: la cervecería en un rooftop de Tijuana, toda de
// maderita, con la ciudad atrás al atardecer. La barra les tapa las
// piernas: pisan en y = 1590.
import { O } from '../../motor/dibujo.js';
import { cielo, foquitos, mesa, sol, vaso } from '../comun/escenografia.js';

const ARRIBA_MESA = 1235;

const CIUDAD = [
  [-400, 260],
  [-220, 380],
  [-60, 300],
  [120, 440],
  [300, 330],
  [480, 400],
  [660, 280],
  [840, 360],
  [1020, 300],
]
  .map(
    ([x, alto]) => `<rect x="${x}" y="${1000 - alto}" width="170"
height="${alto}" fill="#6b5a7a"/>`,
  )
  .join('');

const DECK = `<rect x="-2000" y="1000" width="5000" height="900"
fill="#b5794a"/>${[1060, 1140, 1240, 1360]
  .map((y) => `<path d="M-2000 ${y}H3000" stroke="#8a5a33" stroke-width="6"/>`)
  .join('')}`;

export const FONDO_AZOTEA = `${cielo(
  'cieloAzotea',
  '#ff9a6b',
  '#ffd59a',
  1000,
)}${sol(700, 820, 110)}${CIUDAD}${DECK}${foquitos(
  -300,
  1200,
  380,
  60,
)}<g id="gente"></g>${mesa(470, ARRIBA_MESA, 620, '#8a5a33')}
${vaso(380, ARRIBA_MESA, '#e8a33d')}${vaso(560, ARRIBA_MESA, '#7a3b1e')}
<rect x="-2000" y="980" width="5000" height="20" fill="#6b4426"
stroke="${O}" stroke-width="3"/>`;
