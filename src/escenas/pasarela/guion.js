// Película 1, escena 2: la pasarela "The Light" de Katia.
import { colocarCelular } from './celular.js';
import { FONDO } from './fondo.js';
import './invitados.js';
import { escribirLetrero } from './letrero.js';

const PISO_ENTRADA = 1515;
const PISO_PUBLICO = 1540;
const PISO_TARIMA = 1245;
const ESCALA_TARIMA = 0.72;

const X_ALEX_EN_LA_ENTRADA = -120;
// Lejos de Alex, para que el celular de su mano no le tape la cara.
const X_ELENA_EN_LA_ENTRADA = -430;

// [clave, x, piso, lado]: dónde están antes de que empiece la pasarela.
const INVITADOS_AL_INICIO = [
  ['invitada1', -900, 1490, 1],
  ['invitado2', -1100, 1495, 1],
  ['invitada3', 1000, 1520, -1],
  ['invitado4', 1110, 1525, -1],
];

// [clave, x, lado]: las fotos del final, todos frente a la tarima.
const FOTOS = [
  ['invitada1', 590, 1],
  ['mama', 715, 1],
  ['katia', 840, -1],
  ['invitada3', 965, -1],
  ['invitado4', 1090, -1],
];

// [clave, x, lado]: la plática del final. Alex queda en medio.
const PLATICA = [
  ['elena', 460, 1],
  ['alex', 610, 1],
  ['sebas', 760, -1],
  ['hector', 910, -1],
];

// [clave, x, piso, lado]: el público viendo a Katia en la tarima.
const PUBLICO_EN_LA_PASARELA = [
  ['elena', 600, PISO_PUBLICO, 1],
  ['alex', 720, PISO_PUBLICO, 1],
  ['invitada1', 1180, 1530, -1],
  ['invitado2', 1290, 1525, -1],
  ['invitada3', 1400, 1520, -1],
  ['invitado4', 1500, 1525, -1],
];

const preparar = (foro) => {
  foro.montar(FONDO);
  escribirLetrero(foro, 'pas_letrero');
  for (const [clave, x, piso, lado] of INVITADOS_AL_INICIO) {
    foro.poner(clave, x, piso, { lado, accion: 'Quietos' });
  }
  foro.poner('alex', X_ALEX_EN_LA_ENTRADA, PISO_ENTRADA, {
    ropa: 'Suéter blanco',
    accion: 'Escanear',
    lado: -1,
  });
  foro.poner('elena', -1150, PISO_ENTRADA, {
    ropa: 'Suéter oscuro',
    accion: 'Quietos',
  });
  foro.poner('katia', 1300, PISO_TARIMA, {
    ropa: 'Vestido blanco',
    z: ESCALA_TARIMA,
    oculto: true,
  });
  foro.poner('sebas', 800, PISO_PUBLICO, {
    ropa: 'Camisa negra',
    oculto: true,
  });
  foro.poner('hector', 980, PISO_PUBLICO, {
    ropa: 'Camisa de rayas',
    oculto: true,
  });
  foro.poner('mama', 700, PISO_PUBLICO, {
    ropa: 'Vestido azul',
    oculto: true,
  });
  foro.camara(800, 1620, 1700, true);
  foro.ordenar();
};

const escaneaEnLaEntrada = (foro) => {
  const { alex, invitada1, invitado2 } = foro.personajes;
  foro.ambiente('escaneando');
  colocarCelular(foro, alex);
  foro.caminar(invitada1, 560, 1490, { velocidad: 320 });
  foro.caminar(invitado2, 700, 1495, { velocidad: 320 });
  foro.camara(-250, 1600, 1200);
};

const llegaElena = (foro) => {
  foro.caminar(foro.personajes.elena, X_ELENA_EN_LA_ENTRADA, PISO_ENTRADA, {
    velocidad: 240,
  });
  foro.camara(-280, 1590, 1050);
};

/** Deja a Elena frente a Alex aunque no haya terminado de caminar. */
const plantarElena = (foro, accion, gesto) => {
  Object.assign(foro.personajes.elena, {
    destino: null,
    x: X_ELENA_EN_LA_ENTRADA,
    piso: PISO_ENTRADA,
    lado: 1,
    accion,
    gesto,
  });
};

const seSaludan = (foro) => {
  plantarElena(foro, 'Saludar', { mira: 0.8, boca: 0.6 });
  foro.personajes.alex.gesto = { mira: -0.8, boca: 0.6, ceja: 0.5 };
  foro.globos(['elena', 'pas_g_hola'], ['alex', 'pas_g_hola']);
  // Más abierta que las demás: Elena saluda con el brazo de la orilla.
  foro.camara(-260, 1570, 1100);
};

const escaneaSuBoleto = (foro) => {
  plantarElena(foro, 'Quietos', { mira: 0.8, boca: 0.3 });
  foro.personajes.alex.gesto = { mira: -0.8, boca: 0.5, ceja: 0.4 };
  foro.ambiente('escaneando escaneado');
  foro.globos(['alex', 'pas_g_boleto']);
  foro.camara(-250, 1570, 1000);
};

