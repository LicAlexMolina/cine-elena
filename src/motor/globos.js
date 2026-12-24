// Dibuja los globos de diálogo. Dónde van lo decide acomodo.js.
import { texto } from '../textos.js';
import { O } from './dibujo.js';

const ANCHO_LETRA = 25;
const MARGEN = 56;
const MARGEN_NUBE = 86;
const ALTO_GLOBO = 80;
const ALTO_NUBE = 104;
const BASE_DE_LA_PUNTA = 44; // de la orilla del globo a la punta
const AIRE_DE_LA_PUNTA = 10; // entre la punta y la cabeza

const escapar = (cadena) =>
  cadena.replace(/[&<>"']/g, (letra) => `&#${letra.charCodeAt(0)};`);

const escribir = (dialogo, centro, y) => `<text x="${centro}" y="${y}"
text-anchor="middle" font-size="42" font-weight="800"
font-family="Nunito,system-ui,sans-serif" fill="${O}">${escapar(
  dialogo,
)}</text>`;

/** Lo que mide un globo según su texto. */
export const medirGlobo = (clave, forma) => {
  const dialogo = texto(clave).trim();
  const piensa = forma === 'piensa';
  const margen = piensa ? MARGEN_NUBE : MARGEN;
  return {
    dialogo,
    piensa,
    ancho: dialogo.length * ANCHO_LETRA + margen,
    alto: piensa ? ALTO_NUBE : ALTO_GLOBO,
  };
};

/** Globo de pensamiento: una nube con bolitas que bajan a la cabeza. */
const dibujarNube = ({ x, arriba, centro, abajo, ancho, dialogo }) => {
  const punta = arriba - AIRE_DE_LA_PUNTA;
  const medio = centro - ancho / 2 + BASE_DE_LA_PUNTA;
  const inicio = Math.min(centro + ancho / 2 - BASE_DE_LA_PUNTA, x);
  const nubeX = Math.max(medio, inicio);
  return `<g class="globo"><circle cx="${x}" cy="${punta - 6}" r="8"
fill="#fff" stroke="${O}" stroke-width="4"/><circle
cx="${(x + nubeX) / 2 + 5}" cy="${(punta + abajo) / 2 - 4}" r="13" fill="#fff"
stroke="${O}" stroke-width="4"/><ellipse cx="${centro}"
cy="${abajo - ALTO_NUBE / 2}" rx="${ancho / 2}" ry="${ALTO_NUBE / 2}"
fill="#fff" stroke="${O}" stroke-width="5" stroke-dasharray="26 7"/>
${escribir(dialogo, centro, abajo - ALTO_NUBE / 2 + 14)}</g>`;
};

const dibujarHablado = ({ x, arriba, centro, abajo, ancho, dialogo }) => {
  // Si el globo se recorrió, la punta sale de su orilla y se inclina hacia
  // quien habla.
  const orilla = ancho / 2 - BASE_DE_LA_PUNTA;
  const base = Math.min(centro + orilla, Math.max(centro - orilla, x));
  return `<g class="globo"><path d="M${base - 16} ${abajo - 4}L${x} ${
    arriba - AIRE_DE_LA_PUNTA
  }L${base + 18} ${abajo - 4}Z" fill="#fff" stroke="${O}" stroke-width="5"/>
<rect x="${centro - ancho / 2}" y="${abajo - ALTO_GLOBO}" width="${ancho}"
height="${ALTO_GLOBO}" rx="38" fill="#fff" stroke="${O}" stroke-width="5"/>
<path d="M${base - 13} ${abajo - 7}H${base + 15}" stroke="#fff"
stroke-width="9"/>${escribir(dialogo, centro, abajo - 26)}</g>`;
};

/** Dibuja un globo ya acomodado; con `piensa`, una nube. */
export const dibujarGlobo = (globo) =>
  globo.piensa ? dibujarNube(globo) : dibujarHablado(globo);
