// Película 3: el centro de Tijuana de día, con el arco del reloj. La calle
// se va hacia el fondo y el arco se aleja con la clase `pasandoElArco`:
// así se siente que acaban de pasar por debajo.
import { O } from '../../motor/dibujo.js';
import { cielo, sol } from '../comun/escenografia.js';
import { kicksDeFrente } from '../comun/kicks.js';

// El punto donde se junta la calle. El de maraton.css debe ser el mismo.
const FONDO_CALLE = { x: 450, y: 860 };

/** Mueve un punto hacia el fondo de la calle: 0 aquí, 1 hasta el fondo. */
const alejar = (x, y, cuanto) => [
  x + (FONDO_CALLE.x - x) * cuanto,
  y + (FONDO_CALLE.y - y) * cuanto,
];

const cuadro = (x, [arriba, abajo], [cerca, lejos], color, linea = 4) => {
  const esquinas = [
    alejar(x, arriba, cerca),
    alejar(x, arriba, lejos),
    alejar(x, abajo, lejos),
    alejar(x, abajo, cerca),
  ];
  return `<path d="M${esquinas.map((punto) => punto.join(' ')).join('L')}Z"
fill="${color}" stroke="${O}" stroke-width="${linea}"/>`;
};

// [altura, color, toldo, desde, hasta]: los locales de cada lado.
const LOCALES_IZQUIERDA = [
  [-250, '#e8735a', '#ffd27a', 0, 0.36],
  [60, '#5fb3b0', '#fffaf0', 0.36, 0.58],
  [-120, '#f2b84b', '#c3213a', 0.58, 0.73],
  [120, '#b58ad0', '#fffaf0', 0.73, 0.83],
];
const LOCALES_DERECHA = [
  [-60, '#6c9bd2', '#fffaf0', 0, 0.36],
  [-330, '#f4ddb8', '#3f8f5a', 0.36, 0.58],
  [20, '#e86f8f', '#ffd27a', 0.58, 0.73],
  [-60, '#7fbf8a', '#fffaf0', 0.73, 0.83],
];

const ventanasDelLocal = (x, arriba, desde, hasta) => {
  const largo = hasta - desde;
  let dibujo = '';
  for (let alto = arriba + 90; alto < 640; alto += 210) {
    for (const parte of [0.16, 0.58]) {
      const cerca = desde + largo * parte;
      const lejos = cerca + largo * 0.26;
      dibujo += cuadro(x, [alto, alto + 110], [cerca, lejos], '#bfe3f2', 3);
    }
  }
  return dibujo;
};

const dibujarLocal = (x, [arriba, color, toldo, desde, hasta]) => {
  const largo = hasta - desde;
  const vitrina = [desde + largo * 0.12, hasta - largo * 0.12];
  return `${cuadro(x, [arriba, 1500], [desde, hasta], color)}${ventanasDelLocal(
    x,
    arriba,
    desde,
    hasta,
  )}${cuadro(x, [900, 1400], vitrina, '#3a4a6b', 3)}${cuadro(
    x,
    [800, 920],
    vitrina,
    toldo,
    3,
  )}`;
};

const LOCALES = [
  ...LOCALES_IZQUIERDA.map((local) => dibujarLocal(-560, local)),
  ...LOCALES_DERECHA.map((local) => dibujarLocal(1460, local)),
].join('');

const CALLE = `<rect x="-2000" y="${FONDO_CALLE.y}" width="5000" height="1400"
fill="#cfc6b8"/><path d="M430 ${FONDO_CALLE.y}H470L1500 1900H-600Z"
fill="#5a5c69"/><path class="rayas" d="M450 870V1900" stroke="#ffd27a"
stroke-width="14" stroke-dasharray="40 50"/>`;

const RELOJ = `<circle cx="450" cy="290" r="92" fill="#c9cfdb" stroke="${O}"
stroke-width="6"/><circle cx="450" cy="290" r="72" fill="#fffaf0"
stroke="${O}" stroke-width="5"/><path d="M450 230V244M450 336V350M390 290H404
M496 290H510" stroke="${O}" stroke-width="8" stroke-linecap="round"/><path
d="M450 290V246M450 290L484 308" stroke="${O}" stroke-width="9"
stroke-linecap="round"/><circle cx="450" cy="290" r="8" fill="#c3213a"/>`;

// El arco plateado, con sus cables que sostienen el reloj.
const ARCO = `<g id="arcoReloj"><path d="M450 -92L450 200M330 -40L400 214
M570 -40L500 214M222 110L370 246M678 110L530 246M142 330L360 300M758 330L540
300" stroke="#8f97ab" stroke-width="5"/><path d="M40 900Q90 -110 450 -110T860
900" fill="none" stroke="${O}" stroke-width="54"/><path d="M40 900Q90 -110
450 -110T860 900" fill="none" stroke="#dfe4ec" stroke-width="44"/><path
d="M52 900Q102 -96 450 -96T848 900" fill="none" stroke="#a9b1c2"
stroke-width="12"/>${RELOJ}</g>`;

export const FONDO_CENTRO = kicksDeFrente(
  `${cielo(
    'cieloCentro',
    '#6fc3ef',
    '#dff3fb',
    900,
  )}${sol(760, -120, 70)}${CALLE}${LOCALES}${ARCO}`,
);
