// Un retrato: una copia quieta de un personaje, para meterla en una foto,
// una pantalla o un mensaje del chat.
import { Marioneta } from '../../motor/marioneta.js';

const CUADROS_PARA_ACOMODARSE = 30;
const SEGUNDOS_POR_CUADRO = 0.08;

/** Devuelve el <g> de `clave` ya dibujado, quieto y acomodado. */
export const hacerRetrato = (clave, opciones) => {
  const copia = new Marioneta(clave, 1);
  Object.assign(copia, { accion: 'Quietos', gesto: { boca: 0.6 } }, opciones);
  // La marioneta se acerca poco a poco a su pose; varios pasos la dejan
  // ya acomodada.
  for (let cuadro = 0; cuadro < CUADROS_PARA_ACOMODARSE; cuadro += 1) {
    copia.paso(cuadro * SEGUNDOS_POR_CUADRO, SEGUNDOS_POR_CUADRO);
  }
  return copia.g;
};
