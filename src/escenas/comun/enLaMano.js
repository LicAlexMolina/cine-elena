// Pone un objeto del fondo (un celular, una cuba, un cartel) en la mano de
// alguien. Repite la cuenta de marioneta.js para saber dónde queda la
// mano. Sirve con acciones que dejan el brazo fijo: `Escanear` (por
// defecto), `Al teléfono` y `Selfie`. La mano es la del lado al que mira.
import { ACCIONES } from '../../motor/acciones.js';
import { punto } from '../../motor/dibujo.js';

const DE_MUNECA_A_PALMA = 20;
const ESPACIO_BAJO_LOS_PIES = 24; // el mismo de marioneta.js
const BAJADA_DEL_HOMBRO = 25;
const HOMBRO_HACIA_ADENTRO = 9;

const calcularPalma = (hombro, anguloBrazo, anguloAntebrazo, largos) => {
  const codo = punto(hombro, anguloBrazo, largos[0]);
  const muneca = punto(codo, anguloAntebrazo, largos[1]);
  return punto(muneca, anguloAntebrazo, DE_MUNECA_A_PALMA);
};

/** Devuelve la palma de la pose, medida desde el cuello del personaje. */
const calcularMano = (cuerpo, lado, accion) => {
  const pose = ACCIONES[accion](0, lado);
  const hombroX = cuerpo.hombro - HOMBRO_HACIA_ADENTRO;
  if (lado < 0) {
    const hombro = [-hombroX, BAJADA_DEL_HOMBRO];
    return calcularPalma(hombro, pose.bi, pose.ci, cuerpo.brazo);
  }
  const hombro = [hombroX, BAJADA_DEL_HOMBRO];
  return calcularPalma(hombro, pose.bd, pose.cd, cuerpo.brazo);
};

/** Mueve el elemento `selector` del fondo a la mano de `personaje`. */
export const colocarEnLaMano = (
  foro,
  personaje,
  selector,
  accion = 'Escanear',
) => {
  const { k: cuerpo, x, piso, z, lado } = personaje;
  const escala = cuerpo.esc * z;
  const largoPiernas = cuerpo.pierna[0] + cuerpo.pierna[1];
  const altoSinCabeza = largoPiernas + ESPACIO_BAJO_LOS_PIES + cuerpo.torso;
  const cuello = piso - altoSinCabeza * escala;
  const [manoX, manoY] = calcularMano(cuerpo, lado, accion);
  const objeto = foro.svg.querySelector(selector);
  const lugar = `translate(${x + manoX * escala} ${cuello + manoY * escala})`;
  objeto.setAttribute('transform', `${lugar} scale(${escala})`);
  objeto.style.display = '';
};

const DEL_CUELLO_AL_PECHO = 70;

/** Mueve el elemento `selector` al pecho de `personaje`, como una medalla. */
export const colocarEnElPecho = (foro, personaje, selector) => {
  const { k: cuerpo, x, piso, z } = personaje;
  const escala = cuerpo.esc * z;
  const largoPiernas = cuerpo.pierna[0] + cuerpo.pierna[1];
  const altoSinCabeza = largoPiernas + ESPACIO_BAJO_LOS_PIES + cuerpo.torso;
  const cuello = piso - altoSinCabeza * escala;
  const pecho = cuello + DEL_CUELLO_AL_PECHO * escala;
  const objeto = foro.svg.querySelector(selector);
  objeto.setAttribute('transform', `translate(${x} ${pecho}) scale(${escala})`);
};
