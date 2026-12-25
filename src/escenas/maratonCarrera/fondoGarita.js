// Película 3, escena 7: la fila de la garita, el cruce a pie, la Sentri, el
// otro lado y la calle de San Diego llena de carros. En los fondos con la
// Kicks, lo de atrás se asoma arriba de su techo (y = 635).
import { O } from '../../motor/dibujo.js';
import { cielo, letrero, piso } from '../comun/escenografia.js';
import { KICKS_ESTACIONADA, kicksDeFrente } from '../comun/kicks.js';

const MADRUGADA = cielo('cieloMadrugada', '#2b2d5c', '#f2a08a', 1100);
const AMANECER = cielo('cieloAmanecer', '#7d9fd6', '#ffd9b0', 700);

const ASFALTO = '#8d8a99';
const SUBIR_CASETAS = -340;

// Las casetas de la garita, con su techo largo y luces.
const CASETAS = `<rect x="-1000" y="560" width="3000" height="80"
fill="#c9cfdb" stroke="${O}" stroke-width="5"/>${[-600, -200, 200, 600, 1000]
  .map(
    (x) => `<rect x="${x}" y="640" width="160" height="300" fill="#f4ece0"
stroke="${O}" stroke-width="4"/><circle cx="${x + 80}" cy="690" r="18"
fill="#7de38a"/>`,
  )
  .join('')}`;

const CASETAS_ATRAS = `<g transform="translate(0 ${SUBIR_CASETAS})">${CASETAS}
</g><rect x="-2000" y="600" width="5000" height="1300" fill="${ASFALTO}"/>`;

/** Un carro cualquiera, de frente. (x, suelo) es el centro de las llantas. */
const carroChico = (x, suelo, escala, color) => `<g
transform="translate(${x} ${suelo}) scale(${escala})"><rect x="-150" y="-45"
width="62" height="45" rx="12" fill="#1d1b22"/><rect x="88" y="-45"
width="62" height="45" rx="12" fill="#1d1b22"/><path d="M-128 -165L-94 -272Q0
-290 94 -272L128 -165Z" fill="${color}" stroke="${O}" stroke-width="6"/><path
d="M-104 -172L-78 -252Q0 -264 78 -252L104 -172Z" fill="#39465f"/><rect
x="-165" y="-178" width="330" height="150" rx="36" fill="${color}"
stroke="${O}" stroke-width="6"/><ellipse cx="-112" cy="-118" rx="30" ry="18"
fill="#fff6d0" stroke="${O}" stroke-width="4"/><ellipse cx="112" cy="-118"
rx="30" ry="18" fill="#fff6d0" stroke="${O}" stroke-width="4"/><rect x="-55"
y="-128" width="110" height="26" rx="10" fill="#2b2d36"/></g>`;

const dibujarCarros = (carros) =>
  carros.map((carro) => carroChico(...carro)).join('');

// [x, suelo, escala, color], de atrás hacia adelante.
const CARROS_EN_LA_FILA = [
  [90, 660, 0.55, '#c4506f'],
  [330, 660, 0.55, '#e9e4ea'],
  [570, 660, 0.55, '#4f79b0'],
  [810, 660, 0.55, '#e8b84a'],
  [-90, 1000, 0.85, '#6b8f71'],
  [990, 1000, 0.85, '#8d8fa8'],
];

export const FONDO_FILA = kicksDeFrente(
  `${MADRUGADA}${CASETAS_ATRAS}${dibujarCarros(CARROS_EN_LA_FILA)}`,
);

export const FONDO_CRUCE_A_PIE = `${MADRUGADA}${CASETAS}${piso(
  940,
  ASFALTO,
)}<g id="gente"></g>`;

export const FONDO_SENTRI = kicksDeFrente(
  `${MADRUGADA}${CASETAS_ATRAS}${letrero(
    'letreroSentri',
    450,
    170,
    360,
    '#1f6b4a',
    '#ffffff',
  )}`,
);

