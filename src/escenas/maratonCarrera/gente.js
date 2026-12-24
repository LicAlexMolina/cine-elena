// Fer, el amigo de Alex, y los demás corredores del medio maratón.
import { extra } from '../../personajes/relleno.js';
import { PIEL_CLARA, PIEL_MEDIA, PIEL_MORENA } from '../comun/gente.js';

extra(
  'fer',
  { ...PIEL_CLARA, pelo: '#1f1719' },
  {
    top: '#3fb0a8',
    manga: '#3fb0a8',
    largo: 0.42,
    piernas: '#2b2c33',
    zapato: '#fbf5ea',
  },
);

// [clave, piel, color de playera]
const CORREDORES = [
  ['corredor1', PIEL_MORENA, '#ff8a2b'],
  ['corredor2', PIEL_MEDIA, '#a88bd0'],
  ['corredor3', PIEL_CLARA, '#e4455c'],
];

for (const [clave, piel, color] of CORREDORES) {
  extra(
    clave,
    { ...piel, pelo: '#3a2420' },
    {
      top: color,
      manga: null,
      largo: 0,
      piernas: '#22304d',
      corto: 1,
      zapato: '#fbf5ea',
    },
  );
}
