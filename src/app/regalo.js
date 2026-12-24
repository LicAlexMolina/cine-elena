// La portada: el regalo se abre en cuatro toques y empieza la función.
import { sonar } from '../sonido/efectos.js';
import { detenerMusica, empezarMusica } from '../sonido/musica.js';
import { ARBOL } from './arbol.js';
import { nevar } from './nieve.js';
import { $ } from './pagina.js';

const esperar = (ms) => new Promise((listo) => setTimeout(listo, ms));
const avisar = (frase) => {
  $('hint').textContent = frase;
};

let toques = 0;
let ocupado = false;

const sacudir = async () => {
  $('gift').classList.add('shake');
  sonar('sacudir');
  avisar('Algo se movió. Tócalo otra vez');
  await esperar(600);
};

const quitarMono = async () => {
  $('xmas').classList.add('s2');
  sonar('liston');
  avisar('Una vez más');
  await esperar(700);
};

const sacarBoleto = async () => {
  $('xmas').classList.add('s3');
  sonar('abrir');
  avisar('...');
  await esperar(800);
  $('xmas').classList.add('s4');
  await esperar(1000);
  avisar('Toca tu boleto para entrar');
};

const apagarFocos = async () => {
  for (const foco of $('tree').querySelectorAll('.b')) {
    foco.classList.add('off');
    await esperar(80);
  }
};

const contar = async () => {
  const numero = $('count').querySelector('b');
  numero.textContent = 3;
  $('count').hidden = false;
  document.body.classList.remove('shut');
  sonar('conteo');
  await esperar(1500);
  for (const siguiente of [2, 1]) {
    numero.textContent = siguiente;
    sonar('conteo');
    await esperar(900);
  }
  $('count').hidden = true;
};

const empezarFuncion = async () => {
  $('xmas').classList.add('s5');
  avisar('Se apagan las luces');
  await apagarFocos();
  await esperar(300);
  document.body.classList.add('shut');
  await esperar(1600);
  $('xmas').hidden = true;
  await contar();
  $('cine').hidden = false;
  empezarMusica();
  $('row').scrollLeft = 0;
};

const PASOS = [sacudir, quitarMono, sacarBoleto, empezarFuncion];

const tocar = async () => {
  if (ocupado || toques >= PASOS.length) return;
  ocupado = true;
  const paso = PASOS[toques];
  toques += 1;
  await paso();
  ocupado = false;
};

const envolverDeNuevo = () => {
  toques = 0;
  detenerMusica();
  $('xmas').className = '';
  $('gift').classList.remove('shake');
  for (const foco of $('tree').querySelectorAll('.b')) {
    foco.classList.remove('off');
  }
  avisar('Toca el regalo');
  $('cine').hidden = true;
  $('xmas').hidden = false;
};

export const montarRegalo = () => {
  $('tree').innerHTML = ARBOL;
  $('tap').onclick = tocar;
  $('again').onclick = envolverDeNuevo;
  nevar($('snow'), () => !$('xmas').hidden);
};
