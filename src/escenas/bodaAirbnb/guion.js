// Película 2, escena 9: el balconcito, su primer beso de verdad. Escena 10:
// la mañana siguiente y la despedida. Todo con discreción.
import { corazones } from '../comun/efectos.js';
import { PISO_BANCA } from '../comun/escenografia.js';
import { ROPA_BODA } from '../bodaFiesta/guion.js';
import { FONDO_BALCON } from './fondoBalcon.js';
import { FONDO_CUARTO } from './fondoCuarto.js';

const PISO = 1560;
const X_ALEX = 380;
const X_ELENA = 580;
const X_ALEX_BESO = 420;
const X_ELENA_BESO = 530;

const X_ALEX_CAMA = 320;
const X_ELENA_CAMA = 540;
const PISO_CAMA = 1640;

const X_ALEX_PUERTA = 1120;
const X_ELENA_PUERTA = 1000;

const prepararBalcon = (foro) => {
  foro.montar(FONDO_BALCON);
  foro.poner('alex', X_ALEX, PISO_BANCA, {
    ropa: ROPA_BODA.alex,
    lado: 1,
    accion: 'Sentado',
  });
  foro.poner('elena', X_ELENA, PISO_BANCA, {
    ropa: ROPA_BODA.elena,
    lado: -1,
    accion: 'Sentado',
  });
  foro.camara(480, 1700, 1500, true);
  foro.ordenar();
};

const nosVemosALosOjos = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    x: X_ALEX + 20,
    piso: PISO_BANCA + 1, // delante de ella, para que se vea su mano
    accion: 'Mano en la pierna',
    gesto: { mira: 0.8, boca: 0.3, ceja: 0.6 },
  });
  Object.assign(elena, {
    x: X_ELENA - 10,
    gesto: { mira: -0.8, boca: 0.3, ceja: 0.6 },
  });
  foro.ordenar();
  foro.camara(480, 1690, 1250);
};

const nuestroPrimerBeso = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    x: X_ALEX_BESO,
    piso: PISO_BANCA,
    accion: 'Abrazar sentado',
    gesto: { mira: 0.8, ojo: 0 },
  });
  Object.assign(elena, {
    x: X_ELENA_BESO,
    accion: 'Abrazar sentado',
    gesto: { mira: -0.8, ojo: 0 },
  });
  foro.ordenar();
  corazones(foro, [475, 740], [270, 800], [690, 790]);
  foro.camara(475, 1690, 1250);
};

const nosMetimosAlCuarto = (foro) => {
  corazones(foro);
  foro.ambiente('oscuro');
};

const prepararManana = (foro) => {
  foro.montar(FONDO_CUARTO);
  foro.poner('alex', X_ALEX_CAMA, PISO_CAMA, {
    ropa: 'Casual',
    lado: 1,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.5 },
  });
  foro.poner('elena', X_ELENA_CAMA, PISO_CAMA, {
    ropa: 'Blusa de día',
    lado: -1,
    accion: 'Quietos',
    gesto: { mira: -0.8, boca: 0.5 },
  });
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

const platicandoDeLaVida = (foro) => {
  const { alex, elena } = foro.personajes;
  alex.gesto = { mira: 0.8, boca: 0.9, ceja: 0.8 };
  elena.gesto = { mira: -0.8, boca: 0.6, ceja: 0.3 };
  corazones(foro, [330, 700]);
  foro.camara(430, 1400, 1000);
};

const meTengoQueIr = (foro) => {
  const { alex, elena } = foro.personajes;
  corazones(foro);
  Object.assign(alex, {
    ropa: ROPA_BODA.alex,
    x: X_ALEX_PUERTA,
    piso: PISO,
    lado: -1,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.4, ceja: 0.8 },
  });
  Object.assign(elena, {
    x: X_ELENA_PUERTA,
    piso: PISO,
    lado: 1,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.3, ceja: 0.8 },
  });
  foro.globos(['alex', 'boda_g_meVoy']);
  foro.ordenar();
  foro.camara(1080, 1600, 1250);
};

const nosAbrazamos = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.globos();
  Object.assign(alex, {
    x: X_ELENA_PUERTA + 110,
    accion: 'Abrazar',
    gesto: { mira: -0.8, ojo: 0 },
  });
  Object.assign(elena, { accion: 'Abrazar', gesto: { mira: 0.8, ojo: 0 } });
  corazones(foro, [1055, 720]);
  foro.camara(1060, 1560, 1100);
};

export const bodaAirbnb = {
  momentos: [
    { carta: ['boda_c4t', 'boda_c4s'], hacer: prepararBalcon },
    { texto: 'boda_balcon', hacer: (foro) => foro.camara(480, 1700, 1500) },
    { texto: 'boda_sillon', hacer: nosVemosALosOjos },
    { texto: 'boda_beso', hacer: nuestroPrimerBeso },
    { texto: 'boda_cuarto', hacer: nosMetimosAlCuarto },
    { carta: ['boda_c5t', 'boda_c5s'], hacer: prepararManana },
    { texto: 'boda_manana', hacer: (foro) => foro.camara(430, 1500, 1200) },
    { texto: 'boda_platica', hacer: platicandoDeLaVida },
    { texto: 'boda_vuelo', hacer: meTengoQueIr },
    { texto: 'boda_abrazo', hacer: nosAbrazamos },
  ],
};
