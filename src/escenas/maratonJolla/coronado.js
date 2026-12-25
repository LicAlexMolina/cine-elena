// Coronado: tirados boca arriba en las toallas, viendo al cielo. Se
// abrazan, se duermen tantito y platican de la vida. El acercamiento de
// Elena está en estilos/maraton.css (`abrazados`).
import { corazones } from '../comun/efectos.js';
import { CUELLOS, FONDO_CORONADO } from './fondoCoronado.js';

const ROPA_PLAYA = {
  alex: 'Traje de baño azul',
  elena: 'Traje de baño naranja',
};
const TOMA = [450, 1625, 1160];
const TOMA_DE_CERCA = [430, 1550, 1050];
const BAJO_LOS_PIES = 24; // el mismo de marioneta.js
const ESCALA = 0.8; // la de foro.js
const PASOS_PARA_ACOMODAR = 20;
const SEGUNDOS_POR_PASO = 0.05;

/** El `piso` que deja el cuello de la marioneta en su lugar. */
const calcularPiso = ({ k: cuerpo }) => {
  const [muslo, espinilla] = cuerpo.pierna;
  const alto = muslo + espinilla + BAJO_LOS_PIES + cuerpo.torso;
  return CUELLOS.y + alto * ESCALA;
};

/** Deja la pose lista desde el primer cuadro, sin verse el movimiento. */
const acomodarDeUnaVez = (personaje) => {
  for (let paso = 0; paso < PASOS_PARA_ACOMODAR; paso += 1) {
    personaje.paso(0, SEGUNDOS_POR_PASO);
  }
};

const acostar = (foro, quien, lado, grupo) => {
  const personaje = foro.poner(quien, CUELLOS[quien], 0, {
    ropa: ROPA_PLAYA[quien],
    lado,
    accion: 'Boca arriba',
    gesto: { mira: 0, boca: 0.6 },
  });
  personaje.piso = calcularPiso(personaje);
  personaje.sinSombra = true; // la de los pies es de alguien parado
  acomodarDeUnaVez(personaje);
  foro.svg.querySelector(grupo).append(personaje.g);
};

export const tirarseEnLaPlaya = (foro) => {
  foro.montar(FONDO_CORONADO);
  acostar(foro, 'alex', 1, '#alexAcostado');
  acostar(foro, 'elena', -1, '#elenaAcostada');
  foro.camara(...TOMA, true);
};

export const abrazarseEnLaPlaya = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.ambiente('abrazados');
  Object.assign(alex, {
    accion: 'Boca arriba abrazando',
    gesto: { mira: 0.8, boca: 0.7 },
  });
  Object.assign(elena, {
    accion: 'Boca arriba recargada',
    gesto: { ojo: 0, boca: 0.6 },
  });
  corazones(foro, [450, 745]);
  foro.camara(...TOMA_DE_CERCA);
};

export const dormirseTantito = (foro) => {
  const { alex, elena } = foro.personajes;
  corazones(foro);
  foro.ambiente('abrazados dormidos');
  for (const personaje of [alex, elena]) {
    personaje.gesto = { ojo: 0, boca: 0.1 };
  }
  foro.camara(...TOMA_DE_CERCA);
};

/** Mueve la boca de quien platica; `turno` alterna a los dos. */
const platicar = (personaje, turno) => {
  personaje.alDibujar = () => {
    const segundos = performance.now() / 1000;
    const leToca = Math.sin(segundos * 0.9) * turno > 0;
    const habla = 0.5 + 0.4 * Math.sin(segundos * 11);
    personaje.gesto.boca = leToca ? habla : 0.3;
  };
};

export const platicarDeLaVida = (foro) => {
  const { alex, elena } = foro.personajes;
  corazones(foro);
  foro.ambiente('abrazados');
  alex.gesto = { mira: 0.8 };
  elena.gesto = { mira: -0.8 };
  platicar(alex, 1);
  platicar(elena, -1);
  foro.camara(...TOMA);
};
