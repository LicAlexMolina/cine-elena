// Gente de relleno: los disfrazados de la fila y los guardias.
import { ojo, oreja } from '../motor/cara.js';
import { L, O, forma } from '../motor/dibujo.js';
import { registrar } from './registro.js';

const caraExtra = (g, k) => {
  const d = k.disfraz,
    piel = d === 'calavera' ? '#f7f4ee' : k.piel,
    m = g.boca,
    hoyo = d === 'calavera';
  return `${k.largo ? `<path d="M0 -96C-60 -96 -66 -40 -66 0 -66 50 -78 90 -66 130L66 130C78 90 66 50 66 0 66 -40 60 -96 0 -96Z" fill="${k.pelo}" stroke="${O}" stroke-width="3.200"/>` : ''}
${[-1, 1].map((l) => `<g transform="scale(${-l} 1)">${oreja(-54, 13, 9, 16, 6, { piel })}</g>`).join('')}
<path d="M0 -62C-32 -62 -52 -34 -52 4 -53 34 -46 56 -29 73 -12 89 12 89 29 73 46 56 53 34 52 4 52 -34 32 -62 0 -62Z" fill="${piel}" stroke="${O}" stroke-width="3"/>
${hoyo ? '<circle cx="-24" r="19" fill="#241a22"/><circle cx="24" r="19" fill="#241a22"/><path d="M0 18L-6 30H6Z" fill="#241a22"/>' : L('M-8 24C-7 30 -3 30 0 28.500 3 30 7 30 8 24', '#a85f42', 2.6)}
${d === 'guardia' ? `<path d="M-46 -12H46L42 12Q28 18 10 10L0 -2 -10 10Q-28 18 -42 12Z" fill="#141216" stroke="#0a090b" stroke-width="3"/>${L('M-36 -4L-28 6M16 -4L24 6', '#6d6a78', 3)}` : `<g transform="scale(1.06)">${ojo(-22.5, g, k, 0)}${ojo(22.5, g, k, 0)}</g>`}
<g transform="translate(0 ${-g.ceja * 6})">${d === 'guardia' ? L('M-42 -22L-10 -17M42 -22L10 -17', '#1f1719', 7) : L('M-42 -17Q-26 -28 -9 -19M42 -17Q26 -28 9 -19', hoyo ? '#241a22' : k.pelo, 5)}</g>
${d === 'guardia' ? L(`M-14 ${50 + m * 2}H14`, '#7d3f38', 5 + m * 9) : `<path d="M-19 45Q0 50 19 45Q14 ${58 + m * 10} 0 ${59 + m * 13}Q-14 ${58 + m * 10} -19 45Z" fill="#7a2430" stroke="${hoyo ? '#241a22' : '#b9594f'}" stroke-width="3"/><path d="M-16 47Q0 51 16 47L12 53Q0 56 -12 53Z" fill="#fff"/>`}
${d === 'vampiro' ? '<path d="M-10 52L-7 63 -4 53ZM10 52L7 63 4 53Z" fill="#fff"/>' : ''}${d === 'gato' ? L('M-20 32L-48 26M-20 37L-48 40M20 32L48 26M20 37L48 40', '#241a22', 2.6) + '<path d="M-6 25H6L0 32Z" fill="#241a22"/>' : ''}
<path d="${k.pelada ? 'M-52 -4C-54 -56 -32 -80 0 -80 32 -80 54 -56 52 -4 46 -30 30 -44 0 -44 -30 -44 -46 -30 -52 -4Z' : k.largo ? 'M-54 6C-62 -60 -36 -96 0 -96 36 -96 62 -60 54 6 50 -26 32 -48 4 -52 -26 -44 -46 -26 -54 6Z' : 'M-54 10C-66 -50 -44 -94 4 -94 50 -94 66 -50 54 10 52 -10 46 -30 34 -38 10 -30 -20 -32 -40 -44 -48 -30 -52 -10 -54 10Z'}" fill="${k.pelo}" stroke="${O}" stroke-width="3.200"/>
${d === 'bruja' ? forma('M-44 -60C-30 -110 -20 -150 22 -186 18 -150 34 -110 46 -60Z', '#3d2a63') + forma('M-47 -76Q0 -62 47 -76L47 -58Q0 -44 -47 -58Z', '#ff8a2b', 3) + forma('M-92 -58C-50 -76 50 -76 92 -58 50 -36 -50 -36 -92 -58Z', '#3d2a63') : ''}
${d === 'gato' ? forma('M-48 -70L-44 -116 -16 -90Z', '#241a22') + forma('M48 -70L44 -116 16 -90Z', '#241a22') + '<path d="M-42 -80L-40 -102 -26 -90ZM42 -80L40 -102 26 -90Z" fill="#ff9db8"/>' : ''}
${d === 'diablo' ? forma('M-40 -74C-56 -92 -54 -112 -46 -122 -44 -106 -34 -98 -22 -88Z', '#d8293f') + forma('M40 -74C56 -92 54 -112 46 -122 44 -106 34 -98 22 -88Z', '#d8293f') : ''}
${d === 'guardia' ? L('M53 18C62 24 58 40 62 54', '#d8d4e2', 2.6) : ''}`;
};
export const extra = (id, cuerpo, ropa) => {
  const fuerte = cuerpo.disfraz === 'guardia',
    ella = cuerpo.largo;
  const medidas = {
    ancho: ella ? 0 : 1,
    hombro: fuerte ? 100 : ella ? 58 : 78,
    cintura: fuerte ? 84 : ella ? 46 : 67,
    cadera: fuerte ? 74 : ella ? 57 : 63,
    torso: 220,
    brazo: [103, 97],
    pierna: [182, 182],
    gb: fuerte ? 42 : ella ? 28 : 34,
    gp: fuerte ? 62 : ella ? 48 : 54,
    esc: fuerte ? 1.06 : 1,
    ...cuerpo,
  };
  registrar(id, {
    relleno: true,
    ropa: { Base: ropa },
    cuerpo: medidas,
    cara: caraExtra,
    cabeza: {
      cuello: 22,
      esc: 1.08,
      recta: 0,
      cx: 0,
      cy: 86,
      img: [],
      mechon: [],
    },
  });
};

