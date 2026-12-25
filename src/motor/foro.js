// El foro: acomoda personajes, los mueve y controla la cámara.
// Cada escena recibe un foro y le da instrucciones.
import { PERSONAJES } from '../personajes/registro.js';
import { acomodarGlobos, ubicarCabeza } from './acomodo.js';
import { dibujarGlobo, medirGlobo } from './globos.js';
import { Marioneta } from './marioneta.js';

const ESCALA = 0.8;
const VELOCIDAD = 230;
const MS_ENTRE_CUADROS = 24; // unos 40 por segundo, para cuidar la batería
const SUAVIDAD_CAMARA = 2.6;
const MARGEN_FUERA = 220; // lo que está más lejos no se redibuja

export class Foro {
  constructor(svg, escenario) {
    this.svg = svg;
    this.escenario = escenario;
    this.corriendo = false;
    this.cuadros = 0;
    this.vista = { x: 0, y: 0, alto: 1500 };
    this.toma = { ...this.vista };
    this.listaDeGlobos = [];
    this.vaciar();
  }

  /** Quita a todos y pone el fondo de una escena. */
  montar(fondo) {
    this.vaciar();
    this.svg.innerHTML = `${fondo}<g id="globos"></g>`;
    this.listaDeGlobos = [];
    this.ambiente('');
  }

  vaciar() {
    this.todos = [];
    this.personajes = {};
  }

  /** Pone un personaje. `piso` es la y donde apoya los pies. */
  poner(clave, x, piso, opciones = {}) {
    const personaje = new Marioneta(clave, 1);
    Object.assign(personaje, { x, piso, z: ESCALA, destino: null }, opciones);
    this.personajes[clave] = personaje;
    this.todos.push(personaje);
    return personaje;
  }

  /** Dibuja primero a los de atrás. Llamar al mostrar u ocultar a alguien. */
  ordenar() {
    const visibles = this.todos.filter((personaje) => !personaje.oculto);
    visibles.sort((uno, otro) => uno.piso - otro.piso);
    this.svg
      .querySelector('#gente')
      .replaceChildren(...visibles.map((personaje) => personaje.g));
  }

  /** Camina hasta (x, piso). Al llegar hace `luego` y llama `alLlegar`. */
  caminar(personaje, x, piso, opciones = {}) {
    personaje.destino = {
      x,
      piso,
      z: opciones.z ?? personaje.z,
      velocidad: opciones.velocidad ?? VELOCIDAD,
      luego: opciones.luego ?? 'Quietos',
      alLlegar: opciones.alLlegar,
    };
    personaje.lado = x < personaje.x ? -1 : 1;
    personaje.accion = 'Caminar';
  }

  /**
   * Cada globo es [quién habla, clave del texto]; con 'piensa' al final es
   * una nube. Si habla alguien que no se ve, en lugar de su nombre va el
   * punto { x, arriba } hacia donde señala. Sin argumentos los quita.
   */
  globos(...lista) {
    this.listaDeGlobos = lista;
    this.dibujarGlobos();
  }

  /** Acomoda los globos dentro de la toma: por eso cambian con ella. */
  dibujarGlobos() {
    const globos = this.listaDeGlobos.map(([quien, clave, forma]) => ({
      ...this.ubicarVoz(quien),
      ...medirGlobo(clave, forma),
    }));
    const visibles = this.todos.filter((personaje) => !personaje.oculto);
    const acomodados = acomodarGlobos(
      globos,
      visibles.map(ubicarCabeza),
      this.orillasDeLaToma(),
    );
    this.svg.querySelector('#globos').innerHTML = acomodados
      .map(dibujarGlobo)
      .join('');
  }

  /** De dónde sale una voz: una cabeza, o un punto fuera de la toma. */
  ubicarVoz(quien) {
    if (typeof quien !== 'string') return quien;
    const personaje = this.personajes[quien];
    if (!personaje) throw new Error(`"${quien}" habla y no está en escena`);
    return ubicarCabeza(personaje);
  }

