// Una calle de Puebla vista de frente: fachadas de colores que se van
// hacia el fondo, papel picado y una cúpula de talavera al final.

const PUNTO_DE_FUGA_X = 450;
const ORILLA_LEJANA = 40; // ancho de media calle allá al fondo
const ORILLA_CERCANA = 950; // de la orilla de la pantalla al centro
const ALTO_FACHADA_CERCA = [-200, 1500]; // [techo, piso] junto a la cámara
const ALTO_FACHADA_LEJOS = [700, 812]; // [techo, piso] al fondo

// [desde, hasta, color]: 0 es junto a la cámara y 1 es al fondo.
const FACHADAS = [
  [0, 0.38, '#f2b84b'],
  [0.38, 0.71, '#e06c5a'],
  [0.71, 1, '#6c9bd2'],
];

const COLORES_PAPEL = ['#e4455c', '#ffd27a', '#3fb0a8', '#a88bd0', '#ff8a2b'];

const mezclar = (cerca, lejos, avance) => cerca + (lejos - cerca) * avance;

/** Punto de la fachada izquierda: `avance` hacia el fondo, `altura` 0-1. */
const puntoIzquierdo = (avance, altura) => {
  const xCerca = PUNTO_DE_FUGA_X - ORILLA_CERCANA;
  const xLejos = PUNTO_DE_FUGA_X - ORILLA_LEJANA;
  const x = mezclar(xCerca, xLejos, avance);
  const techo = mezclar(ALTO_FACHADA_CERCA[0], ALTO_FACHADA_LEJOS[0], avance);
  const piso = mezclar(ALTO_FACHADA_CERCA[1], ALTO_FACHADA_LEJOS[1], avance);
  return [x, mezclar(techo, piso, altura)];
};

/** Lo mismo del lado derecho, como en un espejo. */
const puntoDerecho = (avance, altura) => {
  const [x, y] = puntoIzquierdo(avance, altura);
  return [2 * PUNTO_DE_FUGA_X - x, y];
};

const cuadro = (puntos, color, extra = '') =>
  `<path d="M${puntos
    .map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`)
    .join('L')}Z" fill="${color}" ${extra}/>`;

const dibujarFachada = (punto, [desde, hasta, color]) => {
  const pared = cuadro(
    [punto(desde, 0), punto(hasta, 0), punto(hasta, 1), punto(desde, 1)],
    color,
  );
  const mitad = (desde + hasta) / 2;
  const ventana = cuadro(
    [
      punto(mitad - 0.06, 0.25),
      punto(mitad + 0.06, 0.25),
      punto(mitad + 0.06, 0.55),
      punto(mitad - 0.06, 0.55),
    ],
    '#4a2c1e',
    'opacity=".75"',
  );
  const talavera = cuadro(
    [
      punto(desde, 0.62),
      punto(hasta, 0.62),
      punto(hasta, 0.7),
      punto(desde, 0.7),
    ],
    '#2a6fb0',
  );
  return pared + ventana + talavera;
};

const dibujarCupula = () => `<g transform="translate(${PUNTO_DE_FUGA_X} 690)">
<rect x="-16" y="-215" width="32" height="50" fill="#f4f1fa"/>
<path d="M-120 0Q-120 -170 0 -170Q120 -170 120 0Z" fill="#f2b84b"
stroke="#2c1a16" stroke-width="4"/>
<path d="M-60 -150Q-40 -60 -50 0M0 -170V0M60 -150Q40 -60 50 0" fill="none"
stroke="#2a6fb0" stroke-width="10"/>
<rect x="-130" y="0" width="260" height="40" fill="#f4f1fa"/></g>`;

const dibujarCielo = () => `<defs><linearGradient id="cieloPuebla" x1="0"
y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1"
stop-color="#ffe9c7"/></linearGradient></defs><rect x="-800" y="-600"
width="2500" height="1500" fill="url(#cieloPuebla)"/>`;

const dibujarCalle = () => {
  const banquetaIzquierda = cuadro(
    [
      puntoIzquierdo(0, 1),
      puntoIzquierdo(1, 1),
      [PUNTO_DE_FUGA_X - 25, 800],
      [-800, 1800],
    ],
    '#b9a98f',
  );
  const banquetaDerecha = cuadro(
    [
      puntoDerecho(0, 1),
      puntoDerecho(1, 1),
      [PUNTO_DE_FUGA_X + 25, 800],
      [1700, 1800],
    ],
    '#b9a98f',
  );
  return `<rect x="-800" y="800" width="2500" height="1000" fill="#5f5b68"/>
${banquetaIzquierda}${banquetaDerecha}<path d="M${PUNTO_DE_FUGA_X} 810
V1800" stroke="#f4f1fa" stroke-width="14" stroke-dasharray="40 50"/>`;
};

const dibujarPapelPicado = () => {
  let banderitas = '';
  for (let indice = 0; indice < 14; indice += 1) {
    const x = -250 + indice * 100;
    const color = COLORES_PAPEL[indice % COLORES_PAPEL.length];
    banderitas += `<path class="papel" d="M${x} 262H${x + 70}V330L${x + 52}
316 ${x + 35} 332 ${x + 18} 316 ${x} 330Z" fill="${color}"
style="animation-delay:${-indice * 0.3}s"/>`;
  }
  return `<path d="M-300 262Q450 300 1200 262" fill="none" stroke="#2c1a16"
stroke-width="4"/>${banderitas}`;
};

export const CALLE = `${dibujarCielo()}${dibujarCupula()}${dibujarCalle()}
${FACHADAS.map((fachada) => dibujarFachada(puntoIzquierdo, fachada)).join('')}
${FACHADAS.map((fachada) => dibujarFachada(puntoDerecho, fachada)).join('')}
${dibujarPapelPicado()}`;
