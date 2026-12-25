// Película 3, escena 14: la playa de Coronado al atardecer. El mar queda
// atrás de ellos. Los dos están boca abajo en sus toallas: de los hombros
// para acá es la marioneta de siempre, y lo que queda atrás (espalda y
// piernas, en perspectiva) se dibuja aquí.
import { L, O, forma, trazo, volumen } from '../../motor/dibujo.js';
import { cielo, sol } from '../comun/escenografia.js';

// Dónde quedan los hombros de cada quien y hasta dónde llega la toalla.
export const HOMBROS = { alex: 345, elena: 555, y: 1415 };
const ORILLA_ARENA = 1130;

const MAR = `<rect x="-2000" y="900" width="5000" height="300"
fill="#2f8fc0"/><path d="M400 912H500M365 950H535M395 990H505M350 1035H550"
stroke="#ffd9a0" stroke-width="8" stroke-linecap="round"/><g
class="olas"><path d="M-2000 930H3000M-2000 975H3000M-2000 1030H3000"
stroke="#bfe8f7" stroke-width="5" stroke-dasharray="60 110"/></g>`;

const ARENA = `<path d="M-2000 1085Q-700 1055 100 1088T1300 1080T3000
1090V2400H-2000Z" fill="#fff"/><path d="M-2000 1108Q-700 1078 100 1110T1300
1102T3000 1112V2400H-2000Z" fill="#d9bd85"/><path d="M-2000 ${ORILLA_ARENA}Q
-700 1104 100 1136T1300 1128T3000 1138V2400H-2000Z" fill="#f2d9a6"/><path
d="M90 1250h16M700 1190h14M430 1170h12M150 1620h18M560 1640h16M800 1590h14
M420 1230h12M40 1420h14M860 1400h14" stroke="#d9bd85" stroke-width="7"
stroke-linecap="round"/>`;

/** Una toalla que se va hacia el fondo, para el lado izquierdo. */
const toalla = (color, raya) => `${forma(
  'M-140 195H129L-62 -145H-232Z',
  color,
  4,
)}<path d="M-146 167H111M-153 142H98M-222 -112H-44M-226 -128H-53"
stroke="${raya}" stroke-width="9"/><path d="M-122 198v12M-92 198v12M-62
198v12M-32 198v12M-2 198v12M28 198v12M58 198v12M88 198v12" stroke="${O}"
stroke-width="4" stroke-linecap="round"/>`;

/** La planta de un pie, visto desde los dedos hacia arriba. */
const pie = (piel) =>
  `${forma(
    'M-15 6C-18 -14 -15 -34 0 -36C15 -34 18 -14 15 6Q0 14 -15 6Z',
    piel,
    3,
  )}${L('M-7 -28V-22M0 -30V-24M7 -28V-22', O, 2)}`;

/** De la rodilla para arriba: el pie en el aire, que se mece. */
const espinilla = ([x, y], giro, piel, retraso) => `<g transform="translate(
${x} ${y}) rotate(${giro})"><g class="patadita"
style="animation-delay:${retraso}s">${trazo(
  [
    [0, 0],
    [0, -92],
  ],
  25,
  piel,
)}${volumen(
  [
    [0, 0],
    [0, -92],
  ],
  25,
)}<g transform="translate(0 -98)">${pie(piel)}</g></g></g>`;

/** Espalda, cadera y piernas hacia el fondo, para el lado izquierdo. */
const cuerpoHaciaAtras = ({ piel, traje, espalda }) => {
  const muslo = [
    [-112, -42],
    [-166, -76],
  ];
  const otroMuslo = [
    [-84, -66],
    [-130, -104],
  ];
  return `<path d="M-60 62L-190 -46L-150 -60L20 40Z" fill="#8a5a2a"
opacity=".28"/>${espinilla(otroMuslo[1], 6, piel, 0.6)}${trazo(
    otroMuslo,
    37,
    piel,
  )}${trazo(muslo, 40, piel)}${volumen(muslo, 40)}${espinilla(
    muslo[1],
    -8,
    piel,
    0,
  )}${forma(
    'M0 -20L-56 44Q-96 12 -128 -18Q-136 -40 -118 -62Q-98 -88 -72 -88Q-30 -62 0 -20Z',
    espalda,
  )}${forma(
    'M-88 18Q-116 0 -136 -22Q-146 -44 -124 -68Q-100 -94 -74 -92L-54 -76Q-92 -40 -88 18Z',
    traje,
  )}`;
};

const ALEX = { piel: '#fdb27c', espalda: '#fdb27c', traje: '#2f6fc4' };
const ELENA = { piel: '#fdb07b', espalda: '#f58a2c', traje: '#f58a2c' };

const enSuLugar = (x, lado, dibujo) =>
  `<g transform="translate(${x} ${HOMBROS.y}) scale(${lado} 1)">${dibujo}</g>`;

// Hasta aquí se ve el pecho; lo demás lo tapan los brazos. Va en las
// medidas de la marioneta, no en las de la escena.
const BUSTO = `<clipPath id="bustoAcostado"><rect x="-200" y="-60"
width="400" height="165"/></clipPath>`;

const LETRAS_Z = [
  [450, 1190, 1],
  [492, 1140, 1.4],
  [440, 1090, 1.8],
]
  .map(
    ([x, y, tamano], indice) => `<g transform="translate(${x} ${y})
scale(${tamano})"><path class="corazon" d="M-9 -10H9L-9 10H9" fill="none"
stroke="#33407a" stroke-width="6" stroke-linecap="round"
stroke-linejoin="round" style="animation-delay:${indice * 0.45}s"/></g>`,
  )
  .join('');

export const FONDO_CORONADO = `${cielo(
  'cieloCoronado',
  '#ff9a6b',
  '#ffe0a8',
  900,
)}${sol(450, 800, 110)}${MAR}${ARENA}${BUSTO}${enSuLugar(HOMBROS.alex, 1, toalla('#fffaf0', '#2f8f8a'))}${enSuLugar(
  HOMBROS.elena,
  -1,
  toalla('#ffd9e2', '#e4677f'),
)}${enSuLugar(HOMBROS.alex, 1, cuerpoHaciaAtras(ALEX))}${enSuLugar(
  HOMBROS.elena,
  -1,
  cuerpoHaciaAtras(ELENA),
)}<g id="gente"></g><g id="alexAcostado"></g><g id="elenaAcostada"></g><g id="dormidos">${LETRAS_Z}</g>`;
