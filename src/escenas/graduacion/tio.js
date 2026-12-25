// El tío de Alex: unos 50 años, blanco, de pelo negro que ya se está
// poniendo gris, y con la barba corta entre negra y canosa.
import { extra } from '../../personajes/relleno.js';
import { L } from '../../motor/dibujo.js';
import { adornarCara } from '../comun/gente.js';

const PELO_NEGRO = '#35313a';
const BARBA_NEGRA = '#4a454d';
const CANAS = '#a9a4a8';

// Barba recortada: sigue la quijada, deja libres los cachetes y se
// transparenta un poco para que no se vea tupida.
const BARBA = `<path d="M-51 14C-51 38 -44 58 -29 73 -12 88 12 88 29 73 44 58
51 38 51 14 46 34 40 50 28 62 18 74 8 75 0 75 -8 75 -18 74 -28 62 -40 50
-46 34 -51 14Z" fill="${BARBA_NEGRA}" opacity=".82"/>
<path d="M-25 44C-20 35 -8 33 0 36 8 33 20 35 25 44 16 40 8 40 0 41 -8 40
-16 40 -25 44Z" fill="${BARBA_NEGRA}" opacity=".92"/>`;

const CANAS_DE_LA_BARBA = L(
  'M-47 36L-44 43M-42 48L-38 55M-34 59L-30 65M-24 68L-20 74M-14 75L-11 80' +
    'M-4 77L-3 83M5 77L4 83M14 75L11 80M24 68L20 74M34 59L30 65M42 48L38 55' +
    'M47 36L44 43M-15 38L-19 41M15 38L19 41',
  CANAS,
  2.2,
);

// Mechones grises: más en las sienes, unos cuantos arriba.
const CANAS_DEL_PELO = L(
  'M-52 -6Q-53 -26 -47 -42M-47 -16Q-47 -32 -41 -48M52 -6Q53 -26 47 -42' +
    'M46 -20Q46 -34 40 -48M-34 -58Q-24 -76 -6 -82M-14 -52Q-2 -68 16 -74' +
    'M12 -48Q24 -58 36 -60',
  CANAS,
  2.6,
);

const ARRUGAS = L(
  'M-46 6L-41 8M-46 13L-41 12M46 6L41 8M46 13L41 12M-14 -36Q0 -33 14 -36',
  '#d79a78',
  1.8,
);

extra(
  'tio',
  { piel: '#fbc9a4', sombra: '#e3a27b', pelo: PELO_NEGRO },
  {
    top: '#6b8fb5',
    manga: '#6b8fb5',
    largo: 1,
    piernas: '#3a3a4a',
    zapato: '#3a2219',
    camisa: '#5a7da3',
  },
);
adornarCara('tio', `${BARBA}${CANAS_DE_LA_BARBA}${CANAS_DEL_PELO}${ARRUGAS}`);
