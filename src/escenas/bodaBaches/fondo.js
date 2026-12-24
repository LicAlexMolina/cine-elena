// Película 2, escena 8: desde el carro rojo, Alex sigue al carro de Elena
// por la terracería entre árboles. El carro de ella rebota con la clase
// `rebotando`; una amiga va asomada por el quemacocos.
import { O } from '../../motor/dibujo.js';
import { GOLF_ROJO } from '../bodaCamino/fondo.js';
import { CARRO_DE_ELENA } from '../bodaEspera/fondo.js';
import { carroDeFrente } from '../comun/carroDeFrente.js';
import { arbol, cielo, estrellas } from '../comun/escenografia.js';

const TERRACERIA = `<path d="M-400 1500L380 800H520L1300 1500Z"
fill="#8a6a4a"/><ellipse cx="300" cy="1100" rx="70" ry="16"
fill="#6b523b"/><ellipse cx="620" cy="960" rx="50" ry="12" fill="#6b523b"/>
<ellipse cx="520" cy="1250" rx="90" ry="20" fill="#6b523b"/>`;

const ARBOLES = [
  [-80, 860, 0.6],
  [120, 830, 0.45],
  [780, 830, 0.45],
  [980, 860, 0.6],
  [-300, 950, 0.9],
  [1200, 950, 0.9],
]
  .map(([x, piso, escala]) => arbol(x, piso, escala, '#2f5a3a'))
  .join('');

// La amiga del quemacocos, con los brazos arriba.
const AMIGA = `<path d="M430 790L400 730M470 790L500 730" stroke="#f3b48c"
stroke-width="12" stroke-linecap="round"/><rect x="425" y="780" width="50"
height="40" fill="#c9a0dc"/><circle cx="450" cy="760" r="24"
fill="#f3b48c" stroke="${O}" stroke-width="3"/><path d="M426 752Q450 720
474 752" fill="#3a2420"/>`;

// El carro de Elena visto desde atrás, con sus calaveras rojas.
const CARRO_ATRAS = `<g transform="translate(180 300) scale(0.6)"><g
id="carroDeElena">${AMIGA}<path d="M340 940L370 820
H530L560 940Z" fill="${CARRO_DE_ELENA.color}" stroke="${O}"
stroke-width="4"/><path d="M380 900L395 838H505L520 900Z" fill="#9fd3f0"
opacity=".5"/><rect x="310" y="930" width="280" height="90" rx="16"
fill="${CARRO_DE_ELENA.color}" stroke="${O}" stroke-width="4"/><rect
x="325" y="950" width="50" height="24" rx="6" fill="#ff3b3b"/><rect x="525"
y="950" width="50" height="24" rx="6" fill="#ff3b3b"/><rect x="320"
y="1015" width="50" height="30" rx="8" fill="#1d1b22"/><rect x="530"
y="1015" width="50" height="30" rx="8" fill="#1d1b22"/></g></g>`;

const PAISAJE = `${cielo('cieloTerraceria', '#0f1433', '#2b2d5c', 850)}
${estrellas(18, -150, 650)}<rect x="-2000" y="820" width="5000" height="900"
fill="#24331f"/>${ARBOLES}${TERRACERIA}${CARRO_ATRAS}`;

export const FONDO = carroDeFrente(PAISAJE, GOLF_ROJO);
