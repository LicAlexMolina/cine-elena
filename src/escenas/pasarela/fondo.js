// Película 1, escena 2: el patio de la pasarela "The Light", de noche.
// Piso del patio: y = 1515. Encima de la tarima: y = 1245.
// La entrada está a la izquierda (x = -600 a -240) y la tarima al centro.

const ALTURA_GUIRNALDA = 380;
const CAIDA_GUIRNALDA = 110;
const POSTES_GUIRNALDA = [-1400, -400, 600, 1600, 2600];
const COLORES_FOCO = ['#ffd27a', '#fff6d8', '#ffb3c7'];

const ESTRELLAS = [
  [-1100, -260],
  [-760, -60],
  [-420, -330],
  [-80, -140],
  [260, -300],
  [600, -40],
  [940, -360],
  [1280, -120],
  [1620, -280],
  [1960, -60],
  [2300, -220],
];

// [x, y, tamaño]
const NUBES_DEL_TELON = [
  [430, 1120, 1],
  [1180, 1090, 1.2],
  [650, 1200, 0.8],
  [990, 1210, 0.9],
];

// [x de donde sale la luz, inclinación]
const RAYOS = [
  [330, -16],
  [620, -6],
  [980, 6],
  [1270, 16],
];

const FOCOS_DEL_ARCO = [
  [-600, 1400],
  [-600, 1270],
  [-600, 1140],
  [-600, 1010],
  [-560, 860],
  [-420, 775],
  [-280, 860],
  [-240, 1010],
  [-240, 1140],
  [-240, 1270],
  [-240, 1400],
];

const DEFINICIONES = `<defs>
<linearGradient id="nochePatio" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0a0d26"/><stop offset="1" stop-color="#2a2f63"/>
</linearGradient>
<linearGradient id="cieloTelon" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#8fb3ff"/><stop offset="1" stop-color="#ffe6f1"/>
</linearGradient>
<radialGradient id="resplandor">
<stop offset="0" stop-color="#fffaf0" stop-opacity=".95"/>
<stop offset="1" stop-color="#fffaf0" stop-opacity="0"/>
</radialGradient>
<linearGradient id="rayoLuz" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#fffaf0" stop-opacity=".55"/>
<stop offset="1" stop-color="#fffaf0" stop-opacity="0"/>
</linearGradient></defs>`;

const dibujarCielo = () => {
  const estrellas = ESTRELLAS.map(
    ([x, y], indice) =>
      `<circle class="estrella" cx="${x}" cy="${y}" r="${4 + (indice % 3)}"
fill="#fff6d8" style="animation-delay:${-indice * 0.6}s"/>`,
  ).join('');
  return `<rect x="-1600" y="-1000" width="4400" height="1900"
fill="url(#nochePatio)"/>${estrellas}
<circle cx="-700" cy="-200" r="70" fill="#fff6d8"/>`;
};

const dibujarFocosDelTramo = (inicio, fin) => {
  let focos = '';
  for (let paso = 1; paso <= 5; paso += 1) {
    const avance = paso / 6;
    const x = inicio + (fin - inicio) * avance;
    // Misma curva que la cuerda: baja más en medio.
    const y = ALTURA_GUIRNALDA + 4 * CAIDA_GUIRNALDA * avance * (1 - avance);
    const color = COLORES_FOCO[paso % COLORES_FOCO.length];
    focos += `<circle class="foquito" cx="${x}" cy="${y + 14}" r="15"
fill="${color}" style="animation-delay:${-paso * 0.5}s"/>`;
  }
  return focos;
};

const dibujarGuirnalda = () => {
  let guirnalda = '';
  for (let indice = 0; indice < POSTES_GUIRNALDA.length - 1; indice += 1) {
    const inicio = POSTES_GUIRNALDA[indice];
    const fin = POSTES_GUIRNALDA[indice + 1];
    const mitad = (inicio + fin) / 2;
    const fondoCurva = ALTURA_GUIRNALDA + 2 * CAIDA_GUIRNALDA;
    guirnalda += `<path d="M${inicio} ${ALTURA_GUIRNALDA}Q${mitad}
${fondoCurva} ${fin} ${ALTURA_GUIRNALDA}" fill="none" stroke="#141022"
stroke-width="5"/>${dibujarFocosDelTramo(inicio, fin)}`;
  }
  return guirnalda;
};

