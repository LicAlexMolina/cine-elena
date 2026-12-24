// Película 1, escena 6: unas escaleras eléctricas vistas de frente, de
// bajada hacia la cámara. Elena y Alex van en el mismo escalón: y = 1500.
import { O } from '../../motor/dibujo.js';
import { foquitos } from '../comun/escenografia.js';

const ESCALERA = 'M330 420H570L840 1700H60Z';
const ALTO_ESCALON = 70;

const dibujarEscalones = () => {
  let escalones = '';
  for (let y = 380; y < 1760; y += ALTO_ESCALON) {
    escalones += `<path d="M-200 ${y}H1100" stroke="#8d8a99"
stroke-width="8"/>`;
  }
  return escalones;
};

const PARED = `<rect x="-2000" y="-1000" width="5000" height="3200"
fill="#2b2140"/><rect x="-2000" y="300" width="5000" height="120"
fill="#3d2f57"/>${foquitos(-600, 1500, 140, 40)}`;

const ESCALONES = `<clipPath id="recorteEscalera"><path d="${ESCALERA}"/>
</clipPath><path d="${ESCALERA}" fill="#b7b3c4"/><g
clip-path="url(#recorteEscalera)"><g class="escalones">${dibujarEscalones()}
</g></g>`;

// Los pasamanos van encima de la gente, a los lados.
const PASAMANOS = `<path d="M330 420L60 1700" stroke="#1d1b22"
stroke-width="46" stroke-linecap="round"/><path d="M570 420L840 1700"
stroke="#1d1b22" stroke-width="46" stroke-linecap="round"/><path
d="M330 420L60 1700M570 420L840 1700" stroke="${O}" stroke-width="4"
opacity=".5"/>`;

export const FONDO = `${PARED}${ESCALONES}<g id="gente"></g>${PASAMANOS}`;
