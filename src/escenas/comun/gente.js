// Ayuda para la gente de relleno con algo propio: barba, chinos o canas.
import { PERSONAJES } from '../../personajes/registro.js';

export const PIEL_MEDIA = { piel: '#f3b48c', sombra: '#dd9468' };
export const PIEL_MORENA = { piel: '#c98a5e', sombra: '#a86c45' };
export const PIEL_CLARA = { piel: '#fbc9a4', sombra: '#e3a27b' };

/** Dibuja `adorno` encima de la cara de `clave`, que ya debe existir. */
export const adornarCara = (clave, adorno) => {
  const personaje = PERSONAJES[clave];
  const caraOriginal = personaje.cara;
  personaje.cara = (gesto, cuerpo) => `${caraOriginal(gesto, cuerpo)}${adorno}`;
};
