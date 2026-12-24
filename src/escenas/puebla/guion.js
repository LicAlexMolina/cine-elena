// Película 4: Alex visita a Elena en Puebla. Va por momentos bonitos: el
// centro, la degustación en una cervecería con el Mundial de fondo y el
// café de la esquinita.
import { corazones } from '../comun/efectos.js';
import { colocarEnLaMano } from '../comun/enLaMano.js';
import { FONDO_CAFE_PUEBLA, FONDO_CENTRO, FONDO_CERVECERIA } from './fondos.js';

const PISO = 1540;
const PISO_MESA = 1590;

const ROPA_PUEBLA = { alex: 'Playera negra', elena: 'Blusa de día' };

const ponerALosDos = (foro, fondo, piso, xAlex, xElena) => {
  foro.montar(fondo);
  foro.poner('alex', xAlex, piso, {
    ropa: ROPA_PUEBLA.alex,
    lado: 1,
    accion: 'Quietos',
  });
  foro.poner('elena', xElena, piso, {
    ropa: ROPA_PUEBLA.elena,
    lado: -1,
    accion: 'Quietos',
  });
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

const prepararCentro = (foro) => {
  ponerALosDos(foro, FONDO_CENTRO, PISO, -200, 0);
  const { alex, elena } = foro.personajes;
  foro.caminar(elena, 560, PISO, { velocidad: 150, luego: 'De la mano' });
  foro.caminar(alex, 360, PISO, { velocidad: 150, luego: 'De la mano' });
};

/** Por si tocaron rápido: los deja ya en su lugar, de la mano. */
const deLaMano = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    destino: null,
    x: 360,
    lado: 1,
    accion: 'De la mano',
    gesto: { mira: 0.8, boca: 0.8 },
  });
  Object.assign(elena, {
    destino: null,
    x: 560,
    lado: -1,
    accion: 'De la mano',
    gesto: { mira: -0.8, boca: 0.8 },
  });
  corazones(foro, [460, 760]);
  foro.camara(460, 1600, 1300);
};

const prepararCerveceria = (foro) => {
  ponerALosDos(foro, FONDO_CERVECERIA, PISO_MESA, 360, 580);
  for (const clave of ['alex', 'elena']) {
    foro.personajes[clave].gesto = { mira: 0, ceja: 0.6 };
  }
};

const probarLosVasitos = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(elena, {
    accion: 'Escanear',
    lado: -1,
    gesto: { mira: -0.6, boca: 1, ceja: 0.7 },
  });
  colocarEnLaMano(foro, elena, '#vasitoElena');
  alex.gesto = { mira: 0.8, boca: 0.8 };
  foro.globos([600, 800, 'pue_g_vasitos']);
  foro.camara(470, 1560, 1250);
};

const prepararCafe = (foro) => {
  ponerALosDos(foro, FONDO_CAFE_PUEBLA, PISO_MESA, 340, 560);
};

const abrazaditos = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, { x: 400, accion: 'Abrazar', gesto: { boca: 0.9 } });
  Object.assign(elena, { x: 500, accion: 'Abrazar', gesto: { boca: 0.9 } });
  foro.camara(450, 1450, 1050);
};

const nosTomamosFotos = (foro) => {
  const { alex } = foro.personajes;
  abrazaditos(foro);
  // El celular va en la mano de afuera, para que Elena no lo tape.
  Object.assign(alex, { accion: 'Selfie', lado: -1, gesto: { boca: 1 } });
  colocarEnLaMano(foro, alex, '#celularSelfie', 'Selfie');
  foro.ambiente('flashazo');
  foro.camara(450, 1450, 1150);
};

const cadaDiaMas = (foro) => {
  foro.personajes.alex.accion = 'Abrazar';
  foro.svg.querySelector('#celularSelfie').style.display = 'none';
  foro.ambiente('');
  corazones(foro, [450, 760], [300, 900], [600, 900]);
  foro.camara(450, 1560, 1250);
};

export const puebla = {
  momentos: [
    { carta: ['pue_c1t', 'pue_c1s'], hacer: prepararCentro },
    { texto: 'pue_trabajo', hacer: (foro) => foro.camara(400, 1600, 1500) },
    { texto: 'pue_depa', hacer: deLaMano },
    { texto: 'pue_centro', hacer: (foro) => foro.camara(450, 1600, 1500) },
    { carta: ['pue_c2t', 'pue_c2s'], hacer: prepararCerveceria },
    { texto: 'pue_cerveceria', hacer: (foro) => foro.camara(450, 1560, 1350) },
    { texto: 'pue_vasitos', hacer: probarLosVasitos },
    { carta: ['pue_c3t', 'pue_c3s'], hacer: prepararCafe },
    { texto: 'pue_cafe', hacer: abrazaditos },
    { texto: 'pue_fotos', hacer: nosTomamosFotos },
    { texto: 'pue_amor', hacer: cadaDiaMas },
    { carta: ['pue_c4t', 'pue_c4s'] },
  ],
};
