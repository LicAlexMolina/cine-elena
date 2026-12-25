// Película 3, escenas 7 a 11: la garita, el cartel, el kilómetro 11, la
// meta y el pastito con la medalla.
import { texto } from '../../textos.js';
import { corazones } from '../comun/efectos.js';
import { colocarEnElPecho, colocarEnLaMano } from '../comun/enLaMano.js';
import { escribir } from '../comun/escenografia.js';
import '../pasarela/invitados.js';
import {
  FONDO_CAFE,
  FONDO_CARRERA,
  FONDO_GARITA,
  FONDO_GARITA_CARRO,
  FONDO_META,
  FONDO_PASTO,
} from './fondos.js';
import './gente.js';

const PISO = 1540;
const PISO_MESA = 1590;
const PISO_CARRO = 1440;

// Corrió con lentes de contacto. Antes y después trae sus lentes.
const ROPA_CORRIENDO = 'Corredor de contacto';
const ROPA_CARRERA = { alex: 'Corredor negro', elena: 'Pants azul' };

// [clave, x, piso, escala]: los corredores que pasan junto a Alex.
const CORREDORES = [
  ['corredor1', -300, 1440, 0.7],
  ['corredor2', 1200, 1450, 0.7],
  ['corredor3', 200, 1460, 0.72],
];

const escribirCartel = (foro, prefijo) => {
  escribir(foro, `${prefijo}1`, texto('mar_cartel1'));
  escribir(foro, `${prefijo}2`, texto('mar_cartel2'));
};

const prepararGarita = (foro) => {
  foro.montar(FONDO_GARITA);
  for (const [clave, x] of [
    ['invitada1', 200],
    ['invitado2', 900],
  ]) {
    foro.poner(clave, x, PISO - 40, { accion: 'Caminar', z: 0.72 });
  }
  foro.poner('elena', 0, PISO, { ropa: ROPA_CARRERA.elena, z: 0.8 });
  foro.caminar(foro.personajes.elena, 520, PISO, { velocidad: 140 });
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

const yoEnElCarro = (foro) => {
  foro.montar(FONDO_GARITA_CARRO);
  foro.ambiente('rodando');
  foro.poner('alex', 630, PISO_CARRO, {
    ropa: ROPA_CARRERA.alex,
    accion: 'Quietos', // sus manos están en el volante de kicks.js
    gesto: { mira: 0, boca: 0.5, ceja: 1.1 },
  });
  foro.poner('elena', 270, PISO_CARRO, {
    ropa: ROPA_CARRERA.elena,
    accion: 'Quietos',
    gesto: { mira: 0.8, boca: 0.6 },
  });
  foro.globos(['alex', 'mar_g_estres'], ['elena', 'mar_g_tranquila']);
  foro.camara(450, 1600, 1800, true);
  foro.ordenar();
};

const teQuedasSola = (foro) => {
  foro.globos();
  foro.personajes.elena.oculto = true;
  foro.ordenar();
};

const prepararCafe = (foro) => {
  foro.montar(FONDO_CAFE);
  escribirCartel(foro, 'cartel');
  foro.poner('elena', 340, PISO_MESA, {
    ropa: ROPA_CARRERA.elena,
    accion: 'Escanear',
    lado: 1,
    gesto: { mira: 0.6, boca: 0.4, ceja: 0.4 },
  });
  foro.camara(450, 1560, 1300, true);
  foro.ordenar();
};

const verElCartel = (foro) => foro.camara(500, 1400, 900);

const prepararCarrera = (foro) => {
  foro.montar(FONDO_CARRERA);
  escribirCartel(foro, 'cartelCarrera');
  for (const [clave, x, piso, z] of CORREDORES) {
    foro.poner(clave, x, piso, { accion: 'Correr', z });
    foro.caminar(foro.personajes[clave], x + 1400, piso, {
      velocidad: 120,
      luego: 'Correr',
    });
    foro.personajes[clave].accion = 'Correr';
  }
  foro.poner('alex', 300, PISO, {
    ropa: ROPA_CORRIENDO,
    accion: 'Correr',
    lado: 1,
  });
  foro.poner('elena', 720, PISO + 60, {
    ropa: ROPA_CARRERA.elena,
    accion: 'Escanear',
    lado: -1,
    oculto: true,
  });
  // Saluda con el brazo de afuera, para no taparle la cara a Elena.
  foro.poner('fer', 900, PISO + 60, {
    accion: 'Saludar',
    lado: -1,
    oculto: true,
  });
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

// El cartel queda en la mano de Elena, entre ella y Alex: Alex corre a su
// izquierda para que el cartel no lo tape.
const X_ALEX_KM11 = 400;

const aparecenEnElKm11 = (foro) => {
  const { alex, elena, fer } = foro.personajes;
  elena.oculto = false;
  fer.oculto = false;
  alex.x = X_ALEX_KM11;
  colocarEnLaMano(foro, elena, '#cartelCarrera');
  foro.ordenar();
  foro.camara(650, 1640, 1500);
};

const chocamosLaMano = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, {
    x: X_ALEX_KM11,
    lado: -1,
    accion: 'Saludar',
    gesto: { mira: 0.8, boca: 1 },
  });
  elena.gesto = { mira: -0.8, boca: 1, ceja: 0.8 };
  foro.globos(['alex', 'mar_g_vamos']);
  foro.camara(650, 1640, 1500);
};

