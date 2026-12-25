// En el parque de La Jolla van caminando por el andador y dos señoras se
// detienen a decirle algo bonito a Elena.
import { colocarEnElPecho } from '../comun/enLaMano.js';
import { FONDO_PARQUE } from './fondoParque.js';
import { ponerMarcador } from './marcador.js';

const PISO = 1540;
const X_ALEX = 420;
const X_ELENA = 620;
const X_SENORA = 905;
const PASOS_ANTES = 330; // qué tan atrás empiezan a caminar
const VELOCIDAD = 190;
const TOMA = [660, 1690, 1450];

const alLlegarElena = (foro, globos) => {
  const { alex, elena } = foro.personajes;
  elena.gesto = { mira: 0.8, boca: 0.9 };
  alex.gesto = { mira: 0.8, boca: 1, ceja: 0.6 };
  foro.globos(...globos);
};

const caminarJuntos = (foro, ropa, globos) => {
  const alex = foro.poner('alex', X_ALEX - PASOS_ANTES, PISO, {
    ropa: ropa.alex,
  });
  const elena = foro.poner('elena', X_ELENA - PASOS_ANTES, PISO, {
    ropa: ropa.elena,
    // La medalla camina con ella.
    alDibujar: () => colocarEnElPecho(foro, elena, '#medalla'),
  });
  foro.caminar(alex, X_ALEX, PISO, { velocidad: VELOCIDAD });
  foro.caminar(elena, X_ELENA, PISO, {
    velocidad: VELOCIDAD,
    luego: 'Lucirse',
    alLlegar: () => alLlegarElena(foro, globos),
  });
};

/** `senora` es la clave de quien la felicita; solo la primera vende. */
export const felicitanAElena = (foro, { ropa, senora, globos, cuenta }) => {
  foro.montar(FONDO_PARQUE);
  if (senora !== 'senora') foro.svg.querySelector('#puesto').remove();
  foro.poner(senora, X_SENORA, PISO - 10, {
    lado: -1,
    accion: 'Saludar',
    gesto: { mira: -0.8, boca: 0.8 },
  });
  caminarJuntos(foro, ropa, globos);
  foro.ordenar();
  foro.camara(...TOMA, true);
  ponerMarcador(foro, cuenta);
};
