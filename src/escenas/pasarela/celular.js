// El celular con el que Alex escanea boletos: se dibuja en su mano.
import { colocarEnLaMano } from '../comun/enLaMano.js';

/** Pone el celular de la escena en la mano de quien está escaneando. */
export const colocarCelular = (foro, personaje) =>
  colocarEnLaMano(foro, personaje, '#celular');
