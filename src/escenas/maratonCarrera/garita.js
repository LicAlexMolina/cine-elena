// Película 3, escena 7: la garita. Llegan juntos a la fila, ella cruza
// caminando, él por la Sentri, la recoge del otro lado, busca lugar y se bajan.
import { texto } from '../../textos.js';
import { escribir } from '../comun/escenografia.js';
import {
  FONDO_CRUCE_A_PIE,
  FONDO_ESTACIONAMIENTO,
  FONDO_FILA,
  FONDO_OTRO_LADO,
  FONDO_SENTRI,
  FONDO_SIN_LUGAR,
} from './fondoGarita.js';

const ROPA = { alex: 'Corredor negro', elena: 'Pants azul' };

const PISO = 1540;
const PISO_CARRO = 1440;
const X_AL_VOLANTE = 630;
const X_COPILOTO = 270;
const TOMA_DEL_CARRO = [450, 1600, 1800, true];

// Elena está en la banqueta, más cerca que el carro: por eso más grande.
const X_BANQUETA = -10;
const PISO_BANQUETA = 1600;
const ESCALA_BANQUETA = 0.92;

// [clave, x]: la gente que cruza a pie junto a Elena.
const PEATONES = [
  ['invitada1', 170],
  ['invitado2', 760],
];

const ponerEnElCarro = (foro, clave, x, gesto) =>
  foro.poner(clave, x, PISO_CARRO, {
    ropa: ROPA[clave],
    accion: 'Quietos', // las manos de Alex están en el volante de kicks.js
    gesto,
  });

const llegarALaFila = (foro) => {
  foro.montar(FONDO_FILA);
  ponerEnElCarro(foro, 'alex', X_AL_VOLANTE, { mira: -0.6, boca: 0.5 });
  ponerEnElCarro(foro, 'elena', X_COPILOTO, { mira: 0.8, boca: 0.6 });
  foro.camara(...TOMA_DEL_CARRO);
  foro.ordenar();
};

const cruzasCaminando = (foro) => {
  foro.montar(FONDO_CRUCE_A_PIE);
  for (const [clave, x] of PEATONES) {
    foro.poner(clave, x, PISO - 40, { accion: 'Caminar', z: 0.72 });
  }
  foro.poner('elena', 340, PISO, { ropa: ROPA.elena, z: 0.8 });
  foro.caminar(foro.personajes.elena, 490, PISO, { velocidad: 90 });
  foro.camara(450, 1600, 1400, true);
  foro.ordenar();
};

const cruzoPorLaSentri = (foro) => {
  foro.montar(FONDO_SENTRI);
  escribir(foro, 'letreroSentri', texto('mar_sentri_letrero'));
  foro.ambiente('rodando');
  ponerEnElCarro(foro, 'alex', X_AL_VOLANTE, { mira: 0, boca: 0.4 });
  foro.camara(...TOMA_DEL_CARRO);
  foro.ordenar();
};

const teRecojo = (foro) => {
  foro.montar(FONDO_OTRO_LADO);
  ponerEnElCarro(foro, 'alex', X_AL_VOLANTE, { mira: -0.8, boca: 0.8 });
  const elena = foro.poner('elena', X_BANQUETA, PISO_BANQUETA, {
    ropa: ROPA.elena,
    lado: -1, // saluda con el brazo que da hacia el carro
    z: ESCALA_BANQUETA,
    accion: 'Saludar',
    gesto: { mira: 0.8, boca: 0.8 },
  });
  foro.ordenar();
  foro.svg.querySelector('#banqueta').append(elena.g);
  foro.camara(375, 1700, 1900, true);
};

const noHayLugar = (foro) => {
  foro.montar(FONDO_SIN_LUGAR);
  foro.ambiente('rodando');
  ponerEnElCarro(foro, 'alex', X_AL_VOLANTE, { mira: 0, boca: 0.1, ceja: 1.1 });
  ponerEnElCarro(foro, 'elena', X_COPILOTO, { mira: 0.8, boca: 0.6 });
  foro.globos(['alex', 'mar_g_estres'], ['elena', 'mar_g_tranquila']);
  foro.camara(...TOMA_DEL_CARRO);
  foro.ordenar();
};

const nosBajamos = (foro) => {
  foro.montar(FONDO_ESTACIONAMIENTO);
  foro.ambiente('');
  escribir(foro, 'letreroEstacionamiento', texto('mar_estacionamiento'));
  // Cada quien junto a la puerta por la que se bajó.
  foro.poner('elena', 160, PISO, {
    ropa: ROPA.elena,
    lado: 1,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.6 },
  });
  foro.poner('alex', 740, PISO, {
    ropa: ROPA.alex,
    lado: -1,
    accion: 'Quietos',
    gesto: { mira: -0.8, boca: 0.6 },
  });
  foro.globos();
  foro.camara(450, 1620, 1550, true);
  foro.ordenar();
};

export const MOMENTOS_DE_LA_GARITA = [
  { carta: ['mar_c4t', 'mar_c4s'], hacer: llegarALaFila },
  { texto: 'mar_garita' },
  { texto: 'mar_caminando', hacer: cruzasCaminando },
  { texto: 'mar_sentri', hacer: cruzoPorLaSentri },
  { texto: 'mar_recojo', hacer: teRecojo },
  { texto: 'mar_lugar', hacer: noHayLugar },
  { texto: 'mar_dejo', hacer: nosBajamos },
];
