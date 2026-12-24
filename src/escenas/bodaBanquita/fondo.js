// Película 2, escena 6: el patio de pasto junto a la carpa, de noche, con
// una banquita de madera.
// El recuerdo de Twinkie se ve con la clase `twinkie`.
import { O } from '../../motor/dibujo.js';
import {
  arbol,
  bancaDeParque,
  cielo,
  estrellas,
  foquitos,
  luna,
  piso,
} from '../comun/escenografia.js';

const CARPA_DE_LADO = `<path d="M900 1150V780L1250 620 1700 780V1150Z"
fill="#fbf8f2" stroke="${O}" stroke-width="5"/><rect x="980" y="900"
width="200" height="250" fill="#ffe9a3" stroke="${O}" stroke-width="4"/>`;

// La banca de parque: el respaldo detrás de ellos y el asiento delante, a
// la altura de su cadera. Los pies tocan el pasto en y = 1640.
const BANCA = bancaDeParque(480, 1350, 560, 1645);

// Twinkie: un gatito negro dentro de una nube de recuerdo.
const TWINKIE = `<g id="twinkie"><ellipse cx="700" cy="560" rx="200"
ry="150" fill="#fff" stroke="${O}" stroke-width="5"
stroke-dasharray="30 8"/><circle cx="640" cy="760" r="20" fill="#fff"
stroke="${O}" stroke-width="4"/><circle cx="610" cy="820" r="12"
fill="#fff" stroke="${O}" stroke-width="4"/><ellipse cx="710" cy="610"
rx="80" ry="55" fill="#1d1b22"/><circle cx="660" cy="540" r="48"
fill="#1d1b22"/><path d="M622 512L626 462 652 500ZM698 512L694 462
668 500Z" fill="#1d1b22"/><circle cx="645" cy="535" r="8" fill="#f2c230"/>
<circle cx="675" cy="535" r="8" fill="#f2c230"/><path d="M785 610Q840 560
810 510" stroke="#1d1b22" stroke-width="16" fill="none"
stroke-linecap="round"/></g>`;

export const FONDO = `${cielo('cieloPatio', '#0f1433', '#2b2d5c', 1150)}
${estrellas(24, -200, 700)}${luna(-100, 200)}${piso(1150, '#3f6b3a')}
${arbol(-300, 1160, 0.9, '#2f5a3a')}${CARPA_DE_LADO}
${foquitos(800, 1800, 640, 30)}${BANCA.respaldo}<g id="gente"></g>
${BANCA.frente}${TWINKIE}`;
