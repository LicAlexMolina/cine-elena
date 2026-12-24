// La mamá de Alex y Katia. Se basa en katia.js para que se parezcan.
import { oreja } from '../motor/cara.js';
import { L, O } from '../motor/dibujo.js';

const PELO_RECOGIDO = `<linearGradient id="peloMama" gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="40"><stop offset="0" stop-color="#6e5236"/><stop offset=".45" stop-color="#977450"/><stop offset="1" stop-color="#b8935f"/></linearGradient>`;

// Pelo recogido: una cola corta que asoma detrás del cuello.
const PELO_DETRAS = `${PELO_RECOGIDO}<path d="M-58 22C-74 -30 -52 -98 4 -100 60 -98 78 -30 62 22 54 34 -50 34 -58 22Z" fill="url(#peloMama)" stroke="${O}" stroke-width="3.200" stroke-linejoin="round"/><path d="M40 4C70 14 86 52 74 100 66 84 58 62 44 42Z" fill="url(#peloMama)" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>${L('M52 26C66 44 72 66 70 88', '#5c4430', 2.4)}`;

// Peinado hacia atrás, con la frente despejada y mechones sueltos.
const PELO_FRENTE = `<path d="M-55 12C-68 -36 -46 -94 4 -96 54 -94 70 -38 56 12L52 0C50 -30 36 -60 6 -63 -24 -61 -46 -34 -50 0Z" fill="url(#peloMama)"/>${L('M-55 12C-68 -36 -46 -94 4 -96 54 -94 70 -38 56 12', O, 3.2)}${L('M-32 -50C-34 -68 -22 -86 -2 -93M2 -63C2 -78 6 -88 12 -94M30 -56C34 -72 32 -84 24 -93', '#5c4430', 2.4)}${L('M-42 -36C-46 -56 -36 -76 -18 -88M18 -60C24 -74 26 -84 20 -92', '#d1ad75', 2.6)}${L('M-52 -6C-62 2 -66 14 -60 26M54 -8C64 0 66 12 62 22', '#8a6a48', 1.8)}`;

const IRIS_OSCURO = '#4a3220';
const IRIS_CLARO = '#86603a';

const ojoMama = (x, g) => {
  const m = x < 0 ? -1 : 1,
    id = `om${m > 0 ? 1 : 0}`,
    alm = 'M-13 3C-8 -10 8 -12 14 -1 10 7.500 -6 9 -13 3Z';
  const risa = L('M18 -1L24 -3M18 4L24 5', '#c98463', 1.5);
  if (g.ojo < 0.5)
    return `<g transform="translate(${x} 0) scale(${m} 1)">${L('M-13 1Q1 9 14 -1', O, 3.2)}${risa}</g>`;
  const px = 0.5 + g.mira * 3.2 * m;
  return `<g transform="translate(${x} 0) scale(${m} 1)"><clipPath id="${id}"><path d="${alm}"/></clipPath><path d="${alm}" fill="#fff"/><g clip-path="url(#${id})"><circle cx="${px}" cy="-1" r="8.400" fill="${IRIS_OSCURO}"/><circle cx="${px}" cy="1.500" r="6" fill="${IRIS_CLARO}"/><circle cx="${px}" cy="-1" r="4.200" fill="#140907"/><circle cx="${px + 2.8 * m}" cy="-4.200" r="2.700" fill="#fff"/></g>${L('M-13 3C-8 -10 8 -12 14 -1L17 -3', O, 3.1)}${L('M-8 6.800C0 8.500 8 6 12 2', '#a5664b', 1.4)}${L('M-8 -9C-1 -14.500 8 -15 14 -9', '#cf8762', 1.6)}${risa}</g>`;
};