// Quien espera en la banqueta va en `#banqueta`, delante del carro.
const BANQUETA = `<path d="M-2000 600H250L-20 2600H-2000Z" fill="#c9c5cf"
stroke="${O}" stroke-width="5"/><path d="M250 600L-20 2600" stroke="#f4f1fa"
stroke-width="16"/>`;

export const FONDO_OTRO_LADO = `${kicksDeFrente(
  `${AMANECER}${CASETAS_ATRAS}${BANQUETA}`,
)}<g id="banqueta"></g>`;

// [x, arriba, ancho, color]
const CASAS = [
  [-420, 150, 260, '#e9c9a6'],
  [-160, 40, 220, '#a9c4d6'],
  [60, 190, 200, '#f0dcc0'],
  [640, 170, 200, '#d9a99a'],
  [840, 60, 240, '#f0dcc0'],
  [1080, 160, 260, '#a9c4d6'],
];
const HORIZONTE = 420;

const dibujarCasa = ([x, arriba, ancho, color]) => {
  let ventanas = '';
  for (let y = arriba + 40; y < HORIZONTE - 60; y += 90) {
    for (const parte of [0.2, 0.62]) {
      ventanas += `<rect x="${x + ancho * parte}" y="${y}" width="42"
height="52" fill="#fff3cf" stroke="${O}" stroke-width="3"/>`;
    }
  }
  return `<rect x="${x}" y="${arriba}" width="${ancho}"
height="${HORIZONTE - arriba + 5}" fill="${color}" stroke="${O}"
stroke-width="4"/>${ventanas}`;
};

const CALLE = `<rect x="-2000" y="${HORIZONTE}" width="5000" height="1500"
fill="#c9c5cf"/><path d="M330 ${HORIZONTE}H570L1700 1900H-800Z"
fill="#77747f"/><path class="rayas" d="M450 ${HORIZONTE + 10}V1600"
stroke="#fff" stroke-width="12" stroke-dasharray="40 50"/>`;

// Los dos lados de la calle, llenos: no hay ni un lugar.
const ESTACIONADOS = [
  [285, 480, 0.24, '#e8b84a'],
  [615, 480, 0.24, '#4f79b0'],
  [215, 550, 0.36, '#4f79b0'],
  [685, 550, 0.36, '#c4506f'],
  [110, 660, 0.52, '#c4506f'],
  [790, 660, 0.52, '#e9e4ea'],
  [-30, 850, 0.8, '#6b8f71'],
  [930, 850, 0.8, '#e8b84a'],
];

export const FONDO_SIN_LUGAR = kicksDeFrente(
  `${AMANECER}${CASAS.map(dibujarCasa).join('')}${CALLE}${dibujarCarros(
    ESTACIONADOS,
  )}`,
);

// El estacionamiento de paga: dos filas de carros y la Kicks al frente.
const CARROS_ESTACIONADOS = [
  [-60, 860, 0.6, '#4f79b0'],
  [170, 860, 0.6, '#e8b84a'],
  [400, 860, 0.6, '#c4506f'],
  [630, 860, 0.6, '#6b8f71'],
  [860, 860, 0.6, '#8d8fa8'],
];

const CAJONES = `<path d="M-90 1370L-20 1000M160 1370L190 1000M740 1370L710
1000M990 1370L920 1000" stroke="#fff" stroke-width="12"/>`;

export const FONDO_ESTACIONAMIENTO = `${AMANECER}<g
transform="translate(0 280)">${CASAS.map(dibujarCasa).join('')}</g>${piso(
  700,
  '#77747f',
)}${dibujarCarros(CARROS_ESTACIONADOS)}${CAJONES}${letrero(
  'letreroEstacionamiento',
  450,
  400,
  560,
  '#1f5fa8',
  '#ffffff',
)}<g transform="translate(180 448) scale(0.6)">${KICKS_ESTACIONADA}</g><g
id="gente"></g>`;
