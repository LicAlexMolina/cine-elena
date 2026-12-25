// Película 2, escena 8: la terracería entre árboles, vista de lado. Los dos
// carros avanzan hacia la derecha: Elena adelante y Alex atrás, siguiéndola.
// Los árboles pasan con la clase `rodando` y el carro de ella brinca con
// `rebotando`.
import { GOLF_ROJO } from '../bodaCamino/fondo.js';
import { CARRO_DE_ELENA } from '../bodaEspera/fondo.js';
import { LARGO_DE_CARRO, carroDeLado } from '../comun/carroDeLado.js';
import { arbol, cielo, estrellas, luna } from '../comun/escenografia.js';

export const SUELO = 1400;
export const X_CARRO_ALEX = -140;
const ENTRE_CARROS = 90;
export const X_CARRO_ELENA = X_CARRO_ALEX + LARGO_DE_CARRO + ENTRE_CARROS;

const ORILLA_DEL_CAMINO = 1290;
// Lo que se repite mide lo mismo que avanza la animación en boda.css.
const TRAMO = 600;

const repetir = (dibujarTramo) => {
  let dibujo = '';
  for (let x = -1800; x <= 3000; x += TRAMO) dibujo += dibujarTramo(x);
  return dibujo;
};

const ARBOLES_LEJOS = repetir(
  (x) =>
    `${arbol(x, 1120, 0.7, '#1f3a2c')}${arbol(x + 300, 1120, 0.85, '#1f3a2c')}`,
);

const ARBOLES_CERCA = repetir((x) => arbol(x + 130, 1285, 1.25, '#2f5a3a'));

const HOYOS = repetir(
  (x) => `<ellipse cx="${x + 80}" cy="1425" rx="70" ry="13"/><ellipse
cx="${x + 390}" cy="1470" rx="95" ry="17"/><ellipse cx="${x + 560}"
cy="1350" rx="45" ry="9"/>`,
);

// Los faros de Alex alumbran el carro de ella: se ve que la sigue.
const LUZ = `<path d="M${X_CARRO_ELENA - ENTRE_CARROS - 4} 1258
L${X_CARRO_ELENA + 10} 1225V1395L${X_CARRO_ELENA - ENTRE_CARROS - 4} 1275Z"
fill="#fff6d0" opacity=".4"/>`;

export const FONDO = `${cielo('cieloTerraceria', '#0f1433', '#2b2d5c', 1120)}
${estrellas(24, -500, 600)}${luna(700, 260)}<rect x="-2000" y="1110"
width="5000" height="300" fill="#1c2f22"/><g class="arbolesLejos">
${ARBOLES_LEJOS}</g><rect x="-2000" y="1240" width="5000" height="60"
fill="#24402b"/><g class="arbolesCerca">${ARBOLES_CERCA}</g><rect
x="-2000" y="${ORILLA_DEL_CAMINO}" width="5000" height="1200"
fill="#8a6a4a"/><g class="hoyos" fill="#6b523b">${HOYOS}</g><rect
x="-2000" y="1540" width="5000" height="900" fill="#24402b"/><g
id="gente"></g>${LUZ}${carroDeLado(
  'carroDeElena',
  X_CARRO_ELENA,
  SUELO,
  CARRO_DE_ELENA,
)}${carroDeLado('carroDeAlex', X_CARRO_ALEX, SUELO, GOLF_ROJO)}`;