const boca = (g) => {
  if (g.boca < 0.12)
    return `<path d="M-15 45C-7 43 -3 43 0 45 3 43 7 43 15 45 9 56 -9 56 -15 45Z" fill="#c9625e"/>${L('M-20 42C-12 49 12 49 20 42', '#8a3a36', 2.4)}`;
  const abajo = 57 + g.boca * 5,
    fondo = 61 + g.boca * 6;
  return `<path d="M-24 40C-11 42 -5 42 0 44 5 42 11 42 24 40 18 ${abajo} 8 ${fondo} 0 ${fondo} -8 ${fondo} -18 ${abajo} -24 40Z" fill="#c9625e"/><path d="M-20 44C-8 47 8 47 20 44 14 ${abajo - 5} 7 ${fondo - 6} 0 ${fondo - 6} -7 ${fondo - 6} -14 ${abajo - 5} -20 44Z" fill="#8c2f3a"/><path d="M-20 44C-8 47 8 47 20 44 15 52 7 54.500 0 54.500 -7 54.500 -15 52 -20 44Z" fill="#fff"/>`;
};

const cara = (
  g,
  k,
) => `${[-1, 1].map((l) => `<g transform="scale(${-l} 1)">${oreja(-54, 14, 8, 14, 6, k)}</g><circle cx="${l * 55}" cy="28" r="3.200" fill="#e4e4e8" stroke="${O}" stroke-width="1.200"/>`).join('')}
<path d="M6 -66C-26 -66 -50 -34 -51 4 -52 32 -42 56 -24 72 -10 85 12 86 25 72 43 56 53 32 52 4 50 -34 34 -66 6 -66Z" fill="${k.piel}"/>${L('M-51 8C-52 34 -42 56 -24 72 -10 85 12 86 25 72 43 56 53 34 52 8', O, 2.8)}
<path d="M-38 56C-24 72 24 72 38 56 34 64 30 68 25 72 12 86 -10 85 -24 72 -30 67 -35 62 -38 56Z" fill="${k.sombra}" opacity=".3"/>
<g fill="#f0695c" opacity=".18"><ellipse cx="-33" cy="24" rx="13" ry="8"/><ellipse cx="34" cy="24" rx="13" ry="8"/></g>
${L('M-27 34C-31 40 -31 46 -27 50M27 34C31 40 31 46 27 50', k.sombra, 1.6)}
<g transform="scale(1.08)">${ojoMama(-22.5, g)}${ojoMama(22.5, g)}</g>
<g transform="translate(0 ${-1 - g.ceja * 5})" fill="#6a4b33"><path d="M-10 -18C-20 -23 -32 -24 -42 -14 -32 -18.500 -20 -17 -10 -14Z"/><path d="M10 -18C20 -23 32 -24 42 -14 32 -18.500 20 -17 10 -14Z"/></g>
<ellipse cx="1" cy="21" rx="3" ry="2" fill="#fff" opacity=".35"/>${L('M-7 26C-7 30 -3 31 0 29.500 3 31 7 30 7 26', '#c9734f', 2.3)}
${boca(g)}
${PELO_FRENTE}`;

export const mama = {
  ropa: {
    'Blusa blanca': {
      top: '#fbf7ef',
      manga: '#fbf7ef',
      largo: 0.5,
      piernas: '#4f6f9c',
      zapato: '#c9a27a',
    },
    'Vestido azul': {
      top: '#2f4a78',
      manga: '#2f4a78',
      largo: 0.5,
      falda: '#2f4a78',
      falda2: '#22385d',
      vuelo: 1.2,
      bajo: 150,
      piernas: null,
      zapato: '#3a2c28',
    },
  },
  cuerpo: {
    piel: '#f2b48f',
    sombra: '#d99572',
    hombro: 57,
    cintura: 46,
    cadera: 57,
    torso: 210,
    brazo: [96, 90],
    pierna: [172, 172],
    gb: 27,
    gp: 48,
    esc: 1,
  },
  cabeza: {
    cuello: 26,
    esc: 1.1,
    recta: 0,
    cx: 0,
    cy: 82,
    img: [],
    mechon: [],
  },
  cara,
  peloDetras: PELO_DETRAS,
};