  /** Vuelve a acomodar los globos cuando cambia la toma o la pantalla. */
  ajustarGlobos() {
    if (this.listaDeGlobos.length) this.dibujarGlobos();
  }

  /** Devuelve la x de la orilla izquierda y la derecha de la toma. */
  orillasDeLaToma() {
    const caja = this.svg.getBoundingClientRect();
    const { x, alto } = this.toma;
    const ancho = (alto * caja.width) / Math.max(1, caja.height);
    return [x - ancho / 2, x + ancho / 2];
  }

  /** x = centro, y = orilla de abajo, alto = cuánto se ve. */
  camara(x, y, alto, sinTransicion = false) {
    this.toma = { x, y, alto };
    if (sinTransicion) this.vista = { ...this.toma };
    this.ajustarGlobos();
  }

  /** Clases de CSS que cambian el fondo, por ejemplo abrir la puerta. */
  ambiente(clases) {
    this.escenario.className = clases;
  }

  iniciar() {
    if (this.corriendo) return;
    this.corriendo = true;
    this.anterior = performance.now();
    requestAnimationFrame((ahora) => this.cuadro(ahora));
  }

  detener() {
    this.corriendo = false;
  }

  cuadro(ahora) {
    if (!this.corriendo) return;
    requestAnimationFrame((siguiente) => this.cuadro(siguiente));
    if (ahora - this.anterior < MS_ENTRE_CUADROS) return;
    const dt = Math.min(0.05, (ahora - this.anterior) / 1000);
    this.anterior = ahora;
    this.cuadros += 1;

    const ancho = this.moverCamara(dt);
    let alguienCamina = false;
    this.todos.forEach((personaje, indice) => {
      if (personaje.oculto) return;
      if (personaje.destino) {
        this.avanzar(personaje, dt);
        alguienCamina = true;
      }
      this.dibujar(personaje, indice, ahora / 1000, dt, ancho);
    });
    if (alguienCamina && this.cuadros % 4 === 0) this.ordenar();
  }

  /** Acerca la vista a la toma y devuelve el ancho visible. */
  moverCamara(dt) {
    const avance = 1 - Math.exp(-dt * SUAVIDAD_CAMARA);
    for (const eje in this.vista) {
      this.vista[eje] += (this.toma[eje] - this.vista[eje]) * avance;
    }
    const caja = this.svg.getBoundingClientRect();
    const { x, y, alto } = this.vista;
    const ancho = (alto * caja.width) / Math.max(1, caja.height);
    const medidas = [x - ancho / 2, y - alto, ancho, alto];
    this.svg.setAttribute(
      'viewBox',
      medidas.map((medida) => medida.toFixed(1)).join(' '),
    );
    return ancho;
  }

  avanzar(personaje, dt) {
    const { destino } = personaje;
    const dx = destino.x - personaje.x;
    const dy = destino.piso - personaje.piso;
    const distancia = Math.max(Math.hypot(dx, dy), 0.001);
    const parte = Math.min(1, (destino.velocidad * dt) / distancia);
    personaje.x += dx * parte;
    personaje.piso += dy * parte;
    personaje.z += (destino.z - personaje.z) * parte;
    if (parte < 1) return;
    personaje.destino = null;
    personaje.accion = destino.luego;
    destino.alLlegar?.();
  }

  dibujar(personaje, indice, segundos, dt, ancho) {
    personaje.pendiente = (personaje.pendiente || 0) + dt;
    if (personaje.dibujado) {
      const distancia = Math.abs(personaje.x - this.vista.x);
      if (distancia > ancho / 2 + MARGEN_FUERA) return;
      // La gente de relleno se dibuja un cuadro sí y otro no.
      const { relleno } = PERSONAJES[personaje.quien];
      if (relleno && (this.cuadros + indice) % 2) return;
    }
    personaje.paso(
      segundos + indice * 0.37,
      Math.min(0.08, personaje.pendiente),
    );
    personaje.pendiente = 0;
    personaje.alDibujar?.(); // por si trae algo que se mueve con él
    personaje.dibujado = true;
  }
}
