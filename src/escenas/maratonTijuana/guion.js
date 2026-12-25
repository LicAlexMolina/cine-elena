// Película 3, escenas 1 a 6: la invitación, la llegada de Elena a Tijuana,
// los Tacos del Sam, la película en casa, el rooftop y la cena en Zuke.
import { texto } from '../../textos.js';
import { corazones } from '../comun/efectos.js';
import { escribir } from '../comun/escenografia.js';
import { colocarEnLaMano } from '../comun/enLaMano.js';
import { irEnLaKicks, pararseEnLlegadas } from '../comun/llegadas.js';
import { escribirChat } from '../comun/mensajes.js';
import {
  ROPA_ZUKE,
  abrirLaPuerta,
  prepararPasillo,
  quedarseParalizado,
  tocarLaPuerta,
} from './arreglados.js';
import { FONDO_AZOTEA } from './fondoAzotea.js';
import { FONDO_CENTRO } from './fondoCentro.js';
import { FONDO_CUARTO } from './fondoCuarto.js';
import { FONDO_SUSHI } from './fondoSushi.js';
import { FONDO_TACOS } from './fondoTacos.js';

const PISO_CAMA = 1640;
const PISO_MESA = 1590;
const X_ALEX_MESA = 360;
const X_ELENA_MESA = 580;

const ROPA_PASEO = { alex: 'Playera negra', elena: 'Blusa de día' };

export const ROPA_TIJUANA = { alex: 'Casual', elena: 'Suéter azul' };

// Elena le habla por teléfono: el globo señala fuera de la toma.
const VOZ_EN_EL_TELEFONO = { x: 850, arriba: 960 };

const CHAT = [
  ['alex', 'mar_m1'],
  ['alex', 'mar_m2'],
  ['elena', 'mar_m3'],
];

/** Pone a los dos frente a frente en una mesa. */
const sentarEnLaMesa = (foro, fondo, ropa = ROPA_TIJUANA) => {
  foro.montar(fondo);
  foro.poner('alex', X_ALEX_MESA, PISO_MESA, {
    ropa: ropa.alex,
    lado: 1,
    accion: 'Quietos',
  });
  foro.poner('elena', X_ELENA_MESA, PISO_MESA, {
    ropa: ropa.elena,
    lado: -1,
    accion: 'Quietos',
  });
  foro.camara(470, 1560, 1250, true);
  foro.ordenar();
};

const prepararInvitacion = (foro) => {
  foro.montar(FONDO_CUARTO);
  foro.poner('alex', 450, PISO_CAMA, {
    ropa: ROPA_TIJUANA.alex,
    accion: 'Escanear',
    lado: 1,
  });
  escribirChat(foro, texto('mar_chat_nombre'), CHAT);
  foro.camara(1530, 1480, 1180, true);
  foro.ordenar();
};

const meMarcas = (foro) => {
  const { alex } = foro.personajes;
  Object.assign(alex, {
    accion: 'Al teléfono',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.2, ceja: 1 },
  });
  colocarEnLaMano(foro, alex, '#celularAlex', 'Al teléfono');
  foro.globos([VOZ_EN_EL_TELEFONO, 'mar_g_voy']);
  foro.camara(500, 1450, 1150);
};

const claroQueSi = (foro) => {
  foro.svg.querySelector('#celularAlex').style.display = 'none';
  Object.assign(foro.personajes.alex, {
    accion: 'Brincar',
    gesto: { boca: 1, ceja: 0.8 },
  });
  foro.globos(['alex', 'mar_g_claro']);
  corazones(foro, [450, 620]);
};

const llegasATijuana = (foro) => pararseEnLlegadas(foro, ROPA_TIJUANA);

const teRecojo = (foro) => foro.globos(['elena', 'mar_g_hola']);

// Alex al volante y ella de copiloto, cada quien en su lugar.
const nerviosos = (foro) => {
  irEnLaKicks(foro, ROPA_TIJUANA);
  const { alex, elena } = foro.personajes;
  alex.gesto = { mira: 0, boca: 0.2, ceja: 0.9 };
  elena.gesto = { mira: -0.6, boca: 0.1, ceja: 0.9 };
  foro.camara(450, 1420, 1500, true);
};

const prepararTacos = (foro) => {
  sentarEnLaMesa(foro, FONDO_TACOS);
  escribir(foro, 'letreroTacos', texto('mar_tacos_letrero'));
};

const conTenedor = (foro) => {
  const { alex, elena } = foro.personajes;
  elena.gesto = { mira: 0, boca: 0.2, ceja: 0.8 };
  alex.gesto = { mira: 0.8, boca: 0.8, ceja: 1 };
  foro.globos(['alex', 'mar_g_tenedor']);
  foro.camara(470, 1450, 1050);
};

