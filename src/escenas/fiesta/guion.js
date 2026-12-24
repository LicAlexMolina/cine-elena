// Película 1, escenas 3 y 5: la salida de los cuatro. Primero un antro
// vacío y, después del carro, un cantabar con cantante.
import './cantante.js';
import { FONDO_ANTRO } from './fondoAntro.js';
import { FONDO_CANTABAR } from './fondoCantabar.js';

const PISO_PISTA = 1520;
const PISO_MESA = 1590;
const PISO_ESCENARIO = 1325;
const ESCALA_ESCENARIO = 0.72;

// La misma ropa que en el carro: es la misma salida.
export const ROPA_SALIDA = {
  elena: 'Chamarra negra',
  alex: 'Playera y chamarra',
  sebas: 'Gorra y lentes',
  hector: 'Playera blanca',
};

// [clave, x, lado]: el antro vacío. Alex y Héctor bailan en medio; Elena
// y Sebas, a la orilla.
const PISTA = [
  ['elena', 400, 1],
  ['sebas', 550, 1],
  ['alex', 780, 1],
  ['hector', 950, -1],
];

const X_ALEX_CON_ELENA = 540;
// Mientras Alex platica con Elena, Sebas se va de la toma.
const X_SEBAS_LEJOS = 40;
const TOMA_DE_LA_PISTA = [675, 1600, 1640];

// [clave, x]: los cuatro sentados en la mesa, mirando a la cantante.
const MESA = [
  ['sebas', 440],
  ['hector', 570],
  ['elena', 700],
  ['alex', 830],
];
const TOMA_DE_LA_MESA = [635, 1420, 1250];

const prepararAntro = (foro) => {
  foro.montar(FONDO_ANTRO);
  foro.ambiente('');
  for (const [clave, x, lado] of PISTA) {
    const ropa = ROPA_SALIDA[clave];
    foro.poner(clave, x, PISO_PISTA, { ropa, lado, accion: 'Quietos' });
  }
  foro.camara(...TOMA_DE_LA_PISTA, true);
  foro.ordenar();
};

const prepararCantabar = (foro) => {
  foro.montar(FONDO_CANTABAR);
  for (const [clave, x] of MESA) {
    foro.poner(clave, x, PISO_MESA, {
      ropa: ROPA_SALIDA[clave],
      accion: 'Quietos',
      gesto: { mira: 0.8 },
    });
  }
  foro.poner('cantante', 1300, PISO_ESCENARIO, {
    accion: 'Lucirse',
    lado: -1,
    z: ESCALA_ESCENARIO,
  });
  foro.camara(...TOMA_DE_LA_MESA, true);
  foro.ordenar();
};

/** Todos a su lugar en la mesa, por si tocaron rápido. */
const sentarEnLaMesa = (foro) => {
  foro.globos();
  for (const [clave] of MESA) {
    Object.assign(foro.personajes[clave], {
      accion: 'Quietos',
      gesto: { mira: 0.8 },
    });
  }
};

const verLaPista = (foro) => foro.camara(...TOMA_DE_LA_PISTA);

const bailoConHector = (foro) => {
  const { alex, hector } = foro.personajes;
  Object.assign(alex, { accion: 'Bailar', gesto: { boca: 1, ceja: 0.6 } });
  Object.assign(hector, { accion: 'Brincar', gesto: { boca: 1 } });
  foro.camara(865, 1570, 1000);
};

const platicoMuySerio = (foro) => {
  const { alex, elena, hector, sebas } = foro.personajes;
  Object.assign(hector, { accion: 'Bailar', gesto: null });
  Object.assign(alex, {
    x: X_ALEX_CON_ELENA,
    accion: 'Cruzar brazos',
    lado: -1,
    gesto: { mira: -0.8, boca: 0, ceja: 0.2 },
  });
  Object.assign(elena, { accion: 'Quietos', gesto: { mira: 0.8, boca: 0.2 } });
  sebas.x = X_SEBAS_LEJOS;
  foro.camara(470, 1560, 1000);
};

const veniasCruda = (foro) => {
  const { elena } = foro.personajes;
  elena.gesto = { mira: 0.8, ojo: 0.4, boca: 0.3, ceja: 0.9 };
  foro.camara(470, 1300, 900);
};

const verLaMesa = (foro) => {
  sentarEnLaMesa(foro);
  foro.camara(...TOMA_DE_LA_MESA);
};

const verALaCantante = (foro) => {
  sentarEnLaMesa(foro);
  foro.globos([1240, 690, 'fiesta_g_cantante']);
  foro.camara(1200, 1450, 1150);
};

// Brindan los de las orillas, cada uno con el brazo de afuera, para no
// taparle la cara a nadie.
const brindan = (foro) => {
  const { alex, sebas } = foro.personajes;
  sentarEnLaMesa(foro);
  Object.assign(sebas, { accion: 'Saludar', lado: 1, gesto: { boca: 0.8 } });
  Object.assign(alex, {
    accion: 'Saludar',
    lado: -1,
    gesto: { mira: -0.6, boca: 0.8 },
  });
  foro.globos([440, 870, 'fiesta_g_salud']);
  foro.camara(635, 1420, 1350);
};

export const fiestaAntro = {
  momentos: [
    { carta: ['fiesta_c1t', 'fiesta_c1s'], hacer: prepararAntro },
    { texto: 'fiesta_salimos', hacer: verLaPista },
    { texto: 'fiesta_antro', hacer: bailoConHector },
    { texto: 'fiesta_serio', hacer: platicoMuySerio },
    { texto: 'fiesta_cruda', hacer: veniasCruda },
  ],
};

export const cantabar = {
  momentos: [
    { carta: ['fiesta_c2t', 'fiesta_c2s'], hacer: prepararCantabar },
    { texto: 'fiesta_mesa', hacer: verLaMesa },
    { texto: 'fiesta_cantante', hacer: verALaCantante },
    { texto: 'fiesta_salud', hacer: brindan },
  ],
};
