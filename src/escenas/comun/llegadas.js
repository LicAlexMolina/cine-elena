// Alex recoge a Elena en llegadas del aeropuerto, sin bajarse de su Kicks.
// Lo usan la película 3 y la 5.
import { texto } from '../../textos.js';
import {
  FONDO_EN_LA_KICKS,
  FONDO_LLEGADAS,
} from '../maratonTijuana/fondoAeropuerto.js';
import { escribir } from './escenografia.js';

const PISO_CARRO = 1440;
const X_AL_VOLANTE = 630;
const X_COPILOTO = 270;

// Elena está en la banqueta, más cerca que el carro: por eso más grande.
const X_BANQUETA = -10;
const PISO_BANQUETA = 1600;
const ESCALA_BANQUETA = 0.92;

const ponerAlVolante = (foro, ropa) =>
  foro.poner('alex', X_AL_VOLANTE, PISO_CARRO, {
    ropa,
    accion: 'Quietos', // sus manos están en el volante de kicks.js
    gesto: { mira: -0.8, boca: 0.8, ceja: 0.6 },
  });

/** Alex en su carro y Elena en la banqueta, con su maleta. */
export const pararseEnLlegadas = (foro, ropa) => {
  foro.montar(FONDO_LLEGADAS);
  escribir(foro, 'letreroLlegadas', texto('mar_llegadas_letrero'));
  ponerAlVolante(foro, ropa.alex);
  const elena = foro.poner('elena', X_BANQUETA, PISO_BANQUETA, {
    ropa: ropa.elena,
    lado: -1, // saluda con el brazo que da hacia el carro
    z: ESCALA_BANQUETA,
    accion: 'Saludar',
    gesto: { mira: 0.8, boca: 0.8 },
  });
  foro.ordenar();
  foro.svg.querySelector('#banqueta').append(elena.g);
  foro.camara(375, 1700, 1900, true);
};

/** Los dos en la Kicks: él maneja y ella va de copiloto. */
export const irEnLaKicks = (foro, ropa, fondo = FONDO_EN_LA_KICKS) => {
  foro.montar(fondo);
  foro.ambiente('rodando');
  ponerAlVolante(foro, ropa.alex);
  foro.poner('elena', X_COPILOTO, PISO_CARRO, {
    ropa: ropa.elena,
    lado: 1,
    accion: 'Quietos',
  });
  foro.ordenar();
};
