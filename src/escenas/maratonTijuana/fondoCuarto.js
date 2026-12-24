// El cuarto de Alex en Tijuana: cama, tele y ventana, de noche o de día. Lo
// usan la película 3 (la invitación y la película) y la 5 (el videojuego).
// La cama va encima de quien esté en ella: pisan en y = 1640.
import { O } from '../../motor/dibujo.js';
import {
  celularDeMano,
  luna,
  piso,
  sol,
  ventana,
} from '../comun/escenografia.js';
import { celular } from '../comun/mensajes.js';

const NOCHE = `<rect x="560" y="420" width="480" height="380"
fill="#1d2447"/><circle cx="640" cy="480" r="4" fill="#fff8dc"/><circle
cx="720" cy="620" r="3" fill="#fff8dc"/><circle cx="1000" cy="720" r="4"
fill="#fff8dc"/>${luna(900, 560)}`;

// La tele, con su luz que se prende con la clase `tele`.
const TELE = `<rect x="-420" y="760" width="360" height="230" rx="14"
fill="#1d1b22" stroke="${O}" stroke-width="5"/><rect id="pantallaTele"
x="-400" y="780" width="320" height="190" fill="#3a4a6b"/><path
d="M-240 990V1060M-300 1060H-180" stroke="#1d1b22" stroke-width="12"/>`;

const CABECERA = `<rect x="60" y="1040" width="780" height="340" rx="40"
fill="#4a5a7a" stroke="${O}" stroke-width="5"/>`;

const COBIJA = `<path d="M20 1330Q440 1290 860 1330V1760H20Z" fill="#cfd9ea"
stroke="${O}" stroke-width="5"/><path d="M60 1410Q440 1380 820 1410"
stroke="#aab8d0" stroke-width="8" fill="none"/>`;

const DIA = `<rect x="560" y="420" width="480" height="380"
fill="#bfe3f2"/>${sol(900, 560, 60)}`;

const armarCuarto = (vista) => `<rect x="-2000" y="-1000" width="5000"
height="2600" fill="#efe4d6"/>${vista}${ventana(
  560,
  420,
  480,
  380,
  'none',
)}${piso(1500, '#9a7b5f')}${TELE}${CABECERA}<g id="gente"></g>
${COBIJA}${celularDeMano('celularAlex')}${celular(1250, 380)}`;

export const FONDO_CUARTO = armarCuarto(NOCHE);
export const FONDO_CUARTO_DIA = armarCuarto(DIA);
