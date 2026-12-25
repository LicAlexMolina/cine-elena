// Película 3, escena 14: la playa de Coronado vista desde arriba. Están
// boca arriba en sus toallas, con la cabeza del lado del mar y los pies
// hacia acá. No hay horizonte a propósito: con cielo parecerían de pie.
import { L, O, forma } from '../../motor/dibujo.js';

// Dónde queda el cuello de cada quien.
export const CUELLOS = { alex: 325, elena: 575, y: 985 };

const MAR = `<rect x="-2000" y="-1000" width="5000" height="1660"
fill="#2f8fc0"/><path d="M-2000 560Q-700 600 100 555T1300 575T3000
560V760H-2000Z" fill="#5fb8d6"/><g class="olas"><path d="M-2000 330H3000
M-2000 420H3000M-2000 505H3000" stroke="#bfe8f7" stroke-width="7"
stroke-dasharray="70 130" stroke-linecap="round"/></g>`;

const ARENA = `<path d="M-2000 640Q-700 690 100 636T1300 660T3000
640V2600H-2000Z" fill="#fff"/><path d="M-2000 664Q-700 714 100 660T1300
684T3000 664V2600H-2000Z" fill="#dcc08a"/><path d="M-2000 700Q-700 750 100
696T1300 720T3000 700V2600H-2000Z" fill="#f2d9a6"/><path d="M150 760h16
M446 742h14M730 770h16M446 900h12M170 960h12M725 1010h14M452 1330h12M160
1240h14M740 1180h12M330 1640h16M600 1650h14M448 1590h12" stroke="#d9bd85"
stroke-width="8" stroke-linecap="round"/>`;

const FLECOS = [-96, -64, -32, 0, 32, 64, 96];

/** Una toalla, un poco más ancha abajo porque queda más cerca. */
const toalla = (x, giro, color, raya) => {
  const deArriba = FLECOS.map((dx) => `M${dx} 768v-14`).join('');
  const deAbajo = FLECOS.map((dx) => `M${dx * 1.12} 1572v14`).join('');
  return `<g transform="rotate(${giro} ${x} 1170) translate(${x} 0)"><path
d="M-104 782H124L136 1586H-112Z" fill="#8a5a2a" opacity=".25"/>${L(
    deArriba + deAbajo,
    O,
    4,
  )}${forma('M-110 768H110L124 1572H-124Z', color, 4)}<path d="M-110 800H110
M-110 822H110M-123 1518H123M-123 1540H123" stroke="${raya}"
stroke-width="10"/><path d="M-78 800H78Q92 800 92 816V876Q92 892 78 892H-78
Q-92 892 -92 876V816Q-92 800 -78 800Z" fill="#fffaf0" stroke="${O}"
stroke-width="4"/></g>`;
};

/** La sombra que deja en la toalla un cuerpo acostado. */
const sombra = (x) => `<g opacity=".2" stroke="#8a5a2a" fill="#8a5a2a"
stroke-linecap="round"><path d="M${x - 40} 1000H${x + 70}V1190H${x - 30}Z"
stroke="none"/><path d="M${x - 12} 1190L${x - 26} 1465M${x + 40} 1190L${
  x + 56
} 1465" stroke-width="32"/></g>`;

const chancla = (x, y, giro, color) => `<g transform="translate(${x} ${y})
rotate(${giro})"><path d="M-14 -28Q0 -42 14 -28Q17 0 12 26Q0 38 -12 26Q-17 0
-14 -28Z" fill="${color}" stroke="${O}" stroke-width="3.500"/><path d="M-13
4L0 -20L13 4" fill="none" stroke="#fffaf0" stroke-width="6"
stroke-linecap="round" stroke-linejoin="round"/></g>`;

const CONCHA = `<g transform="translate(742 1290) rotate(-14)"><path d="M0
16L-20 -4Q-16 -22 0 -22T20 -4Z" fill="#ffb9a3" stroke="${O}"
stroke-width="3"/><path d="M0 12V-16M-3 10L-11 -12M3 10L11 -12"
stroke="#e4856c" stroke-width="3"/></g>`;

const LETRAS_Z = [
  [452, 830, 1],
  [492, 770, 1.4],
  [440, 715, 1.8],
]
  .map(
    ([x, y, tamano], indice) => `<g transform="translate(${x} ${y})
scale(${tamano})"><path class="corazon" d="M-9 -10H9L-9 10H9" fill="none"
stroke="#33407a" stroke-width="6" stroke-linecap="round"
stroke-linejoin="round" style="animation-delay:${indice * 0.45}s"/></g>`,
  )
  .join('');

export const FONDO_CORONADO = `${MAR}${ARENA}${toalla(
  CUELLOS.alex,
  -2,
  '#bfe3e0',
  '#2f8f8a',
)}${toalla(CUELLOS.elena, 2, '#ffd9e2', '#e4677f')}${chancla(
  166,
  1440,
  -12,
  '#2b3a5c',
)}${chancla(170, 1530, 24, '#2b3a5c')}${chancla(
  738,
  1440,
  10,
  '#e4677f',
)}${chancla(734, 1530, -20, '#e4677f')}${CONCHA}<g id="gente"></g>${sombra(
  CUELLOS.alex,
)}<g id="alexAcostado"></g><g id="elenaAcostada">${sombra(
  CUELLOS.elena,
)}</g><g id="dormidos">${LETRAS_Z}</g>`;
