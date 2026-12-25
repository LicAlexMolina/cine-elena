// Piernas y falda de alguien sentado de frente. El muslo apunta hacia
// quien mira, así que se ve corto; la espinilla cuelga completa.
import { zapato } from './cuerpo.js';
import { L, forma, punto, trazo, volumen } from './dibujo.js';

const GRUESO_MUSLO = 1.08;
const GRUESO_ESPINILLA = 0.74;
const GRUESO_PIEL = 0.56;
const HOLGURA_RODILLAS = 1.42;
const SOMBRA_BAJO_LA_RODILLA = 0.16;
const ORILLA_EXTRA = 25; // sentada, la falda larga baja casi al tobillo

/** Las medidas de alguien con el muslo encogido por la perspectiva. */
export const encogerMuslo = (cuerpo, encoge) => {
  const [muslo, espinilla] = cuerpo.pierna;
  return { ...cuerpo, pierna: [muslo * (1 - encoge), espinilla] };
};

const tramo = (puntos, grueso, color) =>
  trazo(puntos, grueso, color) + volumen(puntos, grueso);

/** Lo que queda abajo de la rodilla va en sombra: así se nota el muslo. */
const oscurecer = ([arriba, abajo], grueso) => `<path d="M${arriba.join(
  ' ',
)}L${abajo.join(' ')}" stroke="#1a0a14" stroke-width="${grueso}"
stroke-opacity="${SOMBRA_BAJO_LA_RODILLA}" stroke-linecap="round"/>`;

/** Igual que `pierna` de cuerpo.js, con la rodilla al frente. */
export const piernaSentada = (cuerpo, ropa, cadera, a, b, lado) => {
  const [muslo, espinilla] = cuerpo.pierna;
  const rodilla = punto(cadera, a, muslo);
  const tobillo = punto(rodilla, b, espinilla);
  const bastilla = punto(rodilla, b, espinilla - 20);
  const conPantalon = ropa.piernas && !ropa.corto;
  let dibujo = '';
  if (!conPantalon) {
    const grueso = cuerpo.gp * GRUESO_PIEL;
    dibujo += tramo([cadera, rodilla, tobillo], grueso, cuerpo.piel);
  }
  dibujo += zapato(tobillo, lado, ropa.zapato, b);
  if (conPantalon) {
    const grueso = cuerpo.gp * GRUESO_ESPINILLA;
    dibujo += tramo([rodilla, bastilla], grueso, ropa.piernas);
    dibujo += oscurecer([rodilla, bastilla], grueso);
  }
  if (ropa.piernas) {
    const grueso = cuerpo.gp * GRUESO_MUSLO;
    dibujo += tramo([cadera, rodilla], grueso, ropa.piernas);
  }
  return dibujo;
};

/** La falda sobre las piernas: cubre las rodillas y de ahí cae. */
export const faldaSentada = (cuerpo, ropa, largoMuslo) => {
  const { cintura, cadera, torso, pierna } = cuerpo;
  const talle = torso * 0.55;
  const rodillas = torso + largoMuslo;
  const ancho = cadera * HOLGURA_RODILLAS;
  const caida = Math.max(20, ropa.bajo - pierna[0] + ORILLA_EXTRA);
  const bajo = rodillas + caida;
  const silueta = `M${-cintura} ${talle}Q${-cadera - 4} ${torso * 0.8} ${-cadera - 8} ${torso - 4}Q${-ancho - 8} ${torso + 16} ${-ancho} ${rodillas + 8}L${-ancho + 4} ${bajo}Q${-ancho / 2} ${bajo + 14} 0 ${bajo + 5}T${ancho - 4} ${bajo}L${ancho} ${rodillas + 8}Q${ancho + 8} ${torso + 16} ${cadera + 8} ${torso - 4}Q${cadera + 4} ${torso * 0.8} ${cintura} ${talle}Z`;
  const sombra = `M${-ancho + 3} ${rodillas + 14}Q${-ancho / 2} ${rodillas + 30} 0 ${rodillas + 10}Q${ancho / 2} ${rodillas + 30} ${ancho - 3} ${rodillas + 14}L${ancho - 6} ${bajo - 2}Q0 ${bajo + 10} ${-ancho + 6} ${bajo - 2}Z`;
  const rodillasMarcadas = `M${-ancho + 12} ${rodillas + 15}Q${-ancho / 2} ${rodillas + 28} -8 ${rodillas + 12}M8 ${rodillas + 12}Q${ancho / 2} ${rodillas + 28} ${ancho - 12} ${rodillas + 15}`;
  const pliegues = [-0.55, 0, 0.55]
    .map((parte) => {
      const x = ancho * parte;
      return `M${x} ${rodillas + 34}L${x} ${bajo - 6}`;
    })
    .join('');
  const cinturon = `M${-cintura - 1} ${torso * 0.525}Q0 ${torso * 0.545} ${cintura + 1} ${torso * 0.525}V${torso * 0.59}Q0 ${torso * 0.61} ${-cintura - 1} ${torso * 0.59}Z`;
  return `${forma(silueta, ropa.falda)}<path d="${sombra}" fill="#1a0a14"
opacity=".12"/>${L(rodillasMarcadas, ropa.falda2, 5)}${
    caida > 40 ? L(pliegues, ropa.falda2, 5) : ''
  }${forma(cinturon, ropa.falda2)}`;
};
