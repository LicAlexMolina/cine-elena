// Un carro visto de lado, que avanza hacia la derecha. La gente va adentro
// y se ve por las ventanas: se sube con `subirAlCarro`. Sirve para que se
// entienda quién va adelante y quién lo sigue.
import { O } from '../../motor/dibujo.js';

/** Largo del carro en unidades del foro, ya con su escala. */
export const LARGO_DE_CARRO = 595;
const ESCALA = 0.85;
const ALTO_DE_LA_PUERTA = 100; // de ahí para abajo la gente no se ve

const VENTANAS = `M150 -352H288V-226H112ZM308 -352H420Q438 -352 450 -338
L542 -226H308Z`;

const SILUETA = `M8 -62V-185Q10 -222 62 -228L118 -362Q128 -388 165 -388H415
Q446 -388 464 -366L574 -226L664 -204Q700 -194 700 -150V-62Z`;

const INTERIOR = `<path d="M70 -220L130 -375H440L560 -220Z" fill="#3b3a46"/>`;

const llanta = (x) => `<g transform="translate(${x} -58)"><circle r="60"
fill="#1d1b22" stroke="${O}" stroke-width="4"/><g class="llanta"><circle
r="32" fill="#c9cfdb"/><path d="M-30 0H30M0 -30V30" stroke="#6d717d"
stroke-width="8"/></g></g>`;

const carroceria = ({ color, linea }) => `<path d="${SILUETA}${VENTANAS}"
fill="${color}" fill-rule="evenodd" stroke="${O}" stroke-width="5"
stroke-linejoin="round"/><path d="${VENTANAS}" fill="#cfeeff"
opacity=".16"/><path d="M298 -222V-72M12 -128H698" stroke="${linea}"
stroke-width="6"/><path d="M322 -190H362M136 -190H176" stroke="${O}"
stroke-width="7" stroke-linecap="round"/><rect x="2" y="-96" width="696"
height="38" rx="14" fill="${linea}" stroke="${O}" stroke-width="4"/>
<path d="M8 -192H34V-146H8Z" fill="#ff3b3b" stroke="${O}"
stroke-width="4"/><path d="M698 -178Q668 -190 646 -178L656 -150H700Z"
fill="#fff6d0" stroke="${O}" stroke-width="4"/>`;

/**
 * Dibuja un carro con la defensa trasera en `x` y las llantas en `suelo`.
 * `id` es el grupo que se puede animar; la gente va en `${id}Gente`.
 */
export const carroDeLado = (id, x, suelo, colores) => {
  const lugar = `translate(${x} ${suelo}) scale(${ESCALA})`;
  return `<clipPath id="${id}Corte"><rect x="${x - 100}" y="${suelo - 1200}"
width="${LARGO_DE_CARRO + 200}" height="${1200 - ALTO_DE_LA_PUERTA}"/>
</clipPath><g id="${id}"><g transform="${lugar}">${INTERIOR}</g><g
id="${id}Gente" clip-path="url(#${id}Corte)"></g><g transform="${lugar}">
${carroceria(colores)}${llanta(140)}${llanta(565)}</g></g>`;
};

/** Pasa a alguien al grupo del carro, para que se mueva junto con él. */
export const subirAlCarro = (foro, clave, id) => {
  const { g } = foro.personajes[clave];
  foro.svg.querySelector(`#${id}Gente`).append(g);
};
