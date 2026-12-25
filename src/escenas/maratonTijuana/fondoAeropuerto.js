// Película 3, escena 2: afuera de llegadas del aeropuerto de Tijuana, de
// noche. Alex no se baja: se para en la rampita con su Kicks y ahí recoge
// a Elena. Quien espera en la banqueta va en `#banqueta`, delante del
// carro. El segundo fondo es el camino, ya con los dos adentro.
import { O } from '../../motor/dibujo.js';
import { cielo, estrellas, letrero } from '../comun/escenografia.js';
import { kicksDeFrente } from '../comun/kicks.js';

const ANCHO_VENTANAL = 170;

const VENTANALES = [-520, -330, -140, 50, 240]
  .map(
    (x) => `<rect x="${x}" y="640" width="${ANCHO_VENTANAL}" height="400"
fill="#ffe9b0" stroke="${O}" stroke-width="4"/><path
d="M${x + ANCHO_VENTANAL / 2} 640V1040" stroke="#c9a96a"
stroke-width="5"/>`,
  )
  .join('');

const TERMINAL = `<rect x="-1200" y="520" width="1660" height="560"
fill="#cfd4e0" stroke="${O}" stroke-width="5"/>${VENTANALES}<rect
x="-1200" y="470" width="1740" height="80" fill="#8f97ab" stroke="${O}"
stroke-width="5"/>${letrero(
  'letreroLlegadas',
  210,
  420,
  460,
  '#1f5fa8',
  '#ffffff',
)}`;

// La rampita: baja desde arriba a la derecha y llega a la calle de
// llegadas, donde está parado el carro.
const RAMPA = `<path d="M720 620V1080M900 560V1080M1080 500V1080"
stroke="#565a6b" stroke-width="44"/><path d="M430 690L1500 340V430L430
780Z" fill="#7d8193" stroke="${O}" stroke-width="5"/><path d="M430 650
L1500 300" stroke="#c9cfdb" stroke-width="12"/><path d="M520 624V664M640
585V625M760 545V585M880 506V546M1000 467V507M1120 428V468" stroke="#c9cfdb"
stroke-width="9"/><path d="M-2000 1080H3000V2600H-2000Z" fill="#4a4c5a"/>
<path d="M450 1090L380 1700M620 1090L1000 1700" stroke="#ffd27a"
stroke-width="12" stroke-dasharray="50 40"/>`;

const BANQUETA = `<path d="M-2000 1080H250L-20 2600H-2000Z" fill="#a9adba"
stroke="${O}" stroke-width="5"/><path d="M250 1080L-20 2600"
stroke="#f2c230" stroke-width="18"/>`;

const FAROL = `<path d="M830 560V130H760" fill="none" stroke="#2b2d36"
stroke-width="14"/><ellipse cx="745" cy="138" rx="42" ry="14"
fill="#ffe9a3"/><path d="M710 146L640 600H850L780 146Z" fill="#ffe9a3"
opacity=".1"/>`;

const NOCHE = (id) =>
  `${cielo(id, '#0f1433', '#33366b', 1100)}${estrellas(26, -500, 420)}`;

const MALETA = `<g id="maleta"><path d="M128 1400V1300H182V1400" fill="none"
stroke="#2b2d36" stroke-width="9"/><rect x="100" y="1390" width="110"
height="180" rx="18" fill="#e86f8f" stroke="${O}" stroke-width="5"/><path
d="M130 1405V1555M155 1405V1555M180 1405V1555" stroke="#c4506f"
stroke-width="6"/><circle cx="122" cy="1580" r="11" fill="#1d1b22"/><circle
cx="188" cy="1580" r="11" fill="#1d1b22"/></g>`;

export const FONDO_LLEGADAS = `${kicksDeFrente(
  `${NOCHE('cieloLlegadas')}${FAROL}${RAMPA}${BANQUETA}${TERMINAL}`,
)}<g id="banqueta"></g>${MALETA}`;

const EDIFICIOS = [
  [-420, 300],
  [-230, 420],
  [-40, 340],
  [150, 250],
  [600, 280],
  [780, 400],
  [970, 320],
  [1150, 440],
];

const ventanitas = (x, alto) => {
  let dibujo = '';
  for (let y = 900 - alto + 30; y < 860; y += 60) {
    for (const dx of [28, 78, 128]) {
      const prendida = (dx + y + x) % 4 !== 0;
      dibujo += `<rect x="${x + dx}" y="${y}" width="24" height="30"
fill="${prendida ? '#ffe9a3' : '#3b3f68'}"/>`;
    }
  }
  return dibujo;
};

const CIUDAD = EDIFICIOS.map(
  ([x, alto]) => `<rect x="${x}" y="${900 - alto}" width="180"
height="${alto}" fill="#262a52" stroke="${O}"
stroke-width="4"/>${ventanitas(x, alto)}`,
).join('');

const AVENIDA = `<rect x="-2000" y="900" width="5000" height="900"
fill="#2b2d3a"/><path d="M-400 1600L400 900H500L1300 1600Z"
fill="#4a4c5a"/><path class="rayas" d="M450 910V1600" stroke="#ffd27a"
stroke-width="14" stroke-dasharray="40 50"/>`;

export const FONDO_EN_LA_KICKS = kicksDeFrente(
  `${NOCHE('cieloAvenida')}${CIUDAD}${AVENIDA}`,
);
