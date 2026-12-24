// Película 1, escena 6: bajando por las escaleras eléctricas, Elena tiene
// frío y Alex le frota la espalda. Él estaba ligando; ella ni en cuenta.
import { corazones } from '../comun/efectos.js';
import { ROPA_SALIDA } from '../fiesta/guion.js';
import { FONDO } from './fondo.js';

const PISO_ESCALON = 1500;
const X_ELENA = 360;
const X_ALEX = 560;
// Un pixel más arriba basta para que Alex quede detrás de Elena: así su
// mano pasa por atrás de ella, por su espalda, y no por su pecho.
const PISO_DETRAS = PISO_ESCALON - 1;

const preparar = (foro) => {
  foro.montar(FONDO);
  foro.ambiente('bajando');
  foro.poner('elena', X_ELENA, PISO_ESCALON, {
    ropa: ROPA_SALIDA.elena,
    accion: 'Cruzar brazos',
    gesto: { mira: 0.4, boca: 0.3, ceja: 0.8 },
  });
  foro.poner('alex', X_ALEX, PISO_ESCALON, {
    ropa: ROPA_SALIDA.alex,
    accion: 'Quietos',
    lado: -1,
    gesto: { mira: -0.6 },
  });
  foro.globos(['elena', 'esc_g_frio']);
  foro.camara(450, 1560, 1250, true);
  foro.ordenar();
};

const teFrotoLaEspalda = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.globos();
  Object.assign(alex, {
    piso: PISO_DETRAS,
    accion: 'Frotar',
    lado: -1,
    gesto: { mira: -0.8, boca: 0.6, ceja: 0.4 },
  });
  Object.assign(elena, { lado: -1, gesto: { mira: 0.6, boca: 0.5 } });
  foro.ordenar();
  foro.camara(460, 1500, 1050);
};

const estabaLigando = (foro) => {
  foro.globos(['alex', 'esc_g_ligando', 'piensa']);
  corazones(foro, [620, 600]);
  foro.personajes.alex.gesto = { mira: -0.8, boca: 1, ceja: 0.9 };
  foro.camara(480, 1450, 1150);
};

const niEnCuenta = (foro) => {
  const { alex, elena } = foro.personajes;
  foro.globos(['elena', 'esc_g_confundida', 'piensa']);
  corazones(foro);
  alex.accion = 'Quietos';
  Object.assign(elena, {
    accion: 'Quietos',
    gesto: { mira: 0.8, ceja: 0.4, duda: true },
  });
  foro.camara(450, 1560, 1250);
};

export const escaleras = {
  momentos: [
    { texto: 'esc_frio', hacer: preparar },
    { texto: 'esc_frotar', hacer: teFrotoLaEspalda },
    { texto: 'esc_ligando', hacer: estabaLigando },
    { texto: 'esc_nada', hacer: niEnCuenta },
  ],
};
