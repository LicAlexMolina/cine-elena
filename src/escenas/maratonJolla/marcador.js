// El marcador de felicitaciones: Elena contra Alex. Se dibuja arriba de lo
// que ve la cámara en ese momento; por eso se pone después de
// `foro.camara`. Como va dentro del fondo, `foro.montar` lo quita solo.
import { O } from '../../motor/dibujo.js';
import { texto } from '../../textos.js';
import { LETRA } from '../comun/escenografia.js';

const ANCHO = 520;
const ALTO = 250;
const MARGEN = 40;
const ESCALA_BASE = 1000;

const renglon = (y, nombre, cuenta, nota = '') => `<text x="36" y="${y}"
font-size="40" fill="#2c1a16" ${LETRA}>${nombre}</text><text x="300"
y="${y}" font-size="52" fill="#c3213a" ${LETRA}>${cuenta}</text><text
x="360" y="${y}" font-size="24" fill="#6b5a4a" ${LETRA}>${nota}</text>`;

const dibujar = ({ elena, alex }) => {
  let nota = '';
  if (alex > 0) nota = texto('mar_marcador_bigote');
  return `<rect width="${ANCHO}" height="${ALTO}" rx="30" fill="#fffaf0"
stroke="${O}" stroke-width="6"/><text x="${ANCHO / 2}" y="62"
text-anchor="middle" font-size="38" fill="#2f6fb5" ${LETRA}>${texto(
    'mar_marcador_titulo',
  )}</text>${renglon(140, texto('mar_marcador_elena'), elena)}${renglon(
    210,
    texto('mar_marcador_alex'),
    alex,
    nota,
  )}`;
};

/** Pone el marcador con `cuenta` = { elena, alex }; sin cuenta lo quita. */
export const ponerMarcador = (foro, cuenta) => {
  foro.svg.querySelector('#marcador')?.remove();
  if (!cuenta) return;
  const { x, y, alto } = foro.toma;
  const caja = foro.svg.getBoundingClientRect();
  const anchoVisible = (alto * caja.width) / Math.max(1, caja.height);
  const escala = alto / ESCALA_BASE;
  const izquierda = x - anchoVisible / 2 + MARGEN * escala;
  const arriba = y - alto + MARGEN * escala;
  const grupo = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  grupo.id = 'marcador';
  grupo.setAttribute(
    'transform',
    `translate(${izquierda} ${arriba}) scale(${escala * 0.75})`,
  );
  grupo.innerHTML = dibujar(cuenta);
  foro.svg.insertBefore(grupo, foro.svg.querySelector('#globos'));
};
