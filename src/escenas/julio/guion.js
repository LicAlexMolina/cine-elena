// Película 5: Elena llega a Tijuana, la fiesta va de salto y el sábado 4
// de julio Alex le enseña el videojuego de los castores, donde le pide que
// sea su novia. Cierra en el Valle de Guadalupe.
import { texto } from '../../textos.js';
import { corazones } from '../comun/efectos.js';
import { escribir } from '../comun/escenografia.js';
import { FONDO_AEROPUERTO } from '../maratonTijuana/fondoAeropuerto.js';
import { FONDO_CUARTO_DIA } from '../maratonTijuana/fondoCuarto.js';
import { ROPA_TIJUANA } from '../maratonTijuana/guion.js';
import { FONDO_VALLE } from './fondoValle.js';
import './gente.js';
import { CENTRO_JUEGO, JUEGO } from './juego.js';

const PISO = 1540;
const PISO_CAMA = 1640;
const PISO_MESA = 1590;
const INTENTOS_ANTES_DE_LA_HISTORIA = 5;

const ROPA_VALLE = { alex: 'Camisa azul oscuro', elena: 'Bufanda amarilla' };

// [clave, x, ropa]: la mesa del Valle. Elena y Alex juntos en medio.
const MESA_VALLE = [
  ['katia', 290, 'Vestido lila'],
  ['sebas', 440, 'Camisa negra'],
  ['alex', 590, ROPA_VALLE.alex],
  ['elena', 740, ROPA_VALLE.elena],
  ['amigaPelirroja', 890, null],
];

const escribirJuego = (foro) => {
  escribir(foro, 'juegoTitulo', texto('jul_juego_titulo'));
  escribir(foro, 'juegoModo', texto('jul_juego_modo'));
  escribir(foro, 'juegoPerdiste', texto('jul_juego_perdiste'));
  escribir(foro, 'juegoPregunta', texto('jul_juego_pregunta'));
  escribir(foro, 'juegoSi1', texto('jul_juego_si'));
  escribir(foro, 'juegoSi2', texto('jul_juego_si'));
};

const prepararAeropuerto = (foro) => {
  foro.montar(FONDO_AEROPUERTO);
  foro.poner('alex', 600, PISO, {
    ropa: ROPA_TIJUANA.alex,
    lado: 1,
    accion: 'Saludar',
  });
  foro.poner('elena', 800, PISO, {
    ropa: ROPA_TIJUANA.elena,
    lado: -1,
    accion: 'Abrazar',
    gesto: { ojo: 0, boca: 0.9 },
  });
  corazones(foro, [700, 760]);
  foro.camara(700, 1600, 1350, true);
  foro.ordenar();
};

const prepararCuarto = (foro) => {
  foro.montar(`${FONDO_CUARTO_DIA}${JUEGO}`);
  escribirJuego(foro);
  foro.poner('alex', 340, PISO_CAMA, {
    ropa: ROPA_TIJUANA.alex,
    lado: 1,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.6 },
  });
  foro.poner('elena', 560, PISO_CAMA, {
    ropa: 'Blusa de día',
    lado: -1,
    accion: 'Quietos',
    gesto: { mira: -0.8, boca: 0.6 },
  });
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

const loPruebas = (foro) => {
  foro.ambiente('');
  foro.personajes.alex.gesto = { mira: 0.8, boca: 0.8, ceja: 0.7 };
  foro.globos([360, 860, 'jul_g_probar']);
  foro.camara(450, 1500, 1200);
};

const verElJuego = (foro, clases) => {
  foro.globos();
  foro.ambiente(clases);
  foro.camara(CENTRO_JUEGO.x, CENTRO_JUEGO.abajo, 1150);
};

const perdiste = (foro) => {
  verElJuego(foro, 'perdiste');
  const intento = INTENTOS_ANTES_DE_LA_HISTORIA - 1;
  escribir(foro, 'juegoIntento', `${texto('jul_juego_intento')} ${intento}`);
};

const teRespondo = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.ambiente('');
  Object.assign(elena, {
    x: 500,
    accion: 'Abrazar',
    gesto: { mira: -0.8, ojo: 0, boca: 1 },
  });
  Object.assign(alex, {
    x: 400,
    accion: 'Abrazar',
    gesto: { mira: 0.8, ojo: 0, boca: 0.9 },
  });
  foro.globos([520, 820, 'jul_g_si']);
  corazones(foro, [450, 800], [300, 950], [600, 950]);
  foro.camara(450, 1500, 1150);
};

const prepararValle = (foro) => {
  foro.montar(FONDO_VALLE);
  for (const [clave, x, ropa] of MESA_VALLE) {
    const opciones = { accion: 'Quietos', lado: x < 600 ? 1 : -1 };
    if (ropa) opciones.ropa = ropa;
    foro.poner(clave, x, PISO_MESA, opciones);
  }
  foro.camara(590, 1560, 1700, true);
  foro.ordenar();
};

// Brindan los de las orillas, con el brazo de afuera, para no taparle la
// cara a nadie; Elena y Alex se ven el uno al otro.
const brindamos = (foro) => {
  const { alex, elena } = foro.personajes;
  for (const [clave, x] of MESA_VALLE) {
    Object.assign(foro.personajes[clave], {
      accion: 'Brindar',
      lado: x < 600 ? -1 : 1,
      gesto: { boca: 1 },
    });
  }
  Object.assign(alex, { accion: 'Quietos', gesto: { mira: 0.8, boca: 1 } });
  Object.assign(elena, { accion: 'Quietos', gesto: { mira: -0.8, boca: 1 } });
  foro.globos([665, 780, 'jul_g_salud']);
  corazones(foro, [665, 680]);
  foro.camara(590, 1560, 1700);
};

export const julio = {
  momentos: [
    { carta: ['jul_c1t', 'jul_c1s'], hacer: prepararAeropuerto },
    { texto: 'jul_invitacion', hacer: (foro) => foro.camara(700, 1600, 1350) },
    { texto: 'jul_aeropuerto', hacer: (foro) => foro.camara(700, 1600, 1350) },
    { carta: ['jul_c2t', 'jul_c2s'] },
    { carta: ['jul_c3t', 'jul_c3s'], hacer: prepararCuarto },
    { texto: 'jul_manana', hacer: (foro) => foro.camara(450, 1600, 1500) },
    { texto: 'jul_pregunta', hacer: loPruebas },
    { texto: 'jul_link', hacer: (foro) => verElJuego(foro, 'jugando') },
    { texto: 'jul_saltar', hacer: (foro) => verElJuego(foro, 'jugando') },
    { texto: 'jul_perdiste', hacer: perdiste },
    { texto: 'jul_quinto', hacer: (foro) => verElJuego(foro, 'historia') },
    {
      texto: 'jul_novia',
      hacer: (foro) => verElJuego(foro, 'historia'),
    },
    {
      texto: 'jul_rapido',
      hacer: (foro) => verElJuego(foro, 'historia respuesta'),
    },
    { texto: 'jul_si', hacer: teRespondo },
    { carta: ['jul_c4t', 'jul_c4s'], hacer: prepararValle },
    { texto: 'jul_valle', hacer: (foro) => foro.camara(590, 1560, 1700) },
    { texto: 'jul_brindis', hacer: brindamos },
  ],
};
