// Película 2, escena 4: Elena, nerviosa, espera a Alex en su carro con
// "Drop Dead" de Olivia Rodrigo y el celular cargando.
import { FONDO } from './fondo.js';

const PISO_ADELANTE = 1440;
const X_ELENA = 630;

const preparar = (foro) => {
  foro.montar(FONDO);
  foro.poner('elena', X_ELENA, PISO_ADELANTE, {
    ropa: 'Vestido verde',
    accion: 'Quietos',
    gesto: { mira: -0.6, boca: 0.2, ceja: 0.9 },
  });
  foro.camara(500, 1500, 1500, true);
  foro.ordenar();
};

const ponesTuCancion = (foro) => {
  foro.personajes.elena.gesto = { mira: 0, ojo: 0.4, boca: 0.6, ceja: 0.5 };
  foro.globos([640, 720, 'boda_g_cancion']);
  foro.camara(600, 1300, 1100);
};

export const bodaEspera = {
  momentos: [
    { texto: 'boda_espera', hacer: preparar },
    { texto: 'boda_cancion', hacer: ponesTuCancion },
  ],
};
