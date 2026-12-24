import { ojo, oreja } from '../motor/cara.js';
import { L, O } from '../motor/dibujo.js';

const PELO_H = `<path d="M-52 14C-58 4 -56 -8 -58 -20 -64 -40 -58 -62 -42 -76 -26 -94 6 -100 30 -90 54 -82 64 -58 59 -32 60 -14 58 4 52 14 52 -4 52 -18 46 -30 36 -36 22 -36 8 -38 -10 -40 -26 -42 -38 -50 -44 -38 -51 -20 -52 14Z" fill="#241a19" stroke="${O}" stroke-width="3.200" stroke-linejoin="round"/>${L('M-46 -58C-26 -48 -4 -52 14 -48 30 -46 44 -42 52 -30M-42 -70C-20 -60 4 -66 24 -60 40 -56 52 -46 56 -34M-26 -84C-8 -78 14 -80 32 -72', '#57444a', 3.4)}${L('M-48 -50C-30 -44 -8 -46 8 -43', '#0f0a0a', 2.4)}`;
const VELLO = [
  () => '',
  () =>
    `<path d="M-50 28C-44 42 -34 46 -24 42 -10 36 10 36 24 42 34 46 44 42 50 28 50 48 42 61 28 74 12 89 -12 89 -28 74 -42 61 -50 48 -50 28Z" fill="#4a332b" opacity=".22"/><path d="M0 34C-9 30 -20 33 -27 42 -29 46 -26 48 -22 46 -14 42 -6 43 0 42 6 43 14 42 22 46 26 48 29 46 27 42 20 33 9 30 0 34Z" fill="#33231f"/>`,
  (g) =>
    `<path d="M-53 6C-49 22 -47 34 -41 44 -35 55 -26 58 -20 ${65 + g.boca * 4} -10 ${72 + g.boca * 5} 10 ${72 + g.boca * 5} 20 ${65 + g.boca * 4} 26 58 35 55 41 44 47 34 49 22 53 6 55 36 48 60 30 77 13 93 -13 93 -30 77 -48 60 -55 36 -53 6Z" fill="#2c1f1d"/><path d="M-3 ${64 + g.boca * 6}Q0 ${62 + g.boca * 6} 3 ${64 + g.boca * 6}L4 74H-4Z" fill="#2c1f1d"/><path d="M0 34C-9 30 -21 33 -28 43 -32 50 -32 56 -30 60 -26 60 -25 53 -22 48 -15 42 -6 43 0 42 6 43 15 42 22 48 25 53 26 60 30 60 32 56 32 50 28 43 21 33 9 30 0 34Z" fill="#2c1f1d"/>${L('M-46 38C-42 54 -34 66 -22 75M46 38C42 54 34 66 22 75M-10 80Q0 84 10 80', '#584240', 2.4)}`,
];

const cara = (
  g,
  k,
) => `${[-1, 1].map((l) => `<g transform="scale(${-l} 1)">${oreja(-54, 13, 9, 17, 6, k)}</g>`).join('')}
<path d="M0 -62C-32 -62 -52 -34 -52 4 -53 34 -46 56 -29 73 -12 89 12 89 29 73 46 56 53 34 52 4 52 -34 32 -62 0 -62Z" fill="${k.piel}"/>${L('M-52 8C-53 36 -46 56 -29 73 -12 89 12 89 29 73 46 56 53 36 52 8', O, 2.8)}
<g fill="#f0695c" opacity=".24"><ellipse cx="-34" cy="22" rx="12" ry="8"/><ellipse cx="34" cy="22" rx="12" ry="8"/></g>
<g transform="scale(1.08)">${ojo(-22.5, g, k, 0)}${ojo(22.5, g, k, 0)}</g>
<g transform="translate(0 ${-g.ceja * 6})" fill="#2a1d1b"><path d="M-8 -20C-18 -25 -32 -26 -43 -15 -44 -12.500 -42 -12 -40 -13 -30 -18.500 -18 -17 -9 -14Z"/><path d="M8 -20C18 -25 32 -26 43 -15 44 -12.500 42 -12 40 -13 30 -18.500 18 -17 9 -14Z"/></g>
${L('M-9 24C-8 30 -3 30 0 28.500 3 30 8 30 9 24', '#c4714a', 2.6)}
<path d="M-20 45C-10 48 10 48 20 45 15 ${56 + g.boca * 5} 8 ${59 + g.boca * 7} 0 ${59 + g.boca * 7} -8 ${59 + g.boca * 7} -15 ${56 + g.boca * 5} -20 45Z" fill="#8c2f3a" stroke="#d1746a" stroke-width="3.200" stroke-linejoin="round"/><path d="M-17.500 47C-8 49.500 8 49.500 17.500 47 13 53.500 7 55 0 55 -7 55 -13 53.500 -17.500 47Z" fill="#fff"/>
${VELLO[g.ropa.vello](g)}${PELO_H}`;

export const hector = {
  ropa: {
    'Playera café': {
      top: '#ab8559',
      manga: '#ab8559',
      largo: 0.42,
      piernas: '#7f9dbb',
      zapato: '#fbf5ea',
      vello: 0,
    },
    'Playera blanca': {
      top: '#f3efe6',
      manga: '#f3efe6',
      largo: 0.42,
      piernas: '#7f9dbb',
      zapato: '#fbf5ea',
      bolsa: 1,
      vello: 0,
    },
    'Camisa de rayas': {
      top: '#c3c9da',
      manga: '#c3c9da',
      largo: 1,
      piernas: '#e2dac6',
      zapato: '#5b3a26',
      camisa: '#aeb6cb',
      rayas: '#8f98b3',
      vello: 0,
    },
  },
  cuerpo: {
    ancho: 1,
    piel: '#f9bd95',
    sombra: '#e09a72',
    hombro: 80,
    cintura: 68,
    cadera: 64,
    torso: 222,
    brazo: [104, 98],
    pierna: [183, 183],
    gb: 35,
    gp: 55,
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
