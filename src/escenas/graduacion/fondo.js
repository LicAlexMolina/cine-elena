// Película 1, escena 4: la graduación de Katia en la Anáhuac.
// El público va sentado a la izquierda (pisan en y = 1590 y la fila de
// asientos les tapa las piernas). El escenario está a la derecha, arriba
// de y = 1330, y la pantalla gigante en la pared.
import { O } from '../../motor/dibujo.js';

const PANTALLA = { izquierda: 350, arriba: 250, ancho: 600, alto: 450 };
const ESCENARIO = { izquierda: 1080, derecha: 1800, arriba: 1330 };
const ASIENTOS = { izquierda: -800, derecha: 1050, arriba: 1260 };
const ANCHO_ASIENTO = 150;

const dibujarSalon = () => `<rect x="-900" y="-600" width="3200"
height="1950" fill="#1d1a2e"/>
${[-500, -100, 300, 700, 1100, 1500]
  .map(
    (x) => `<circle class="destello" cx="${x}" cy="-120" r="20"
fill="#fff6d8"/>`,
  )
  .join('')}
<rect x="-900" y="1340" width="3200" height="700" fill="#151223"/>`;

const dibujarPantalla = () => {
  const { izquierda, arriba, ancho, alto } = PANTALLA;
  return `<defs><clipPath id="recortePantalla"><rect x="${izquierda}"
y="${arriba}" width="${ancho}" height="${alto}"/></clipPath></defs>
<rect x="${izquierda - 22}" y="${arriba - 22}" width="${ancho + 44}"
height="${alto + 44}" rx="14" fill="#0d0b16" stroke="${O}"
stroke-width="5"/><rect x="${izquierda}" y="${arriba}" width="${ancho}"
height="${alto}" fill="#2a3a6b"/>
<g clip-path="url(#recortePantalla)"><g id="enPantalla"></g></g>
<rect x="${izquierda}" y="${arriba}" width="${ancho}" height="${alto}"
fill="#cfe2ff" opacity=".08"/>`;
};

const dibujarEscenario = () => {
  const { izquierda, derecha, arriba } = ESCENARIO;
  let focos = '';
  for (let x = izquierda + 40; x < derecha; x += 90) {
    focos += `<circle class="foquito" cx="${x}" cy="${arriba + 50}" r="10"
fill="#fff6d8" style="animation-delay:${-x / 300}s"/>`;
  }
  return `<path d="M1440 -200L1250 ${arriba}H1630Z" fill="#fff6d8"
opacity=".16" class="reflector"/>
<text id="letreroGraduacion" x="1205" y="560" text-anchor="middle"
font-size="66" font-family="Limelight,Georgia,serif" fill="#ffd27a"></text>
<rect x="${izquierda}" y="${arriba}" width="${derecha - izquierda}"
height="40" fill="#f4f1fa" stroke="${O}" stroke-width="5"/>
<rect x="${izquierda}" y="${arriba + 40}" width="${derecha - izquierda}"
height="80" fill="#cbc3e0" stroke="${O}" stroke-width="5"/>${focos}`;
};

// Una fila de asientos vistos de lado: tapa las piernas del público.
const dibujarAsientos = () => {
  const { izquierda, derecha, arriba } = ASIENTOS;
  let respaldos = '';
  for (let x = izquierda; x < derecha; x += ANCHO_ASIENTO) {
    respaldos += `<rect x="${x + 10}" y="${arriba - 30}"
width="${ANCHO_ASIENTO - 20}" height="60" rx="24" fill="#5c3a6e"
stroke="${O}" stroke-width="4"/>`;
  }
  return `${respaldos}<rect x="${izquierda}" y="${arriba}"
width="${derecha - izquierda}" height="420" fill="#4a2f5a" stroke="${O}"
stroke-width="5"/>`;
};

export const FONDO = `${dibujarSalon()}${dibujarPantalla()}
${dibujarEscenario()}<g id="gente"></g>${dibujarAsientos()}`;
