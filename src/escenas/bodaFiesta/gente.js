// Emiliano, el primo de Elena: blanco, sin lentes, con el pelo chinito y
// medio largo, de traje.
import { extra } from '../../personajes/relleno.js';
import { O } from '../../motor/dibujo.js';
import { PIEL_CLARA, adornarCara } from '../comun/gente.js';

const PELO = '#5a3a24';

// Bolitas de chinos encima de la cabeza y a los lados.
const CHINOS = [
  [-52, -40],
  [-34, -72],
  [-6, -86],
  [24, -80],
  [48, -54],
  [-60, -6],
  [60, -10],
]
  .map(
    ([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="${PELO}"
stroke="${O}" stroke-width="3"/>`,
  )
  .join('');

extra(
  'emiliano',
  { ...PIEL_CLARA, pelo: PELO },
  {
    top: '#ffffff',
    saco: '#1c1c24',
    saco2: '#101016',
    manga: '#1c1c24',
    largo: 1,
    piernas: '#1c1c24',
    zapato: '#101016',
  },
);
adornarCara('emiliano', CHINOS);
