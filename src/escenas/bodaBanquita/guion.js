// Película 2, escena 6: la banquita, su primera plática de verdad. Y la
// escena 7: el piquito, ya de salida, cerca del valet.
import { corazones } from '../comun/efectos.js';
import { PISO_BANCA } from '../comun/escenografia.js';
import { FONDO_CAMINO } from '../bodaFiesta/fondoCamino.js';
import { ROPA_BODA } from '../bodaFiesta/guion.js';
import { FONDO } from './fondo.js';

const X_ALEX_BANCA = 370;
const X_ELENA_BANCA = 590;
// Más juntos, para que la mano alcance su pierna.
const X_ALEX_CERCA = 395;
const X_ELENA_CERCA = 565;

const PISO_CAMINO = 1520;
const X_PIQUITO_ALEX = 380;
const X_PIQUITO_ELENA = 500;

const preparar = (foro) => {
  foro.montar(FONDO);
  foro.poner('alex', X_ALEX_BANCA, PISO_BANCA, {
    ropa: ROPA_BODA.alex,
    lado: 1,
    accion: 'Sentado',
  });
  foro.poner('elena', X_ELENA_BANCA, PISO_BANCA, {
    ropa: ROPA_BODA.elena,
    lado: -1,
    accion: 'Sentado',
    gesto: { mira: -0.8, boca: 0.6 },
  });
  foro.camara(480, 1690, 1550, true);
  foro.ordenar();
};

const meCuentasDeTwinkie = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.ambiente('twinkie');
  elena.accion = 'Alegar sentado';
  alex.gesto = { mira: 0.8, boca: 0.4, ceja: 0.6 };
  foro.camara(560, 1450, 1250);
};

const editsDelPapa = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.ambiente('');
  Object.assign(elena, {
    accion: 'Señalar sentado',
    gesto: { mira: -0.8, boca: 0.8, ceja: 0.6 },
  });
  // Se ríe sin abrir los brazos: brincando, le tapaba el pecho a Elena.
  Object.assign(alex, { accion: 'Sentado', gesto: { boca: 1, ojo: 0 } });
  foro.globos(['elena', 'boda_g_papa'], ['alex', 'boda_g_risa']);
  foro.camara(480, 1690, 1300);
};

const laManoEnTuPierna = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.globos();
  Object.assign(alex, {
    x: X_ALEX_CERCA,
    piso: PISO_BANCA + 1, // delante de ella, para que se vea su mano
    accion: 'Mano en la pierna',
    gesto: { mira: 0.8, boca: 0.4, ceja: 0.7 },
  });
  Object.assign(elena, {
    x: X_ELENA_CERCA,
    accion: 'Sentado',
    gesto: { mira: -0.8, boca: 0.7, ceja: 0.3 },
  });
  foro.ordenar();
  corazones(foro, [480, 760]);
  foro.camara(480, 1690, 1300);
};

const todaLaNoche = (foro) => {
  corazones(foro, [480, 760]);
  foro.camara(480, 1690, 1550);
};

const prepararSalida = (foro) => {
  foro.montar(FONDO_CAMINO);
  foro.poner('alex', X_PIQUITO_ALEX, PISO_CAMINO, {
    ropa: ROPA_BODA.alex,
    lado: 1,
    accion: 'De la mano',
  });
  foro.poner('elena', X_PIQUITO_ELENA + 60, PISO_CAMINO, {
    ropa: ROPA_BODA.elena,
    lado: -1,
    accion: 'De la mano',
  });
  foro.camara(470, 1560, 1250, true);
  foro.ordenar();
};

const batallasConLosTacones = (foro) => {
  const { elena } = foro.personajes;
  Object.assign(elena, {
    accion: 'Sorpresa',
    gesto: { mira: -0.4, boca: 0.7, ceja: 1 },
  });
  foro.camara(470, 1560, 1150);
};

const meRobasUnBeso = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(elena, {
    x: X_PIQUITO_ELENA,
    accion: 'Abrazar',
    gesto: { mira: -0.8, ojo: 0, boca: 0.2 },
  });
  Object.assign(alex, {
    accion: 'Sorpresa',
    gesto: { mira: 0.8, boca: 0.3, ceja: 1.1 },
  });
  corazones(foro, [440, 720]);
  foro.camara(440, 1450, 950);
};

const nuestroPrimerBeso = (foro) => {
  foro.personajes.alex.gesto = { mira: 0.8, ojo: 0, boca: 0.3 };
  corazones(foro, [440, 660], [230, 720], [650, 720]);
};

const nosSigues = (foro) => {
  const { alex, elena } = foro.personajes;
  corazones(foro);
  Object.assign(elena, {
    x: X_PIQUITO_ELENA + 60,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.7 },
  });
  Object.assign(alex, { accion: 'Quietos', gesto: { mira: 0.8, boca: 1 } });
  foro.globos(['elena', 'boda_g_sigues']);
  foro.camara(470, 1560, 1150);
};

export const bodaBanquita = {
  momentos: [
    { texto: 'boda_banquita', hacer: preparar },
    { texto: 'boda_twinkie', hacer: meCuentasDeTwinkie },
    { texto: 'boda_papa', hacer: editsDelPapa },
    { texto: 'boda_pierna', hacer: laManoEnTuPierna },
    { texto: 'boda_noche', hacer: todaLaNoche },
  ],
};

export const bodaPiquito = {
  momentos: [
    { carta: ['boda_c3t', 'boda_c3s'], hacer: prepararSalida },
    { texto: 'boda_salida', hacer: (foro) => foro.camara(470, 1560, 1250) },
    { texto: 'boda_tacones', hacer: batallasConLosTacones },
    { texto: 'boda_piquito', hacer: meRobasUnBeso },
    { texto: 'boda_primer', hacer: nuestroPrimerBeso },
    { texto: 'boda_sigues', hacer: nosSigues },
  ],
};
