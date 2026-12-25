// Película 2, escena 9: el balconcito del Airbnb, de noche, con el asador
// a la izquierda y un silloncito.
import { O } from '../../motor/dibujo.js';
import {
  arbol,
  cielo,
  estrellas,
  foquitos,
  luna,
  piso,
} from '../comun/escenografia.js';

const BARANDAL = `<rect x="-2000" y="1000" width="5000" height="20"
fill="#6b4a32"/>${Array.from({ length: 40 }, (_, indice) => {
  const x = -1000 + indice * 80;
  return `<rect x="${x}" y="1020" width="14" height="160" fill="#6b4a32"/>`;
}).join('')}`;

const ASADOR = `<rect x="-160" y="1040" width="220" height="130" rx="20"
fill="#2b2b33" stroke="${O}" stroke-width="5"/><path d="M-140 1180L-160
1440M40 1180L60 1440" stroke="#2b2b33" stroke-width="12"/>`;

// El silloncito va detrás de ellos: se sientan encima, con las piernas al
// frente. Pisan en y = 1640.
const RESPALDO = `<rect x="140" y="1110" width="680" height="330" rx="50"
fill="#5e7d8c" stroke="${O}" stroke-width="5"/>`;

const SILLON = `<rect x="160" y="1470" width="640" height="150" rx="24"
fill="#5e7d8c" stroke="${O}" stroke-width="5"/><rect x="160" y="1385"
width="640" height="105" rx="34" fill="#7d9dad" stroke="${O}"
stroke-width="5"/><path d="M480 1392V1484" stroke="${O}" stroke-width="4"/><rect x="110" y="1260"
width="110" height="410" rx="40" fill="#5e7d8c" stroke="${O}"
stroke-width="5"/><rect x="740" y="1260" width="110" height="410" rx="40"
fill="#5e7d8c" stroke="${O}" stroke-width="5"/>`;

export const FONDO_BALCON = `${cielo(
  'cieloBalcon',
  '#0f1433',
  '#2b2d5c',
  1180,
)}${estrellas(30, -200, 900)}${luna(1100, 250)}
${arbol(-500, 1000, 0.8, '#24331f')}${arbol(1400, 1000, 0.9, '#24331f')}
${piso(1180, '#9a7b5f')}${BARANDAL}${foquitos(-400, 1400, 420, 50)}
${ASADOR}${RESPALDO}${SILLON}<g id="gente"></g>`;
