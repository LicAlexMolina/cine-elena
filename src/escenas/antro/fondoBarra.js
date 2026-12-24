// Película 1, escena 1: la barra de Mallet por dentro. La barra va encima
// de la gente y les tapa las piernas: pisan en y = 1520.
import { O } from '../../motor/dibujo.js';
import { vaso } from '../comun/escenografia.js';

const COLORES_BOTELLA = ['#3fb0a8', '#e4455c', '#ffd27a', '#a88bd0'];
const ARRIBA_BARRA = 1240;

const dibujarRepisas = () => {
  let botellas = '';
  for (const y of [520, 720]) {
    botellas += `<rect x="-300" y="${y}" width="1800" height="16"
fill="#6b4a32"/>`;
    for (let x = -260; x < 1500; x += 70) {
      const color = COLORES_BOTELLA[Math.abs(x + y) % 4];
      botellas += `<path d="M${x} ${y}V${y - 90}Q${x} ${y - 110} ${x + 12}
${y - 120}V${y - 150}H${x + 24}V${y - 120}Q${x + 36} ${y - 110} ${x + 36}
${y - 90}V${y}Z" fill="${color}" opacity=".85" stroke="${O}"
stroke-width="3"/>`;
    }
  }
  return botellas;
};

const PARED = `<rect x="-2000" y="-1000" width="5000" height="3200"
fill="#2a1240"/><rect x="-2000" y="860" width="5000" height="16"
fill="#ff5fa2" class="destello"/>`;

const BARRA = `<rect x="-2000" y="${ARRIBA_BARRA}" width="5000" height="50"
fill="#8a5a3a" stroke="${O}" stroke-width="5"/><rect x="-2000"
y="${ARRIBA_BARRA + 50}" width="5000" height="600" fill="#4a2a1c"/>`;

// La cuba de Elena: se mueve hacia Alex cuando ella se la ofrece.
const CUBA = `<g id="cuba">${vaso(600, ARRIBA_BARRA, '#7a3b1e')}</g>`;

export const FONDO_BARRA = `${PARED}${dibujarRepisas()}<g id="gente"></g>
${BARRA}${CUBA}`;