const dibujarMuroYPiso = () => `<rect x="-1600" y="860" width="4400"
height="480" fill="#221c38"/><rect x="-1600" y="845" width="4400" height="24"
fill="#3a3158"/><rect x="-1600" y="1340" width="4400" height="700"
fill="#2e2846"/><path d="M-1600 1420H2800M-1600 1530H2800M-1600 1660H2800"
stroke="#262039" stroke-width="6"/>`;

const dibujarNube = ([x, y, tamano]) => `<g
transform="translate(${x} ${y}) scale(${tamano})"><g class="nube"
fill="#ffffff" opacity=".9"><ellipse rx="150" ry="55"/><ellipse cx="-70"
cy="-30" rx="70" ry="55"/><ellipse cx="50" cy="-45" rx="85" ry="70"/></g></g>`;

const dibujarTelon = () => `<rect x="290" y="420" width="1020" height="830"
rx="36" fill="#e9e4f5" stroke="#2c1a16" stroke-width="5"/><rect x="310" y="440"
width="980" height="800" rx="26" fill="url(#cieloTelon)"/><circle cx="800"
cy="720" r="300" fill="url(#resplandor)"/>
${NUBES_DEL_TELON.map(dibujarNube).join('')}
<text id="nombrePasarela" x="800" y="770" text-anchor="middle"
font-family="Limelight,Georgia,serif" fill="#fffaf0" stroke="#7f8fd6"
stroke-width="4"></text>`;

const dibujarRayos = () =>
  RAYOS.map(
    ([x, inclinacion], indice) => `<g
transform="rotate(${inclinacion} ${x} -300)"><path class="rayo"
d="M${x - 30} -300H${x + 30}L${x + 170} 1240H${x - 170}Z"
fill="url(#rayoLuz)" style="animation-delay:${-indice * 1.5}s"/></g>`,
  ).join('');

const dibujarTarima = () => {
  let focos = '';
  for (let x = 250; x <= 1350; x += 100) {
    focos += `<circle class="foquito" cx="${x}" cy="1301" r="11"
fill="#fff6d8" style="animation-delay:${-x / 300}s"/>`;
  }
  return `<path d="M240 1222H1360L1400 1262H200Z" fill="#fbf8ff"
stroke="#2c1a16" stroke-width="4"/><rect x="200" y="1262" width="1200"
height="78" fill="#cbc3e0" stroke="#2c1a16" stroke-width="4"/>${focos}`;
};

const dibujarArco = () => {
  const curva = 'M-600 1515V940Q-600 775 -420 775Q-240 775 -240 940V1515';
  const focos = FOCOS_DEL_ARCO.map(
    ([x, y], indice) => `<circle class="foquito" cx="${x}" cy="${y}" r="13"
fill="${COLORES_FOCO[indice % COLORES_FOCO.length]}"
style="animation-delay:${-indice * 0.3}s"/>`,
  ).join('');
  return `<path d="${curva}" fill="none" stroke="#2c1a16" stroke-width="46"/>
<path d="${curva}" fill="none" stroke="#f4f1fa" stroke-width="34"/>${focos}`;
};

// El celular va encima de la gente; la escena lo acomoda en la mano de Alex.
const CELULAR = `<g id="celular"><rect x="-17" y="-30" width="34" height="58"
rx="7" fill="#1b1a1c" stroke="#2c1a16" stroke-width="3"/><rect x="-12" y="-24"
width="24" height="44" rx="3" fill="#7de3ff"/><path id="palomita"
d="M-7 -2l5 6 10-12" fill="none" stroke="#138a3f" stroke-width="5"
stroke-linecap="round" stroke-linejoin="round"/></g>`;

export const FONDO = `${DEFINICIONES}${dibujarCielo()}${dibujarMuroYPiso()}
${dibujarGuirnalda()}${dibujarTelon()}${dibujarRayos()}${dibujarTarima()}
${dibujarArco()}<g id="gente"></g>${CELULAR}`;
