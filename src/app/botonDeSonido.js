// El botón para silenciar, siempre en la esquina de abajo.
import { alternarSilencio, prepararAudio } from '../sonido/audio.js';
import { $ } from './pagina.js';

const alternar = () => {
  const silenciado = alternarSilencio();
  $('sonido').textContent = silenciado ? '🔇' : '🔊';
  $('sonido').setAttribute('aria-pressed', silenciado);
};

export const montarSonido = () => {
  prepararAudio();
  $('sonido').onclick = alternar;
};
