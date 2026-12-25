// Película 2, escena 8: Alex sigue a Elena al Airbnb. Ella va adelante, con
// sus amigas, y él atrás, con su música a todo volumen. Se muere de risa
// porque otra vez cae en todos los hoyos.
import { ROPA_BODA } from '../bodaFiesta/guion.js';
import { subirAlCarro } from '../comun/carroDeLado.js';
import { FONDO, SUELO, X_CARRO_ALEX, X_CARRO_ELENA } from './fondo.js';
import './gente.js';

const ESCALA = 0.42;
const PISO_EN_EL_CARRO = SUELO + 62;

// Cuánto se recorre cada asiento desde la defensa trasera del carro.
const AL_VOLANTE = 335;
const EN_MEDIO = 235;
const ATRAS = 160;

// [clave, x, piso, carro, opciones]
const PASAJEROS = [
  [
    'amigaDelQuemacocos',
    X_CARRO_ELENA + EN_MEDIO,
    PISO_EN_EL_CARRO - 165,
    'carroDeElena',
    { accion: 'Bailar', gesto: { boca: 1 } },
  ],
  [
    'amigaDeAtras',
    X_CARRO_ELENA + ATRAS,
    PISO_EN_EL_CARRO,
    'carroDeElena',
    { accion: 'Quietos', gesto: { mira: 0.8, boca: 0.8 } },
  ],
  [
    'elena',
    X_CARRO_ELENA + AL_VOLANTE,
    PISO_EN_EL_CARRO,
    'carroDeElena',
    { accion: 'Quietos', gesto: { mira: 0.8, boca: 0.6 } },
  ],
  [
    'alex',
    X_CARRO_ALEX + AL_VOLANTE,
    PISO_EN_EL_CARRO,
    'carroDeAlex',
    { accion: 'Quietos', gesto: { mira: 0.8, boca: 0.6 } },
  ],
];

// [x, y, alto] de cada toma.
const TOMA_DE_LOS_DOS = [500, 1760, 2380];
const TOMA_DE_ALEX = [210, 1640, 1480];
const TOMA_DE_ELENA = [820, 1640, 1480];
const TOMA_DE_LA_RISA = [330, 1660, 1750];

const preparar = (foro) => {
  foro.montar(FONDO);
  foro.ambiente('rodando');
  for (const [clave, x, piso, carro, opciones] of PASAJEROS) {
    foro.poner(clave, x, piso, {
      ropa: ROPA_BODA[clave] ?? 'Base',
      z: ESCALA,
      ...opciones,
    });
    subirAlCarro(foro, clave, carro);
  }
  foro.camara(...TOMA_DE_LOS_DOS, true);
};

const conMiMusica = (foro) => {
  foro.personajes.alex.gesto = { mira: 0.6, boca: 1, ceja: 0.6 };
  foro.globos(['alex', 'boda_g_musica']);
  foro.camara(...TOMA_DE_ALEX);
};

const rebotaTuCarro = (foro) => {
  foro.globos();
  foro.ambiente('rodando rebotando');
  foro.personajes.elena.gesto = { mira: 0.8, boca: 0.9, ceja: 1 };
  foro.camara(...TOMA_DE_ELENA);
};

const meMuerDeRisa = (foro) => {
  foro.ambiente('rodando rebotando');
  foro.personajes.alex.gesto = { ojo: 0, boca: 1, ceja: 0.9 };
  foro.globos(['alex', 'boda_g_baches']);
  foro.camara(...TOMA_DE_LA_RISA);
};

export const bodaBaches = {
  momentos: [
    { texto: 'boda_seguirte', hacer: preparar },
    { texto: 'boda_musica', hacer: conMiMusica },
    { texto: 'boda_terraceria', hacer: rebotaTuCarro },
    { texto: 'boda_risa', hacer: meMuerDeRisa },
  ],
};
