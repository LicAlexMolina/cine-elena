// Película 3, escenas 12 a 14: La Jolla, el restaurante con los viejitos
// y Coronado. Elena trae la medalla de Alex todo el día.
import { corazones } from '../comun/efectos.js';
import { colocarEnElPecho, colocarEnLaMano } from '../comun/enLaMano.js';
import { acostarEnSusPiernas } from './acostada.js';
import {
  abrazarseEnLaPlaya,
  dormirseTantito,
  platicarDeLaVida,
  tirarseEnLaPlaya,
} from './coronado.js';
import { FONDO_RESTAURANTE } from './fondoRestaurante.js';
import { FONDO_BANCA, FONDO_JOLLA } from './fondos.js';
import './gente.js';
import { ponerMarcador } from './marcador.js';
import { felicitanAElena } from './parque.js';

const PISO = 1540;
const PISO_MESA = 1590;

// [clave, x, escala]: la familia en su mesa, enfrente de los viejitos.
const PISO_FAMILIA = 1530;
const FAMILIA = [
  ['papa', -205, 0.7],
  ['hijo', -108, 0.52],
  ['hija', -14, 0.5],
  ['mamaDeLaFamilia', 88, 0.7],
];
const TOMA_CON_LA_FAMILIA = [220, 1630, 1890];

const ROPA_JOLLA = { alex: 'Camisa remangada', elena: 'Blusa roja' };

// Cuántas felicitaciones lleva cada quien en cada momento. A Alex solo le
// tocó una: la de su bigote.
const FELICITACIONES = {
  senora: { elena: 1, alex: 0 },
  falda: { elena: 2, alex: 0 },
  familia: { elena: 3, alex: 0 },
  mesera: { elena: 4, alex: 0 },
  bigote: { elena: 4, alex: 1 },
  pastel: { elena: 5, alex: 1 },
};

/** Elena siempre trae la medalla; se vuelve a poner donde esté ella. */
const ponerMedalla = (foro) =>
  colocarEnElPecho(foro, foro.personajes.elena, '#medalla');

const ponerALosDos = (foro, fondo, piso, xAlex, xElena) => {
  foro.montar(fondo);
  foro.poner('alex', xAlex, piso, {
    ropa: ROPA_JOLLA.alex,
    lado: 1,
    accion: 'Quietos',
  });
  foro.poner('elena', xElena, piso, {
    ropa: ROPA_JOLLA.elena,
    lado: -1,
    accion: 'Quietos',
  });
};

const prepararJolla = (foro) => {
  ponerALosDos(foro, FONDO_JOLLA, PISO, 330, 570);
  ponerMedalla(foro);
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

const fotoEnLaRoca = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, { x: 380, accion: 'Lucirse', gesto: { boca: 1 } });
  Object.assign(elena, { x: 520, accion: 'Lucirse', gesto: { boca: 1 } });
  ponerMedalla(foro);
  foro.camara(450, 1600, 1500);
};

const lasFocas = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(elena, { x: 570, accion: 'Señalar', lado: 1 });
  Object.assign(alex, {
    x: 330,
    accion: 'Quietos',
    gesto: { mira: 0.8, ceja: 0.9 },
  });
  ponerMedalla(foro);
  foro.globos(['elena', 'mar_g_focas']);
  foro.camara(620, 1600, 1500);
};

const laSenoraQueVende = (foro) =>
  felicitanAElena(foro, {
    ropa: ROPA_JOLLA,
    senora: 'senora',
    globos: [
      ['senora', 'mar_g_senora'],
      ['elena', 'mar_g_cansado'],
    ],
    cuenta: FELICITACIONES.senora,
  });

const leGustaTuFalda = (foro) =>
  felicitanAElena(foro, {
    ropa: ROPA_JOLLA,
    senora: 'senora2',
    globos: [['senora2', 'mar_g_falda']],
    cuenta: FELICITACIONES.falda,
  });

const enLaBanca = (foro) => {
  ponerALosDos(foro, FONDO_BANCA, PISO, 330, 570);
  acostarEnSusPiernas(foro);
  corazones(foro, [330, 900]);
  foro.camara(460, 1690, 1360, true);
  ponerMarcador(foro, FELICITACIONES.falda);
};

const sentarALaFamilia = (foro) => {
  for (const [clave, x, z] of FAMILIA) {
    foro.poner(clave, x, PISO_FAMILIA, {
      z,
      accion: 'Quietos',
      gesto: { mira: 0.8, boca: 0.7 },
    });
  }
};

const prepararRestaurante = (foro) => {
  ponerALosDos(foro, FONDO_RESTAURANTE, PISO_MESA, 340, 600);
  foro.poner('viejito', 1100, PISO_MESA - 70, {
    lado: 1,
    z: 0.66,
    accion: 'Quietos',
  });
  foro.poner('viejita', 1240, PISO_MESA - 70, {
    lado: -1,
    z: 0.66,
    accion: 'Quietos',
  });
  foro.poner('mesera', 790, PISO, { lado: -1, oculto: true });
  sentarALaFamilia(foro);
  foro.svg.querySelector('#pastel').style.display = 'none';
  Object.assign(foro.personajes.alex, { lado: -1, gesto: { mira: -0.8 } });
  foro.personajes.elena.gesto = { mira: -0.8, boca: 0.4, ceja: 0.8 };
  foro.personajes.papa.gesto = { mira: 0.8, boca: 1, ceja: 0.8 };
  foro.globos(['papa', 'mar_g_corriste']);
  ponerMedalla(foro);
  foro.camara(...TOMA_CON_LA_FAMILIA, true);
  foro.ordenar();
  ponerMarcador(foro, FELICITACIONES.falda);
};

