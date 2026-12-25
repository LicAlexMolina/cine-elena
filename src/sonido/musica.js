// La cajita musical de la cartelera y del final: una melodía original que
// se repite. Cada renglón es un compás de tres tiempos.
import { ahora, crearCanal, cuandoSeRenueve, tocarNota } from './audio.js';

const SEGUNDOS_POR_TIEMPO = 0.72;
const SEGUNDOS_POR_COMPAS = 3 * SEGUNDOS_POR_TIEMPO;
const VOLUMEN = 0.32;
// Durante una película la música no se detiene, solo baja hasta no oírse:
// tras un rato de silencio total, el iPhone apaga el audio. Con 0.06 se
// oiría bajita de fondo.
const VOLUMEN_EN_PELICULA = 0.002;
const SEGUNDOS_PARA_APAGARSE = 0.8;
const ANTICIPACION = 0.3; // se programa un poco antes para no atrasarse

// Notas en números MIDI: 60 es el do central y cada número, medio tono.
const SOL = [55, 62, 71];
const RE = [54, 62, 69];
const MI_MENOR = [52, 59, 67];
const DO = [48, 60, 64];
const LA_MENOR = [57, 60, 64];
const SI_MENOR = [59, 62, 66];

// [acorde, melodía]: una nota de la melodía por tiempo; null es silencio.
const COMPASES = [
  [SOL, [86, null, 83]],
  [RE, [81, null, 86]],
  [MI_MENOR, [83, 79, 83]],
  [DO, [88, null, 86]],
  [SOL, [86, 83, 79]],
  [DO, [84, null, 88]],
  [LA_MENOR, [88, 84, 81]],
  [RE, [86, null, null]],
  [MI_MENOR, [91, 90, 88]],
  [SI_MENOR, [86, null, 90]],
  [DO, [88, 84, 79]],
  [SOL, [86, null, 83]],
  [DO, [84, 86, 88]],
  [SOL, [86, 83, 86]],
  [RE, [81, 83, 81]],
  [SOL, [79, null, null]],
];

let canal = null;
let volumenActual = VOLUMEN;
let reloj = null;

const aFrecuencia = (midi) => 440 * 2 ** ((midi - 69) / 12);

const tocarCajita = (midi, espera, volumen) => {
  const frecuencia = aFrecuencia(midi);
  tocarNota({ frecuencia, espera, dura: 1.8, volumen, canal });
  // Un armónico corto le da el "tin" metálico de las cajitas.
  tocarNota({
    frecuencia: frecuencia * 4,
    espera,
    dura: 0.25,
    volumen: volumen / 6,
    canal,
  });
};

const tocarCompas = ([acorde, melodia], espera) => {
  for (let tiempo = 0; tiempo < 3; tiempo += 1) {
    const momento = espera + tiempo * SEGUNDOS_POR_TIEMPO;
    tocarCajita(acorde[tiempo], momento, 0.16);
    if (melodia[tiempo]) tocarCajita(melodia[tiempo], momento, 0.36);
  }
};

const programar = (indice, inicio) => {
  const espera = Math.max(0, inicio - ahora());
  tocarCompas(COMPASES[indice % COMPASES.length], espera);
  const siguiente = ahora() + espera + SEGUNDOS_POR_COMPAS;
  const faltan = siguiente - ahora() - ANTICIPACION;
  reloj = setTimeout(() => programar(indice + 1, siguiente), faltan * 1000);
};

const cambiarVolumen = (volumen) => {
  volumenActual = volumen;
  canal?.gain.setTargetAtTime(volumen, ahora(), SEGUNDOS_PARA_APAGARSE / 4);
};

const arrancar = () => {
  canal = crearCanal(volumenActual);
  programar(0, ahora() + ANTICIPACION);
};

/** Empieza la música; si ya está sonando, la sube a su volumen normal. */
export const empezarMusica = () => {
  if (ahora() === null) return;
  cambiarVolumen(VOLUMEN);
  if (!canal) arrancar();
};

/** La baja para ver una película, sin detenerla. */
export const bajarMusica = () => cambiarVolumen(VOLUMEN_EN_PELICULA);

/** Baja la música poco a poco hasta apagarla. */
export const detenerMusica = () => {
  if (!canal) return;
  clearTimeout(reloj);
  cambiarVolumen(0);
  canal = null;
};

cuandoSeRenueve(() => {
  if (!canal) return;
  clearTimeout(reloj);
  arrancar();
});
