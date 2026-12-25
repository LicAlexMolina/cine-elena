// Las amigas de Elena que van en su carro, de relleno.
import { extra } from '../../personajes/relleno.js';
import { PIEL_CLARA, PIEL_MEDIA } from '../comun/gente.js';

const vestido = (color) => ({
  top: color,
  manga: color,
  largo: 0.22,
  piernas: color,
  zapato: '#2b2527',
});

extra(
  'amigaDelQuemacocos',
  { ...PIEL_MEDIA, pelo: '#3a2420', largo: 1 },
  vestido('#c9a0dc'),
);
extra(
  'amigaDeAtras',
  { ...PIEL_CLARA, pelo: '#b8753a', largo: 1 },
  vestido('#e86f8f'),
);
