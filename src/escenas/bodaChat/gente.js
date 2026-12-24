// La prima de Alex, que comió con ellos en Val'Quirico.
import { extra } from '../../personajes/relleno.js';
import { PIEL_MEDIA } from '../comun/gente.js';

extra(
  'prima',
  { ...PIEL_MEDIA, pelo: '#4a2c1e', largo: 1 },
  {
    top: '#7fc4b8',
    manga: '#7fc4b8',
    largo: 0.42,
    piernas: '#3f5f8f',
    zapato: '#fbf5ea',
  },
);
