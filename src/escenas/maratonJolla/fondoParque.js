// Película 3, escena 12: el parque de La Jolla, junto al mar. Un andador
// con pasto a los dos lados; pisan en y = 1540. El puesto de la señora que
// vendía cosas es `#puesto`.
import { O } from '../../motor/dibujo.js';
import { cielo, sol } from '../comun/escenografia.js';
import { MEDALLA } from '../maratonCarrera/objetos.js';

const PASTO = '#7fbf5a';
const PASTO_OSCURO = '#5f9f45';

const MAR = `<rect x="-2000" y="880" width="5000" height="180"
fill="#2f8fc0"/><g class="olas"><path d="M-2000 920H3000M-2000 975H3000"
stroke="#bfe8f7" stroke-width="6" stroke-dasharray="60 90"/></g>`;

const HOJAS = [-160, -125, -90, -55, -20, 15, 195]
  .map(
    (giro) => `<path d="M0 0Q90 -50 190 20Q90 -5 0 0Z" fill="#4f8f4a"
stroke="${O}" stroke-width="4" transform="rotate(${giro})"/>`,
  )
  .join('');

const palmera = (x, suelo, alto) => `<path d="M${x - 16} ${suelo}Q${x - 26}
${suelo - alto / 2} ${x - 8} ${suelo - alto}H${x + 10}Q${x + 4}
${suelo - alto / 2} ${x + 18} ${suelo}Z" fill="#9a7350" stroke="${O}"
stroke-width="4"/><g transform="translate(${x} ${suelo - alto})">${HOJAS}</g>`;

const matitas = (y, corrido) => {
  let dibujo = '';
  for (let x = -900 + corrido; x < 2000; x += 170) {
    dibujo += `M${x} ${y}l-8 -20M${x} ${y}l2 -26M${x} ${y}l12 -18`;
  }
  return `<path d="${dibujo}" stroke="${PASTO_OSCURO}" stroke-width="6"
stroke-linecap="round" fill="none"/>`;
};

const ANDADOR = `<rect x="-2000" y="1400" width="5000" height="190"
fill="#e3d8c4"/><path d="M-2000 1400H3000M-2000 1590H3000" stroke="${O}"
stroke-width="5"/><path d="M-300 1400L-340 1590M60 1400L40 1590M420 1400
V1590M780 1400L800 1590M1140 1400L1180 1590" stroke="#c4b69c"
stroke-width="5"/>`;

const CESPED = `<rect x="-2000" y="1060" width="5000" height="1200"
fill="${PASTO}"/><path d="M-2000 1060H3000" stroke="${O}"
stroke-width="5"/>${matitas(1150, 0)}${matitas(1270, 80)}${matitas(1370, 20)}`;

// Lo que vende: collares, sombreritos y conchitas.
const COSAS = `<path d="M806 1262Q826 1300 846 1262" fill="none"
stroke="#e4455c" stroke-width="7" stroke-dasharray="2 9"
stroke-linecap="round"/><ellipse cx="905" cy="1288" rx="42" ry="10"
fill="#f2c96b" stroke="${O}" stroke-width="3"/><path d="M882 1286Q884 1254
905 1254 926 1254 928 1286Z" fill="#f2c96b" stroke="${O}"
stroke-width="3"/><path d="M966 1292Q956 1262 982 1258 1008 1262 998 1292Z"
fill="#fbd3df" stroke="${O}" stroke-width="3"/>`;

const PUESTO = `<g id="puesto"><path d="M800 1330V1548M1010 1330V1548"
stroke="#7a4f2c" stroke-width="16"/><rect x="780" y="1296" width="250"
height="120" rx="8" fill="#3fb0a8" stroke="${O}" stroke-width="5"/><path
d="M780 1326H1030" stroke="#fffaf0" stroke-width="10"/>${COSAS}</g>`;

export const FONDO_PARQUE = `${cielo(
  'cieloParque',
  '#7fc8f0',
  '#dff3fb',
  900,
)}${sol(1000, 330)}${MAR}${CESPED}${palmera(300, 1130, 430)}${palmera(1030, 1150, 480)}${ANDADOR}${matitas(1660, 40)}<g id="gente"></g>${PUESTO}${MEDALLA}`;
