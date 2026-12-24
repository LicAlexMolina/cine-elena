// Invitados de la pasarela: gente de relleno sin disfraz, bien vestida.
import { extra } from '../../personajes/relleno.js';
import { PIEL_CLARA, PIEL_MEDIA, PIEL_MORENA } from '../comun/gente.js';

extra(
  'invitada1',
  { ...PIEL_MEDIA, pelo: '#3a2420', largo: 1 },
  {
    top: '#c9a0dc',
    manga: '#c9a0dc',
    largo: 0.22,
    falda: '#c9a0dc',
    falda2: '#a77fbd',
    vuelo: 1.3,
    bajo: 150,
    piernas: null,
    zapato: '#2b2527',
  },
);

extra(
  'invitado2',
  { ...PIEL_MORENA, pelo: '#1f1719' },
  {
    top: '#f2f0f5',
    saco: '#3b4a6b',
    saco2: '#2b3753',
    manga: '#3b4a6b',
    largo: 1,
    piernas: '#2b2c33',
    zapato: '#141216',
  },
);

extra(
  'invitada3',
  { ...PIEL_CLARA, pelo: '#b8753a', largo: 1 },
  {
    top: '#1f1c24',
    manga: '#1f1c24',
    largo: 0.22,
    falda: '#1f1c24',
    falda2: '#35303d',
    vuelo: 1.2,
    bajo: 120,
    piernas: null,
    zapato: '#1f1c24',
  },
);

extra(
  'invitado4',
  { ...PIEL_MEDIA, pelo: '#4a2c1e' },
  {
    top: '#2f3038',
    manga: '#2f3038',
    largo: 0.42,
    piernas: '#c4a873',
    zapato: '#fbf5ea',
  },
);
