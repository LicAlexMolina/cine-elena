// La gente de La Jolla: la señora que vendía cosas, la mesera güerita de
// negro, la pareja de viejitos y la familia del restaurante.
import { extra } from '../../personajes/relleno.js';
import { PIEL_CLARA, PIEL_MEDIA } from '../comun/gente.js';

const CANAS = '#e9e6e1';

extra(
  'senora',
  { ...PIEL_MEDIA, pelo: '#3a2420', largo: 1 },
  {
    top: '#ff8a2b',
    manga: '#ff8a2b',
    largo: 0.42,
    falda: '#6c9bd2',
    falda2: '#4f7fb5',
    vuelo: 1.1,
    bajo: 160,
    piernas: null,
    zapato: '#8a5a3a',
  },
);

extra(
  'mesera',
  { ...PIEL_CLARA, pelo: '#e8c98a', largo: 1 },
  {
    top: '#1f1c24',
    manga: '#1f1c24',
    largo: 1,
    piernas: '#1f1c24',
    zapato: '#1f1c24',
  },
);

extra(
  'viejito',
  { ...PIEL_CLARA, pelo: CANAS },
  {
    top: '#c9a0dc',
    manga: '#c9a0dc',
    largo: 1,
    piernas: '#a59a8a',
    zapato: '#5a3a24',
  },
);

extra(
  'viejita',
  { ...PIEL_CLARA, pelo: CANAS, largo: 1 },
  {
    top: '#7fc4b8',
    manga: '#7fc4b8',
    largo: 1,
    falda: '#f4ece0',
    falda2: '#ddd5c6',
    vuelo: 1.1,
    bajo: 160,
    piernas: null,
    zapato: '#5a3a24',
  },
);

extra(
  'senora2',
  { ...PIEL_CLARA, pelo: '#8a5a3a', largo: 1 },
  {
    top: '#f2b3bd',
    manga: '#f2b3bd',
    largo: 1,
    piernas: '#3f5f8f',
    zapato: '#fbf5ea',
  },
);

// La familia: papá, mamá y dos hijos.
const ropaSencilla = (color, piernas) => ({
  top: color,
  manga: color,
  largo: 0.42,
  piernas,
  zapato: '#fbf5ea',
});

extra(
  'papa',
  { ...PIEL_CLARA, pelo: '#8a5a3a' },
  ropaSencilla('#3f6fb5', '#a59a8a'),
);
extra(
  'mamaDeLaFamilia',
  { ...PIEL_CLARA, pelo: '#c98f4e', largo: 1 },
  ropaSencilla('#e86f8f', '#5b83b8'),
);
extra(
  'hijo',
  { ...PIEL_CLARA, pelo: '#a5703f' },
  ropaSencilla('#4f8f4a', '#3a3a4a'),
);
extra(
  'hija',
  { ...PIEL_CLARA, pelo: '#d9a860', largo: 1 },
  ropaSencilla('#f2c230', '#5b83b8'),
);
