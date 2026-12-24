// La pantalla del videojuego de los castores. Cada parte se ve con una
// clase del escenario: `jugando`, `perdiste`, `historia` y `respuesta`.
import { O } from '../../motor/dibujo.js';
import { LETRA_CENTRADA } from '../comun/escenografia.js';
import { castor } from './castores.js';

const X = 1180;
const Y = 340;
const ANCHO = 620;
const ALTO = 940;
const SUELO = 620;

const MARCO = `<rect width="${ANCHO}" height="${ALTO}" rx="50"
fill="#1b1a1c" stroke="${O}" stroke-width="6"/><rect x="20" y="20"
width="${ANCHO - 40}" height="${ALTO - 40}" rx="34" fill="#bfe8f7"/>
<rect x="20" y="${SUELO}" width="${ANCHO - 40}" height="${ALTO - SUELO - 20}"
fill="#7fcf9a"/><path d="M20 ${SUELO}H${ANCHO - 20}" stroke="${O}"
stroke-width="4"/>`;

const TITULO = `<text id="juegoTitulo" x="${ANCHO / 2}" y="110"
font-size="56" fill="#5a321c" ${LETRA_CENTRADA}></text><text id="juegoModo"
x="${ANCHO / 2}" y="160" font-size="30" fill="#2f6fb5" ${LETRA_CENTRADA}></text>`;

// El tronco que se acerca y el castor que lo brinca.
const PARTIDA = `<g class="parteJugando"><g class="tronco"><rect x="460"
y="${SUELO - 60}" width="50" height="60" rx="10" fill="#8a5a33"
stroke="${O}" stroke-width="4"/></g><g class="brinco">${castor(
  160,
  SUELO,
)}</g></g>`;

const PERDISTE = `<g class="partePerdiste">${castor(240, SUELO)}<g
transform="translate(300 ${SUELO - 60}) rotate(90)"><rect width="50"
height="60" rx="10" fill="#8a5a33" stroke="${O}" stroke-width="4"/></g>
<text id="juegoPerdiste" x="${ANCHO / 2}" y="330" font-size="62"
fill="#e4455c" ${LETRA_CENTRADA}></text><text id="juegoIntento" x="${ANCHO / 2}"
y="390" font-size="34" fill="#2c1a16" ${LETRA_CENTRADA}></text></g>`;

const CORAZON = `<path d="M0 26C-44 -10 -26 -44 0 -20 26 -44 44 -10 0 26Z"
fill="#ff5f8f" stroke="${O}" stroke-width="4"/>`;

const boton = (x, id) => `<rect x="${x - 90}" y="800" width="180" height="80"
rx="40" fill="#ff5f8f" stroke="${O}" stroke-width="4"/><text id="${id}"
x="${x}" y="855" font-size="40" fill="#fff" ${LETRA_CENTRADA}></text>`;

// La mini historia: los dos castores, la pregunta y dos botones de "Sí".
const HISTORIA = `<g class="parteHistoria">${castor(190, SUELO, {
  esAlex: true,
})}${castor(430, SUELO, { esElena: true })}<g
transform="translate(310 330)">${CORAZON}</g><text id="juegoPregunta"
x="${ANCHO / 2}" y="260" font-size="40" fill="#2c1a16" ${LETRA_CENTRADA}></text>
${boton(190, 'juegoSi1')}${boton(430, 'juegoSi2')}</g>`;

export const JUEGO = `<g id="juego" transform="translate(${X} ${Y})">${MARCO}
${TITULO}${PARTIDA}${PERDISTE}${HISTORIA}</g>`;

/** El centro de la pantalla, para apuntar la cámara. */
export const CENTRO_JUEGO = { x: X + ANCHO / 2, abajo: Y + ALTO + 60 };
