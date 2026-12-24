// Película 3, escena 6: Zuke, de sushi, de noche. Faroles de papel y una
// mesa que les tapa las piernas: pisan en y = 1590.
import { O } from '../../motor/dibujo.js';
import { letrero, mesa, piso } from '../comun/escenografia.js';

const ARRIBA_MESA = 1235;

const FAROLES = [80, 450, 820]
  .map(
    (x) => `<path d="M${x} 300V360" stroke="#2c1a16" stroke-width="4"/>
<ellipse cx="${x}" cy="430" rx="60" ry="75" fill="#ff7a59" stroke="${O}"
stroke-width="4"/><ellipse cx="${x}" cy="430" rx="120" ry="120"
fill="#ff7a59" opacity=".12"/>`,
  )
  .join('');

const SUSHI = [400, 540]
  .map(
    (x) => `<rect x="${x - 50}" y="${ARRIBA_MESA - 14}" width="100"
height="14" rx="4" fill="#1d1b22"/><circle cx="${x - 20}"
cy="${ARRIBA_MESA - 26}" r="14" fill="#fff" stroke="#1d1b22"
stroke-width="6"/><circle cx="${x + 20}" cy="${ARRIBA_MESA - 26}" r="14"
fill="#fff" stroke="#1d1b22" stroke-width="6"/>`,
  )
  .join('');

export const FONDO_SUSHI = `<rect x="-2000" y="-1000" width="5000"
height="2400" fill="#3a2a2a"/><rect x="-2000" y="700" width="5000"
height="500" fill="#5a3f33"/>${FAROLES}${letrero(
  'letreroSushi',
  450,
  640,
  300,
  '#1d1b22',
  '#ffd27a',
)}${piso(1200, '#2b1f1f')}<g id="gente"></g>
${mesa(470, ARRIBA_MESA, 560, '#8a5a3a')}${SUSHI}`;
