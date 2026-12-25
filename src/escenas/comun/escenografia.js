// Piezas de escenografía que comparten varias escenas: cielo, piso,
// paredes, luces, árboles, mesas. Cada función devuelve un texto SVG.
// Las coordenadas son las del foro: la gente pisa cerca de y = 1500.
import { SUBIR_PIES_SENTADO } from '../../motor/acciones.js';
import { O } from '../../motor/dibujo.js';

const IZQUIERDA = -2500;
const ANCHO = 7000;

/** La letra de los letreros y las pantallas; la centrada, desde su `x`. */
export const LETRA = 'font-family="Nunito,sans-serif" font-weight="800"';
export const LETRA_CENTRADA = `${LETRA} text-anchor="middle"`;

/** Sentados en la banca, sus pies quedan en el piso (y = 1640). */
export const PISO_BANCA = 1640 + SUBIR_PIES_SENTADO;

/** Degradado vertical que cubre todo el fondo hasta `hasta`. */
export const cielo = (id, arriba, abajo, hasta = 1500) => `<linearGradient
id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0"
stop-color="${arriba}"/><stop offset="1" stop-color="${abajo}"/>
</linearGradient><rect x="${IZQUIERDA}" y="-1500" width="${ANCHO}"
height="${hasta + 1500}" fill="url(#${id})"/>`;

/** Piso desde `desde` hacia abajo, con una raya en la orilla. */
export const piso = (desde, color, orilla = O) => `<rect x="${IZQUIERDA}"
y="${desde}" width="${ANCHO}" height="2500" fill="${color}"/>
<path d="M${IZQUIERDA} ${desde}H${IZQUIERDA + ANCHO}" stroke="${orilla}"
stroke-width="5"/>`;

/** Estrellitas fijas: siempre salen en el mismo lugar. */
export const estrellas = (cuantas, arriba = -200, abajo = 600) => {
  let puntos = '';
  for (let indice = 0; indice < cuantas; indice += 1) {
    const x = ((indice * 397) % 3400) - 900;
    const y = arriba + ((indice * 211) % (abajo - arriba));
    const radio = 2 + (indice % 3);
    puntos += `<circle class="estrella" cx="${x}" cy="${y}" r="${radio}"
fill="#fff8dc" style="animation-delay:${(indice % 7) * -0.4}s"/>`;
  }
  return puntos;
};

export const luna = (x, y) => `<circle cx="${x}" cy="${y}" r="70"
fill="#fff3c4"/><circle cx="${x + 28}" cy="${y - 14}" r="62"
fill="#1d2447" opacity=".9"/>`;

export const sol = (x, y, radio = 90) => `<circle cx="${x}" cy="${y}"
r="${radio * 1.5}" fill="#fff1b8" opacity=".35"/><circle cx="${x}"
cy="${y}" r="${radio}" fill="#ffd862"/>`;

/** Una tira de foquitos colgando de `desde` a `hasta` (x), a la altura y. */
export const foquitos = (desde, hasta, y, caida = 60) => {
  const mitad = (desde + hasta) / 2;
  let focos = '';
  for (let x = desde + 40; x < hasta; x += 80) {
    const avance = (x - mitad) / ((hasta - desde) / 2);
    const yFoco = y + caida * (1 - avance * avance) + 14;
    focos += `<circle class="foco" cx="${x}" cy="${yFoco}" r="11"
fill="#ffe9a3" style="animation-delay:${(x % 5) * -0.3}s"/>`;
  }
  return `<path d="M${desde} ${y}Q${mitad} ${y + caida * 2} ${hasta} ${y}"
fill="none" stroke="#3a2c28" stroke-width="3"/>${focos}`;
};

