// Película 3, escenas 12 a 14: La Jolla, el restaurante con los viejitos
// y Coronado. Elena trae la medalla de Alex todo el día.
import { corazones } from '../comun/efectos.js';
import { colocarEnElPecho, colocarEnLaMano } from '../comun/enLaMano.js';
import { PISO_BANCA } from '../comun/escenografia.js';
import { FONDO_CORONADO, FONDO_JOLLA, FONDO_RESTAURANTE } from './fondos.js';
import './gente.js';
import { ponerMarcador } from './marcador.js';

const PISO = 1540;
const PISO_MESA = 1590;

const ROPA_JOLLA = { alex: 'Camisa remangada', elena: 'Blusa roja' };

// Cuántas felicitaciones lleva cada quien en cada momento. A Alex solo le
// tocó una: la de su bigote.
const FELICITACIONES = {
  senora: { elena: 1, alex: 0 },
  falda: { elena: 2, alex: 0 },
  mesera: { elena: 3, alex: 0 },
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
  foro.poner('senora', 900, PISO, { lado: -1, oculto: true });
  foro.poner('senora2', 900, PISO, { lado: -1, oculto: true });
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
  foro.globos([620, 760, 'mar_g_focas']);
  foro.camara(620, 1600, 1500);
};

const laSenora = (foro, clave, globos, cuenta) => {
  const { alex, elena } = foro.personajes;
  for (const otra of ['senora', 'senora2']) {
    foro.personajes[otra].oculto = true;
  }
  Object.assign(foro.personajes[clave], {
    oculto: false,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.8 },
  });
  Object.assign(elena, {
    x: 640,
    lado: 1,
    accion: 'Lucirse',
    gesto: { mira: 0.8, boca: 0.9 },
  });
  Object.assign(alex, { x: 430, accion: 'Brincar', gesto: { boca: 1 } });
  ponerMedalla(foro);
  foro.globos(...globos);
  foro.ordenar();
  foro.camara(660, 1600, 1450);
  ponerMarcador(foro, cuenta);
};

const enLaBanca = (foro) => {
  const { alex, elena, senora2 } = foro.personajes;
  foro.globos();
  senora2.oculto = true;
  foro.svg.querySelector('#frenteBanca').style.display = '';
  Object.assign(alex, {
    x: 340,
    piso: PISO_BANCA,
    accion: 'Sentado',
    gesto: { mira: 0.8, boca: 0.6 },
  });
  Object.assign(elena, {
    x: 560,
    piso: PISO_BANCA,
    lado: -1,
    accion: 'Sentado',
    gesto: { mira: -0.8, ojo: 0, boca: 0.5 },
  });
  ponerMedalla(foro);
  corazones(foro, [450, 900]);
  foro.ordenar();
  foro.camara(450, 1690, 1300);
  ponerMarcador(foro, FELICITACIONES.falda);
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
  foro.poner('mesera', 790, PISO, {
    lado: -1,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.8 },
  });
  foro.svg.querySelector('#pastel').style.display = 'none';
  foro.personajes.elena.gesto = { mira: 0.8, boca: 1 };
  foro.globos([740, 780, 'mar_g_mesera']);
  ponerMedalla(foro);
  foro.camara(560, 1600, 1400, true);
  foro.ordenar();
  ponerMarcador(foro, FELICITACIONES.mesera);
};

const buenBigote = (foro) => {
  foro.personajes.alex.gesto = { mira: 0.8, boca: 0.8, ceja: 1 };
  foro.globos([700, 780, 'mar_g_bigote']);
  foro.camara(560, 1600, 1400);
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
  Object.assign(elena, { lado: -1, accion: 'Brincar', gesto: { boca: 1 } });
  alex.gesto = { mira: 0.8, boca: 1 };
  foro.ordenar();
  foro.camara(560, 1600, 1400);
  ponerMarcador(foro, FELICITACIONES.pastel);
};

const prepararCoronado = (foro) => {
  ponerALosDos(foro, FONDO_CORONADO, PISO + 120, 360, 540);
  ponerMedalla(foro);
  foro.camara(450, 1650, 1500, true);
  foro.ordenar();
};

const seNosFueLaTarde = (foro) => {
  const { alex, elena } = foro.personajes;
  alex.gesto = { mira: 0.8, ojo: 0, boca: 0.6 };
  elena.gesto = { mira: -0.8, ojo: 0, boca: 0.6 };
  corazones(foro, [450, 820]);
};

export const maratonJolla = {
  momentos: [
    { carta: ['mar_c6t', 'mar_c6s'], hacer: prepararJolla },
    { texto: 'mar_jolla', hacer: fotoEnLaRoca },
    { texto: 'mar_focas', hacer: lasFocas },
    {
      texto: 'mar_senora',
      hacer: (foro) =>
        laSenora(
          foro,
          'senora',
          [
            [820, 780, 'mar_g_senora'],
            [600, 900, 'mar_g_cansado'],
          ],
          FELICITACIONES.senora,
        ),
    },
    {
      texto: 'mar_falda',
      hacer: (foro) =>
        laSenora(
          foro,
          'senora2',
          [[780, 780, 'mar_g_falda']],
          FELICITACIONES.falda,
        ),
    },
    { texto: 'mar_banca', hacer: enLaBanca },
    { texto: 'mar_restaurante', hacer: prepararRestaurante },
    { texto: 'mar_bigote', hacer: buenBigote },
    { texto: 'mar_viejitos', hacer: losViejitos },
    { texto: 'mar_foto', hacer: tomasLaFoto },
    { texto: 'mar_pastel', hacer: elPastel },
    { texto: 'mar_coronado', hacer: prepararCoronado },
    { texto: 'mar_fin', hacer: seNosFueLaTarde },
    { carta: ['mar_c7t', 'mar_c7s'] },
  ],
};
