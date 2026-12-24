// Película 2: el caminito de la hacienda, de noche. Pasto a los lados, un
// arco de flores y la carpa blanca al fondo. Pisan en y = 1520.
import { O } from '../../motor/dibujo.js';
import {
  arbol,
  cielo,
  estrellas,
  foquitos,
  piso,
} from '../comun/escenografia.js';

const CARPA = `<path d="M700 1060V760L1000 560 1300 760V1060Z" fill="#fbf8f2"
stroke="${O}" stroke-width="5"/><path d="M1000 560V1060M850 660V1060
M1150 660V1060" stroke="#e4ddd0" stroke-width="5"/><rect x="930" y="880"
width="140" height="180" fill="#ffe9a3" stroke="${O}" stroke-width="4"/>`;

const CAMINITO = `<path d="M-200 1560L380 1060H520L1000 1560Z"
fill="#d8c3a0" stroke="${O}" stroke-width="4"/>`;

// El arco de flores sobre el caminito.
const ARCO = `<path d="M240 1500V900Q450 640 660 900V1500" fill="none"
stroke="#f4ece0" stroke-width="30"/><path d="M240 1500V900Q450 640 660 900
V1500" fill="none" stroke="#ff9db8" stroke-width="14"
stroke-dasharray="10 26"/>`;

export const FONDO_CAMINO = `${cielo(
  'cieloHacienda',
  '#0f1433',
  '#2b2d5c',
  1060,
)}${estrellas(20, -150, 650)}${piso(1060, '#3f6b3a')}
${arbol(-250, 1080, 0.8, '#2f5a3a')}${arbol(1500, 1080, 0.9, '#2f5a3a')}
${CARPA}${CAMINITO}${foquitos(-400, 1400, 780, 40)}<g id="gente"></g>
${ARCO}`;