/** Árbol redondo. `piso` es donde toca el suelo. */
export const arbol = (x, piso, escala = 1, hojas = '#4f8f4a') => `<g
transform="translate(${x} ${piso}) scale(${escala})"><rect x="-22"
y="-260" width="44" height="260" fill="#6b4a32" stroke="${O}"
stroke-width="4"/><circle cy="-330" r="140" fill="${hojas}" stroke="${O}"
stroke-width="5"/><circle cx="-80" cy="-270" r="90" fill="${hojas}"
stroke="${O}" stroke-width="5"/><circle cx="85" cy="-280" r="95"
fill="${hojas}" stroke="${O}" stroke-width="5"/><circle cx="-30" cy="-370"
r="60" fill="#fff" opacity=".08"/></g>`;

/** Una mesa vista de frente; va encima de la gente para tapar sus piernas. */
export const mesa = (x, arriba, ancho, color = '#8a5a3a') => `<rect
x="${x - ancho / 2}" y="${arriba}" width="${ancho}" height="40" rx="10"
fill="${color}" stroke="${O}" stroke-width="5"/><rect
x="${x - ancho / 2 + 30}" y="${arriba + 40}" width="${ancho - 60}"
height="400" fill="${color}" stroke="${O}"
stroke-width="5"/>`;

/**
 * Una mesa de restaurante con mantel, platos y un florerito. `escala`
 * achica la mesa de una pareja que está más atrás.
 */
export const mesaRestaurante = (x, arriba, ancho, mantel, escala = 1) => {
  const mitad = ancho / 2;
  const platos = [-mitad / 2, mitad / 2]
    .map(
      (dx) => `<ellipse cx="${dx}" cy="-4" rx="46" ry="11" fill="#fff"
stroke="${O}" stroke-width="3"/>`,
    )
    .join('');
  return `<g transform="translate(${x} ${arriba}) scale(${escala})"><rect
x="${-mitad + 40}" y="200" width="22" height="160" fill="#5a3a24"/><rect
x="${mitad - 62}" y="200" width="22" height="160" fill="#5a3a24"/><path
d="M${-mitad - 10} 0H${mitad + 10}V230Q${mitad / 2} 250 0 230T${-mitad - 10}
230Z" fill="${mantel}" stroke="${O}" stroke-width="5"/><path
d="M${-mitad - 10} 26H${mitad + 10}" stroke="${O}" stroke-opacity=".25"
stroke-width="4"/>${platos}<rect x="-12" y="-46" width="24" height="44"
rx="8" fill="#bfe3f2" stroke="${O}" stroke-width="3"/><circle cy="-56"
r="13" fill="#e4455c" stroke="${O}" stroke-width="3"/></g>`;
};

const MADERA_BANCA = '#a8703f';
const MADERA_OSCURA = '#7a4f2c';
const ALTO_TABLA = 30;
const ANCHO_POSTE = 26;

/** Tablas de madera, una debajo de otra, de `x` a `x + ancho`. */
const tablas = (x, desde, ancho, cuantas, separacion) => {
  let dibujo = '';
  for (let indice = 0; indice < cuantas; indice += 1) {
    const y = desde + indice * (ALTO_TABLA + separacion);
    dibujo += `<rect x="${x}" y="${y}" width="${ancho}" height="${ALTO_TABLA}"
rx="8" fill="${MADERA_BANCA}" stroke="${O}" stroke-width="4"/>`;
  }
  return dibujo;
};

/** Un poste de madera de `arriba` a `abajo`, centrado en `x`. */
const poste = (x, arriba, abajo) => `<rect x="${x - ANCHO_POSTE / 2}"
y="${arriba}" width="${ANCHO_POSTE}" height="${abajo - arriba}" rx="6"
fill="${MADERA_OSCURA}" stroke="${O}" stroke-width="4"/>`;

/** El brazo de la banca: un poste corto con su tabla encima. */
const brazoDeMadera = (x, asiento) => `${poste(
  x,
  asiento - 100,
  asiento,
)}<rect x="${x - 34}" y="${asiento - 118}" width="68" height="22" rx="8"
fill="${MADERA_BANCA}" stroke="${O}" stroke-width="4"/>`;

/**
 * Una banca de parque de madera, vista de frente. Va antes de `#gente`:
 * se sientan encima, con las piernas por delante. `asiento` es la y donde
 * empieza el asiento, atrás, y `suelo` donde se apoyan las patas.
 */
