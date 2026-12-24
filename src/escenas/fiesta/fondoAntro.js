// Película 1, escena 4: el antro por dentro, después de la última pasarela.
// Piso de la pista: y = 1520. La bola disco está arriba, en x = 800.
import { O } from '../../motor/dibujo.js';

const CENTRO_BOLA = [800, 240];
const RADIO_BOLA = 90;
const COLORES_LUZ = ['#ff5fa2', '#7de3ff', '#ffd27a', '#a88bd0'];
const LADO_LOSETA = 150;

// [inclinación de cada haz que sale de la bola]
const HACES = [-60, -35, -12, 12, 35, 60];

const dibujarParedes = () => `<rect x="-800" y="-600" width="3200"
height="2000" fill="#1a0f2e"/>
${[200, 520, 1080, 1400]
  .map(
    (x, indice) => `<rect x="${x - 110}" y="560" width="220" height="640"
rx="30" fill="none" stroke="${COLORES_LUZ[indice % COLORES_LUZ.length]}"
stroke-width="8" opacity=".7"/>`,
  )
  .join('')}`;

const dibujarCabinaDj = () => `<rect x="610" y="1060" width="380" height="200"
rx="16" fill="#2b1d45" stroke="${O}" stroke-width="5"/><rect x="640" y="1090"
width="320" height="24" rx="10" fill="#7de3ff" class="destello"/>
<circle cx="720" cy="1170" r="40" fill="#141022"/><circle cx="880" cy="1170"
r="40" fill="#141022"/>`;

const dibujarPista = () => {
  let losetas = '';
  for (let fila = 0; fila < 4; fila += 1) {
    for (let columna = -4; columna < 13; columna += 1) {
      const color = COLORES_LUZ[(fila + columna + 8) % COLORES_LUZ.length];
      losetas += `<rect class="loseta" x="${columna * LADO_LOSETA}"
y="${1300 + fila * LADO_LOSETA}" width="${LADO_LOSETA - 8}"
height="${LADO_LOSETA - 8}" fill="${color}"
style="animation-delay:${-(fila * 3 + columna) * 0.25}s"/>`;
    }
  }
  return `<rect x="-800" y="1290" width="3200" height="800" fill="#120a20"/>
${losetas}`;
};

const dibujarHaces = () => {
  const [x, y] = CENTRO_BOLA;
  const haces = HACES.map(
    (inclinacion, indice) => `<path transform="rotate(${inclinacion} ${x}
${y})" d="M${x - 14} ${y}H${x + 14}L${x + 90} ${y + 1400}H${x - 90}Z"
fill="${COLORES_LUZ[indice % COLORES_LUZ.length]}" opacity=".18"/>`,
  ).join('');
  return `<g class="haces">${haces}</g>`;
};

const dibujarBola = () => {
  const [x, y] = CENTRO_BOLA;
  return `<path d="M${x} -600V${y - RADIO_BOLA}" stroke="#55506a"
stroke-width="6"/><circle cx="${x}" cy="${y}" r="${RADIO_BOLA}"
fill="#c9c6d6" stroke="${O}" stroke-width="5"/><path d="M${x - 88} ${y - 30}
H${x + 88}M${x - 88} ${y + 30}H${x + 88}M${x - 30} ${y - 85}V${y + 85}
M${x + 30} ${y - 85}V${y + 85}" stroke="#8d899e" stroke-width="5"/>
<circle class="destello" cx="${x - 40}" cy="${y - 40}" r="14" fill="#fff"/>`;
};

export const FONDO_ANTRO = `${dibujarParedes()}${dibujarHaces()}
${dibujarCabinaDj()}${dibujarPista()}${dibujarBola()}<g id="gente"></g>`;
