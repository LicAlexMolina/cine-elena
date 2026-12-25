// Película 3: antes de la cena en Zuke, Alex toca la puerta del cuarto de
// su hermana. Elena le dice que abra, y él se queda paralizado al verla.
import { corazones } from '../comun/efectos.js';
import { FONDO_PASILLO } from './fondoPasillo.js';

const PISO = 1555;
const PISO_ADENTRO = 1512;
const X_ALEX = 400;
const X_ALEX_VIENDOLA = 330;
const X_ELENA = 725;

export const ROPA_ZUKE = {
  alex: 'Camisa y jeans negros',
  elena: 'Suéter gris de noche',
};

export const prepararPasillo = (foro) => {
  foro.montar(FONDO_PASILLO);
  foro.poner('alex', X_ALEX, PISO, {
    ropa: ROPA_ZUKE.alex,
    lado: 1,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.4 },
  });
  const elena = foro.poner('elena', X_ELENA, PISO_ADENTRO, {
    ropa: ROPA_ZUKE.elena,
    lado: -1,
    accion: 'Quietos',
    gesto: { mira: -0.8, boca: 0.6 },
    z: 0.77,
  });
  foro.ordenar();
  // Ella está adentro del cuarto: la puerta cerrada la tapa.
  foro.svg.querySelector('#adentro').append(elena.g);
  foro.camara(520, 1650, 1500, true);
};

export const tocarLaPuerta = (foro) => {
  Object.assign(foro.personajes.alex, {
    accion: 'Tocar la puerta',
    gesto: { mira: 0.8, boca: 0.7, ceja: 0.5 },
  });
  foro.globos(['alex', 'mar_g_lista'], ['elena', 'mar_g_abre']);
  foro.camara(530, 1620, 1350);
};

export const abrirLaPuerta = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.globos();
  foro.ambiente('puertaAbierta');
  Object.assign(alex, {
    x: X_ALEX_VIENDOLA,
    accion: 'Paralizado',
    gesto: { mira: 0.9, boca: 0.3, ceja: 1 },
  });
  elena.gesto = { mira: -0.6, boca: 0.8, ceja: 0.4 };
  // Solo ella en la toma: es lo que ve él al abrir.
  foro.camara(735, 1570, 1100);
};

export const quedarseParalizado = (foro) => {
  const { alex } = foro.personajes;
  foro.ambiente('puertaAbierta');
  Object.assign(alex, {
    x: X_ALEX_VIENDOLA,
    accion: 'Paralizado',
    // `ojo: 1` fijo: ni parpadea.
    gesto: { mira: 0.9, ojo: 1, boca: 0.9, ceja: 1.3 },
  });
  corazones(foro, [330, 720], [190, 830], [470, 800]);
  foro.camara(572, 1600, 1340);
};
