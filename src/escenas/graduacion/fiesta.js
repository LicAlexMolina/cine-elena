// Película 1, el final: la fiesta después de la graduación. Solo se ve a
// Alex y Elena platicando tantito, con Katia al fondo.
import { foquitos, letrero, escribir, piso } from '../comun/escenografia.js';
import { texto } from '../../textos.js';

const PISO = 1520;
const PISO_FONDO = 1400;
const ESCALA_FONDO = 0.66;

const FONDO_FIESTA = `<rect x="-2000" y="-1000" width="5000" height="2400"
fill="#4a3a6b"/><path d="M-200 -1000V1240M150 -1000V1240M750 -1000V1240M1100
-1000V1240" stroke="#5a4980" stroke-width="60"/>${foquitos(
  -400,
  450,
  420,
)}${foquitos(450, 1300, 420)}${letrero(
  'letreroFiesta',
  450,
  640,
  520,
  '#fffaf0',
  '#7a4fa3',
)}${piso(1240, '#8a5f43')}<g id="gente"></g>`;

// [clave, x]: platican al fondo, uno de cada lado para no encimarse.
const AL_FONDO = [
  ['katia', 120],
  ['invitado4', 790],
];

export const platicarEnLaFiesta = (foro, ropa) => {
  foro.montar(FONDO_FIESTA);
  escribir(foro, 'letreroFiesta', texto('grad_letrero'));
  for (const [clave, x] of AL_FONDO) {
    foro.poner(clave, x, PISO_FONDO, { accion: 'Quietos', z: ESCALA_FONDO });
  }
  foro.personajes.katia.ropa = ropa.katia;
  foro.poner('alex', 350, PISO, {
    ropa: ropa.alex,
    lado: 1,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.6, ceja: 0.5 },
  });
  foro.poner('elena', 560, PISO, {
    ropa: ropa.elena,
    lado: -1,
    accion: 'Quietos',
    gesto: { mira: -0.8, boca: 0.6, ceja: 0.5 },
  });
  foro.camara(450, 1600, 1550, true);
  foro.ordenar();
};
