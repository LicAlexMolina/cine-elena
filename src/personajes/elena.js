import { oreja } from '../motor/cara.js';
import { L, O, forma } from '../motor/dibujo.js';

const TINTE =
  '<linearGradient id="tinte" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="372"><stop offset="0" stop-color="#3a241a"/><stop offset=".5" stop-color="#4b2d20"/><stop offset=".78" stop-color="#6e4129"/><stop offset="1" stop-color="#a06a3e"/></linearGradient>';
const CORONA = `${TINTE}<path d="M100 214C84 186 102 158 106 122 112 62 150 13 198 12 246 13 284 62 290 122 294 158 312 186 296 214 284 222 262 224 240 218L234 150H162L156 218C134 224 112 222 100 214Z" fill="url(#tinte)"/>${L('M98 208C86 182 102 158 106 122 112 62 150 13 198 12 246 13 284 62 290 122 294 158 310 182 298 208', O, 3.2)}${L('M190 22C154 28 128 66 122 118 119 140 112 156 108 172M206 22C242 28 268 66 274 118 277 140 284 156 288 172', '#7a4c31', 3.6)}${L('M180 22C146 34 122 70 114 116M216 22C250 34 274 70 282 116', '#2a1912', 2.6)}`;
const MECHON = `<path d="M114 136C94 164 84 190 90 214 95 234 73 246 71 270 69 292 88 300 84 322 81 344 94 360 120 364 111 354 113 345 123 346 138 347 146 334 148 316 150 298 167 286 169 262 171 240 159 226 162 204 164 186 162 166 158 140Z" fill="url(#tinte)"/>${L('M92 180C87 192 87 202 90 214 95 234 73 246 71 270 69 292 88 300 84 322 81 344 94 360 120 364 111 354 113 345 123 346 138 347 146 334 148 316 150 298 167 286 169 262 171 240 159 226 162 204 164 186 162 172 160 158', O, 3.2)}${L('M122 150C102 186 100 208 103 228 106 248 86 262 87 284 88 302 99 310 97 330 96 340 99 346 104 352', '#8d5a37', 4.4)}${L('M146 156C138 192 144 214 146 236 148 260 128 274 129 296 130 312 122 322 116 336', '#8d5a37', 4)}${L('M133 154C118 190 120 214 123 236 125 258 106 270 108 292 109 306 110 316 106 332', '#2f1c14', 3)}${L('M112 172C100 196 98 212 98 226M154 200C152 222 158 240 157 258 155 272 144 282 140 298', '#b87c4a', 2.6)}`;
const ONDA = [
  MECHON,
  `<g transform="translate(396 0) scale(-1 1)">${MECHON}</g>`,
];
const SOMBRERO = (c) =>
  `${forma('M-50 -46C-56 -96 -46 -126 -24 -124 -10 -122 -8 -113 0 -113 8 -113 10 -122 24 -124 46 -126 56 -96 50 -46Z', c)}<path d="M20 -122C44 -124 54 -94 49 -48H26C34 -76 32 -104 20 -122Z" fill="#1a0a14" opacity=".16"/>${forma('M-51 -62Q0 -50 51 -62L51 -44Q0 -32 -51 -44Z', '#5c3518', 3)}${forma('M-98 -70C-92 -40 -52 -46 0 -46 52 -46 92 -40 98 -70 100 -34 56 -24 0 -24 -56 -24 -100 -34 -98 -70Z', c)}${L('M-86 -46C-60 -32 60 -32 86 -46', '#6d3f20', 2.2)}`;
