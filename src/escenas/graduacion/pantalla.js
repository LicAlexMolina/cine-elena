// La pantalla gigante: muestra a un personaje en grande, como cuando la
// cámara del evento enfoca al público.
import { Marioneta } from '../../motor/marioneta.js';

// Dentro de la pantalla: el cuello queda a media altura y el resto se
// recorta con el marco.
const X_EN_PANTALLA = 650;
const PISO_EN_PANTALLA = 1500;
const ESCALA_EN_PANTALLA = 1.4;
const CUADROS_PARA_ACOMODARSE = 30;
const SEGUNDOS_POR_CUADRO = 0.08;

/** Dibuja en la pantalla una copia quieta del personaje `clave`. */
export const ponerEnPantalla = (foro, clave, ropa) => {
  const copia = new Marioneta(clave, 1);
  Object.assign(copia, {
    ropa,
    accion: 'Quietos',
    x: X_EN_PANTALLA,
    piso: PISO_EN_PANTALLA,
    z: ESCALA_EN_PANTALLA,
    gesto: { boca: 0.6 },
  });
  // La marioneta se acerca poco a poco a su pose; varios pasos la dejan
  // ya acomodada.
  for (let cuadro = 0; cuadro < CUADROS_PARA_ACOMODARSE; cuadro += 1) {
    copia.paso(cuadro * SEGUNDOS_POR_CUADRO, SEGUNDOS_POR_CUADRO);
  }
  foro.svg.querySelector('#enPantalla').replaceChildren(copia.g);
};

/** Deja la pantalla en negro. */
export const vaciarPantalla = (foro) => {
  foro.svg.querySelector('#enPantalla').replaceChildren();
};
