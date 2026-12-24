// Película 3, escena 2: la sala de llegadas del aeropuerto de Tijuana, de
// noche. Un tablero, ventanales y la puerta de salida. Pisan en y = 1540.
import { O } from '../../motor/dibujo.js';
import { estrellas, piso } from '../comun/escenografia.js';

const VENTANALES = `<rect x="-900" y="380" width="2400" height="560"
fill="#1d2447"/>${estrellas(14, 420, 900)}${[-900, -500, -100, 300, 700, 1100]
  .map(
    (x) => `<rect x="${x}" y="380" width="400" height="560" fill="none"
stroke="#c9cfdb" stroke-width="16"/>`,
  )
  .join('')}`;

const TABLERO = `<rect x="80" y="160" width="740" height="170" rx="16"
fill="#1d1b22" stroke="${O}" stroke-width="5"/>${[200, 250, 300]
  .map(
    (y) => `<path d="M120 ${y - 20}H780" stroke="#ffd27a" stroke-width="14"
stroke-dasharray="70 20"/>`,
  )
  .join('')}`;

const PUERTA = `<rect x="980" y="700" width="420" height="840" fill="#9fd3f0"
opacity=".5" stroke="${O}" stroke-width="5"/><path d="M1190 700V1540"
stroke="${O}" stroke-width="5"/>`;

export const FONDO_AEROPUERTO = `<rect x="-2000" y="-1000" width="5000"
height="2600" fill="#d9dde6"/>${VENTANALES}${TABLERO}${PUERTA}
${piso(1300, '#b8bcc8')}<g id="gente"></g>`;
