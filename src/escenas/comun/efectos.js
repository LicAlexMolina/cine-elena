// Efectos que flotan encima de la escena: corazoncitos y notas. Van en su
// propio grupo, para que los globos no los borren.

const CORAZON = 'M0 18C-30 -6 -18 -30 0 -14 18 -30 30 -6 0 18Z';

// [dx, dy, tamaño, retraso]: cómo se reparten los corazones del grupo.
const REPARTO = [
  [0, 0, 1.4, 0],
  [-60, 40, 1, 0.5],
  [55, 30, 1.1, 0.9],
  [-25, -50, 0.8, 1.3],
  [40, -40, 0.9, 1.7],
];

const buscarGrupo = (foro) => {
  let grupo = foro.svg.querySelector('#efectos');
  if (grupo) return grupo;
  grupo = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  grupo.id = 'efectos';
  foro.svg.insertBefore(grupo, foro.svg.querySelector('#globos'));
  return grupo;
};

const dibujarCorazones = ([x, y]) =>
  REPARTO.map(
    ([dx, dy, tamano, retraso]) => `<g transform="translate(${x + dx}
${y + dy}) scale(${tamano})"><path class="corazon" d="${CORAZON}"
fill="#ff5f8f" stroke="#2c1a16" stroke-width="3"
style="animation-delay:${retraso}s"/></g>`,
  ).join('');

/** Pone corazoncitos en cada [x, y]. Sin argumentos los quita. */
export const corazones = (foro, ...lugares) => {
  buscarGrupo(foro).innerHTML = lugares.map(dibujarCorazones).join('');
};