const ojoElena = (x, g) => {
  const m = x < 0 ? -1 : 1,
    id = `oe${m > 0 ? 1 : 0}`,
    alm = 'M-14.500 4C-10 -10 7 -15 16 -4 12 7.500 -6 10.500 -14.500 4Z';
  if (g.ojo < 0.5)
    return `<g transform="translate(${x} 0) scale(${m} 1)">${L('M-14 2Q1 11 15 -1M15 -1L20 -3M11 4L15 6.500', O, 3.4)}</g>`;
  const px = 1 + g.mira * 3.2 * m;
  return `<g transform="translate(${x} 0) scale(${m} 1)"><clipPath id="${id}"><path d="${alm}"/></clipPath><path d="${alm}" fill="#fff"/><g clip-path="url(#${id})"><circle cx="${px}" cy="-1.500" r="9.800" fill="#3b2117"/><circle cx="${px}" cy="1.500" r="7" fill="#6b3f28"/><circle cx="${px}" cy="-1.500" r="5" fill="#140907"/><circle cx="${px + 3 * m}" cy="-5" r="3.300" fill="#fff"/><circle cx="${px - 3.5 * m}" cy="3" r="1.600" fill="#fff" opacity=".85"/><path d="M-16 -2C-8 -13 8 -15 17 -4V-18H-16Z" fill="${O}" opacity=".18"/></g>
${L('M-14.500 4C-10 -10 7 -15 16 -4L21 -8', O, 3.6)}${L('M12 -8.500L16 -13M7 -11L9.500 -15.500', O, 2.2)}${L('M-9 7.300C-1 9.500 9 7 13.500 1.500', '#9a5f45', 1.6)}${L('M-9 -9.500C-2 -16.500 9 -17 16 -11', '#c98058', 1.8)}</g>`;
};

const bocaSonriente = (g) =>
  `<g transform="translate(0 7) scale(.88)"><path d="M-29 39C-15 41 -6 41 0 43.500 6 41 15 41 29 39C${24 - g.boca * 2} ${59 + g.boca * 5} 11 ${66 + g.boca * 6} 0 ${66 + g.boca * 6}C-11 ${66 + g.boca * 6} ${-24 + g.boca * 2} ${59 + g.boca * 5} -29 39Z" fill="#db6570"/>
<path d="M-24.500 43C-10 46.500 10 46.500 24.500 43C19 ${55 + g.boca * 5} 9 ${59 + g.boca * 6.5} 0 ${59 + g.boca * 6.5}C-9 ${59 + g.boca * 6.5} -19 ${55 + g.boca * 5} -24.500 43Z" fill="#8c2f3a"/>
<path d="M-24.500 43C-10 46.500 10 46.500 24.500 43C20 53.500 9 57.500 0 57.500C-9 57.500 -20 53.500 -24.500 43Z" fill="#fff"/>
${L(`M-6 ${63 + g.boca * 6}Q0 ${64.5 + g.boca * 6} 6 ${63 + g.boca * 6}`, '#f6a3a6', 2)}
${L('M-33 35Q-31 39 -29 40.500M33 35Q31 39 29 40.500', '#c98058', 2)}</g>`;
// Solo salen con el gesto `duda`: su cara de siempre no cambia.
const BOCA_DE_DUDA = `${forma('M-14 51C-8 46 -3 46 1 48 6 45 11 44 16 45 12 55 -6 59 -14 51Z', '#db6570', 0)}${L('M-16 52C-8 49 0 53 7 49 11 47 15 46 18 44', '#8c2f3a', 2.6)}`;
const CEJA_LEVANTADA = ' transform="translate(0 -7) rotate(-5 28 -20)"';

