import { ojo, oreja } from '../motor/cara.js';
import { L, O } from '../motor/dibujo.js';

const LENTES = `<g fill="#dff0ff" fill-opacity=".16" stroke="#17161a" stroke-width="4.200"><rect x="-44" y="-15" width="38" height="35" rx="17"/><rect x="6" y="-15" width="38" height="35" rx="17"/></g>${L('M-6 -3Q0 -8 6 -3M-44 -5L-53 -8M44 -5L51 -8', '#17161a', 4.2)}`;

const cara = (
  g,
  k,
) => `${oreja(141, 141, 9.5, 20, -9, k)}<g transform="translate(255 141) scale(-1 1)">${oreja(0, 0, 9.5, 20, -9, k)}</g><path d="M172 64C184 54 196 57 205 61 216 55 232 58 241 72 251 88 252 112 249 146 246 168 234 188 214 202 204 207 192 207 182 202 162 190 149 172 147 148 146 122 148 100 160 82Z" fill="${k.piel}"/>${L('M147 146C149 172 162 190 182 202 192 207.500 204 207.500 214 202 234 188 246 170 249 146', O, 2.8)}
<path d="M172 64C184 54 196 57 205 61 216 55 232 58 241 72 246 82 249 92 250 104 238 78 216 74 204 74 188 72 166 80 150 106 152 94 156 84 172 64Z" fill="${k.sombra}" opacity=".25"/>
<path d="M150 164C162 178 176 174 198 175 222 176 236 176 246 164 240 184 224 200 206 205 196 208 186 205 176 199 162 190 154 178 150 164Z" fill="#8a5a40" opacity=".09"/>
<g transform="translate(198 116)"><g fill="#f4796b" opacity=".34"><ellipse cx="-35" cy="25" rx="11" ry="7"/><ellipse cx="34" cy="25" rx="11" ry="7"/></g>
${ojo(-24.5, g, k, 0)}${ojo(24.5, g, k, 0)}
<g transform="translate(0 ${-g.ceja * 7})" fill="#33201a"><path d="M-8 -23C-19 -29 -33 -28 -43 -16 -33 -21.500 -20 -22 -8 -17Z"/><path d="M8 -23C19 -29 33 -28 42 -16 33 -21.500 20 -22 8 -17Z"/></g>
${LENTES}
${L('M-9 24Q-7 30 0 28.500Q7 30 9 24', '#c4714a', 2.8)}
<path d="M-18 46Q0 50 18 46Q${14} ${57 + g.boca * 9} 0 ${58 + g.boca * 12}Q-14 ${57 + g.boca * 9} -18 46Z" fill="#8c2f3a" stroke="#cf6f64" stroke-width="3" stroke-linejoin="round"/><path d="M-16 46Q0 50 16 46L13 52Q0 55 -13 52Z" fill="#fff"/>
<path d="M0 34C-8 29 -22 32 -34 44 -36 48 -31 50 -25 49 -15 48 -8 45 0 43.500 8 45 15 48 25 49 31 50 36 48 34 44 22 32 8 29 0 34Z" fill="#33201a"/></g>`;

// Sin bigote: en "The Light" y en la salida de los cuatro iba rasurado.
// Se activa con `rasurado: 1` en la ropa; el bigote es el último trazo
// de la cara.
const INICIO_DEL_BIGOTE = '<path d="M0 34C-8 29';

// Con `sinLentes: 1` trae de contacto, como cuando corrió el medio maratón.
const caraSegunLaRopa = (g, k) => {
  let dibujo = cara(g, k);
  if (g.ropa.sinLentes) dibujo = dibujo.replace(LENTES, '');
  if (!g.ropa.rasurado) return dibujo;
  const inicio = dibujo.lastIndexOf(INICIO_DEL_BIGOTE);
  const fin = dibujo.indexOf('/>', inicio) + 2;
  return dibujo.slice(0, inicio) + dibujo.slice(fin);
};

