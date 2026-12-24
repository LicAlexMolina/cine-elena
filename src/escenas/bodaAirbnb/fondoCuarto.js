// Película 2, escena 10: el cuarto del Airbnb a las 7 de la mañana. La
// cobija de la cama los tapa hasta los hombros: pisan en y = 1560. La
// puerta de la despedida está a la derecha.
import { O } from '../../motor/dibujo.js';
import { piso, sol, ventana } from '../comun/escenografia.js';

const AMANECER = `<linearGradient id="amanecer" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ffb980"/><stop offset="1" stop-color="#ffe7b8"/>
</linearGradient><rect x="80" y="380" width="700" height="420"
fill="url(#amanecer)"/>${sol(430, 760, 70)}`;

const CABECERA = `<rect x="60" y="900" width="740" height="420" rx="40"
fill="#a06a3f" stroke="${O}" stroke-width="5"/>`;

const COBIJA = `<path d="M20 1250Q430 1200 840 1250V1760H20Z" fill="#f2d4dc"
stroke="${O}" stroke-width="5"/><path d="M60 1330Q430 1290 800 1330"
stroke="#e3b3c0" stroke-width="8" fill="none"/>`;

const PUERTA = `<rect x="1200" y="760" width="300" height="760"
fill="#c9a27a" stroke="${O}" stroke-width="5"/><circle cx="1240" cy="1160"
r="14" fill="#f2c230"/>`;

export const FONDO_CUARTO = `<rect x="-2000" y="-1000" width="5000"
height="2600" fill="#f6e3cf"/>${AMANECER}${ventana(
  80,
  380,
  700,
  420,
  'none',
)}${piso(1520, '#a88566')}${PUERTA}${CABECERA}<g id="gente"></g>
${COBIJA}`;
