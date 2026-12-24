import { oreja } from '../motor/cara.js';
import { L, O } from '../motor/dibujo.js';

const PELO_K = `<linearGradient id="rubio" gradientUnits="userSpaceOnUse" x1="0" y1="-95" x2="0" y2="250"><stop offset="0" stop-color="#7d5a38"/><stop offset=".3" stop-color="#a67c4d"/><stop offset=".65" stop-color="#c79d66"/><stop offset="1" stop-color="#dcb981"/></linearGradient>`;
const ATRAS_K = `${PELO_K}<path d="M-46 -50C-74 -8 -64 36 -80 74 -98 104 -80 136 -94 166 -108 194 -92 228 -70 246 -76 228 -66 222 -56 236 -44 256 -22 258 -8 246 10 260 34 258 46 240 58 252 74 248 78 236 100 218 104 192 92 166 80 136 98 104 82 74 64 36 74 -8 46 -50Z" fill="url(#rubio)" stroke="${O}" stroke-width="3.200" stroke-linejoin="round"/>${L('M-60 20C-66 60 -86 84 -78 112 -70 138 -84 160 -84 190M62 20C66 60 86 84 78 112 70 138 84 160 84 188M-58 96C-66 120 -62 146 -68 172M60 96C68 120 62 146 68 172', '#ecd3a0', 3.6)}${L('M-54 40C-58 74 -76 96 -70 124 -64 148 -74 172 -74 204M56 40C58 74 76 96 70 124 64 148 74 172 72 204', '#7d5a38', 2.8)}`;
const FRENTE_K = `<path d="M-34 -80C-26 -104 30 -108 40 -82Z" fill="#8f6a42" stroke="${O}" stroke-width="3"/><path d="M-55 14C-68 -36 -46 -92 4 -94 52 -94 70 -38 56 14L51 4C53 -20 42 -46 15 -57 -14 -53 -44 -36 -50 4Z" fill="url(#rubio)"/>${L('M-55 14C-68 -36 -46 -92 4 -94 52 -94 70 -38 56 14', O, 3.2)}${L('M15 -57C14 -70 11 -82 6 -91', '#e9c79a', 2.2)}${L('M8 -62C-22 -64 -48 -44 -55 -12M4 -74C-26 -76 -50 -54 -58 -22M22 -60C42 -54 54 -34 57 -10', '#5f4228', 2.6)}${L('M6 -68C-24 -70 -48 -50 -56 -18M2 -82C-24 -82 -44 -66 -52 -46M22 -70C42 -64 56 -44 60 -22', '#e6c78e', 3.4)}`;
// Trenza de corona con perlitas: rodea la cabeza de oreja a oreja y el
// pelo cae suelto. Solo sale con la ropa que lleve `trenza`.
const MECHONES_DE_TRENZA = 15;
const TRENZA_DE_PRINCESA = Array.from(
  { length: MECHONES_DE_TRENZA },
  (_, i) => {
    const angulo = Math.PI * (0.04 + (0.92 * i) / (MECHONES_DE_TRENZA - 1));
    const x = (2 - Math.cos(angulo) * 58).toFixed(1);
    const y = (-10 - Math.sin(angulo) * 76).toFixed(1);
    const giro = (angulo * 180) / Math.PI - 90 + (i % 2 ? 32 : -32);
    const color = i % 2 ? '#c79d66' : '#b0854f';
    const perla =
      i % 2
        ? `<circle cx="${x}" cy="${y}" r="3.6" fill="#fffaf0" stroke="#b9a37c" stroke-width="1.2"/>`
        : '';
    return `<ellipse cx="${x}" cy="${y}" rx="12" ry="7.5" transform="rotate(${giro.toFixed(1)} ${x} ${y})" fill="${color}" stroke="${O}" stroke-width="2.4"/>${perla}`;
  },
).join('');
const ojoKatia = (x, g) => {
  const m = x < 0 ? -1 : 1,
    id = `ok${m > 0 ? 1 : 0}`,
    alm = 'M-13 3C-8 -10 8 -12 14 -1 10 7.500 -6 9 -13 3Z';
  if (g.ojo < 0.5)
    return `<g transform="translate(${x} 0) scale(${m} 1)">${L('M-13 1Q1 9 14 -1M14 -1L18 -4', O, 3.2)}</g>`;
  const px = 0.5 + g.mira * 3.2 * m;
  return `<g transform="translate(${x} 0) scale(${m} 1)"><clipPath id="${id}"><path d="${alm}"/></clipPath><path d="${alm}" fill="#fff"/><g clip-path="url(#${id})"><circle cx="${px}" cy="-1" r="8.800" fill="#3b2117"/><circle cx="${px}" cy="1.500" r="6.200" fill="#754a2e"/><circle cx="${px}" cy="-1" r="4.500" fill="#140907"/><circle cx="${px + 2.8 * m}" cy="-4.200" r="2.900" fill="#fff"/><circle cx="${px - 3 * m}" cy="3" r="1.400" fill="#fff" opacity=".8"/></g>${L('M-13 3C-8 -10 8 -12 14 -1L18.500 -4.500', O, 3.3)}${L('M-8 6.800C0 8.500 8 6 12 2', '#a5664b', 1.4)}${L('M-8 -9C-1 -14.500 8 -15 14 -9', '#cf8762', 1.7)}</g>`;
};