export const alex = {
  ropa: {
    Casual: {
      top: '#2b2527',
      manga: '#2b2527',
      largo: 0.42,
      piernas: '#c4a873',
      corto: 1,
      zapato: '#fbf5ea',
    },
    Antro: {
      top: '#8fb6df',
      saco: '#2b2527',
      saco2: '#1c1819',
      manga: '#2b2527',
      largo: 1,
      piernas: '#2c3a55',
      zapato: '#fbf5ea',
    },
    Traje: {
      top: '#ffffff',
      saco: '#232a44',
      saco2: '#171c30',
      manga: '#232a44',
      largo: 1,
      piernas: '#232a44',
      zapato: '#3a2219',
      mono: '#a3213f',
    },
    Corredor: {
      top: '#e8553d',
      manga: null,
      largo: 0,
      piernas: '#22304d',
      corto: 1,
      zapato: '#ffd23f',
      numero: '21K',
    },
    'Suéter blanco': {
      top: '#f3f0ea',
      manga: '#f3f0ea',
      largo: 1,
      piernas: '#25232a',
      zapato: '#1b1a1c',
      rasurado: 1,
    },
    'Chamarra negra': {
      top: '#f3f0ea',
      saco: '#1f1d23',
      saco2: '#111014',
      manga: '#1f1d23',
      largo: 1,
      piernas: '#2b2c33',
      zapato: '#fbf5ea',
    },
    'Camisa azul': {
      top: '#4f86c9',
      manga: '#4f86c9',
      largo: 1,
      piernas: '#1f1d23',
      zapato: '#1b1a1c',
    },
    'Playera y chamarra': {
      top: '#f6f3ee',
      saco: '#1f1d23',
      saco2: '#111014',
      manga: '#1f1d23',
      largo: 1,
      piernas: '#1c1b21',
      zapato: '#fbf5ea',
      rasurado: 1,
    },
    'Saco gris': {
      top: '#ffffff',
      saco: '#8b8e97',
      saco2: '#70737c',
      manga: '#8b8e97',
      largo: 1,
      piernas: '#2f4a78',
      zapato: '#7a4a2a',
    },
    'Corredor negro': {
      top: '#1b1a1c',
      manga: null,
      largo: 0,
      piernas: '#1b1a1c',
      corto: 1,
      zapato: '#1b1a1c',
      numero: '21K',
    },
    'Corredor de contacto': {
      top: '#1b1a1c',
      manga: null,
      largo: 0,
      piernas: '#1b1a1c',
      corto: 1,
      zapato: '#1b1a1c',
      numero: '21K',
      sinLentes: 1,
    },
    'Camisa remangada': {
      top: '#4f7fc4',
      manga: '#4f7fc4',
      largo: 0.6,
      piernas: '#a57d55',
      corto: 1,
      zapato: '#fbf5ea',
    },
    'Playera negra': {
      top: '#1b1a1c',
      manga: '#1b1a1c',
      largo: 0.42,
      piernas: '#2a2a2f',
      zapato: '#1b1a1c',
    },
    // Sin playera: el torso va del color de la piel.
    'Traje de baño azul': {
      top: '#fdb27c',
      manga: null,
      largo: 0,
      escote: 2,
      piernas: '#2f6fc4',
      corto: 1,
      descalzo: 1,
      sinTela: 1,
    },
    'Camisa y jeans negros': {
      top: '#24345a',
      manga: '#24345a',
      largo: 1,
      piernas: '#1f1d23',
      zapato: '#fbf5ea',
    },
    'Camisa azul oscuro': {
      top: '#24345a',
      manga: '#24345a',
      largo: 1,
      piernas: '#3f5f8f',
      zapato: '#fbf5ea',
    },
  },
  cuerpo: {
    ancho: 1,
    piel: '#fdb27c',
    sombra: '#e5955f',
    hombro: 80,
    cintura: 69,
    cadera: 66,
    torso: 222,
    brazo: [104, 98],
    pierna: [182, 182],
    gb: 36,
    gp: 56,
    esc: 1,
  },
  cabeza: {
    cuello: 21,
    esc: 1.1,
    recta: 0,
    cx: 198,
    cy: 207,
    img: [['alex_cabeza', 110, 0, 183, 169]],
    mechon: [],
  },
  cara: caraSegunLaRopa,
};
