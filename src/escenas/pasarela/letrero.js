// El letrero del telón del patio de la pasarela.
import { texto } from '../../textos.js';

const ANCHO_LETRERO = 1200;
const LETRA_MAXIMA = 150;

/** Escribe en el telón el texto de `clave`, más chico si es largo. */
export const escribirLetrero = (foro, clave) => {
  const nombre = texto(clave);
  const letrero = foro.svg.querySelector('#nombrePasarela');
  const tamano = ANCHO_LETRERO / Math.max(5, nombre.length);
  letrero.textContent = nombre;
  letrero.setAttribute('font-size', Math.min(LETRA_MAXIMA, tamano));
};
