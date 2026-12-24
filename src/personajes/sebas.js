import { ojo, oreja } from '../motor/cara.js';
import { L, O, forma } from '../motor/dibujo.js';

const PELO_S = (gorra) =>
  gorra
    ? `<path d="M-54 -22C-66 -14 -66 2 -58 12L-50 14 -48 -14ZM54 -22C66 -14 66 2 58 12L50 14 48 -14Z" fill="#1f1719" stroke="${O}" stroke-width="3"/>${forma('M-55 -20C-60 -58 -38 -82 -4 -83 34 -84 60 -58 55 -20 30 -34 -30 -34 -55 -20Z', gorra)}${L('M-26 -78C-36 -62 -38 -48 -37 -31M24 -79C36 -62 38 -48 37 -31', '#cfc6b0', 2)}<circle cx="-1" cy="-83" r="4" fill="${gorra}" stroke="${O}" stroke-width="2.500"/>${forma('M-55 -20C-34 -36 34 -36 55 -20 64 -14 68 -6 66 -1 40 -22 -40 -22 -66 -1 -68 -6 -64 -14 -55 -20Z', gorra)}${L('M-52 -13C-30 -27 30 -27 52 -13', '#cfc6b0', 2)}`
    : `<path d="M-52 16C-62 8 -58 -2 -64 -12 -72 -24 -62 -34 -66 -46 -66 -62 -52 -64 -50 -76 -42 -92 -28 -86 -18 -96 -4 -106 10 -96 20 -98 36 -98 38 -84 50 -80 64 -72 58 -58 66 -48 72 -34 62 -26 64 -12 62 0 60 8 52 16 54 -4 50 -18 44 -30 36 -36 32 -46 26 -50 14 -44 4 -46 -6 -54 -14 -44 -26 -42 -36 -36 -46 -28 -52 -8 -52 16Z" fill="#1f1719" stroke="${O}" stroke-width="3.200" stroke-linejoin="round"/>${L('M-50 -56C-40 -76 -22 -74 -12 -84M-56 -26C-54 -46 -40 -54 -28 -60M2 -90C16 -80 34 -82 42 -66M10 -64C26 -68 42 -56 50 -42M-24 -48C-14 -60 -2 -58 4 -70M52 -30C58 -22 54 -12 56 -4', '#55444a', 3.4)}${L('M-38 -42C-34 -52 -26 -54 -18 -58M24 -56C32 -56 38 -50 42 -44', '#0d090a', 2.6)}`;

const cara = (
  g,
  k,
) => `${[-1, 1].map((l) => `<g transform="scale(${-l} 1)">${oreja(-54, 14, 9, 17, 6, k)}</g>`).join('')}
<path d="M0 -62C-32 -62 -51 -34 -51 4 -52 34 -46 56 -28 74 -12 90 12 90 28 74 46 56 52 34 51 4 51 -34 32 -62 0 -62Z" fill="${k.piel}"/>${L('M-51 8C-52 36 -46 56 -28 74 -12 90 12 90 28 74 46 56 52 36 51 8', O, 2.8)}
<path d="M-50 26C-44 38 -34 40 -24 37 -10 33 10 33 24 37 34 40 44 38 50 26 50 46 42 60 28 74 12 89 -12 89 -28 74 -42 60 -50 46 -50 26Z" fill="#7a5140" opacity=".12"/>
<g fill="#f0695c" opacity=".2"><ellipse cx="-34" cy="22" rx="11" ry="7"/><ellipse cx="34" cy="22" rx="11" ry="7"/></g>
${g.ropa.sol ? '' : `<g transform="scale(1.08)">${ojo(-22.5, g, k, 0)}${ojo(22.5, g, k, 0)}</g>`}
<g transform="translate(0 ${-g.ceja * 6})" fill="#1f1719"><path d="M-7 -20C-18 -26 -32 -27 -44 -16 -45 -13 -43 -12 -41 -13 -30 -18 -18 -16 -8 -12Z"/><path d="M7 -20C18 -26 32 -27 44 -16 45 -13 43 -12 41 -13 30 -18 18 -16 8 -12Z"/></g>
${L('M-5 8C-6 14 -8 19 -9.500 24 -9 30 -3 30.500 0 29 3 30.500 9 30 9.500 24', '#c4714a', 2.6)}
<path d="M-24 43C-12 46 12 46 24 43 19 ${57 + g.boca * 5} 9 ${61 + g.boca * 7} 0 ${61 + g.boca * 7} -9 ${61 + g.boca * 7} -19 ${57 + g.boca * 5} -24 43Z" fill="#8c2f3a" stroke="#c96b5e" stroke-width="3" stroke-linejoin="round"/><path d="M-21.500 45C-10 47.500 10 47.500 21.500 45 17 53 8 55.500 0 55.500 -8 55.500 -17 53 -21.500 45Z" fill="#fff"/>${L('M-29 38Q-27 43 -24 44M29 38Q27 43 24 44', '#b9694a', 2.3)}
${PELO_S(g.ropa.gorra)}${g.ropa.sol ? `<g fill="#2b2320" stroke="#131114" stroke-width="5" stroke-linejoin="round"><path d="M-48 -13H-7L-9 14Q-11 19 -17 19H-38Q-44 19 -45 14Z"/><path d="M48 -13H7L9 14Q11 19 17 19H38Q44 19 45 14Z"/></g>${L('M-7 -8Q0 -12 7 -8M-48 -10L-54 -6M48 -10L54 -6', '#131114', 5)}${L('M-38 -4L-28 10M18 -4L28 10', '#8d7d72', 3)}` : ''}`;

export const sebas = {
  ropa: {
    'Sudadera café': {
      top: '#4e3230',
      manga: '#4e3230',
      largo: 1,
      piernas: '#3a5a8c',
      zapato: '#2a2e40',
      cierre: '#3d2625',
    },
    'Camisa negra': {
      top: '#2f3038',
      manga: '#2f3038',
      largo: 1,
      piernas: '#4a5570',
      zapato: '#fbf5ea',
      camisa: '#23242b',
    },
    'Gorra y lentes': {
      top: '#f4f4f0',
      manga: '#f4f4f0',
      largo: 0.42,
      piernas: '#3a5a8c',
      zapato: '#fbf5ea',
      camisa: '#dcdcd6',
      gorra: '#f1ead9',
      sol: 1,
    },
  },
  cuerpo: {
    ancho: 1,
    piel: '#f5b183',
    sombra: '#db8f62',
    hombro: 78,
    cintura: 65,
    cadera: 62,
    torso: 222,
    brazo: [104, 98],
    pierna: [184, 184],
    gb: 34,
    gp: 53,
    esc: 1,
  },
  cabeza: {
    cuello: 22,
    esc: 1.1,
    recta: 0,
    cx: 0,
    cy: 86,
    img: [],
    mechon: [],
  },
  cara,
};
