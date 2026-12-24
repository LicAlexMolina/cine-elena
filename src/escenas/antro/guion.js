// Película 1, escena 1: la fila de Mallet en Halloween y la cuba de Elena
// en la barra.
import '../../personajes/relleno.js';
import { texto } from '../../textos.js';
import '../pasarela/invitados.js';
import { FONDO_BARRA } from './fondoBarra.js';
import { FONDO } from './fondo.js';

const ESCALA_ESCALERA = 0.76;
const ESCALA_ARRIBA = 0.74;
const PISO_ARRIBA = 1334;
const ANCHO_LETRERO = 900;
const LETRA_MAXIMA = 104;

const GUARDIAS = ['cadenero', 'guardia2', 'guardia3'];

const ROPA_ALEX = 'Camisa azul';
const PISO_BARRA = 1520;
const X_ELENA_EN_LA_BARRA = 560;
const X_ALEX_EN_LA_BARRA = 780;
const DE_ELENA_A_ALEX = X_ALEX_EN_LA_BARRA - X_ELENA_EN_LA_BARRA - 40;

// [clave, x]: la fila eterna de la barra, detrás de ellos.
const FILA_BARRA = [
  ['invitada1', 120],
  ['invitado2', 260],
  ['invitada3', 1080],
  ['invitado4', 1220],
];

const FILA = [
  ['gato', 395, 1452, ESCALA_ARRIBA],
  ['calavera', 200, 1452, ESCALA_ARRIBA],
  ['hada', 10, 1452, ESCALA_ARRIBA],
  ['diablo', 300, 1494, 0.8],
  ['bruja', 105, 1496, 0.8],
  ['vampiro', -95, 1494, 0.8],
];

const escribirLetrero = (foro) => {
  const nombre = texto('p1_antro');
  const letrero = foro.svg.querySelector('#nombre');
  const tamano = ANCHO_LETRERO / Math.max(5, nombre.length);
  letrero.textContent = nombre;
  letrero.setAttribute('font-size', Math.min(LETRA_MAXIMA, tamano));
};

const preparar = (foro) => {
  foro.montar(FONDO);
  escribirLetrero(foro);
  const conGanas = { mira: 0.9, boca: 0.8, ceja: 0.6 };
  for (const [clave, x, piso, z] of FILA) {
    foro.poner(clave, x, piso, { z, accion: 'Pedir', gesto: conGanas });
  }
  foro.poner('katia', 505, 1508, { ropa: 'Antro', accion: 'Cruzar brazos' });
  foro.poner('alex', 705, 1510, {
    ropa: ROPA_ALEX,
    accion: 'Pedir',
    gesto: { mira: 0.9, ceja: 0.7, boca: 0.7 },
  });
  foro.poner('cadenero', 900, 1470, { z: 0.82, accion: 'Cruzar brazos' });
  const enEscalera = { z: ESCALA_ESCALERA, accion: 'Cruzar brazos' };
  foro.poner('guardia2', 985, 1392, enEscalera);
  foro.poner('guardia3', 1415, 1392, enEscalera);
  foro.poner('elena', 1200, PISO_ARRIBA, {
    z: ESCALA_ARRIBA,
    ropa: 'Vaquerita',
    oculto: true,
  });
  foro.camara(420, 1590, 1600, true);
  foro.ordenar();
};

const todosConLaMano = (foro) => {
  foro.camara(590, 1570, 1230);
  // Uno arriba del otro: en el celular no caben lado a lado.
  foro.globos([600, 740, 'p1_g1'], [280, 640, 'p1_g2'], [430, 530, 'p1_g3']);
};

const guardiasDicenNo = (foro) => {
  foro.globos();
  foro.camara(1260, 1590, 1500);
  for (const clave of GUARDIAS) foro.personajes[clave].accion = 'Negar';
};

const katiaAvisa = (foro) => {
  const { alex, katia } = foro.personajes;
  foro.globos([560, 720, 'p1_g_katia']);
  Object.assign(katia, {
    accion: 'Señalar',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.7 },
  });
  alex.gesto = { mira: -0.8, ceja: 0.6, boca: 0.3 };
  foro.camara(590, 1560, 1000);
};

const saleElena = (foro) => {
  const { alex, elena, katia } = foro.personajes;
  foro.globos();
  Object.assign(katia, { accion: 'Cruzar brazos', gesto: null });
  alex.gesto = null;
  foro.ambiente('abierta');
  Object.assign(elena, { oculto: false, accion: 'Saludar', lado: 1 });
  for (const clave of GUARDIAS) {
    foro.personajes[clave].accion = 'Cruzar brazos';
  }
  foro.camara(1200, 1500, 1330);
  foro.ordenar();
};

const luceElDisfraz = (foro) => {
  foro.personajes.elena.accion = 'Lucirse';
  foro.camara(1200, 1400, 840);
};

