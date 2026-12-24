// Película 5: el Valle de Guadalupe al atardecer. Viñedos en los cerros y
// una mesa larga con copas de vino que les tapa las piernas: y = 1590.
import { O } from '../../motor/dibujo.js';
import { cielo, foquitos, mesa, sol } from '../comun/escenografia.js';

const ARRIBA_MESA = 1235;

const CERROS = `<path d="M-2000 900Q-800 640 0 820T1400 760T3000 880V1300
H-2000Z" fill="#9bbf6a" stroke="${O}" stroke-width="4"/>${[
  860, 920, 990, 1070, 1160,
]
  .map(
    (y) => `<path d="M-2000 ${y}H3000" stroke="#5f8f3a" stroke-width="10"
stroke-dasharray="24 30"/>`,
  )
  .join('')}`;

const copa = (x) => `<path d="M${x - 18} ${ARRIBA_MESA - 90}Q${x}
${ARRIBA_MESA - 40} ${x + 18} ${ARRIBA_MESA - 90}Z" fill="#8a1f3a"
stroke="${O}" stroke-width="3"/><path d="M${x} ${ARRIBA_MESA - 62}
V${ARRIBA_MESA}M${x - 14} ${ARRIBA_MESA}H${x + 14}" stroke="${O}"
stroke-width="3"/>`;

export const FONDO_VALLE = `${cielo(
  'cieloValle',
  '#ff9a6b',
  '#ffe0a8',
  1000,
)}${sol(1100, 760, 110)}${CERROS}<rect x="-2000" y="1200" width="5000"
height="800" fill="#c9a27a"/>${foquitos(-500, 1500, 420, 60)}<g
id="gente"></g>${mesa(590, ARRIBA_MESA, 900, '#f4ece0')}${[
  220, 365, 515, 665, 815, 960,
]
  .map(copa)
  .join('')}`;