const M = ['#f3b48c', '#dd9468'],
  N = ['#c98a5e', '#a86c45'],
  C = ['#fbc9a4', '#e3a27b'];
extra(
  'bruja',
  { piel: C[0], sombra: C[1], pelo: '#c4532f', largo: 1, disfraz: 'bruja' },
  {
    top: '#3d2a63',
    manga: '#3d2a63',
    largo: 1,
    falda: '#3d2a63',
    falda2: '#2a1b48',
    vuelo: 1.4,
    bajo: 190,
    piernas: null,
    zapato: '#241a22',
  },
);
extra(
  'vampiro',
  { piel: C[0], sombra: C[1], pelo: '#1f1719', disfraz: 'vampiro' },
  {
    top: '#fff',
    saco: '#7d1530',
    saco2: '#4d0c1e',
    manga: '#7d1530',
    largo: 1,
    piernas: '#241a22',
    zapato: '#241a22',
    mono: '#241a22',
  },
);
extra(
  'gato',
  { piel: N[0], sombra: N[1], pelo: '#2a1a16', largo: 1, disfraz: 'gato' },
  {
    top: '#2b2530',
    manga: '#2b2530',
    largo: 1,
    piernas: '#2b2530',
    zapato: '#241a22',
  },
);
extra(
  'diablo',
  { piel: M[0], sombra: M[1], pelo: '#4a2c1e', disfraz: 'diablo' },
  {
    top: '#d8293f',
    manga: '#d8293f',
    largo: 0.42,
    piernas: '#3a3a4a',
    zapato: '#fbf5ea',
  },
);
extra(
  'calavera',
  { piel: M[0], sombra: M[1], pelo: '#1f1719', disfraz: 'calavera' },
  {
    top: '#26232b',
    manga: '#26232b',
    largo: 1,
    piernas: '#26232b',
    zapato: '#fbf5ea',
    rayas: '#e9e5dc',
  },
);
extra(
  'hada',
  { piel: M[0], sombra: M[1], pelo: '#e0b25c', largo: 1, disfraz: 'gato' },
  {
    top: '#f08bb0',
    manga: '#f08bb0',
    largo: 0.22,
    falda: '#f08bb0',
    falda2: '#cf6590',
    vuelo: 1.5,
    bajo: 110,
    piernas: null,
    zapato: '#fff',
  },
);
const TRAJE = {
  top: '#f2f0f5',
  saco: '#25222c',
  saco2: '#17151c',
  manga: '#25222c',
  largo: 1,
  piernas: '#25222c',
  zapato: '#141216',
  mono: '#17151c',
};
extra(
  'cadenero',
  { piel: N[0], sombra: N[1], pelo: '#2a1f1d', pelada: 1, disfraz: 'guardia' },
  TRAJE,
);
extra(
  'guardia2',
  { piel: M[0], sombra: M[1], pelo: '#1f1719', pelada: 1, disfraz: 'guardia' },
  TRAJE,
);
extra(
  'guardia3',
  {
    piel: '#a8704a',
    sombra: '#87563a',
    pelo: '#1a1413',
    pelada: 1,
    disfraz: 'guardia',
  },
  TRAJE,
);
