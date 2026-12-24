// Película 2, escena 2: en el depa de Katia, Elena los invita a la boda.
// Katia no quiere ir, Alex le pide el carro y se arregla.
import { texto } from '../../textos.js';
import { escribirChat } from '../comun/mensajes.js';
import { FONDO } from './fondo.js';

const PISO_SILLON = 1560;
const X_KATIA = 320;
const X_ALEX = 600;

const INVITACION = [['elena', 'boda_m13']];
const VOY_SOLO = [...INVITACION, ['alex', 'boda_m14'], ['elena', 'boda_m15']];
const LEJOS = [...VOY_SOLO, ['elena', 'boda_m16']];
const UBICACION = [...LEJOS, ['alex', 'boda_m17']];
const AIRBNB = [...UBICACION, ['alex', 'boda_m18'], ['elena', 'boda_m19']];

const verElCelular = (foro, mensajes) => {
  foro.globos();
  escribirChat(foro, texto('boda_chat_nombre'), mensajes);
  foro.camara(1480, 1480, 1180);
};

const mostrarChat = (mensajes) => (foro) => verElCelular(foro, mensajes);

const preparar = (foro) => {
  foro.montar(FONDO);
  foro.poner('katia', X_KATIA, PISO_SILLON, {
    ropa: 'Blusa rosa',
    accion: 'Quietos',
  });
  foro.poner('alex', X_ALEX, PISO_SILLON, {
    ropa: 'Camisa azul',
    accion: 'Escanear',
    lado: 1,
  });
  verElCelular(foro, INVITACION);
  foro.camara(1480, 1480, 1180, true);
  foro.ordenar();
};

const katiaNoQuiere = (foro) => {
  const { alex, katia } = foro.personajes;
  Object.assign(alex, {
    accion: 'Señalar',
    lado: -1,
    gesto: { mira: -0.8, boca: 0.7, ceja: 0.7 },
  });
  Object.assign(katia, {
    accion: 'Negar',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.3 },
  });
  foro.globos([340, 830, 'boda_g_katia']);
  foro.camara(470, 1520, 1150);
};

const mePrestaElCarro = (foro) => {
  const { alex, katia } = foro.personajes;
  Object.assign(alex, { accion: 'Pedir', lado: -1, gesto: { mira: -0.8 } });
  Object.assign(katia, {
    accion: 'Saludar',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.7 },
  });
  foro.globos([640, 760, 'boda_g_carro'], [300, 860, 'boda_g_katia2']);
  foro.camara(470, 1520, 1150);
};

const meArreglo = (foro) => {
  const { alex, katia } = foro.personajes;
  foro.globos();
  katia.accion = 'Quietos';
  Object.assign(alex, {
    ropa: 'Saco gris',
    accion: 'Lucirse',
    gesto: { boca: 0.9 },
  });
  foro.camara(560, 1520, 1100);
};

export const bodaDepa = {
  momentos: [
    { texto: 'boda_depa', hacer: preparar },
    { texto: 'boda_katia', hacer: katiaNoQuiere },
    { texto: 'boda_bienvenido', hacer: mostrarChat(VOY_SOLO) },
    { texto: 'boda_lejos', hacer: mostrarChat(LEJOS) },
    { texto: 'boda_carro', hacer: mePrestaElCarro },
    { texto: 'boda_airbnb', hacer: mostrarChat(AIRBNB) },
    { texto: 'boda_arreglo', hacer: meArreglo },
  ],
};
