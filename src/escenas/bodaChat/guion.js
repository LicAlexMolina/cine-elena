// Película 2, escena 1: el chat del viernes y el del sábado, mientras Alex
// come en Val'Quirico con su mamá, Katia y su prima.
import { texto } from '../../textos.js';
import { colocarEnLaMano } from '../comun/enLaMano.js';
import { escribirChat } from '../comun/mensajes.js';
import { FONDO } from './fondo.js';
import './gente.js';

const PISO_MESA = 1590;

// [clave, x, ropa]: en la mesa. Alex va en la orilla, junto al celular.
const MESA = [
  ['mama', 300, 'Blusa blanca'],
  ['katia', 460, 'Blusa rosa'],
  ['prima', 620, null],
  ['alex', 800, 'Camisa azul'],
];

// Cada momento enseña la plática hasta ese mensaje. Para cambiar lo que
// dicen, cambia los textos `boda_m...` en textos.js.
const VIERNES = [
  ['alex', 'boda_m1'],
  ['alex', 'boda_m2'],
  ['elena', 'boda_m3'],
  ['elena', 'boda_m4'],
];
const SABADO = [
  ['alex', 'boda_m5'],
  ['elena', 'boda_m6'],
  ['alex', 'boda_m7'],
];
const FOTO = [
  ...SABADO,
  ['foto', 'elena', 'Vestido verde'],
  ['alex', 'boda_m8'],
];
const DESAYUNO = [...FOTO, ['alex', 'boda_m9'], ['elena', 'boda_m10']];
const CENA = [...DESAYUNO, ['alex', 'boda_m11'], ['elena', 'boda_m12']];

const verElCelular = (foro, mensajes) => {
  escribirChat(foro, texto('boda_chat_nombre'), mensajes);
  foro.camara(1430, 1480, 1180);
};

const preparar = (foro) => {
  foro.montar(FONDO);
  for (const [clave, x, ropa] of MESA) {
    const opciones = { accion: 'Quietos', gesto: { mira: 0.4 } };
    if (ropa) opciones.ropa = ropa;
    foro.poner(clave, x, PISO_MESA, opciones);
  }
  verElCelular(foro, VIERNES.slice(0, 2));
  foro.camara(1430, 1480, 1180, true);
  foro.ordenar();
};

const verValquirico = (foro) => {
  const { alex, mama } = foro.personajes;
  Object.assign(alex, {
    accion: 'Escanear',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.7, ceja: 0.6 },
  });
  colocarEnLaMano(foro, alex, '#celularAlex');
  mama.gesto = { mira: 0.8, boca: 0.6, ceja: 0.5 };
  foro.globos([470, 740, 'boda_g_mama']);
  foro.camara(570, 1500, 1480);
};

const mostrarChat = (mensajes) => (foro) => {
  foro.globos();
  verElCelular(foro, mensajes);
};

export const bodaChat = {
  momentos: [
    { carta: ['boda_c1t', 'boda_c1s'], hacer: preparar },
    { texto: 'boda_chat', hacer: mostrarChat(VIERNES.slice(0, 2)) },
    { texto: 'boda_viernes', hacer: mostrarChat(VIERNES) },
    { texto: 'boda_valquirico', hacer: verValquirico },
    { texto: 'boda_presumeme', hacer: mostrarChat(SABADO) },
    { texto: 'boda_foto', hacer: mostrarChat(FOTO) },
    { texto: 'boda_desayuno', hacer: mostrarChat(DESAYUNO) },
    { texto: 'boda_cena', hacer: mostrarChat(CENA) },
  ],
};
