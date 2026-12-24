// Película 2: adentro de la carpa blanca. Telas en el techo, pista al
// centro y la barra a la izquierda. Pisan en y = 1520.
import { O } from '../../motor/dibujo.js';
import { foquitos, vaso } from '../comun/escenografia.js';

const ARRIBA_BARRA = 1250;

const TELAS = [-300, 100, 500, 900, 1300]
  .map(
    (x) => `<path d="M${x} 200Q${x + 200} 420 ${x + 400} 200" fill="none"
stroke="#fbf8f2" stroke-width="40" opacity=".9"/>`,
  )
  .join('');

const PISTA = `<rect x="-2000" y="1180" width="5000" height="900"
fill="#d9cbb8"/><path d="M-2000 1180H3000" stroke="${O}" stroke-width="5"/>
<path d="M300 1300H1500L1600 1700H200Z" fill="#f4ece0" opacity=".6"/>`;

// La barra va encima de Elena y Alex y les tapa las piernas.
const BARRA = `<rect x="-400" y="${ARRIBA_BARRA}" width="860" height="50"
fill="#8a5a3a" stroke="${O}" stroke-width="5"/><rect x="-380"
y="${ARRIBA_BARRA + 50}" width="820" height="600" fill="#6b4a32"/>
${[-300, -200, -100, 420].map((x) => vaso(x, ARRIBA_BARRA, '#7a3b1e')).join('')}`;

// La cuba que Elena le pide a Alex: se pone en su mano.
const CUBA = `<g id="cubaBoda" transform="translate(-900 0)">${vaso(
  0,
  30,
  '#7a3b1e',
)}</g>`;

export const FONDO_CARPA = `<rect x="-2000" y="-1000" width="5000"
height="2200" fill="#fdf6ea"/>${TELAS}${foquitos(-700, 1700, 380, 70)}
${PISTA}<g id="gente"></g>${BARRA}${CUBA}`;