const otraVezEnTuPapel = (foro) => {
  const { alex, elena, papa } = foro.personajes;
  Object.assign(elena, {
    accion: 'Lucirse',
    gesto: { mira: -0.8, boca: 1, ceja: 0.5 },
  });
  alex.gesto = { mira: 0.8, boca: 1, ceja: 0.6 };
  papa.gesto = { mira: 0.8, boca: 0.6 };
  foro.globos(['elena', 'mar_g_corri'], ['mamaDeLaFamilia', 'mar_g_familia']);
  foro.camara(...TOMA_CON_LA_FAMILIA);
  ponerMarcador(foro, FELICITACIONES.familia);
};

const laMesera = (foro) => {
  const { alex, elena, mesera } = foro.personajes;
  Object.assign(mesera, {
    oculto: false,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.8 },
  });
  Object.assign(elena, { accion: 'Quietos', gesto: { mira: 0.8, boca: 1 } });
  Object.assign(alex, { lado: 1, gesto: { mira: 0.8, boca: 0.6 } });
  foro.globos(['mesera', 'mar_g_mesera']);
  foro.ordenar();
  foro.camara(560, 1600, 1400);
  ponerMarcador(foro, FELICITACIONES.mesera);
};

const buenBigote = (foro) => {
  const { alex, elena, mesera, papa } = foro.personajes;
  mesera.oculto = true;
  papa.gesto = { mira: 0.8, boca: 1, ceja: 0.6 };
  alex.gesto = { mira: -0.8, boca: 1, ceja: 1 };
  elena.gesto = { mira: -0.8, boca: 1 };
  foro.globos(['papa', 'mar_g_bigote'], ['alex', 'mar_g_gracias']);
  foro.ordenar();
  foro.camara(...TOMA_CON_LA_FAMILIA);
  ponerMarcador(foro, FELICITACIONES.bigote);
};

const losViejitos = (foro) => {
  const { alex, elena, mesera } = foro.personajes;
  foro.globos();
  mesera.oculto = true;
  alex.gesto = { mira: 0.8, boca: 0.5 };
  Object.assign(elena, { lado: 1, gesto: { mira: 0.8, boca: 0.5 } });
  corazones(foro, [1170, 900]);
  ponerMarcador(foro);
  foro.ordenar();
  foro.camara(1050, 1580, 1150);
};

const tomasLaFoto = (foro) => {
  const { elena } = foro.personajes;
  Object.assign(elena, { accion: 'Escanear', lado: 1 });
  colocarEnLaMano(foro, elena, '#camaraElena');
  foro.camara(800, 1580, 1300);
};

const elPastel = (foro) => {
  const { alex, elena, mesera } = foro.personajes;
  corazones(foro);
  foro.svg.querySelector('#camaraElena').style.display = 'none';
  foro.svg.querySelector('#pastel').style.display = '';
  Object.assign(mesera, { oculto: false, accion: 'Lucirse' });
  Object.assign(elena, { lado: -1, accion: 'Sorpresa', gesto: { boca: 1 } });
  alex.gesto = { mira: 0.8, boca: 1 };
  foro.ordenar();
  foro.camara(560, 1600, 1400);
  ponerMarcador(foro, FELICITACIONES.pastel);
};

export const maratonJolla = {
  momentos: [
    { carta: ['mar_c6t', 'mar_c6s'], hacer: prepararJolla },
    { texto: 'mar_jolla', hacer: fotoEnLaRoca },
    { texto: 'mar_focas', hacer: lasFocas },
    { texto: 'mar_senora', hacer: laSenoraQueVende },
    { texto: 'mar_falda', hacer: leGustaTuFalda },
    { texto: 'mar_banca', hacer: enLaBanca },
    { texto: 'mar_restaurante', hacer: prepararRestaurante },
    { texto: 'mar_papel', hacer: otraVezEnTuPapel },
    { texto: 'mar_mesera', hacer: laMesera },
    { texto: 'mar_bigote', hacer: buenBigote },
    { texto: 'mar_viejitos', hacer: losViejitos },
    { texto: 'mar_foto', hacer: tomasLaFoto },
    { texto: 'mar_pastel', hacer: elPastel },
    { texto: 'mar_coronado', hacer: tirarseEnLaPlaya },
    { texto: 'mar_abrazo', hacer: abrazarseEnLaPlaya },
    { texto: 'mar_dormidos', hacer: dormirseTantito },
    { texto: 'mar_fin', hacer: platicarDeLaVida },
    { carta: ['mar_c7t', 'mar_c7s'] },
  ],
};
