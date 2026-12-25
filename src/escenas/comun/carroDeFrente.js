// Un carro visto de frente, a través del parabrisas. Los de adelante pisan
// en y = 1440 y los de atrás en y = 1330; el cofre tapa todo lo que queda
// abajo de y = 1065, así parecen sentados. `paisaje` es lo que se ve atrás.
import { O } from '../../motor/dibujo.js';

const PARABRISAS = 'M205 690H695L790 1065H110Z';

// Lo de adentro del carro se ve detrás de ellos; el medallón deja ver
// el paisaje que queda atrás.
const CABINA = `<path d="${PARABRISAS}M300 720L265 900H635L600 720Z"
fill="#3b3a46" fill-rule="evenodd"/>`;

const LLANTAS = `<rect x="60" y="1440" width="110" height="80" rx="18"
fill="#1d1b22"/><rect x="730" y="1440" width="110" height="80" rx="18"
fill="#1d1b22"/>`;

/** El volante va del lado de quien maneja: x = 640 es el lado derecho. */
const volanteSencillo = (x) => `<ellipse cx="${x}" cy="1050" rx="82" ry="26"
fill="none" stroke="#1d1b22" stroke-width="14"/>`;

const carroceria = (color, linea) => `<path d="M120 700Q130 640 200 635H700
Q770 640 780 700L860 1060Q880 1075 880 1110V1450Q880 1490 840 1490H60
Q20 1490 20 1450V1110Q20 1075 40 1060Z${PARABRISAS}" fill="${color}"
fill-rule="evenodd" stroke="${O}" stroke-width="5"/>
<path d="M40 1105H860" stroke="${linea}" stroke-width="8"/>
<ellipse cx="45" cy="1000" rx="38" ry="26" fill="${color}" stroke="${O}"
stroke-width="4"/><ellipse cx="855" cy="1000" rx="38" ry="26"
fill="${color}" stroke="${O}" stroke-width="4"/>`;

const frenteSencillo = (linea, faros) => `<ellipse cx="140" cy="1230" rx="75"
ry="38" fill="${faros}" stroke="${O}" stroke-width="4"/><ellipse cx="760"
cy="1230" rx="75" ry="38" fill="${faros}" stroke="${O}" stroke-width="4"/>
<rect x="300" y="1200" width="300" height="80" rx="20" fill="#3a3d48"/>
<rect x="20" y="1330" width="860" height="70" rx="30" fill="${linea}"
stroke="${O}" stroke-width="4"/>
<rect x="380" y="1345" width="140" height="44" rx="6" fill="#f4f1fa"
stroke="${O}" stroke-width="3"/>`;

// El vidrio va encima de ellos para que se vean detrás del parabrisas.
const VIDRIO = `<path d="${PARABRISAS}" fill="#cfeeff" opacity=".16"/>
<path d="M560 700H620L470 1060H410Z" fill="#fff" opacity=".12"/>
<path d="M110 1065H790" stroke="#2b2d36" stroke-width="18"/>
<path d="M450 690V712" stroke="#2b2d36" stroke-width="6"/>
<rect x="400" y="708" width="100" height="32" rx="12" fill="#2b2d36"/>`;

/**
 * Arma el fondo completo: paisaje, cabina, gente y carro.
 * `opciones`: color, linea (el tono más oscuro), faros, xVolante y frente
 * (los faros y la parrilla) y volante, si el carro lleva los suyos.
 */
export const carroDeFrente = (paisaje, opciones = {}) => {
  const {
    color = '#9aa3b5',
    linea = '#7d8698',
    faros = '#fff6d0',
    xVolante = 640,
    frente = frenteSencillo(linea, faros),
    volante = volanteSencillo(xVolante),
  } = opciones;
  return `<g id="calle">${paisaje}</g>${CABINA}<g id="gente"></g>
<g id="carro">${LLANTAS}${volante}${carroceria(color, linea)}
${frente}${VIDRIO}</g>`;
};