const seVenNerviosos = (foro) => {
  plantarElena(foro, 'Quietos', { mira: 0.8, boca: 0.1, ceja: 0.8 });
  foro.personajes.alex.gesto = { mira: -0.6, boca: 0.2, ceja: 0.9 };
  foro.ambiente('escaneando');
  foro.globos();
  foro.camara(-285, 1300, 800);
};

const acomodarPublico = (foro) => {
  for (const [clave, x, piso, lado] of PUBLICO_EN_LA_PASARELA) {
    Object.assign(foro.personajes[clave], {
      destino: null,
      x,
      piso,
      lado,
      accion: 'Quietos',
      gesto: { mira: lado * 0.8, ceja: 0.4 },
    });
  }
};

const saleKatia = (foro) => {
  const { katia } = foro.personajes;
  foro.globos();
  foro.ambiente('pasarela');
  acomodarPublico(foro);
  Object.assign(katia, { oculto: false, x: 1300, piso: PISO_TARIMA });
  foro.caminar(katia, 880, PISO_TARIMA, { velocidad: 170, luego: 'Lucirse' });
  foro.ordenar();
  foro.camara(800, 1590, 1350);
};

/** Katia se toma fotos con todos frente a la tarima. */
const fotosConTodos = (foro) => {
  const { alex, elena, katia } = foro.personajes;
  foro.ambiente('');
  foro.globos(['mama', 'pas_g_fotos']);
  Object.assign(katia, { destino: null, piso: PISO_PUBLICO, z: 0.8 });
  for (const [clave, x, lado] of FOTOS) {
    Object.assign(foro.personajes[clave], {
      oculto: false,
      destino: null,
      x,
      piso: PISO_PUBLICO,
      lado,
      // Con los brazos abajo: levantados se tapaban la cara entre ellos.
      accion: 'Quietos',
      gesto: { boca: 0.9 },
    });
  }
  // Elena y Alex se quedan a un lado, fuera de la foto.
  Object.assign(elena, { x: 180, accion: 'Quietos', lado: 1, gesto: null });
  Object.assign(alex, { x: 1400, accion: 'Quietos', lado: -1, gesto: null });
  foro.ordenar();
  foro.camara(840, 1590, 1480);
};

/** Elena, Alex, Sebas y Héctor platicando al final de la noche. */
const acomodarPlatica = (foro) => {
  foro.ambiente('');
  // Ya se fue la gente. Además, el foro no redibuja a quien queda lejos de
  // la cámara, y los demás se verían donde estaban antes.
  for (const personaje of foro.todos) {
    personaje.oculto = true;
    personaje.destino = null;
  }
  for (const [clave, x, lado] of PLATICA) {
    Object.assign(foro.personajes[clave], {
      oculto: false,
      x,
      piso: PISO_PUBLICO,
      z: 0.8,
      lado,
      accion: 'Quietos',
      gesto: null,
    });
  }
  foro.ordenar();
  foro.camara(685, 1590, 1420);
};

const deAquiADonde = (foro) => {
  const { alex } = foro.personajes;
  acomodarPlatica(foro);
  Object.assign(alex, {
    accion: 'Saludar',
    lado: 1,
    gesto: { mira: 0.5, boca: 0.8, ceja: 0.7 },
  });
  foro.globos(['alex', 'pas_g_alex']);
};

const nadieDiceNada = (foro) => {
  acomodarPlatica(foro);
  for (const [clave] of PLATICA) {
    foro.personajes[clave].gesto = { boca: 0, ceja: 0.9 };
  }
  foro.globos(['sebas', 'pas_g_silencio'], ['hector', 'pas_g_silencio']);
};

const quedanParaOtroDia = (foro) => {
  const { alex, elena } = foro.personajes;
  acomodarPlatica(foro);
  elena.gesto = { mira: 0.8, boca: 0.5 };
  Object.assign(alex, { lado: -1, gesto: { mira: -0.8, boca: 0.4 } });
  foro.globos(['elena', 'pas_g_elena'], ['alex', 'pas_g_otro_dia']);
  foro.camara(685, 1590, 1420);
};

export const pasarela = {
  momentos: [
    { carta: ['pas_c1t', 'pas_c1s'], hacer: preparar },
    { texto: 'pas_patio', hacer: (foro) => foro.camara(760, 1600, 1600) },
    { texto: 'pas_entrada', hacer: escaneaEnLaEntrada },
    { texto: 'pas_llegas', hacer: llegaElena },
    { texto: 'pas_hola', hacer: seSaludan },
    { texto: 'pas_boleto', hacer: escaneaSuBoleto },
    { texto: 'pas_nervios', hacer: seVenNerviosos },
    { texto: 'pas_katia', hacer: saleKatia },
    { texto: 'pas_fotos', hacer: fotosConTodos },
    { texto: 'pas_sebas', hacer: deAquiADonde },
    { texto: 'pas_silencio', hacer: nadieDiceNada },
    { texto: 'pas_otro_dia', hacer: quedanParaOtroDia },
  ],
};