export const bancaDeParque = (x, asiento, ancho, suelo) => {
  const izquierda = x - ancho / 2;
  const derecha = x + ancho / 2;
  const orillas = [izquierda + 24, derecha - 24];
  const postes = orillas
    .map((orilla) => poste(orilla, asiento - 250, asiento))
    .join('');
  const patas = orillas
    .map((orilla) => poste(orilla, asiento + 60, suelo))
    .join('');
  const brazos = orillas
    .map((orilla) => brazoDeMadera(orilla, asiento + 10))
    .join('');
  const respaldo = tablas(izquierda, asiento - 230, ancho, 4, 20);
  const tablasDelAsiento = tablas(izquierda - 10, asiento, ancho + 20, 3, 0);
  return `${postes}${respaldo}${patas}${tablasDelAsiento}${brazos}`;
};

/** Una ventana con marco; `vista` es lo que se ve del otro lado. */
export const ventana = (x, y, ancho, alto, vista = '#9fd3f0') => `<rect
x="${x}" y="${y}" width="${ancho}" height="${alto}" fill="${vista}"
stroke="#f4ece0" stroke-width="18"/><path d="M${x + ancho / 2} ${y}V${
  y + alto
}M${x} ${y + alto / 2}H${x + ancho}" stroke="#f4ece0" stroke-width="10"/>
<rect x="${x}" y="${y}" width="${ancho}" height="${alto}" fill="none"
stroke="${O}" stroke-width="4"/>`;

/** Letrero con texto; el texto se escribe después con su id. */
export const letrero = (id, x, y, ancho, fondo, color) => `<rect
x="${x - ancho / 2}" y="${y - 70}" width="${ancho}" height="110" rx="24"
fill="${fondo}" stroke="${O}" stroke-width="5"/><text id="${id}" x="${x}"
y="${y + 6}" text-anchor="middle" font-size="64" font-family="Limelight,serif"
fill="${color}"></text>`;

/** Una copa, un vaso o una cerveza, para poner sobre una mesa o barra. */
export const vaso = (x, base, color = '#f2b233') => `<path
d="M${x - 16} ${base - 70}H${x + 16}L${x + 12} ${base}H${x - 12}Z"
fill="#fff" fill-opacity=".55" stroke="${O}" stroke-width="3"/><path
d="M${x - 14} ${base - 48}H${x + 14}L${x + 12} ${base - 2}H${x - 12}Z"
fill="${color}"/>`;

// Lo que alguien trae en la mano. Empiezan escondidos: `colocarEnLaMano`
// los acomoda y los muestra. Van en el fondo después de `#gente`.

/** Un celular de mano, de pantalla azul. */
export const celularDeMano = (id) => `<g id="${id}" style="display:none"><rect
x="-14" y="-26" width="28" height="50" rx="6" fill="#1b1a1c" stroke="${O}"
stroke-width="3"/><rect x="-10" y="-20" width="20" height="38" rx="3"
fill="#7de3ff"/></g>`;

/** Una cámara de fotos, con su lente viendo hacia el lado `lado`. */
export const camaraDeMano = (id, lado = 1) => `<g id="${id}"
style="display:none"><g transform="scale(${lado} 1)"><rect x="-34" y="-24"
width="62" height="42" rx="8" fill="#2b2a30" stroke="${O}"
stroke-width="3"/><rect x="-24" y="-32" width="20" height="10" rx="3"
fill="#2b2a30" stroke="${O}" stroke-width="3"/><circle cx="20" cy="-3"
r="15" fill="#5a6b7a" stroke="${O}" stroke-width="3"/><circle cx="20"
cy="-3" r="7" fill="#9fd3f0"/></g></g>`;

/** Escribe un texto de `textos.js` dentro de un elemento del fondo. */
export const escribir = (foro, id, frase) => {
  foro.svg.querySelector(`#${id}`).textContent = frase;
};
