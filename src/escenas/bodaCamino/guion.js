// Película 2, escena 3: Alex maneja solo a la boda, se va por la libre y
// llega a la privada equivocada. La escena 11 es su regreso, ya de día.
import { extra } from '../../personajes/relleno.js';
import { colocarEnLaMano } from '../comun/enLaMano.js';
import { PIEL_MORENA } from '../comun/gente.js';
import { FONDO_DIA, FONDO_NOCHE } from './fondo.js';

const PISO_ADELANTE = 1440;
const X_MANEJANDO = 630;
const X_GUARDIA = 960;
const PISO_GUARDIA = 1520;

extra(
  'guardiaCaseta',
  { ...PIEL_MORENA, pelo: '#1f1719' },
  {
    top: '#3b4a6b',
    manga: '#3b4a6b',
    largo: 1,
    piernas: '#2b2c33',
    zapato: '#141216',
  },
);

const ponerAlexManejando = (foro, fondo) => {
  foro.montar(fondo);
  foro.ambiente('rodando');
  foro.poner('alex', X_MANEJANDO, PISO_ADELANTE, {
    ropa: 'Saco gris',
    accion: 'Manejar',
    gesto: { mira: 0 },
  });
  foro.camara(450, 1600, 1800, true);
  foro.ordenar();
};

const preparar = (foro) => {
  ponerAlexManejando(foro, FONDO_NOCHE);
  foro.poner('guardiaCaseta', X_GUARDIA, PISO_GUARDIA, {
    accion: 'Negar',
    lado: -1,
    oculto: true,
  });
};

const meFuiMal = (foro) => {
  foro.personajes.alex.gesto = { mira: 0, boca: 0.2, ceja: 0.9 };
  foro.camara(480, 1450, 1300);
};

const laCasetaEquivocada = (foro) => {
  const { alex, guardiaCaseta } = foro.personajes;
  foro.ambiente('caseta');
  guardiaCaseta.oculto = false;
  alex.gesto = { mira: 0.8, boca: 0.6, ceja: 1 };
  foro.globos(['guardiaCaseta', 'boda_g_guardia']);
  foro.ordenar();
  foro.camara(700, 1550, 1350);
};

const teMarco = (foro) => {
  const { alex, guardiaCaseta } = foro.personajes;
  foro.ambiente('rodando');
  guardiaCaseta.oculto = true;
  Object.assign(alex, {
    accion: 'Al teléfono',
    lado: -1,
    gesto: { mira: -0.5, boca: 0.7, ceja: 0.6 },
  });
  colocarEnLaMano(foro, alex, '#celularAlex', 'Al teléfono');
  foro.globos(['alex', 'boda_g_marco']);
  foro.ordenar();
  foro.camara(500, 1450, 1300);
};

export const bodaCamino = {
  momentos: [
    { carta: ['boda_c2t', 'boda_c2s'], hacer: preparar },
    { texto: 'boda_libre', hacer: meFuiMal },
    { texto: 'boda_privada', hacer: laCasetaEquivocada },
    { texto: 'boda_marco', hacer: teMarco },
  ],
};

const regresoManejando = (foro) => {
  ponerAlexManejando(foro, FONDO_DIA);
  foro.personajes.alex.gesto = { mira: 0, boca: 0.8, ceja: 0.4 };
  foro.camara(450, 1500, 1400, true);
};

export const bodaRegreso = {
  momentos: [
    { texto: 'boda_regreso', hacer: regresoManejando },
    { texto: 'boda_historia', hacer: (foro) => foro.camara(450, 1600, 1800) },
    { carta: ['boda_c6t', 'boda_c6s'] },
  ],
};
