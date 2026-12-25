// Película 3: el pasillo de la casa de Alex, afuera del cuarto de su
// hermana. La puerta se abre con la clase `puertaAbierta`. Quien está
// adentro va en `#adentro`. Pisan en y = 1520.
import { O } from '../../motor/dibujo.js';
import { piso } from '../comun/escenografia.js';

const PUERTA = { x: 560, y: 730, ancho: 330, alto: 790 };
const { x, y, ancho, alto } = PUERTA;
const derecha = x + ancho;
const abajo = y + alto;

const CUADRO = `<g transform="translate(40 0)"><rect x="170" y="390" width="150" height="190"
fill="#fffaf0" stroke="${O}" stroke-width="6"/><path d="M184 566V510L224 460
262 520 284 490 306 530V566Z" fill="#7fc4b8"/><circle cx="276" cy="436"
r="18" fill="#ffd862"/></g>`;

const LAMPARA = `<circle cx="500" cy="380" r="120" fill="#ffe9a3"
opacity=".28"/><path d="M500 -1000V320" stroke="#3a2c28"
stroke-width="6"/><path d="M440 380Q446 318 500 318T560 380Z" fill="#ffd27a"
stroke="${O}" stroke-width="5"/>`;

// El cuarto de la hermana: paredes, ventana de noche, tocador y piso en
// perspectiva.
const CUARTO = `<clipPath id="huecoDeLaPuerta"><rect x="${x}" y="${y}"
width="${ancho}" height="${alto}"/></clipPath><g
clip-path="url(#huecoDeLaPuerta)"><rect x="${x}" y="${y}" width="${ancho}"
height="${alto}" fill="#f9d9d5"/><path d="M${x} ${y}L${x + 46} ${y + 40}V1390
L${x} ${abajo}Z" fill="#eebfb9"/><path d="M${x} ${abajo}L${x + 46}
1390H${derecha}V${abajo}Z" fill="#c99a6b"/><path d="M${x + 46}
1390H${derecha}" stroke="${O}" stroke-width="4"/><rect x="${x + 190}" y="800"
width="120" height="170" fill="#262a52" stroke="#fffaf0"
stroke-width="10"/><circle cx="${x + 270}" cy="846" r="14"
fill="#fff3c4"/><rect x="${x + 232}" y="1180" width="140" height="220"
fill="#fffaf0" stroke="${O}" stroke-width="4"/><circle cx="${x + 300}"
cy="1095" r="70" fill="#dff3fb" stroke="#e8b84a" stroke-width="10"/><circle
cx="${x + 165}" cy="1000" r="250" fill="#ffe9a3" opacity=".25"/><g
id="adentro"></g></g>`;

const HOJA = `<g id="hojaDeLaPuerta"><rect x="${x}" y="${y}"
width="${ancho}" height="${alto}" fill="#33211a" stroke="${O}"
stroke-width="5"/><rect x="${x + 44}" y="${y + 50}" width="${ancho - 88}"
height="290" rx="6" fill="none" stroke="#553a2d" stroke-width="9"/><rect
x="${x + 44}" y="${y + 400}" width="${ancho - 88}" height="330" rx="6"
fill="none" stroke="#553a2d" stroke-width="9"/><circle cx="${x + 26}"
cy="${y + 370}" r="15" fill="#e8b84a" stroke="${O}" stroke-width="4"/></g>`;

const MARCO = `<path d="M${x - 16} ${abajo}V${y - 16}H${derecha + 16}V${abajo}"
fill="none" stroke="${O}" stroke-width="42"/><path d="M${x - 16} ${abajo}
V${y - 16}H${derecha + 16}V${abajo}" fill="none" stroke="#fffaf0"
stroke-width="32"/>`;

export const FONDO_PASILLO = `<rect x="-2000" y="-1000" width="5000"
height="2600" fill="#fdfcfa"/><path d="M-2000 1420H3000V1520H-2000Z"
fill="#efece8" stroke="${O}" stroke-width="4"/>${LAMPARA}${CUADRO}${piso(
  1520,
  '#b58a62',
)}${CUARTO}${MARCO}${HOJA}<g id="gente"></g>`;
