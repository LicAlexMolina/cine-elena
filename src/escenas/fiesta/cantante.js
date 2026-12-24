// La cantante profesional del cantabar: de piel blanca y pelo negro, con
// vestido brillante.
import { extra } from '../../personajes/relleno.js';
import { PIEL_CLARA } from '../comun/gente.js';

const PELO_NEGRO = '#141010';

extra(
  'cantante',
  { ...PIEL_CLARA, pelo: PELO_NEGRO, largo: 1 },
  {
    top: '#d9a441',
    manga: null,
    largo: 0,
    falda: '#d9a441',
    falda2: '#b8862e',
    vuelo: 1.3,
    bajo: 240,
    piernas: null,
    zapato: '#2b2527',
  },
);
