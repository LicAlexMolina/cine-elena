// El tío de Alex: muy barbón, con la barba blanca y el pelo corto canoso.
import { extra } from '../../personajes/relleno.js';
import { O } from '../../motor/dibujo.js';
import { adornarCara } from '../comun/gente.js';

const CANAS = '#e9e6e1';

// La barba rodea la boca: el hueco deja ver la boca y los dientes.
const BARBA = `<path d="M-53 6C-56 52 -40 92 0 104 40 92 56 52 53 6 46 26 34
34 0 34 -34 34 -46 26 -53 6ZM-24 50C-24 66 24 66 24 50 24 38 -24 38 -24 50Z"
fill="${CANAS}" fill-rule="evenodd" stroke="${O}" stroke-width="3"/>
<path d="M-16 38C-8 32 8 32 16 38" stroke="#cfcac2" stroke-width="5"
fill="none"/>`;

extra(
  'tio',
  { piel: '#e8a77e', sombra: '#c98a60', pelo: CANAS },
  {
    top: '#6b8fb5',
    manga: '#6b8fb5',
    largo: 1,
    piernas: '#3a3a4a',
    zapato: '#3a2219',
    camisa: '#5a7da3',
  },
);
adornarCara('tio', BARBA);
