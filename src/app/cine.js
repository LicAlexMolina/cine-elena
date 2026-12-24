// La pantalla de cine: pasa los momentos de una película al tocar.
import { ESCENAS } from '../escenas/indice.js';
import { Foro } from '../motor/foro.js';
import { sonarMomento } from '../sonido/historia.js';
import { detenerMusica, empezarMusica } from '../sonido/musica.js';
import { texto } from '../textos.js';
import { $ } from './pagina.js';

const MS_ENTRE_TOQUES = 650;
const LETRAS_LARGO = 112;
const LETRAS_MUY_LARGO = 145;

const foro = new Foro($('set'), $('stage'));

let momentos = [];
let actual = 0;
let ultimoToque = 0;
let alSalir = () => {};

const tamanoDeLetra = (frase) => {
  if (frase.length > LETRAS_MUY_LARGO) return '15px';
  if (frase.length > LETRAS_LARGO) return '17px';
  return '';
};

const escribirCarta = ([titulo, frase]) => {
  const esFinal = actual === momentos.length - 1;
  const salida = esFinal ? '. Toca para volver a la cartelera' : '';
  $('card').querySelector('h2').textContent = texto(titulo);
  $('card').querySelector('p').textContent = texto(frase) + salida;
};

// Una carta con `foto` la lleva de fondo, oscurecida para que se lea.
const OSCURECER_FOTO =
  'linear-gradient(rgba(13, 6, 24, 0.55), rgba(13, 6, 24, 0.85))';

const ponerFondoDeCarta = (foto) => {
  let fondo = '';
  if (foto) fondo = `${OSCURECER_FOTO}, url(${foto}) center / cover`;
  $('card').style.background = fondo;
};

// Una carta con `pie` es una página de texto largo: lleva otro estilo.
const ponerPie = (pie) => {
  $('card').classList.toggle('pagina', Boolean(pie));
  $('card').querySelector('small').textContent = pie ? texto(pie) : '';
};

// Una foto sola: clara, sin título ni frase. Se recorre un poco a la
// izquierda para que en el celular salgan los dos.
const ponerFotoSola = (foto) => {
  $('card').querySelector('h2').textContent = '';
  $('card').querySelector('p').textContent = '';
  $('card').style.background = `url(${foto}) 44% center / cover`;
};

const mostrar = (indice) => {
  actual = indice;
  const momento = momentos[indice];
  momento.hacer?.(foro);
  sonarMomento(momento);
  if (momento.carta) {
    escribirCarta(momento.carta);
    ponerFondoDeCarta(momento.foto);
    ponerPie(momento.pie);
  } else if (momento.fotoSola) {
    ponerFotoSola(momento.fotoSola);
    ponerPie(momento.pie);
  } else {
    const frase = texto(momento.texto);
    $('line').textContent = frase;
    $('line').style.fontSize = tamanoDeLetra(frase);
  }
  $('card').classList.toggle('sola', Boolean(momento.fotoSola));
  $('card').classList.toggle('h', !momento.carta && !momento.fotoSola);
};

const salir = () => {
  foro.detener();
  $('film').hidden = true;
  empezarMusica();
  alSalir();
};

const seguir = () => {
  if (Date.now() - ultimoToque < MS_ENTRE_TOQUES) return;
  ultimoToque = Date.now();
  if (actual === momentos.length - 1) {
    salir();
  } else {
    mostrar(actual + 1);
  }
};

/** Reproduce varias escenas seguidas, como una sola película. */
export const reproducir = (claves, alTerminar) => {
  momentos = claves.flatMap((clave) => ESCENAS[clave].momentos);
  alSalir = alTerminar;
  $('film').hidden = false;
  detenerMusica();
  mostrar(0);
  foro.iniciar();
  ultimoToque = Date.now();
  $('go').focus();
};

$('go').onclick = seguir;
$('out').onclick = salir;
// Al girar el celular cambia el ancho de la toma, y con él los globos.
addEventListener('resize', () => foro.ajustarGlobos());
