// Película 3, escena 13: el restaurante de La Jolla, en una terraza alta
// tipo rooftop. Desde el barandal de vidrio se ven, allá abajo, los techos,
// las palmeras y la playa. Lo usa también el final. En las mesas pisan en
// y = 1590.
import { O } from '../../motor/dibujo.js';
import {
  camaraDeMano,
  cielo,
  foquitos,
  mesaRestaurante,
  sol,
  vaso,
} from '../comun/escenografia.js';
import { MEDALLA } from '../maratonCarrera/objetos.js';

const ARRIBA_MESA = 1235;
const HORIZONTE = 800;
const ORILLA_TERRAZA = 1210;
const ARRIBA_BARANDAL = 1050;

// La mesa de los viejitos está más atrás: más chica y más arriba, igual
// que ellos en guion.js.
const ESCALA_VIEJITOS = 0.66;
const ARRIBA_MESA_VIEJITOS = 1286;

// La mesa de la familia queda del otro lado, enfrente de los viejitos.
const MESA_FAMILIA = { x: -60, arriba: 1255, ancho: 590, escala: 0.74 };

const repetir = (desde, hasta, paso, dibujar) => {
  let dibujo = '';
  for (let x = desde; x <= hasta; x += paso) dibujo += dibujar(x);
  return dibujo;
};

const MAR = `<rect x="-2000" y="${HORIZONTE}" width="5000" height="420"
fill="#2f8fc0"/><rect x="-2000" y="${HORIZONTE}" width="5000" height="60"
fill="#5aa9cf"/><path d="M850 822H950M815 868H985M845 912H955M800 960H1000"
stroke="#ffe7b8" stroke-width="9" stroke-linecap="round"/><g class="olas"><path d="M-2000 850H3000M-2000 900H3000
M-2000 960H3000" stroke="#bfe8f7" stroke-width="4"
stroke-dasharray="46 90"/></g>`;

// La costa vista desde arriba: el cerro, la playa y la espuma.
const COSTA = `<path d="M-2000 ${HORIZONTE}V760Q-900 700 -420 770L-250
${HORIZONTE}Z" fill="#8f8a78"/><path d="M-2000 1040Q-300 960 250 1020T1100
1010T3000 980V1230H-2000Z" fill="#fff"/><path d="M-2000 1052Q-300 974 250
1034T1100 1024T3000 994V1230H-2000Z" fill="#f0dcae"/>`;

const techo = (x, y, color) => `<path d="M${x} ${y}L${x + 26} ${y - 26}H${
  x + 104
}L${x + 130} ${y}Z" fill="${color}" stroke="${O}" stroke-width="3"/><rect
x="${x + 8}" y="${y}" width="114" height="60" fill="#fbf4e6" stroke="${O}"
stroke-width="3"/><path d="M${x + 28} ${y + 16}h22v18h-22zM${x + 78}
${y + 16}h22v18h-22z" fill="#9fd3f0"/>`;

const palmerita = (x, y) => `<path d="M${x} ${y + 80}Q${x - 5} ${y + 40} ${x}
${y}" stroke="#8a6a4a" stroke-width="7" fill="none"/><path d="M${x} ${y}q-26
-22 -42 4M${x} ${y}q-12 -34 -32 -26M${x} ${y}q26 -22 42 4M${x} ${y}q12 -34
32 -26M${x} ${y}v-28" stroke="#3f7a45" stroke-width="9" fill="none"
stroke-linecap="round"/>`;

// Todo chiquito, para que se note que están en alto.
const PUEBLO = `${repetir(
  -1100,
  1900,
  430,
  (x) =>
    `${techo(x, 1120, '#c3613a')}${palmerita(x + 175, 1070)}${techo(
      x + 215,
      1140,
      '#8f97ab',
    )}${palmerita(x + 385, 1085)}`,
)}`;

const PISO_DE_MADERA = `<rect x="-2000" y="${ORILLA_TERRAZA}" width="5000"
height="1200" fill="#c79a6b"/>${repetir(
  -3000,
  4000,
  190,
  (x) => `<path d="M${450 + (x - 450) * 0.55} ${ORILLA_TERRAZA}L${x} 2000"
stroke="#a67a4e" stroke-width="5"/>`,
)}<rect x="-2000" y="${ORILLA_TERRAZA - 8}" width="5000" height="26"
fill="#f4ece0" stroke="${O}" stroke-width="4"/>`;

const BARANDAL = `<rect x="-2000" y="${ARRIBA_BARANDAL}" width="5000"
height="${ORILLA_TERRAZA - ARRIBA_BARANDAL}" fill="#dff3fb"
opacity=".32"/>${repetir(
  -1240,
  2200,
  270,
  (x) => `<path d="M${x + 60} ${ARRIBA_BARANDAL + 20}L${x + 20}
