// Película 4: el centro de Puebla, una cervecería con el Mundial en la tele
// y la esquinita de un café. Pisan en y = 1540; en la mesa, en y = 1590.
import { O } from '../../motor/dibujo.js';
import { CALLE } from '../carro/calle.js';
import {
  celularDeMano,
  cielo,
  foquitos,
  mesa,
  piso,
  vaso,
  ventana,
} from '../comun/escenografia.js';

const ARRIBA_MESA = 1235;

export const FONDO_CENTRO = `${cielo(
  'cieloPuebla',
  '#7fc8f0',
  '#dff3fb',
  900,
)}${CALLE}${piso(1300, '#b8a48a')}<g id="gente"></g>`;

// Una tele con un partido genérico: cancha, jugadores y la pelota.
const TELE = `<rect x="230" y="420" width="440" height="270" rx="16"
fill="#1d1b22" stroke="${O}" stroke-width="5"/><rect x="250" y="440"
width="400" height="230" fill="#3f9a4a"/><path d="M450 440V670" stroke="#fff"
stroke-width="4"/><circle cx="450" cy="555" r="40" fill="none"
stroke="#fff" stroke-width="4"/><circle class="pelota" cx="420" cy="590"
r="10" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="330"
cy="520" r="12" fill="#e4455c"/><circle cx="560" cy="600" r="12"
fill="#2f6fb5"/>`;

// La degustación: una tablita con cuatro vasitos mini, cada uno de otra
// cerveza. (x, base) es el centro de la tablita.
const COLORES_CERVEZA = ['#f2c14e', '#e8a33d', '#b5651d', '#4a2814'];
const ESCALA_VASITO = 0.55;
const ENTRE_VASITOS = 34;

const vasito = (x, base, color) => `<g transform="translate(${x} ${base})
scale(${ESCALA_VASITO})">${vaso(0, 0, color)}</g>`;

const degustacion = (x, base) => `<rect x="${x - 80}" y="${base - 10}"
width="160" height="14" rx="6" fill="#7a4f2c" stroke="${O}"
stroke-width="3"/>${COLORES_CERVEZA.map((color, indice) =>
  vasito(x + (indice - 1.5) * ENTRE_VASITOS, base - 10, color),
).join('')}`;

// El vasito que Elena levanta para probar; la escena lo pone en su mano.
const VASITO_ELENA = `<g id="vasitoElena" style="display:none">${vasito(
  0,
  0,
  COLORES_CERVEZA[1],
)}</g>`;

export const FONDO_CERVECERIA = `<rect x="-2000" y="-1000" width="5000"
height="2400" fill="#7a4f2c"/><rect x="-2000" y="760" width="5000"
height="440" fill="#5a3a24"/>${foquitos(-300, 1200, 300, 40)}${TELE}
${piso(1200, '#3a2a20')}<g id="gente"></g>${mesa(
  470,
  ARRIBA_MESA,
  560,
  '#a06a3f',
)}${degustacion(360, ARRIBA_MESA)}${degustacion(
  580,
  ARRIBA_MESA,
)}${VASITO_ELENA}`;

// La esquinita del café: dos paredes, un cuadro, una planta y la mesita.
const ESQUINA = `<path d="M-2000 -1000H450V1200H-2000Z" fill="#e8d5b5"/>
<path d="M450 -1000H3000V1200H450Z" fill="#d9c09a"/><path d="M450 -1000
V1200" stroke="#b89a70" stroke-width="6"/>`;

const PLANTA = `<rect x="820" y="1060" width="110" height="140" rx="10"
fill="#c3613a" stroke="${O}" stroke-width="4"/>${[-50, 0, 50]
  .map(
    (dx) => `<ellipse cx="${875 + dx}" cy="980" rx="40" ry="90"
fill="#4f8f4a" stroke="${O}" stroke-width="3"
transform="rotate(${dx / 2} ${875 + dx} 1060)"/>`,
  )
  .join('')}`;

export const FONDO_CAFE_PUEBLA = `${ESQUINA}${ventana(
  -150,
  420,
  380,
  360,
  '#bfe3f2',
)}<rect x="560" y="440" width="220" height="170"
fill="#fffaf0" stroke="${O}" stroke-width="6"/><circle cx="670" cy="525"
r="40" fill="#e86f45"/>${PLANTA}${piso(1200, '#8a6a52')}<g
id="gente"></g>${mesa(450, ARRIBA_MESA, 600, '#6b4426')}${vaso(
  330,
  ARRIBA_MESA,
  '#6b3a20',
)}${vaso(570, ARRIBA_MESA, '#6b3a20')}${celularDeMano('celularSelfie')}<rect
id="flash" x="-2000" y="-1000" width="5000" height="3000" fill="#fff"
opacity="0"/>`;