const hablaConElGuardia = (foro) => {
  const { alex, cadenero, elena } = foro.personajes;
  const alLlegar = () => {
    Object.assign(elena, {
      lado: -1,
      apunta: -1,
      gesto: { mira: -0.8, boca: 0.7, ceja: 0.4 },
    });
    Object.assign(cadenero, { gesto: { ceja: 0.8 }, accion: 'Quietos' });
    foro.globos([1090, 745, 'p1_g4']);
  };
  foro.caminar(elena, 1105, 1506, {
    velocidad: 210,
    luego: 'Señalar',
    z: 0.8,
    alLlegar,
  });
  alex.gesto = { mira: 0.9, ceja: 0.5, boca: 0.5 };
  foro.camara(905, 1580, 1330);
};

const seConocen = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.globos();
  foro.ambiente('abierta quieto');
  Object.assign(elena, {
    destino: null,
    x: 1105,
    piso: 1506,
    z: 0.8,
    lado: -1,
    apunta: 0,
    accion: 'Quietos',
    gesto: { mira: -0.8, boca: 0.15 },
  });
  Object.assign(alex, {
    accion: 'Sorpresa',
    gesto: { mira: 0.9, boca: 0.75, ceja: 1.1 },
  });
  for (const personaje of foro.todos) {
    personaje.oculto = personaje !== alex && personaje !== elena;
  }
  foro.ordenar();
  foro.globos([800, 700, 'p1_g_guapa', 'piensa']);
  foro.camara(890, 1540, 1080);
};

const entranJuntos = (foro) => {
  const { alex, cadenero, elena, guardia3, katia } = foro.personajes;
  foro.globos();
  foro.ambiente('abierta pasen');
  for (const personaje of foro.todos) personaje.oculto = false;
  Object.assign(cadenero, { x: 800, accion: 'Saludar', gesto: null });
  guardia3.x = 1450;
  elena.gesto = null;
  katia.gesto = null;
  alex.gesto = { mira: 0.9, boca: 0.5, ceja: 0.4 };
  foro.caminar(elena, 1290, 1336, {
    velocidad: 200,
    luego: 'Saludar',
    z: 0.75,
  });
  foro.caminar(alex, 1125, 1392, { velocidad: 270, z: 0.75 });
  foro.caminar(katia, 965, 1512, { velocidad: 260, luego: 'Saludar' });
  foro.ordenar();
  foro.camara(1130, 1590, 1480);
};

const prepararBarra = (foro) => {
  foro.montar(FONDO_BARRA);
  for (const [clave, x] of FILA_BARRA) {
    foro.poner(clave, x, PISO_BARRA - 60, { accion: 'Quietos', z: 0.7 });
  }
  foro.poner('elena', X_ELENA_EN_LA_BARRA, PISO_BARRA, {
    ropa: 'Vaquerita',
    accion: 'Quietos',
    lado: 1,
  });
  foro.poner('alex', X_ALEX_EN_LA_BARRA, PISO_BARRA, {
    ropa: ROPA_ALEX,
    accion: 'Quietos',
    lado: -1,
  });
  foro.camara(650, 1500, 1300, true);
  foro.ordenar();
};

const pasarLaCuba = (foro, aDondeVa) => {
  foro.svg
    .querySelector('#cuba')
    .setAttribute('transform', `translate(${aDondeVa} 0)`);
};

const verLaFila = (foro) => {
  prepararBarra(foro);
  foro.camara(650, 1500, 1500);
};

const meOfrecesTuCuba = (foro) => {
  const { alex, elena } = foro.personajes;
  pasarLaCuba(foro, 0);
  Object.assign(elena, {
    accion: 'Señalar',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.7 },
  });
  alex.gesto = { mira: -0.8, ceja: 0.7, boca: 0.4 };
  foro.globos([560, 760, 'p1_g_cuba']);
  foro.camara(670, 1450, 1050);
};

const meTomoTuCuba = (foro) => {
  const { alex, elena } = foro.personajes;
  pasarLaCuba(foro, DE_ELENA_A_ALEX);
  Object.assign(elena, { accion: 'Quietos', gesto: { mira: 0.8, boca: 0.6 } });
  Object.assign(alex, { accion: 'Saludar', gesto: { mira: -0.8, boca: 0.8 } });
  foro.globos([800, 760, 'p1_g_gracias']);
  foro.camara(670, 1450, 1050);
};

export const antro = {
  momentos: [
    { carta: ['p1_c1t', 'p1_c1s'], hacer: preparar },
    { texto: 'p1_fila', hacer: (foro) => foro.camara(420, 1590, 1600) },
    { texto: 'p1_manos', hacer: todosConLaMano },
    { texto: 'p1_guardias', hacer: guardiasDicenNo },
    { texto: 'p1_katia', hacer: katiaAvisa },
    { texto: 'p1_sales', hacer: saleElena },
    { texto: 'p1_vaquerita', hacer: luceElDisfraz },
    { texto: 'p1_disfraz', hacer: (foro) => foro.camara(1200, 1395, 800) },
    { texto: 'p1_senalas', hacer: hablaConElGuardia },
    { texto: 'p1_conoci', hacer: seConocen },
    { texto: 'p1_reserva', hacer: entranJuntos },
    { texto: 'p1_barra', hacer: verLaFila },
    { texto: 'p1_cuba', hacer: meOfrecesTuCuba },
    { texto: 'p1_tome', hacer: meTomoTuCuba },
  ],
};