const teVasAlBano = (foro) => {
  const { elena } = foro.personajes;
  // Se detiene ya fuera de la mesa, todavía a la vista, para que se
  // entienda que ella es quien lo piensa.
  foro.caminar(elena, 860, PISO_MESA, { velocidad: 160 });
  foro.globos(['elena', 'mar_g_dientes', 'piensa']);
  foro.camara(620, 1600, 1400);
};

const prepararPelicula = (foro) => {
  foro.montar(FONDO_CUARTO);
  foro.ambiente('tele');
  foro.poner('alex', 340, PISO_CAMA, {
    ropa: ROPA_TIJUANA.alex,
    lado: -1,
    accion: 'Quietos',
    gesto: { mira: -0.8 },
  });
  foro.poner('elena', 560, PISO_CAMA, {
    ropa: ROPA_TIJUANA.elena,
    lado: -1,
    accion: 'Quietos',
    gesto: { mira: -0.8 },
  });
  foro.camara(380, 1560, 1400, true);
  foro.ordenar();
};

const rompimosElHielo = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, { lado: 1, gesto: { mira: 0.8, boca: 0.8 } });
  elena.gesto = { mira: -0.8, boca: 0.8 };
  corazones(foro, [450, 840]);
  foro.camara(420, 1500, 1150);
};

// Pasan por el arco del reloj, en la Kicks.
const porElCentro = (foro) => {
  irEnLaKicks(foro, ROPA_PASEO, FONDO_CENTRO);
  foro.ambiente('rodando pasandoElArco');
  const { alex, elena } = foro.personajes;
  alex.gesto = { mira: -0.6, boca: 0.8, ceja: 0.4 };
  elena.gesto = { mira: 0.6, boca: 1, ceja: 0.7 };
  foro.camara(450, 1580, 1900, true);
};

const prepararAzotea = (foro) => {
  sentarEnLaMesa(foro, FONDO_AZOTEA, ROPA_PASEO);
};

const pruebasLaCerveza = (foro) => {
  const { alex, elena } = foro.personajes;
  alex.gesto = { mira: 0.8, boca: 0.7, ceja: 0.7 };
  // Con el brazo de afuera, para no taparle la cara a Alex.
  Object.assign(elena, {
    accion: 'Brindar',
    lado: 1,
    gesto: { mira: -0.8, boca: 1 },
  });
  foro.globos(['alex', 'mar_g_cerveza'], ['elena', 'mar_g_rica']);
  foro.camara(470, 1450, 1100);
};

const prepararSushi = (foro) => {
  sentarEnLaMesa(foro, FONDO_SUSHI, ROPA_ZUKE);
  escribir(foro, 'letreroSushi', texto('mar_zuke_letrero'));
};

const comoPareja = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    x: 400,
    accion: 'De la mano',
    gesto: { mira: 0.8, boca: 0.6 },
  });
  Object.assign(elena, {
    x: 540,
    accion: 'De la mano',
    gesto: { mira: -0.8, boca: 0.6 },
  });
  corazones(foro, [470, 760]);
  foro.camara(470, 1450, 1050);
};

export const maratonInvitacion = {
  momentos: [
    { carta: ['mar_c1t', 'mar_c1s'], hacer: prepararInvitacion },
    { texto: 'mar_broma', hacer: (foro) => foro.camara(1530, 1480, 1180) },
    { texto: 'mar_papas', hacer: (foro) => foro.camara(1530, 1480, 1180) },
    { texto: 'mar_llamada', hacer: meMarcas },
    { texto: 'mar_claro', hacer: claroQueSi },
  ],
};

export const maratonLlegada = {
  momentos: [
    { carta: ['mar_c2t', 'mar_c2s'], hacer: llegasATijuana },
    { texto: 'mar_aeropuerto', hacer: teRecojo },
    { texto: 'mar_nervios', hacer: nerviosos },
    { texto: 'mar_tacos', hacer: prepararTacos },
    { texto: 'mar_tenedor', hacer: conTenedor },
    { texto: 'mar_bano', hacer: teVasAlBano },
    { texto: 'mar_casa', hacer: prepararPelicula },
    { texto: 'mar_hielo', hacer: rompimosElHielo },
  ],
};

export const maratonPaseo = {
  momentos: [
    { carta: ['mar_c3t', 'mar_c3s'], hacer: porElCentro },
    { texto: 'mar_centro', hacer: porElCentro },
    { texto: 'mar_rooftop', hacer: prepararAzotea },
    { texto: 'mar_cerveza', hacer: pruebasLaCerveza },
    { texto: 'mar_arreglo', hacer: prepararPasillo },
    { texto: 'mar_lista', hacer: tocarLaPuerta },
    { texto: 'mar_sueter', hacer: abrirLaPuerta },
    { texto: 'mar_paralizado', hacer: quedarseParalizado },
    { texto: 'mar_zuke', hacer: prepararSushi },
    { texto: 'mar_pareja', hacer: comoPareja },
  ],
};
