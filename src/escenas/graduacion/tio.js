// El tío de Alex: unos 50 años, blanco, con barba blanca corta y canas.
import { extra } from '../../personajes/relleno.js';
import { L } from '../../motor/dibujo.js';
import { adornarCara } from '../comun/gente.js';

const CANAS = '#d3cec7';
const BARBA_BLANCA = '#f1eeea';
const PELITOS = '#c3bcb3';

// Barba recortada: sigue la quijada, deja libres los cachetes y se
// transparenta un poco para que no se vea tupida.
const BARBA = `<path d="M-51 14C-51 38 -44 58 -29 73 -12 88 12 88 29 73 44 58
51 38 51 14 46 34 40 50 28 62 18 74 8 75 0 75 -8 75 -18 74 -28 62 -40 50
-46 34 -51 14Z" fill="${BARBA_BLANCA}" opacity=".88"/>
<path d="M-25 44C-20 35 -8 33 0 36 8 33 20 35 25 44 16 40 8 40 0 41 -8 40
-16 40 -25 44Z" fill="${BARBA_BLANCA}" opacity=".95"/>
${L('M-44 44L-41 50M-36 58L-32 63M-24 69L-20 74M-9 77L-7 82M9 77L7 82M24 69L20 74M36 58L32 63M44 44L41 50', PELITOS, 2)}`;

const ARRUGAS = L(
  'M-46 6L-41 8M-46 13L-41 12M46 6L41 8M46 13L41 12M-14 -36Q0 -33 14 -36',
  '#d79a78',
  1.8,
);

extra(
  'tio',
  { piel: '#fbc9a4', sombra: '#e3a27b', pelo: CANAS },
  {
    top: '#6b8fb5',
    manga: '#6b8fb5',
    largo: 1,
    piernas: '#3a3a4a',
    zapato: '#3a2219',
    camisa: '#5a7da3',
  },
);
adornarCara('tio', `${BARBA}${ARRUGAS}`);