const prepararMeta = (foro) => {
  foro.montar(FONDO_META);
  escribir(foro, 'letreroMeta', texto('mar_meta_letrero'));
  foro.poner('alex', 340, PISO, {
    ropa: ROPA_CORRIENDO,
    lado: 1,
    accion: 'Brincar',
  });
  foro.poner('elena', 560, PISO, {
    ropa: ROPA_CARRERA.elena,
    lado: -1,
    accion: 'Saludar',
  });
  foro.camara(450, 1600, 1500, true);
  foro.ordenar();
};

const besitoEnLaMeta = (foro) => {
  const { alex, elena } = foro.personajes;
  Object.assign(alex, { x: 400, accion: 'Abrazar', gesto: { ojo: 0 } });
  Object.assign(elena, { x: 500, accion: 'Abrazar', gesto: { ojo: 0 } });
  corazones(foro, [450, 720]);
  foro.camara(450, 1450, 1050);
};

const prepararPasto = (foro) => {
  foro.montar(FONDO_PASTO);
  foro.poner('alex', 340, PISO, {
    ropa: ROPA_CARRERA.alex,
    lado: 1,
    accion: 'Brindar',
  });
  foro.poner('elena', 580, PISO, {
    ropa: ROPA_CARRERA.elena,
    lado: -1,
    accion: 'Lucirse',
  });
  foro.svg.querySelector('#medalla').style.display = 'none';
  foro.camara(450, 1600, 1400, true);
  foro.ordenar();
};

const tePrestoLaMedalla = (foro) => {
  const { alex, elena } = foro.personajes;
  const medalla = foro.svg.querySelector('#medalla');
  medalla.style.display = '';
  colocarEnElPecho(foro, elena, '#medalla');
  Object.assign(elena, { accion: 'Lucirse', gesto: { boca: 1 } });
  Object.assign(alex, { accion: 'Quietos', gesto: { mira: 0.8, boca: 0.8 } });
  foro.camara(500, 1450, 1000);
};

export const maratonCarrera = {
  momentos: [
    { carta: ['mar_c4t', 'mar_c4s'], hacer: prepararGarita },
    { texto: 'mar_garita', hacer: (foro) => foro.camara(450, 1600, 1400) },
    { texto: 'mar_sentri', hacer: yoEnElCarro },
    { texto: 'mar_dejo', hacer: teQuedasSola },
    { texto: 'mar_cafe', hacer: prepararCafe },
    { texto: 'mar_cacahuates', hacer: verElCartel },
    { carta: ['mar_c5t', 'mar_c5s'], hacer: prepararCarrera },
    { texto: 'mar_corro', hacer: (foro) => foro.camara(450, 1600, 1500) },
    { texto: 'mar_km11', hacer: aparecenEnElKm11 },
    { texto: 'mar_choco', hacer: chocamosLaMano },
    { texto: 'mar_meta', hacer: prepararMeta },
    { texto: 'mar_beso', hacer: besitoEnLaMeta },
    { texto: 'mar_pasto', hacer: prepararPasto },
    { texto: 'mar_medalla', hacer: tePrestoLaMedalla },
    { texto: 'mar_casita', hacer: (foro) => foro.camara(450, 1600, 1400) },
  ],
};
