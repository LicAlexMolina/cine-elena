// Película 2, escena 8: Alex sigue a Elena al Airbnb, con su música a
// todo volumen, y se muere de risa porque otra vez cae en todos los hoyos.
import { ROPA_BODA } from '../bodaFiesta/guion.js';
import { FONDO } from './fondo.js';

const PISO_ADELANTE = 1440;
const X_MANEJANDO = 630;

const preparar = (foro) => {
  foro.montar(FONDO);
  foro.ambiente('rodando');
  foro.poner('alex', X_MANEJANDO, PISO_ADELANTE, {
    ropa: ROPA_BODA.alex,
    accion: 'Manejar',
    gesto: { mira: -0.2, boca: 0.6 },
  });
  foro.camara(450, 1200, 900, true);
  foro.ordenar();
};

const conMiMusica = (foro) => {
  foro.personajes.alex.gesto = { mira: 0, boca: 1, ceja: 0.6 };
  foro.globos([640, 700, 'boda_g_musica']);
  foro.camara(450, 1600, 1800);
};

const rebotaTuCarro = (foro) => {
  foro.globos();
  foro.ambiente('rodando rebotando');
  foro.personajes.alex.gesto = { mira: -0.3, boca: 0.8, ceja: 1 };
  foro.camara(450, 1350, 1300);
};

const meMuerDeRisa = (foro) => {
  foro.ambiente('rodando rebotando');
  Object.assign(foro.personajes.alex, {
    accion: 'Brincar',
    gesto: { ojo: 0, boca: 1, ceja: 0.9 },
  });
  foro.globos([640, 700, 'boda_g_baches']);
  foro.camara(450, 1600, 1800);
};

export const bodaBaches = {
  momentos: [
    { texto: 'boda_seguirte', hacer: preparar },
    { texto: 'boda_musica', hacer: conMiMusica },
    { texto: 'boda_terraceria', hacer: rebotaTuCarro },
    { texto: 'boda_risa', hacer: meMuerDeRisa },
  ],
};
