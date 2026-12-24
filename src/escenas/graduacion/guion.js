// Película 1, escena 7: la graduación de Katia en la Anáhuac. Elena ve a
// Alex en la pantalla gigante, lo saluda muy tímida y su tío le echa
// carrilla. Cierra con la plática por Instagram.
import { texto } from '../../textos.js';
import { corazones } from '../comun/efectos.js';
import '../pasarela/invitados.js';
import { CHAT, escribirChat } from './chat.js';
import { FONDO } from './fondo.js';
import { ponerEnPantalla, vaciarPantalla } from './pantalla.js';
import './tio.js';

const PISO_SENTADOS = 1590;
const PISO_PARADOS = 1560;
const PISO_ESCENARIO = 1330;
const ESCALA_ESCENARIO = 0.7;

const X_ELENA_SENTADA = -380;
const X_ELENA_SALUDANDO = 850;
// Con Sebas, Elena queda fuera de la toma del tío y Alex: ya se fue.
const X_ELENA_CON_SEBAS = 990;
const X_SEBAS = 1110;
// A la derecha de Sebas, para que él no la tape.
const X_KATIA = 1310;

const ROPA_ALEX = 'Saco gris';
const ROPA_ELENA = 'Suéter gris';

// [clave, x]: el público sentado, todos viendo hacia el escenario.
const PUBLICO = [
  ['elena', X_ELENA_SENTADA],
  ['invitada3', -180],
  ['invitado4', 140],
  ['tio', 520],
  ['alex', 690],
];

const VIENDO_EL_ESCENARIO = { mira: 0.8 };

const escribirLetrero = (foro) => {
  const letrero = foro.svg.querySelector('#letreroGraduacion');
  letrero.textContent = texto('grad_letrero');
};

const preparar = (foro) => {
  foro.montar(`${FONDO}${CHAT}`);
  escribirLetrero(foro);
  escribirChat(foro, texto('grad_chat_nombre'));
  for (const [clave, x] of PUBLICO) {
    foro.poner(clave, x, PISO_SENTADOS, {
      accion: 'Quietos',
      gesto: VIENDO_EL_ESCENARIO,
    });
  }
  foro.personajes.alex.ropa = ROPA_ALEX;
  foro.personajes.elena.ropa = ROPA_ELENA;
  foro.poner('sebas', X_SEBAS, PISO_PARADOS, {
    ropa: 'Camisa negra',
    accion: 'Quietos',
    gesto: VIENDO_EL_ESCENARIO,
  });
  foro.poner('katia', 1530, PISO_ESCENARIO, {
    ropa: 'Vestido de gala',
    z: ESCALA_ESCENARIO,
  });
  foro.camara(950, 1640, 1750, true);
  foro.ordenar();
};

const verElEscenario = (foro) => {
  foro.caminar(foro.personajes.katia, X_KATIA, PISO_ESCENARIO, {
    velocidad: 150,
    luego: 'Lucirse',
  });
  foro.camara(950, 1640, 1750);
};

const verAlTio = (foro) => {
  vaciarPantalla(foro);
  foro.camara(610, 1500, 1000);
};

const salgoEnLaPantalla = (foro) => {
  ponerEnPantalla(foro, 'alex', ROPA_ALEX);
  foro.personajes.alex.gesto = { mira: 0.8, boca: 0.6 };
  foro.camara(650, 1300, 1150);
};

const meVesEnLaPantalla = (foro) => {
  ponerEnPantalla(foro, 'alex', ROPA_ALEX);
  foro.personajes.elena.gesto = { mira: 0.9, boca: 1, ceja: 0.9 };
  foro.globos(['elena', 'grad_g_guapo']);
  corazones(foro, [-300, 700]);
  foro.camara(-330, 1450, 900);
};

/** Elena platica con Sebas, aunque no haya terminado de caminar. */
const platicarConSebas = (foro) => {
  const { elena, sebas } = foro.personajes;
  Object.assign(elena, {
    destino: null,
    x: X_ELENA_CON_SEBAS,
    piso: PISO_PARADOS,
    lado: 1,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.6 },
  });
  Object.assign(sebas, {
    lado: -1,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.6 },
  });
};

const vasPrimeroConSebas = (foro) => {
  const { alex, elena } = foro.personajes;
  vaciarPantalla(foro);
  foro.globos();
  corazones(foro);
  alex.gesto = { mira: 0.8, boca: 0.3 };
  foro.caminar(elena, X_ELENA_CON_SEBAS, PISO_PARADOS, {
    velocidad: 420,
    alLlegar: () => platicarConSebas(foro),
  });
  foro.camara(900, 1500, 1250);
};

const vienesRapidoConmigo = (foro) => {
  const { alex, elena, sebas } = foro.personajes;
  Object.assign(sebas, { accion: 'Quietos', gesto: null });
  Object.assign(elena, {
    destino: null,
    x: X_ELENA_SALUDANDO,
    piso: PISO_PARADOS,
    lado: -1,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.4, ceja: 0.9 },
  });
  alex.gesto = { mira: 0.8, boca: 0.6 };
  foro.globos(['elena', 'grad_g_hola']);
  foro.camara(700, 1500, 1050);
};

const elTioEchaCarrilla = (foro, globo) => {
  const { alex, tio } = foro.personajes;
  platicarConSebas(foro);
  tio.gesto = { mira: 0.9, boca: 0.7, ceja: 1 };
  alex.gesto = { mira: -0.6, boca: 0.3, ceja: 0.9 };
  foro.globos(globo);
  foro.camara(610, 1500, 1000);
};

const verElChat = (foro) => {
  platicarConSebas(foro);
  foro.globos();
  foro.ambiente('chat');
  foro.camara(800, 1560, 1300);
};

export const graduacion = {
  momentos: [
    { carta: ['grad_c1t', 'grad_c1s'], hacer: preparar },
    { texto: 'grad_lugar', hacer: verElEscenario },
    { texto: 'grad_tio', hacer: verAlTio },
    { texto: 'grad_pantalla', hacer: salgoEnLaPantalla },
    { texto: 'grad_guapo', hacer: meVesEnLaPantalla },
    { texto: 'grad_sebas', hacer: vasPrimeroConSebas },
    { texto: 'grad_saludo', hacer: vienesRapidoConmigo },
    {
      texto: 'grad_carrilla',
      hacer: (foro) => elTioEchaCarrilla(foro, ['tio', 'grad_g_quien']),
    },
    {
      texto: 'grad_amiga',
      hacer: (foro) => elTioEchaCarrilla(foro, ['alex', 'grad_g_amiga']),
    },
    {
      texto: 'grad_mirate',
      hacer: (foro) => elTioEchaCarrilla(foro, ['tio', 'grad_g_mirate']),
    },
    { texto: 'grad_instagram', hacer: verElChat },
    { carta: ['grad_c2t', 'grad_c2s'] },
  ],
};
