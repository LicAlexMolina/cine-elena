// La Kicks blanca de Alex, vista de frente y sin logo: faros delgados,
// parrilla negra en V y rieles en el techo.
import { O } from '../../motor/dibujo.js';
import { carroDeFrente } from './carroDeFrente.js';

const RIELES = `<path d="M190 636L205 612H300M710 636L695 612H600"
stroke="#3a3d48" stroke-width="12" fill="none" stroke-linecap="round"/>`;

const FAROS = [1, -1]
  .map(
    (lado) => `<g transform="translate(450 0) scale(${lado} 1)"><path
d="M205 1175L400 1140Q418 1180 400 1222L235 1228Z" fill="#fff6d0"
stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path
d="M225 1214L396 1206" stroke="#9fd3f0" stroke-width="8"/><circle
cx="345" cy="1345" r="24" fill="#fff6d0" stroke="${O}"
stroke-width="4"/></g>`,
  )
  .join('');

const PARRILLA = `<path d="M262 1165H638L585 1300H315Z" fill="#23252d"
stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M300 1195
H600M308 1225H592M318 1255H582" stroke="#4a4d57" stroke-width="6"/><path
d="M250 1160L308 1306H592L650 1160" fill="none" stroke="#c9cfdb"
stroke-width="14" stroke-linejoin="round"/>`;

const DEFENSA = `<path d="M24 1392H876V1450Q876 1488 840 1488H60Q24 1488 24
1450Z" fill="#33353e" stroke="${O}" stroke-width="4"/><rect x="380"
y="1332" width="140" height="44" rx="6" fill="#f4f1fa" stroke="${O}"
stroke-width="3"/>`;

const PIEL_DE_ALEX = '#fdb27c';

// Los brazos de quien maneja vienen hacia nosotros y se verían cruzados:
// por eso sus manos se dibujan aquí, agarradas del volante.
const MANOS = [1, -1]
  .map(
    (lado) => `<g transform="translate(630 0) scale(${lado} 1)"><path
d="M90 1072L74 1012" stroke="${O}" stroke-width="29"/><path d="M90 1072L74
1012" stroke="${PIEL_DE_ALEX}" stroke-width="23"/><rect x="50" y="986"
width="42" height="34" rx="14" fill="${PIEL_DE_ALEX}" stroke="${O}"
stroke-width="3" transform="rotate(34 71 1003)"/><path d="M62 990L56 1002
M72 996L66 1009M82 1002L76 1015" stroke="${O}" stroke-width="2"
stroke-linecap="round"/></g>`,
  )
  .join('');

// Gris con orilla: así se distingue sobre cualquier playera.
const ARO = `<ellipse cx="630" cy="1035" rx="84" ry="62" fill="none"
stroke="${O}" stroke-width="20"/><ellipse cx="630" cy="1035" rx="84" ry="62"
fill="none" stroke="#7d8698" stroke-width="12"/>`;

const KICKS_BLANCA = {
  color: '#f6f5f9',
  linea: '#c9c7d2',
  frente: `${RIELES}${FAROS}${PARRILLA}${DEFENSA}`,
  volante: `${ARO}${MANOS}`,
};

export const kicksDeFrente = (paisaje) => carroDeFrente(paisaje, KICKS_BLANCA);

// Vacía: sin manos y sin el lugar de la gente, que va en el fondo.
export const KICKS_ESTACIONADA = carroDeFrente('', {
  ...KICKS_BLANCA,
  volante: ARO,
}).replace('<g id="gente"></g>', '');
