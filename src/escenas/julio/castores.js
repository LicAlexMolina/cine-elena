// Los castores del videojuego: un diseño original, redondito, con dientes
// grandes y cola de raqueta. El de Alex lleva lentes y bigote; el de Elena,
// pelo largo y su lunar.
import { O } from '../../motor/dibujo.js';

const CAFE = '#9a5b33';
const PANZA = '#d79a66';

const lentes = `<g fill="#dff0ff" fill-opacity=".3" stroke="${O}"
stroke-width="4"><circle cx="-16" cy="-8" r="13"/><circle cx="16" cy="-8"
r="13"/></g><path d="M-3 -8H3" stroke="${O}" stroke-width="4"/>`;

const bigote = `<path d="M0 12C-6 8 -18 10 -24 18 -14 18 -6 16 0 15 6 16 14
18 24 18 18 10 6 8 0 12Z" fill="#33201a"/>`;

const peloLargo = `<path d="M-40 -30C-50 10 -46 40 -36 60M40 -30C50 10 46 40
36 60" stroke="#5a3520" stroke-width="18" stroke-linecap="round"
fill="none"/><path d="M-34 -34Q0 -56 34 -34" stroke="#5a3520"
stroke-width="16" fill="none" stroke-linecap="round"/>`;

const lunar = `<circle cx="18" cy="16" r="2.5" fill="#33201a"/>`;

/** Un castor parado en (x, y), que es donde tocan sus patas. */
export const castor = (x, y, { esAlex = false, esElena = false } = {}) => {
  let detalles = '';
  if (esAlex) detalles = `${lentes}${bigote}`;
  if (esElena) detalles = `${peloLargo}${lunar}`;
  return `<g transform="translate(${x} ${y})"><g transform="translate(0
-80)"><ellipse cx="-46" cy="50" rx="30" ry="14" fill="#5a321c"
transform="rotate(-30 -46 50)"/><ellipse rx="38" ry="44" fill="${CAFE}"
stroke="${O}" stroke-width="4"/><ellipse cy="8" rx="24" ry="30"
fill="${PANZA}"/><g transform="translate(0 -56)"><circle cx="-26" cy="-30"
r="9" fill="#7c4526"/><circle cx="26" cy="-30" r="9" fill="#7c4526"/>
<circle r="36" fill="${CAFE}" stroke="${O}" stroke-width="4"/><circle
cx="-14" cy="-8" r="5" fill="${O}"/><circle cx="14" cy="-8" r="5"
fill="${O}"/><ellipse cy="10" rx="16" ry="10" fill="${PANZA}"/><ellipse
cy="4" rx="6" ry="4" fill="${O}"/><path d="M-6 18H6V28H-6Z" fill="#fff"
stroke="${O}" stroke-width="2"/>${detalles}</g></g></g>`;
};
