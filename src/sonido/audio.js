// El audio del navegador: volumen general, silencio y los dos sonidos
// básicos (una nota y un ruido) con los que se arma todo lo demás.
const VOLUMEN_GENERAL = 0.8;
const SEGUNDOS_DE_ATAQUE = 0.008; // sin esto, cada sonido empieza con un clic
const CASI_CERO = 0.0001; // las curvas exponenciales no aceptan el 0

let contexto = null;
let general = null;
let silenciado = false;

const crearContexto = () => {
  contexto = new AudioContext();
  general = contexto.createGain();
  general.gain.value = silenciado ? 0 : VOLUMEN_GENERAL;
  // El compresor evita que truene si se juntan varios sonidos.
  const compresor = contexto.createDynamicsCompressor();
  general.connect(compresor).connect(contexto.destination);
};

/** Prende el audio. Solo funciona dentro de un toque: así lo piden los
 * navegadores. */
const activar = () => {
  if (!window.AudioContext) return;
  // Sin esto, un iPhone en modo silencio no toca nada.
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  if (!contexto) crearContexto();
  if (contexto.state !== 'running') contexto.resume();
};

const alCambiarDePestana = () => {
  if (!contexto) return;
  if (document.hidden) contexto.suspend();
  else contexto.resume();
};

/** Deja listo el audio para que empiece con el primer toque. */
export const prepararAudio = () => {
  document.addEventListener('click', activar, true);
  document.addEventListener('visibilitychange', alCambiarDePestana);
};

/** Cambia entre con sonido y en silencio; devuelve si quedó en silencio. */
export const alternarSilencio = () => {
  silenciado = !silenciado;
  if (general) general.gain.value = silenciado ? 0 : VOLUMEN_GENERAL;
  return silenciado;
};

/** Segundos del reloj del audio, o null si todavía no se prende. */
export const ahora = () => (contexto ? contexto.currentTime : null);

/** Un volumen aparte, para bajar varios sonidos juntos. */
export const crearCanal = (volumen) => {
  const canal = contexto.createGain();
  canal.gain.value = volumen;
  canal.connect(general);
  return canal;
};

/** Sube rápido y se apaga poco a poco, como una campana. */
const crearEnvolvente = (inicio, dura, volumen, canal) => {
  const envolvente = contexto.createGain();
  envolvente.gain.setValueAtTime(CASI_CERO, inicio);
  envolvente.gain.exponentialRampToValueAtTime(
    volumen,
    inicio + SEGUNDOS_DE_ATAQUE,
  );
  envolvente.gain.exponentialRampToValueAtTime(CASI_CERO, inicio + dura);
  envolvente.connect(canal ?? general);
  return envolvente;
};

/** Una nota. Con `hasta`, resbala de una frecuencia a otra. */
export const tocarNota = ({
  frecuencia,
  hasta = frecuencia,
  espera = 0,
  dura = 0.2,
  volumen = 0.2,
  onda = 'sine',
  canal,
}) => {
  if (!contexto) return;
  const inicio = contexto.currentTime + espera;
  const oscilador = contexto.createOscillator();
  oscilador.type = onda;
  oscilador.frequency.setValueAtTime(frecuencia, inicio);
  oscilador.frequency.exponentialRampToValueAtTime(hasta, inicio + dura);
  oscilador.connect(crearEnvolvente(inicio, dura, volumen, canal));
  oscilador.start(inicio);
  oscilador.stop(inicio + dura);
};

const crearRuido = (dura) => {
  const muestras = Math.ceil(contexto.sampleRate * dura);
  const ruido = contexto.createBuffer(1, muestras, contexto.sampleRate);
  const datos = ruido.getChannelData(0);
  for (let i = 0; i < muestras; i += 1) datos[i] = Math.random() * 2 - 1;
  return ruido;
};

/** Un soplido o un golpe: ruido alrededor de `frecuencia`. */
export const tocarRuido = ({
  frecuencia,
  hasta = frecuencia,
  espera = 0,
  dura = 0.1,
  volumen = 0.2,
}) => {
  if (!contexto) return;
  const inicio = contexto.currentTime + espera;
  const fuente = contexto.createBufferSource();
  fuente.buffer = crearRuido(dura);
  const filtro = contexto.createBiquadFilter();
  filtro.type = 'bandpass';
  filtro.frequency.setValueAtTime(frecuencia, inicio);
  filtro.frequency.exponentialRampToValueAtTime(hasta, inicio + dura);
  fuente.connect(filtro).connect(crearEnvolvente(inicio, dura, volumen));
  fuente.start(inicio);
};
