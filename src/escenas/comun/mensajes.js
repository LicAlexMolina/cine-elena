// Un celular grande con una plática escrita, sin logos de ninguna app.
// El celular va en el fondo con `celular(x, y)` y los mensajes se
// escriben con `escribirChat`. Cada mensaje es [de quién, clave del texto];
// una foto es ['foto', clave del personaje, su ropa].
import { O } from '../../motor/dibujo.js';
import { texto } from '../../textos.js';
import { hacerRetrato } from './retrato.js';

const ANCHO = 560;
const ALTO = 1040;
const MARGEN = 44;
const LETRAS_POR_RENGLON = 24;
const ALTO_RENGLON = 40;
const ESPACIO_ENTRE_MENSAJES = 18;
const ALTO_FOTO = 330;
const ANCHO_FOTO = 250;
const ARRIBA_MENSAJES = 150;
const ABAJO_MENSAJES = ALTO - 60;

const COLOR_ELENA = '#ece6ee';
const COLOR_ALEX = '#8fb3ff';

/** El celular vacío. (x, y) es la esquina de arriba a la izquierda. */
export const celular = (x, y) => `<g id="celularChat" transform="translate(${x}
${y})"><rect width="${ANCHO}" height="${ALTO}" rx="64" fill="#1b1a1c"
stroke="${O}" stroke-width="6"/><rect x="20" y="20" width="${ANCHO - 40}"
height="${ALTO - 40}" rx="46" fill="#fbf8f2"/><rect x="20" y="20"
width="${ANCHO - 40}" height="104" rx="46" fill="#efe9f5"/><circle cx="92"
cy="72" r="32" fill="#a88bd0"/><text id="chatNombre" x="142" y="84"
font-size="36" font-weight="800" font-family="Nunito,sans-serif"
fill="#2c1a16"></text><g id="chatMensajes"></g></g>`;

/** Parte una frase en renglones que caben en un mensaje. */
const partirEnRenglones = (frase) => {
  const renglones = [];
  let actual = '';
  for (const palabra of frase.split(' ')) {
    const conPalabra = actual ? `${actual} ${palabra}` : palabra;
    if (conPalabra.length > LETRAS_POR_RENGLON && actual) {
      renglones.push(actual);
      actual = palabra;
    } else {
      actual = conPalabra;
    }
  }
  renglones.push(actual);
  return renglones;
};

const medirMensaje = (mensaje) => {
  if (mensaje[0] === 'foto') return ALTO_FOTO;
  const renglones = partirEnRenglones(texto(mensaje[1]));
  return renglones.length * ALTO_RENGLON + 26;
};

const dibujarTexto = ([quien, clave], y) => {
  const renglones = partirEnRenglones(texto(clave));
  const largo = Math.max(...renglones.map((renglon) => renglon.length));
  const ancho = Math.min(ANCHO - 2 * MARGEN - 40, largo * 18 + 44);
  let x = MARGEN;
  let color = COLOR_ELENA;
  if (quien === 'alex') {
    x = ANCHO - MARGEN - ancho;
    color = COLOR_ALEX;
  }
  const alto = renglones.length * ALTO_RENGLON + 26;
  const lineas = renglones
    .map(
      (renglon, indice) => `<text x="${x + 22}" y="${
        y + 44 + indice * ALTO_RENGLON
      }" font-size="31" font-weight="700" font-family="Nunito,sans-serif"
fill="#2c1a16">${renglon}</text>`,
    )
    .join('');
  return `<rect x="${x}" y="${y}" width="${ancho}" height="${alto}" rx="26"
fill="${color}"/>${lineas}`;
};

const dibujarMarcoDeFoto = (y) => `<rect x="${MARGEN}" y="${y}"
width="${ANCHO_FOTO}" height="${ALTO_FOTO - 10}" rx="22" fill="#f7d9c4"
stroke="#d9c7ba" stroke-width="4"/>`;

/** Mete al personaje de la foto dentro de su marco. */
const ponerFoto = (grupo, [, clave, ropa], y) => {
  const recorte = `fotoChat${Math.round(y)}`;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = `<clipPath id="${recorte}"><rect x="${MARGEN}" y="${y}"
width="${ANCHO_FOTO}" height="${ALTO_FOTO - 10}" rx="22"/></clipPath>`;
  g.setAttribute('clip-path', `url(#${recorte})`);
  const persona = hacerRetrato(clave, {
    ropa,
    accion: 'Lucirse',
    x: MARGEN + ANCHO_FOTO / 2,
    piso: y + ALTO_FOTO - 20,
    z: 0.36,
  });
  g.appendChild(persona);
  grupo.appendChild(g);
};

/** Escribe los mensajes; si no caben, se ven los últimos. */
export const escribirChat = (foro, nombre, mensajes) => {
  foro.svg.querySelector('#chatNombre').textContent = nombre;
  const visibles = [];
  let espacio = ABAJO_MENSAJES - ARRIBA_MENSAJES;
  for (const mensaje of [...mensajes].reverse()) {
    const alto = medirMensaje(mensaje) + ESPACIO_ENTRE_MENSAJES;
    if (alto > espacio) break;
    espacio -= alto;
    visibles.unshift(mensaje);
  }
  const grupo = foro.svg.querySelector('#chatMensajes');
  let y = ARRIBA_MENSAJES;
  let dibujo = '';
  const fotos = [];
  for (const mensaje of visibles) {
    if (mensaje[0] === 'foto') {
      dibujo += dibujarMarcoDeFoto(y);
      fotos.push([mensaje, y]);
    } else {
      dibujo += dibujarTexto(mensaje, y);
    }
    y += medirMensaje(mensaje) + ESPACIO_ENTRE_MENSAJES;
  }
  grupo.innerHTML = dibujo;
  for (const [mensaje, yFoto] of fotos) ponerFoto(grupo, mensaje, yFoto);
};