const cara = (
  g,
  k,
) => `<g transform="translate(198 101)"><g transform="scale(-1 1)">${oreja(-54, 23, 7, 12, 8, k)}</g><path d="M52 36a5.500 6.500 0 1 0 8 0" fill="none" stroke="${O}" stroke-width="6"/><path d="M52 36a5.500 6.500 0 1 0 8 0" fill="none" stroke="#efbd4e" stroke-width="3.500"/>
<path d="M0 -62C-30 -62 -50 -34 -52 4 -54 34 -45 58 -27 74 -11 88 11 88 27 74 45 58 54 34 52 4 50 -34 30 -62 0 -62Z" fill="${k.piel}"/>
<path d="M-52.500 14C-53 38 -44 59 -27 74 -11 88 11 88 27 74 44 59 53 38 52.500 14" fill="none" stroke="${O}" stroke-width="2.800" stroke-linecap="round"/>
<path d="M-40 54C-26 74 26 74 40 54 36 64 32 70 27 74 11 88 -11 88 -27 74 -32 70 -36 64 -40 54Z" fill="${k.sombra}" opacity=".35"/>
<g fill="#f2705f" opacity=".2"><ellipse cx="-35" cy="25" rx="14" ry="9"/><ellipse cx="35" cy="25" rx="14" ry="9"/></g>
<g transform="translate(0 1) scale(1.17)">${ojoElena(-21.8, g)}${ojoElena(21.8, g)}</g>
<g transform="translate(0 ${-2 - g.ceja * 5})" fill="#3a241b" stroke="#3a241b" stroke-width="1.800" stroke-linejoin="round"><path d="M-10 -20C-20 -25 -34 -27 -45 -14 -46 -12 -44 -12 -42 -13.500 -32 -20.500 -21 -19 -11 -14.500 -8 -14 -8 -18.500 -10 -20Z"/><path${g.duda ? CEJA_LEVANTADA : ''} d="M10 -20C20 -25 34 -27 45 -14 46 -12 44 -12 42 -13.500 32 -20.500 21 -19 11 -14.500 8 -14 8 -18.500 10 -20Z"/></g>
<ellipse cx="0" cy="21" rx="3.500" ry="2.200" fill="#fff" opacity=".28"/>${L('M-8 25C-9 30 -5 31.500 -3 29.500M8 25C9 30 5 31.500 3 29.500', '#c4714a', 2.3)}
${g.duda ? BOCA_DE_DUDA : bocaSonriente(g)}
<circle cx="4" cy="${67.6 + g.boca * 5.2}" r="1.350" fill="#3a241b"/><circle cx="21" cy="34" r="1.100" fill="#a5653f"/>
<path d="M0 -54C-18 -50 -36 -36 -45 -8 -49 6 -53 20 -51 38 -61 28 -64 8 -62 -10 -58 -44 -32 -68 0 -72Z" fill="#40271c"/><path d="M0 -54C18 -50 36 -36 45 -10 49 4 53 16 51 34 61 20 63 2 60 -14 58 -44 32 -68 0 -72Z" fill="#40271c"/>
${L('M-6 -58C-27 -50 -46 -32 -53 0M6 -58C27 -50 46 -32 53 0', '#7d4f33', 3)}${L('M-10 -63C-35 -52 -51 -31 -58 -2M10 -63C35 -52 51 -31 58 -2', '#a56d42', 2)}${g.ropa.sombrero ? SOMBRERO(g.ropa.sombrero) : ''}</g>`;