${ORILLA_TERRAZA - 20}M${x + 96} ${ARRIBA_BARANDAL + 20}L${x + 56}
${ORILLA_TERRAZA - 20}" stroke="#fff" stroke-width="6" opacity=".45"/><rect
x="${x - 6}" y="${ARRIBA_BARANDAL}" width="12"
height="${ORILLA_TERRAZA - ARRIBA_BARANDAL}" fill="#4a4d57"/>`,
)}<rect x="-2000" y="${ARRIBA_BARANDAL - 6}" width="5000" height="12"
fill="#4a4d57"/>`;

// La pérgola de vigas negras; las de arriba se van hacia el fondo.
const PERGOLA = `${repetir(
  -900,
  2100,
  150,
  (x) => `<path d="M${450 + (x - 450) * 2.5} -480L${x} 210" stroke="#3a3d48"
stroke-width="16"/>`,
)}<rect x="-2000" y="200" width="5000" height="34" fill="#2b2d36"
stroke="${O}" stroke-width="4"/>${[-420, 1580]
  .map(
    (x) => `<rect x="${x}" y="234" width="34"
height="${ORILLA_TERRAZA - 234}" fill="#2b2d36" stroke="${O}"
stroke-width="4"/>`,
  )
  .join('')}`;

// Lámparas redondas que cuelgan de la pérgola.
const LAMPARAS = [-190, 110, 850]
  .map(
    (x) => `<path d="M${x} 234V420" stroke="#2b2d36" stroke-width="4"/><circle
cx="${x}" cy="462" r="92" fill="#ffe9a3" opacity=".22"/><circle cx="${x}"
cy="462" r="44" fill="#fff3c4" stroke="${O}" stroke-width="4"/><path
d="M${x - 40} 446H${x + 40}M${x - 43} 466H${x + 43}M${x - 36} 486H${x + 36}"
stroke="#d9b36a" stroke-width="4"/>`,
  )
  .join('');

const jardinera = (x) => `<path d="M${x + 24} 1150q-18 -70 -44 -80M${x + 52}
1150q-8 -90 -20 -108M${x + 80} 1150q0 -96 4 -118M${x + 108} 1150q10 -84 30
-100M${x + 134} 1150q18 -60 46 -70" stroke="#4f8f4a" stroke-width="18"
fill="none" stroke-linecap="round"/><path d="M${x} 1146H${x + 160}L${x + 148}
1262H${x + 12}Z" fill="#3a3d48" stroke="${O}" stroke-width="4"/>`;

const silla = (x, arriba, escala) => `<g transform="translate(${x} ${arriba})
scale(${escala})"><rect x="-98" y="0" width="196" height="190" rx="46"
fill="#d9b98a" stroke="${O}" stroke-width="5"/><path d="M-60 14V180M-20 6V180
M20 6V180M60 14V180" stroke="#b08d5c" stroke-width="7"/></g>`;

const SILLAS = `${silla(340, 1140, 1)}${silla(600, 1140, 1)}${silla(
  -205,
  1180,
  0.86,
)}${silla(88, 1180, 0.86)}`;

const PASTEL = `<g id="pastel"><rect x="550" y="${ARRIBA_MESA - 80}"
width="120" height="80" rx="10" fill="#fbd3df" stroke="${O}"
stroke-width="4"/><path d="M610 ${ARRIBA_MESA - 80}V${ARRIBA_MESA - 120}"
stroke="#ffd27a" stroke-width="6"/><circle cx="610"
cy="${ARRIBA_MESA - 126}" r="8" fill="#ff8a2b"/></g>`;

const MESAS = `${mesaRestaurante(
  MESA_FAMILIA.x,
  MESA_FAMILIA.arriba,
  MESA_FAMILIA.ancho,
  '#fbf8f2',
  MESA_FAMILIA.escala,
)}${mesaRestaurante(470, ARRIBA_MESA, 560, '#fbf8f2')}${vaso(
  400,
  ARRIBA_MESA,
  '#e86f45',
)}${vaso(540, ARRIBA_MESA, '#e86f45')}${mesaRestaurante(
  1170,
  ARRIBA_MESA_VIEJITOS,
  480,
  '#fbf8f2',
  ESCALA_VIEJITOS,
)}`;

const VISTA = `${cielo('cieloRestaurante', '#ffb980', '#ffe7b8', 900)}${sol(
  900,
  690,
  100,
)}${MAR}${COSTA}${PUEBLO}`;

const TERRAZA = `${PISO_DE_MADERA}${BARANDAL}${PERGOLA}${LAMPARAS}${foquitos(
  -420,
  1490,
  250,
  50,
)}${jardinera(-380)}${jardinera(850)}${jardinera(1640)}${SILLAS}`;

export const FONDO_RESTAURANTE = `${VISTA}${TERRAZA}<g
id="gente"></g>${MESAS}${MEDALLA}${PASTEL}${camaraDeMano('camaraElena')}`;
