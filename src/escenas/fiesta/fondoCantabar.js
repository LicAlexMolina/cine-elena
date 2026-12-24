// Película 1, escena 4: el cantabar. La mesa de los cuatro va a la
// izquierda y el escenario de la cantante a la derecha.
// Los de la mesa pisan en y = 1590; la mesa tapa todo abajo de y = 1250,
// así parecen sentados. La cantante pisa en y = 1320, sobre el escenario.
import { O } from '../../motor/dibujo.js';

const MESA = { izquierda: 340, derecha: 930, arriba: 1235, cubierta: 1250 };

// [x] de cada tarro de cerveza y de cada plato de botana.
const TARROS = [420, 560, 700, 840];
const PLATOS = [495, 770];

const dibujarSalon = () => `<rect x="-800" y="-600" width="3200"
height="1900" fill="#3a1f2b"/><path d="M-800 300H2400" stroke="#4d2a38"
stroke-width="30"/>
${[-200, 150, 500, 850]
  .map(
    (x) => `<circle class="destello" cx="${x}" cy="420" r="18"
fill="#ffd27a"/>`,
  )
  .join('')}
<rect x="-800" y="1300" width="3200" height="800" fill="#2a1520"/>`;

const dibujarEscenario = () => `<path d="M1300 -200L1180 1320H1420Z"
fill="#fff6d8" opacity=".18" class="reflector"/>
<rect x="1060" y="480" width="520" height="840" fill="#8c1d36"/>
<path d="M1060 480V1320M1130 480V1320M1200 480V1320M1440 480V1320
M1510 480V1320" stroke="#6d132a" stroke-width="16"/>
<rect x="1040" y="450" width="560" height="60" rx="10" fill="#ffd27a"
stroke="${O}" stroke-width="5"/>
<rect x="1020" y="1310" width="600" height="40" fill="#5a3a2a"
stroke="${O}" stroke-width="5"/><rect x="1020" y="1350" width="600"
height="90" fill="#43291e" stroke="${O}" stroke-width="5"/>`;

// El micrófono va encima de la cantante, en su pedestal.
const MICROFONO = `<path d="M1210 1310V1040" stroke="#1d1b22"
stroke-width="8"/><rect x="1196" y="1010" width="28" height="44" rx="14"
fill="#55506a" stroke="${O}" stroke-width="3"/>`;

const dibujarTarro = (x) => `<rect x="${x - 22}" y="${MESA.arriba - 70}"
width="44" height="74" rx="6" fill="#f2b233" stroke="${O}"
stroke-width="4"/><path d="M${x + 22} ${MESA.arriba - 54}q22 4 20 22
-2 18 -20 18" fill="none" stroke="${O}" stroke-width="5"/>
<ellipse cx="${x}" cy="${MESA.arriba - 70}" rx="26" ry="12" fill="#fffaf0"
stroke="${O}" stroke-width="3"/>`;

const dibujarPlato = (x) => `<ellipse cx="${x}" cy="${MESA.arriba - 4}"
rx="62" ry="16" fill="#f4f1fa" stroke="${O}" stroke-width="4"/>
<path d="M${x - 36} ${MESA.arriba - 12}l14 -28M${x - 12} ${MESA.arriba - 10}
l6 -34M${x + 12} ${MESA.arriba - 10}l-4 -30M${x + 34} ${MESA.arriba - 12}
l-12 -26" stroke="#e6a52e" stroke-width="10" stroke-linecap="round"/>`;

const dibujarMesa = () => {
  const ancho = MESA.derecha - MESA.izquierda;
  return `<rect x="${MESA.izquierda - 20}" y="${MESA.arriba}"
width="${ancho + 40}" height="${MESA.cubierta - MESA.arriba + 10}" rx="6"
fill="#8a522c" stroke="${O}" stroke-width="5"/>
<rect x="${MESA.izquierda}" y="${MESA.cubierta}" width="${ancho}"
height="380" fill="#6d3f20" stroke="${O}" stroke-width="5"/>
${TARROS.map(dibujarTarro).join('')}${PLATOS.map(dibujarPlato).join('')}`;
};

export const FONDO_CANTABAR = `${dibujarSalon()}${dibujarEscenario()}
<g id="gente"></g>${MICROFONO}${dibujarMesa()}`;
