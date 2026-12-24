// Globos de diálogo.
import { texto } from '../textos.js';
import { O } from './dibujo.js';

const ANCHO_LETRA = 25;
const MARGEN = 56;
const AIRE_EN_LA_ORILLA = 24;
const BASE_DE_LA_PUNTA = 44; // de la orilla del globo a la punta
const SIN_LIMITES = [-Infinity, Infinity];

/**
 * Devuelve el centro del globo, recorrido lo necesario para que quepa
 * entre las orillas `limites` de la toma. La punta no se mueve.
 */
const centrarEnLaToma = (x, ancho, [izquierda, derecha]) => {
  const minimo = izquierda + AIRE_EN_LA_ORILLA + ancho / 2;
  const maximo = derecha - AIRE_EN_LA_ORILLA - ancho / 2;
  if (minimo > maximo) return (izquierda + derecha) / 2;
  return Math.min(maximo, Math.max(minimo, x));
};

const escapar = (cadena) =>
  cadena.replace(/[&<>"']/g, (letra) => `&#${letra.charCodeAt(0)};`);

const LETRA_GLOBO = `<text text-anchor="middle" font-size="42"
  font-weight="800" font-family="Nunito,system-ui,sans-serif" fill="${O}"`;

/** Globo de pensamiento: una nube con bolitas que bajan hacia (x, y). */
const dibujarNube = (x, y, dialogo, limites) => {
  const ancho = dialogo.length * ANCHO_LETRA + MARGEN + 30;
  const centro = centrarEnLaToma(x + 20, ancho, limites);
  return `<g class="globo">
<circle cx="${x}" cy="${y + 20}" r="9" fill="#fff" stroke="${O}"
  stroke-width="4"/>
<circle cx="${x + 10}" cy="${y - 10}" r="15" fill="#fff" stroke="${O}"
  stroke-width="4"/>
<ellipse cx="${centro}" cy="${y - 80}" rx="${ancho / 2}" ry="52" fill="#fff"
  stroke="${O}" stroke-width="5" stroke-dasharray="26 7"/>
${LETRA_GLOBO} x="${centro}" y="${y - 66}">${escapar(dialogo)}</text></g>`;
};

/**
 * Dibuja un globo cuya punta señala hacia (x, y). Con `forma` igual a
 * 'piensa' dibuja una nube de pensamiento.
 */
export const dibujarGlobo = ([x, y, clave, forma], limites = SIN_LIMITES) => {
  const dialogo = texto(clave).trim();
  if (!dialogo) return '';
  if (forma === 'piensa') return dibujarNube(x, y, dialogo, limites);
  const ancho = dialogo.length * ANCHO_LETRA + MARGEN;
  const centro = centrarEnLaToma(x, ancho, limites);
  // Si el globo se recorrió, la punta sale de su orilla y se inclina hacia
  // quien habla.
  const orilla = ancho / 2 - BASE_DE_LA_PUNTA;
  const base = Math.min(centro + orilla, Math.max(centro - orilla, x));
  return `<g class="globo">
<path d="M${base - 16} ${y - 6}L${x} ${y + 40}L${base + 18} ${y - 6}Z"
  fill="#fff" stroke="${O}" stroke-width="5"/>
<rect x="${centro - ancho / 2}" y="${y - 82}" width="${ancho}" height="80"
  rx="38" fill="#fff" stroke="${O}" stroke-width="5"/>
<path d="M${base - 13} ${y - 9}H${base + 15}" stroke="#fff"
  stroke-width="9"/>
<text x="${centro}" y="${y - 28}" text-anchor="middle" font-size="42"
  font-weight="800" font-family="Nunito,system-ui,sans-serif"
  fill="${O}">${escapar(dialogo)}</text></g>`;
};
