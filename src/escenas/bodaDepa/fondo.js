// Película 2, escena 2: el depa de Katia de noche, con el sillón y una
// ventana; a la derecha, el celular del chat. Pisan en y = 1560.
import { O } from '../../motor/dibujo.js';
import { estrellas, luna, piso, ventana } from '../comun/escenografia.js';
import { celular } from '../comun/mensajes.js';

const NOCHE = `<rect x="-200" y="500" width="1300" height="420"
fill="#1d2447"/>${estrellas(10, 520, 880)}${luna(960, 620)}`;

const SILLON = `<rect x="80" y="1250" width="760" height="200" rx="40"
fill="#c9796a" stroke="${O}" stroke-width="5"/><rect x="40" y="1180"
width="110" height="280" rx="40" fill="#b8665a" stroke="${O}"
stroke-width="5"/><rect x="770" y="1180" width="110" height="280" rx="40"
fill="#b8665a" stroke="${O}" stroke-width="5"/>`;

const LAMPARA = `<path d="M1000 1560V900" stroke="#2c1a16"
stroke-width="10"/><path d="M930 900H1070L1040 800H960Z" fill="#ffe9a3"
stroke="${O}" stroke-width="5"/><circle cx="1000" cy="880" r="160"
fill="#ffe9a3" opacity=".15"/>`;

export const FONDO = `<rect x="-2000" y="-1000" width="5000" height="2600"
fill="#e9d8c4"/>${NOCHE}${ventana(-200, 500, 1300, 420, 'none')}
${piso(1460, '#8a6a52')}${LAMPARA}<g id="gente"></g>${SILLON}
${celular(1200, 380)}`;
