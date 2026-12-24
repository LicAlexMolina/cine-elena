// Un vestido largo de una sola pieza, pegado al cuerpo y con brillos.
import { forma } from './dibujo.js';

const PRIMERA_FILA = 52;
const ALTO_DE_FILA = 21;
const ENTRE_BRILLOS = 17;

const punto = (x, y, color) =>
  `<circle cx="${x}" cy="${y}" r="2.2" fill="${color}"/>`;

const destello = (x, y, color) =>
  `<path d="M${x} ${y - 7}L${x + 2} ${y - 2} ${x + 7} ${y} ${x + 2} ${y + 2} ${x} ${y + 7} ${x - 2} ${y + 2} ${x - 7} ${y} ${x - 2} ${y - 2}Z" fill="${color}"/>`;

const brillos = (orilla, bajo, colores) => {
  let dibujo = '';
  let cuenta = 0;
  for (let y = PRIMERA_FILA; y < bajo - 8; y += ALTO_DE_FILA) {
    const corrido = (y - PRIMERA_FILA) % (ALTO_DE_FILA * 2) ? 8 : 0;
    for (let x = corrido - 34; x <= orilla; x += ENTRE_BRILLOS) {
      const dibujar = cuenta % 7 === 3 ? destello : punto;
      dibujo += dibujar(x, y, colores[cuenta % colores.length]);
      cuenta++;
    }
  }
  return dibujo;
};

export const vestidoPegado = (k, r) => {
  const { hombro, cintura, cadera, torso } = k;
  const talle = torso * 0.56;
  const bajo = torso + r.bajo;
  const lado = (s) =>
    `${s * (cadera + 3)} ${torso + 20} ${s * 53} ${torso + 170} ${s * 54} ${bajo}`;
  const silueta = `M-24 -6Q${-hombro} -2 ${-hombro - 4} 18L${-cintura} ${talle}C${-cintura - 2} ${talle + 40} ${-cadera - 6} ${torso - 20} ${-cadera - 3} ${torso + 20}C${lado(-1)}Q0 ${bajo + 12} 54 ${bajo}C53 ${torso + 170} ${cadera + 3} ${torso + 20} ${cadera + 3} ${torso + 20}C${cadera + 6} ${torso - 20} ${cintura + 2} ${talle + 40} ${cintura} ${talle}L${hombro + 4} 18Q${hombro} -2 24 -6Q0 78 -24 -6Z`;
  const sombra = `M${hombro - 12} 12L${cintura - 14} ${talle}C${cintura - 8} ${talle + 50} ${cadera - 12} ${torso} ${cadera - 14} ${torso + 20}L38 ${bajo + 3}L54 ${bajo}L${cadera + 3} ${torso + 20}C${cadera + 6} ${torso - 20} ${cintura + 2} ${talle + 40} ${cintura} ${talle}L${hombro + 3} 18Z`;
  return `<path d="M-34 -8H34L26 50H-26Z" fill="${k.piel}"/>${forma(silueta, r.top)}<path d="${sombra}" fill="#1a0a14" opacity=".1"/>${brillos(38, bajo, r.brillos)}`;
};
