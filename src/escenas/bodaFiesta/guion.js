// Película 2, escena 5: Alex llega por el caminito, Elena lo recibe y
// entran a la carpa: la cuba, los nervios, Emiliano con sus shots y el baile.
import '../pasarela/invitados.js';
import { colocarEnLaMano } from '../comun/enLaMano.js';
import { corazones } from '../comun/efectos.js';
import { FONDO_CAMINO } from './fondoCamino.js';
import { FONDO_CARPA } from './fondoCarpa.js';
import './gente.js';

export const ROPA_BODA = { alex: 'Saco gris', elena: 'Vestido verde' };

const PISO = 1520;
// Elena espera afuera del arco: si se para en su poste, el poste la tapa.
const X_ELENA_RECIBE = 770;
const X_ALEX_LLEGA = 430;

// [clave, x, lado]: en la carpa. Los invitados bailan al fondo.
const BARRA = [
  ['elena', 200, 1],
  ['alex', 380, -1],
];
const INVITADOS = [
  ['invitada1', 900],
  ['invitado2', 1040],
  ['invitada3', 1180],
];
const X_EMILIANO = 580;
const TOMA_DE_LA_BARRA = [290, 1500, 1000];

const prepararCamino = (foro) => {
  foro.montar(FONDO_CAMINO);
  foro.poner('alex', -200, PISO + 60, { ropa: ROPA_BODA.alex, z: 0.9 });
  foro.poner('elena', X_ELENA_RECIBE, PISO, {
    ropa: ROPA_BODA.elena,
    accion: 'Quietos',
    lado: -1,
    oculto: true,
  });
  foro.caminar(foro.personajes.alex, X_ALEX_LLEGA, PISO, {
    velocidad: 220,
    z: 0.8,
  });
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

const meRecibes = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    destino: null,
    x: X_ALEX_LLEGA,
    piso: PISO,
    z: 0.8,
    lado: 1,
    accion: 'Saludar',
    gesto: { mira: 0.8, boca: 0.6, ceja: 0.7 },
  });
  Object.assign(elena, {
    oculto: false,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.6, ceja: 0.7 },
  });
  foro.globos(['elena', 'boda_g_hola']);
  foro.ordenar();
  foro.camara(600, 1560, 1150);
};

const prepararCarpa = (foro) => {
  foro.montar(FONDO_CARPA);
  for (const [clave, x] of INVITADOS) {
    foro.poner(clave, x, PISO - 50, { accion: 'Bailar', z: 0.72 });
  }
  for (const [clave, x, lado] of BARRA) {
    foro.poner(clave, x, PISO, { ropa: ROPA_BODA[clave], lado });
  }
  foro.poner('emiliano', X_EMILIANO, PISO, { oculto: true, lado: -1 });
  foro.personajes.elena.accion = 'Señalar';
  foro.globos(['elena', 'boda_g_cuba']);
  foro.camara(520, 1560, 1700, true);
  foro.ordenar();
};

const otraVezUnaCuba = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.globos();
  Object.assign(elena, { accion: 'Quietos', gesto: { mira: 0.8, boca: 0.6 } });
  Object.assign(alex, { accion: 'Escanear', gesto: { mira: -0.8, boca: 0.7 } });
  colocarEnLaMano(foro, alex, '#cubaBoda');
  corazones(foro, [290, 700]);
  foro.camara(...TOMA_DE_LA_BARRA);
};

const guardarLaCuba = (foro) => {
  foro.svg
    .querySelector('#cubaBoda')
    .setAttribute('transform', 'translate(-900 0)');
};

const estamosNerviosos = (foro) => {
  const { alex, elena } = foro.personajes;
  corazones(foro);
  guardarLaCuba(foro);
  Object.assign(elena, {
    accion: 'Quietos',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.3, ceja: 0.9 },
  });
  Object.assign(alex, {
    accion: 'Quietos',
    lado: -1,
    gesto: { mira: -0.8, boca: 0.3, ceja: 0.9 },
  });
  foro.camara(...TOMA_DE_LA_BARRA);
};

const llegaEmiliano = (foro, globos) => {
  const { alex, emiliano } = foro.personajes;
  Object.assign(emiliano, {
    oculto: false,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.8 },
  });
  Object.assign(alex, { lado: 1, accion: 'Quietos', gesto: { mira: 0.8 } });
  foro.globos(...globos);
  foro.ordenar();
  foro.camara(400, 1520, 1250);
};

const nosDaShots = (foro) => {
  const { alex, emiliano } = foro.personajes;
  llegaEmiliano(foro, [['emiliano', 'boda_g_shots']]);
  // Emiliano brinda con el brazo de afuera, para no taparle la cara a Alex.
  Object.assign(emiliano, { accion: 'Brindar', lado: 1 });
  alex.accion = 'Brindar';
  alex.gesto = { mira: 0.8, boca: 1, ceja: 0.5 };
};

const bailamos = (foro) => {
  const { alex, elena, emiliano, invitada1 } = foro.personajes;
  foro.globos();
  emiliano.oculto = true;
  invitada1.x = 1010; // para que el brazo de Alex no le tape la cara
  Object.assign(elena, { x: 480, accion: 'Bailar', lado: 1, gesto: null });
  // Alex levanta el brazo de afuera, para no taparle la cara a Elena.
  Object.assign(alex, {
    x: 680,
    accion: 'Brindar',
    lado: 1,
    gesto: { mira: -0.8, boca: 0.8 },
  });
  foro.ordenar();
  foro.camara(580, 1560, 1150);
};

const vamosAPlaticar = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    accion: 'Quietos',
    lado: -1,
    gesto: { mira: -0.8, boca: 0.7, ceja: 0.6 },
  });
  Object.assign(elena, { accion: 'De la mano', gesto: { mira: 0.8 } });
  foro.globos(['alex', 'boda_g_platicar']);
  foro.camara(580, 1560, 1150);
};

export const bodaFiesta = {
  momentos: [
    { texto: 'boda_valet', hacer: prepararCamino },
    { texto: 'boda_recibes', hacer: meRecibes },
    { texto: 'boda_carpa', hacer: prepararCarpa },
    { texto: 'boda_cuba', hacer: otraVezUnaCuba },
    { texto: 'boda_nervios', hacer: estamosNerviosos },
    {
      texto: 'boda_emiliano',
      hacer: (foro) =>
        llegaEmiliano(foro, [
          ['emiliano', 'boda_g_emiliano'],
          ['alex', 'boda_g_llegando'],
        ]),
    },
    { texto: 'boda_shots', hacer: nosDaShots },
    { texto: 'boda_bailar', hacer: bailamos },
    { texto: 'boda_platicar', hacer: vamosAPlaticar },
  ],
};
