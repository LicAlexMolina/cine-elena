// El torso de alguien en traje de baño: lo que se ve de piel y, si es de
// dos piezas, el traje. Va encima de `torso` (cuerpo.js), pintado de piel.
import { L, O, forma } from './dibujo.js';

const LINEA_DE_PIEL = '#c9794a';

const ombligo = (y) => L(`M-3 ${y - 5}Q3 ${y} -1 ${y + 6}`, LINEA_DE_PIEL, 4);

const pechoDeHombre = [-1, 1]
  .map(
    (lado) => `<ellipse cx="${lado * 37}" cy="70" rx="6.500" ry="5.500"
fill="#d68a5e"/>${L(
      `M${lado * 54} 80Q${lado * 34} 96 ${lado * 9} 86`,
      LINEA_DE_PIEL,
      2.6,
    )}`,
  )
  .join('');

const dosPiezas = ({ cadera, torso }, color) => {
  const cintura = torso - 34;
  const abajo = `M${-cadera + 4} ${cintura}Q0 ${cintura + 9} ${cadera - 4}
${cintura}L${cadera} ${torso + 18}Q${cadera * 0.5} ${torso + 23}
${cadera * 0.17} ${torso + 39}Q0 ${torso + 43} ${-cadera * 0.17}
${torso + 39}Q${-cadera * 0.5} ${torso + 23} ${-cadera} ${torso + 18}Z`;
  const arriba = `M-38 -3L-27 -4Q-26 40 0 42Q26 40 27 -4L38 -3Q40 28 62 42
L54 90Q0 98 -54 90L-62 42Q-40 28 -38 -3Z`;
  return forma(abajo, color) + forma(arriba, color);
};

/** `ropa.banador` es el color de las dos piezas; sin él, va sin playera. */
export const enTrajeDeBano = (cuerpo, ropa) => {
  const pancita = ombligo(cuerpo.torso * 0.71);
  if (!ropa.banador) return pechoDeHombre + pancita;
  return pancita + dosPiezas(cuerpo, ropa.banador);
};
