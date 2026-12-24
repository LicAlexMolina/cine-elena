// Película 3, escenas 7 a 11: la garita de madrugada, el cafecito del
// cartel, la carrera, la meta y el pastito. Todos pisan en y = 1540,
// menos el café, donde la mesa les tapa las piernas (y = 1590).
import { O } from '../../motor/dibujo.js';
import { carroDeFrente } from '../comun/carroDeFrente.js';
import {
  arbol,
  cielo,
  letrero,
  mesa,
  piso,
  sol,
} from '../comun/escenografia.js';
import { CARTEL, MEDALLA } from './objetos.js';

const ARRIBA_MESA = 1235;

const MADRUGADA = cielo('cieloMadrugada', '#2b2d5c', '#f2a08a', 1100);

// Las casetas de la garita, con su techo largo y luces.
const CASETAS = `<rect x="-1000" y="560" width="3000" height="80"
fill="#c9cfdb" stroke="${O}" stroke-width="5"/>${[-600, -200, 200, 600, 1000]
  .map(
    (x) => `<rect x="${x}" y="640" width="160" height="300" fill="#f4ece0"
stroke="${O}" stroke-width="4"/><circle cx="${x + 80}" cy="690" r="18"
fill="#7de38a"/>`,
  )
  .join('')}`;

export const FONDO_GARITA = `${MADRUGADA}${CASETAS}${piso(
  940,
  '#8d8a99',
)}<g id="gente"></g>`;

export const FONDO_GARITA_CARRO = carroDeFrente(
  `${MADRUGADA}${CASETAS}<rect x="-2000" y="940" width="5000" height="900"
fill="#8d8a99"/>`,
  { color: '#e9e6ef', linea: '#b9b6c3' },
);

// El café: la mesa tapa las piernas y el cartel está sobre la mesa.
export const FONDO_CAFE = `<rect x="-2000" y="-1000" width="5000"
height="2400" fill="#f2e2c9"/><rect x="-300" y="380" width="1500"
height="500" fill="#ffd7a8" stroke="${O}" stroke-width="5"/>
${sol(900, 600, 80)}${piso(1200, '#b58a62')}<g id="gente"></g>
${mesa(450, ARRIBA_MESA, 620, '#7a4f2c')}<g
transform="translate(610 1120) scale(0.8)">${CARTEL}</g>`;

const GENTE_DE_LADO = [-700, -500, 1300, 1500]
  .map(
    (x) => `<circle cx="${x}" cy="1060" r="40" fill="#c98a5e"/><rect
x="${x - 50}" y="1100" width="100" height="160" rx="30" fill="#6c9bd2"/>`,
  )
  .join('');

// La calle de la carrera, con vallas a los lados.
export const FONDO_CARRERA = `${cielo(
  'cieloCarrera',
  '#7fc8f0',
  '#dff3fb',
  1100,
)}${sol(1200, 200)}${arbol(-400, 1100, 0.8)}${arbol(
  1300,
  1100,
  0.8,
)}${GENTE_DE_LADO}${piso(1100, '#7d7a88')}<path d="M-2000 1300H3000"
stroke="#fff" stroke-width="12" stroke-dasharray="80 60"/><g
id="gente"></g><rect x="-2000" y="1560" width="5000" height="30"
fill="#e4455c"/>${CARTEL.replace('id="cartel"', 'id="cartelCarrera"')
  .replace('id="cartel1"', 'id="cartelCarrera1"')
  .replace('id="cartel2"', 'id="cartelCarrera2"')}`;

const ARCO_META = `<path d="M100 1540V560H800V1540" fill="none"
stroke="#e4455c" stroke-width="60"/>${letrero(
  'letreroMeta',
  450,
  640,
  600,
  '#e4455c',
  '#fffaf0',
)}`;

export const FONDO_META = `${cielo(
  'cieloMeta',
  '#7fc8f0',
  '#dff3fb',
  1100,
)}${GENTE_DE_LADO}${piso(1100, '#7d7a88')}<g id="gente"></g>
${ARCO_META}`;

export const FONDO_PASTO = `${cielo(
  'cieloPasto',
  '#7fc8f0',
  '#dff3fb',
  1100,
)}${sol(200, 250)}${arbol(-300, 1100, 0.9)}${arbol(
  1250,
  1100,
  0.9,
)}${piso(1100, '#7fbf5a')}<g id="gente"></g>${MEDALLA}`;
