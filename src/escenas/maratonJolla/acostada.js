// Elena acostada en la banca, con la cabeza en las piernas de Alex, que le
// acaricia el cabello. Ella es la misma figura sentada, pero de lado: por
// eso va en un grupo girado.
import { colocarEnElPecho } from '../comun/enLaMano.js';
import { PISO_BANCA } from '../comun/escenografia.js';

const X_ALEX = 250;
// Dónde queda el centro de su cabeza y cuánto se inclina su cuerpo.
const CABEZA_ELENA = { x: 292, y: 1362 };
const INCLINACION = -83;

const X_ELENA = 450;
const DE_LOS_PIES_A_LA_CABEZA = 562;

/** El fondo debe traer este grupo después de `#gente`. */
export const GRUPO_ACOSTADA = `<g id="acostada" transform="translate(
${CABEZA_ELENA.x} ${CABEZA_ELENA.y}) rotate(${INCLINACION}) translate(
${-X_ELENA} ${DE_LOS_PIES_A_LA_CABEZA})"></g><g id="brazoDeAlex"></g>`;

export const acostarEnSusPiernas = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    x: X_ALEX,
    piso: PISO_BANCA,
    lado: 1,
    accion: 'Acariciar sentado',
    gesto: { mira: 0.5, boca: 0.6 },
    brazoEncima: foro.svg.querySelector('#brazoDeAlex'),
  });
  Object.assign(elena, {
    x: X_ELENA,
    piso: 0,
    lado: 1,
    accion: 'Acostada',
    gesto: { ojo: 0, boca: 0.4 },
  });
  foro.ordenar();
  const medalla = foro.svg.querySelector('#medalla');
  foro.svg.querySelector('#acostada').append(elena.g, medalla);
  colocarEnElPecho(foro, elena, '#medalla');
};
