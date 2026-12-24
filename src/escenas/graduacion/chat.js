// Un celular grande con la plática de Elena y Alex. Es un chat genérico:
// sin logos de ninguna app. Se ve con la clase `chat`.
const CENTRO_X = 800;
const ANCHO = 520;
const ARRIBA = 420;
const ALTO = 1000;
const IZQUIERDA = CENTRO_X - ANCHO / 2;
const DERECHA = CENTRO_X + ANCHO / 2;

// [y, ancho, de quién]: mensajes sin letras, solo para que se vea platicado.
const MENSAJES = [
  [580, 260, 'elena'],
  [660, 320, 'alex'],
  [740, 200, 'elena'],
  [820, 300, 'elena'],
  [900, 240, 'alex'],
  [980, 340, 'alex'],
];

const COLOR_ELENA = '#e9e4ea';
const COLOR_ALEX = '#8fb3ff';
const MARGEN = 40;
const Y_ESCRIBIENDO = 1060;

const dibujarMensaje = ([y, ancho, quien]) => {
  let x = IZQUIERDA + MARGEN;
  let color = COLOR_ELENA;
  if (quien === 'alex') {
    x = DERECHA - MARGEN - ancho;
    color = COLOR_ALEX;
  }
  return `<rect x="${x}" y="${y}" width="${ancho}" height="56" rx="28"
fill="${color}"/><path d="M${x + 26} ${y + 28}H${x + ancho - 40}"
stroke="#fff" stroke-opacity=".7" stroke-width="10" stroke-linecap="round"/>`;
};

const PANTALLA = `<rect x="-2000" y="-2000" width="6000" height="6000"
fill="#0d0618" opacity=".55"/>
<rect x="${IZQUIERDA}" y="${ARRIBA}" width="${ANCHO}" height="${ALTO}"
rx="60" fill="#1b1a1c" stroke="#2c1a16" stroke-width="6"/>
<rect x="${IZQUIERDA + 20}" y="${ARRIBA + 20}" width="${ANCHO - 40}"
height="${ALTO - 40}" rx="44" fill="#fbf8f2"/>
<rect x="${IZQUIERDA + 20}" y="${ARRIBA + 20}" width="${ANCHO - 40}"
height="100" rx="44" fill="#efe9f5"/>
<circle cx="${IZQUIERDA + 90}" cy="${ARRIBA + 70}" r="30" fill="#a88bd0"/>
<text id="chatNombre" x="${IZQUIERDA + 140}" y="${ARRIBA + 82}"
font-size="34" font-weight="800" font-family="Nunito,sans-serif"
fill="#2c1a16"></text>`;

// Tres puntitos: Elena está escribiendo.
const ESCRIBIENDO = `<rect x="${IZQUIERDA + MARGEN}" y="${Y_ESCRIBIENDO}"
width="120" height="56" rx="28" fill="${COLOR_ELENA}"/>${[0, 1, 2]
  .map(
    (punto) => `<circle class="escribiendo" cx="${IZQUIERDA + 75 + punto * 25}"
cy="${Y_ESCRIBIENDO + 28}" r="8" fill="#8d7d72"
style="animation-delay:${punto * 0.2}s"/>`,
  )
  .join('')}`;

export const CHAT = `<g id="chat">${PANTALLA}
${MENSAJES.map(dibujarMensaje).join('')}${ESCRIBIENDO}</g>`;

/** Escribe el nombre de con quién es la plática. */
export const escribirChat = (foro, nombre) => {
  foro.svg.querySelector('#chatNombre').textContent = nombre;
};
