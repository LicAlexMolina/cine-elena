// Película 1, escena 4: en el carro de Elena, rumbo al cantabar.
import { ROPA_SALIDA } from '../fiesta/guion.js';
import { FONDO } from './fondo.js';

const PISO_ADELANTE = 1440;
const PISO_ATRAS = 1330;
const ESCALA_ATRAS = 0.64;

// Viendo el carro de frente, el copiloto queda a la izquierda.
const X_ALEX = 270;
const X_ELENA = 630;
const X_SEBAS = 390;
const X_HECTOR = 520;

const MIRA_AL_FRENTE = { mira: 0 };

const preparar = (foro) => {
  foro.montar(FONDO);
  foro.ambiente('rodando');
  foro.poner('sebas', X_SEBAS, PISO_ATRAS, {
    ropa: ROPA_SALIDA.sebas,
    accion: 'Quietos',
    z: ESCALA_ATRAS,
  });
  foro.poner('hector', X_HECTOR, PISO_ATRAS, {
    ropa: ROPA_SALIDA.hector,
    accion: 'Quietos',
    z: ESCALA_ATRAS,
  });
  foro.poner('alex', X_ALEX, PISO_ADELANTE, {
    ropa: ROPA_SALIDA.alex,
    accion: 'Quietos',
    gesto: MIRA_AL_FRENTE,
  });
  foro.poner('elena', X_ELENA, PISO_ADELANTE, {
    ropa: ROPA_SALIDA.elena,
    accion: 'Manejar',
    gesto: MIRA_AL_FRENTE,
  });
  foro.camara(450, 1600, 1800, true);
  foro.ordenar();
};

/** Regresa a todos a su pose normal; cada momento cambia solo lo suyo. */
const sentarATodos = (foro) => {
  const { alex, elena, hector, sebas } = foro.personajes;
  foro.globos();
  foro.ambiente('rodando');
  Object.assign(alex, { accion: 'Quietos', lado: 1, gesto: MIRA_AL_FRENTE });
  Object.assign(elena, { accion: 'Manejar', gesto: MIRA_AL_FRENTE });
  Object.assign(sebas, { accion: 'Quietos', gesto: null });
  Object.assign(hector, { accion: 'Quietos', gesto: null });
};

const salimosEnTuCarro = (foro) => {
  sentarATodos(foro);
  foro.camara(450, 1560, 1500);
};

const nosMolestan = (foro) => {
  const { hector, sebas } = foro.personajes;
  sentarATodos(foro);
  Object.assign(sebas, {
    accion: 'Señalar',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.8, ceja: 0.6 },
  });
  Object.assign(hector, {
    accion: 'Saludar',
    lado: -1,
    gesto: { mira: -0.6, boca: 1, ceja: 0.8 },
  });
  foro.globos([380, 750, 'carro_g_sebas'], [560, 640, 'carro_g_hector']);
  foro.camara(450, 1150, 950);
};

const otroBache = (foro) => {
  const { alex, elena } = foro.personajes;
  sentarATodos(foro);
  foro.ambiente('rodando bache');
  Object.assign(alex, {
    accion: 'Señalar',
    lado: 1,
    gesto: { mira: 0.8, boca: 0.9, ceja: 0.9 },
  });
  elena.gesto = { mira: -0.6, boca: 0.7, ceja: 0.7 };
  foro.globos([300, 720, 'carro_g_alex'], [620, 770, 'carro_g_elena']);
  foro.camara(440, 1200, 1150);
};

const teMolestaste = (foro) => {
  const { alex, elena } = foro.personajes;
  sentarATodos(foro);
  alex.gesto = { mira: 0.8, boca: 0.9, ceja: 0.5 };
  elena.gesto = { mira: 0, boca: 0.3, ceja: 0.1 };
  foro.camara(640, 1150, 800);
};

const amoASebastian = (foro) => {
  const { alex, elena } = foro.personajes;
  sentarATodos(foro);
  elena.gesto = { mira: -0.4, boca: 1, ceja: 0.8 };
  alex.gesto = { mira: 0.8, boca: 0, ceja: 1 };
  foro.globos(
    [520, 760, 'carro_g_sebastian'],
    [250, 700, 'carro_g_mmm', 'piensa'],
  );
  foro.camara(450, 1200, 1150);
};

const nadieSeAnimo = (foro) => {
  const { alex, elena } = foro.personajes;
  sentarATodos(foro);
  alex.gesto = { mira: 0.8, boca: 0.4, ceja: 0.3 };
  elena.gesto = { mira: -0.5, boca: 0.4 };
  foro.camara(450, 1150, 950);
};

export const carro = {
  momentos: [
    { carta: ['carro_c1t', 'carro_c1s'], hacer: preparar },
    { texto: 'carro_salimos', hacer: salimosEnTuCarro },
    { texto: 'carro_molestan', hacer: nosMolestan },
    { texto: 'carro_baches', hacer: otroBache },
    { texto: 'carro_molesta', hacer: teMolestaste },
    { texto: 'carro_sebastian', hacer: amoASebastian },
    { texto: 'carro_nadie', hacer: nadieSeAnimo },
  ],
};
