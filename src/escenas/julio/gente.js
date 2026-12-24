// La amiga que fue al Valle: blanca y pelirroja.
import { extra } from '../../personajes/relleno.js';
import { PIEL_CLARA } from '../comun/gente.js';

extra(
  'amigaPelirroja',
  { ...PIEL_CLARA, pelo: '#c8552a', largo: 1 },
  {
    top: '#3fb0a8',
    manga: '#3fb0a8',
    largo: 0.42,
    piernas: '#2b2c33',
    zapato: '#1f1d23',
  },
);