export const elena = {
  ropa: {
    'Chamarra café': {
      top: '#fbf0e2',
      saco: '#80492a',
      saco2: '#6b3a20',
      manga: '#80492a',
      largo: 1,
      piernas: '#3f679f',
      zapato: '#80492a',
    },
    Vaquerita: {
      top: '#fffaf0',
      manga: '#fffaf0',
      largo: 0.3,
      saco: '#8a522c',
      saco2: '#6d3f20',
      flecos: '#6d3f20',
      falda: '#4a74ab',
      falda2: '#33557f',
      vuelo: 1.16,
      bajo: 82,
      piernas: null,
      zapato: '#7a4522',
      botas: '#8a522c',
      panuelo: '#c3213a',
      sombrero: '#8f5a30',
    },
    'Vestido vino': {
      top: '#a3213f',
      manga: '#a3213f',
      largo: 0.22,
      falda: '#a3213f',
      falda2: '#861833',
      vuelo: 1.5,
      bajo: 235,
      piernas: null,
      zapato: '#d9a441',
    },
    'Suéter azul': {
      top: '#27345c',
      manga: '#27345c',
      largo: 1,
      cuello: '#27345c',
      piernas: '#efe3cf',
      zapato: '#fff8ec',
    },
    'Vestido turquesa': {
      top: '#3fb0a8',
      manga: null,
      largo: 0,
      falda: '#3fb0a8',
      falda2: '#2b8f8a',
      vuelo: 1.35,
      bajo: 150,
      flores: 1,
      piernas: null,
      zapato: '#c98a5a',
    },
    'Suéter oscuro': {
      top: '#2e2a3a',
      manga: '#2e2a3a',
      largo: 1,
      cuello: '#2e2a3a',
      piernas: '#1d1b22',
      zapato: '#18161b',
    },
    'Chamarra negra': {
      top: '#e9e4ea',
      saco: '#1f1d23',
      saco2: '#111014',
      manga: '#1f1d23',
      largo: 1,
      piernas: '#141216',
      zapato: '#1f1d23',
    },
    'Suéter gris': {
      top: '#9a9aa3',
      manga: '#9a9aa3',
      largo: 1,
      cuello: '#9a9aa3',
      falda: '#3a3a46',
      falda2: '#2b2b35',
      vuelo: 1.1,
      bajo: 70,
      piernas: null,
      zapato: '#c9a27a',
      botas: '#c9a27a',
    },
    'Suéter gris de noche': {
      top: '#a3a4ae',
      manga: '#a3a4ae',
      largo: 1,
      escote: 122,
      falda: '#26242c',
      falda2: '#3a3742',
      vuelo: 1.15,
      bajo: 95,
      piernas: null,
      zapato: '#1b1a1c',
    },
    // De dos piezas: el torso va del color de la piel.
    'Traje de baño naranja': {
      top: '#fdb07b',
      manga: null,
      largo: 0,
      piernas: null,
      banador: '#f58a2c',
      descalzo: 1,
      sinTela: 1,
      escote: 2,
    },
    'Vestido verde': {
      top: '#2f7a55',
      manga: null,
      largo: 0,
      falda: '#2f7a55',
      falda2: '#235f42',
      vuelo: 1.3,
      bajo: 300,
      piernas: null,
      zapato: '#e6c9a0',
    },
    'Pants azul': {
      top: '#3f6fb5',
      manga: '#3f6fb5',
      largo: 1,
      piernas: '#3f6fb5',
      zapato: '#fbf5ea',
    },
    'Blusa roja': {
      top: '#c3213a',
      manga: '#c3213a',
      largo: 0.3,
      falda: '#e3d3b4',
      falda2: '#cdb994',
      vuelo: 1.2,
      bajo: 240,
      piernas: null,
      zapato: '#c98a5a',
    },
    'Blusa de día': {
      top: '#f6e7c6',
      manga: '#f6e7c6',
      largo: 0.42,
      piernas: '#5b83b8',
      zapato: '#fff8ec',
    },
    'Bufanda amarilla': {
      top: '#1f1c24',
      manga: '#1f1c24',
      largo: 1,
      panuelo: '#f2c230',
      piernas: '#2b2c33',
      zapato: '#1f1d23',
    },
  },
  cuerpo: {
    piel: '#fdb07b',
    sombra: '#e8925f',
    hombro: 60,
    cintura: 47,
    cadera: 58,
    torso: 215,
    brazo: [98, 92],
    pierna: [176, 176],
    gb: 28,
    gp: 49,
    esc: 1,
  },
  cabeza: {
    cuello: 27,
    esc: 1.12,
    recta: 0,
    cx: 198,
    cy: 185,
    img: [],
    mechon: [
      [134, 150],
      [262, 150],
    ],
  },
  cara,
  coronilla: CORONA,
  mechones: ONDA,
};
