// Los efectos de sonido, hechos con notas y ruidos. Para cambiar uno,
// mueve sus números: frecuencia (más alta, más agudo), espera y dura en
// segundos, y volumen de 0 a 1.
import { tocarNota, tocarRuido } from './audio.js';

// Más grave que esto no se oye en la bocina de un celular.
const golpe = (espera, volumen = 0.5) => {
  tocarNota({ frecuencia: 260, hasta: 90, espera, dura: 0.16, volumen });
  tocarRuido({ frecuencia: 500, espera, dura: 0.07, volumen: volumen / 2 });
};

/** Campanitas, una tras otra. */
const campanitas = (frecuencias, separacion, volumen) => {
  frecuencias.forEach((frecuencia, indice) => {
    const espera = indice * separacion;
    tocarNota({ frecuencia, espera, dura: 0.9, volumen });
    tocarNota({
      frecuencia: frecuencia * 3,
      espera,
      dura: 0.3,
      volumen: volumen / 5,
    });
  });
};

/** Notas de videojuego viejito. */
const maquinita = (frecuencias, separacion) => {
  frecuencias.forEach((frecuencia, indice) =>
    tocarNota({
      frecuencia,
      espera: indice * separacion,
      dura: separacion * 2,
      volumen: 0.14,
      onda: 'square',
    }),
  );
};

const brinco = (espera = 0) =>
  tocarNota({
    frecuencia: 260,
    hasta: 720,
    espera,
    dura: 0.3,
    volumen: 0.14,
    onda: 'square',
  });

const EFECTOS = {
  // El regalo
  sacudir: () => [0, 0.14, 0.28, 0.42].forEach((espera) => golpe(espera, 0.35)),
  liston: () =>
    tocarRuido({ frecuencia: 900, hasta: 4200, dura: 0.7, volumen: 0.7 }),
  abrir: () => {
    golpe(0, 0.35);
    campanitas([784, 988, 1175, 1568, 1976], 0.12, 0.14);
  },
  conteo: () => tocarNota({ frecuencia: 880, dura: 0.35, volumen: 0.2 }),

  // La historia
  mensaje: () =>
    tocarNota({ frecuencia: 480, hasta: 960, dura: 0.2, volumen: 0.28 }),
  // Los tres brincos van al ritmo de la animación de estilos/carro.css.
  bache: () => [0.2, 0.65, 1.1].forEach((espera) => golpe(espera)),
  tocarPuerta: () => [0, 0.22, 0.44].forEach((espera) => golpe(espera, 0.4)),
  brillo: () => campanitas([1175, 1480, 1760], 0.1, 0.07),

  // El juego de los castores; `brincos` va al ritmo de estilos/julio.css.
  brinco: () => brinco(),
  brincos: () => [0.75, 2.35].forEach(brinco),
  perdiste: () => maquinita([392, 330, 262, 196], 0.14),
  pregunta: () => maquinita([523, 659, 784, 1047], 0.12),
  respuesta: () => maquinita([784, 784, 784, 1047], 0.09),
};

/** Toca un efecto por su nombre. */
export const sonar = (nombre) => {
  if (!(nombre in EFECTOS)) throw new Error(`Falta el sonido "${nombre}"`);
  EFECTOS[nombre]();
};
