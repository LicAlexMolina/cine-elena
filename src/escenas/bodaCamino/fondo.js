// Película 2, escenas 3 y 11: el carro rojo de Katia por la carretera, de
// noche rumbo a la boda y de día de regreso. La caseta de la privada
// equivocada se ve con la clase `caseta`.
import { O } from '../../motor/dibujo.js';
import { carroDeFrente } from '../comun/carroDeFrente.js';
import {
  arbol,
  celularDeMano,
  cielo,
  estrellas,
  sol,
} from '../comun/escenografia.js';

export const GOLF_ROJO = { color: '#c8323a', linea: '#9e2430' };

const CARRETERA = `<path d="M-400 1500L430 760H470L1300 1500Z"
fill="#3a3a44"/><path class="rayas" d="M450 780V1500" stroke="#ffd27a"
stroke-width="14" stroke-dasharray="40 50"/>`;

const ARBOLES = `${arbol(80, 820, 0.5, '#2f5a3a')}${arbol(
  -150,
  880,
  0.7,
  '#2f5a3a',
)}${arbol(820, 830, 0.55, '#2f5a3a')}${arbol(1050, 900, 0.75, '#2f5a3a')}`;

// La caseta con su pluma, al fondo del camino.
const CASETA = `<g id="caseta"><rect x="560" y="640" width="170" height="190"
fill="#f4ece0" stroke="${O}" stroke-width="5"/><rect x="590" y="680"
width="110" height="70" fill="#9fd3f0" stroke="${O}" stroke-width="4"/>
<path d="M545 640H745L720 600H570Z" fill="#c3213a" stroke="${O}"
stroke-width="5"/><path d="M300 800H560" stroke="#e4455c" stroke-width="16"
stroke-dasharray="40 30"/><path d="M300 800H560" stroke="${O}"
stroke-width="3" fill="none"/></g>`;

const NOCHE = `${cielo('cieloCarretera', '#0f1433', '#2b2d5c', 900)}
${estrellas(18, -100, 700)}<rect x="-2000" y="880" width="5000" height="900"
fill="#1f2a2a"/>`;

const DIA = `${cielo('cieloRegreso', '#6fc3ef', '#cdeefa', 900)}${sol(
  250,
  300,
)}<rect x="-2000" y="880" width="5000" height="900" fill="#8fbf6a"/>`;

const paisaje = (deNoche) => {
  if (deNoche) return `${NOCHE}${ARBOLES}${CARRETERA}${CASETA}`;
  return `${DIA}${ARBOLES}${CARRETERA}`;
};

export const FONDO_NOCHE = `${carroDeFrente(
  paisaje(true),
  GOLF_ROJO,
)}${celularDeMano('celularAlex')}`;
export const FONDO_DIA = carroDeFrente(paisaje(false), GOLF_ROJO);