const cara = (
  g,
  k,
) => `${[-1, 1].map((l) => `<g transform="scale(${-l} 1)">${oreja(-54, 14, 8, 14, 6, k)}</g>${L(`M${l * 52} 29a5 7.500 0 1 0 ${l * 7} 0`, O, 5.6)}${L(`M${l * 52} 29a5 7.500 0 1 0 ${l * 7} 0`, '#efbd4e', 3)}`).join('')}
<path d="M6 -66C-26 -66 -50 -34 -51 4 -52 32 -42 56 -24 72 -10 85 12 86 25 72 43 56 53 32 52 4 50 -34 34 -66 6 -66Z" fill="${k.piel}"/>${L('M-51 8C-52 34 -42 56 -24 72 -10 85 12 86 25 72 43 56 53 34 52 8', O, 2.8)}
<path d="M-38 56C-24 72 24 72 38 56 34 64 30 68 25 72 12 86 -10 85 -24 72 -30 67 -35 62 -38 56Z" fill="${k.sombra}" opacity=".32"/>
<g fill="#f0695c" opacity=".2"><ellipse cx="-33" cy="24" rx="13" ry="8"/><ellipse cx="34" cy="24" rx="13" ry="8"/></g>
<g transform="scale(1.1)">${ojoKatia(-22.5, g)}${ojoKatia(22.5, g)}</g>
<g transform="translate(0 ${-1 - g.ceja * 5})" fill="#5a3d29"><path d="M-10 -18C-20 -24 -32 -25 -43 -14 -32 -19.500 -20 -18 -10 -13Z"/><path d="M10 -18C20 -24 32 -25 43 -14 32 -19.500 20 -18 10 -13Z"/></g>
<ellipse cx="1" cy="21" rx="3" ry="2" fill="#fff" opacity=".35"/>${L('M-7 26C-7 30 -3 31 0 29.500 3 31 7 30 7 26', '#c9734f', 2.3)}
${
  g.boca < 0.12
    ? `<path d="M-15 45C-7 43 -3 43 0 45 3 43 7 43 15 45 9 57 -9 57 -15 45Z" fill="#d9716c"/>${L('M-20 42C-12 49 12 49 20 42', '#8a3a36', 2.4)}`
    : `<path d="M-23 40C-11 42 -5 42 0 44 5 42 11 42 23 40 18 ${57 + g.boca * 5} 8 ${61 + g.boca * 6} 0 ${61 + g.boca * 6} -8 ${61 + g.boca * 6} -18 ${57 + g.boca * 5} -23 40Z" fill="#d9716c"/><path d="M-19 44C-8 47 8 47 19 44 14 ${52 + g.boca * 5} 7 ${55 + g.boca * 6} 0 ${55 + g.boca * 6} -7 ${55 + g.boca * 6} -14 ${52 + g.boca * 5} -19 44Z" fill="#8c2f3a"/><path d="M-19 44C-8 47 8 47 19 44 15 52 7 54.500 0 54.500 -7 54.500 -15 52 -19 44Z" fill="#fff"/>`
}
${FRENTE_K}${g.ropa.trenza ? TRENZA_DE_PRINCESA : ''}`;

export const katia = {
  ropa: {
    Antro: {
      top: '#322e36',
      manga: '#322e36',
      largo: 0.42,
      piernas: '#45444f',
      zapato: '#242126',
    },
    Pasarela: {
      top: '#322e36',
      manga: '#322e36',
      largo: 1,
      piernas: '#322e36',
      zapato: '#242126',
      metro: 1,
    },
    'Blusa rosa': {
      top: '#f2b3bd',
      manga: '#f2b3bd',
      largo: 1,
      piernas: '#5b83b8',
      zapato: '#fff8ec',
    },
    'Vestido lila': {
      top: '#a88bd0',
      manga: '#a88bd0',
      largo: 0.22,
      falda: '#a88bd0',
      falda2: '#8266ad',
      vuelo: 1.4,
      bajo: 165,
      piernas: null,
      zapato: '#efe0c4',
    },
    'Vestido de gala': {
      top: '#fbf8f2',
      manga: null,
      largo: 0,
      pegado: true,
      bajo: 338,
      brillos: ['#c9b88f', '#b4b9c8', '#e0cf9f'],
      pasoCorto: 0.1,
      trenza: true,
      piernas: null,
      zapato: '#e4dccb',
    },
    'Vestido blanco': {
      top: '#fbf8f2',
      manga: '#fbf8f2',
      largo: 0.22,
      falda: '#fbf8f2',
      falda2: '#ddd5c6',
      vuelo: 1.6,
      bajo: 250,
      piernas: null,
      zapato: '#efe0c4',
    },
  },
  cuerpo: {
    piel: '#f8b28b',
    sombra: '#e2936d',
    hombro: 58,
    cintura: 45,
    cadera: 57,
    torso: 214,
    brazo: [98, 92],
    pierna: [177, 177],
    gb: 27,
    gp: 48,
    esc: 1,
  },
  cabeza: {
    cuello: 27,
    esc: 1.1,
    recta: 0,
    cx: 0,
    cy: 82,
    img: [],
    mechon: [],
  },
  cara,
  peloDetras: ATRAS_K,
};
