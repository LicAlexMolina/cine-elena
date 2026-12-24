// Decide dónde va cada globo: arriba de quien habla, sin tapar cabezas y
// sin que un globo se cruce con la punta de otro.
const ESPACIO_BAJO_LOS_PIES = 24; // el mismo de marioneta.js
const ALTO_DE_CABEZA = 255; // del cuello a la punta del pelo
const MEDIO_ANCHO_DE_CABEZA = 80;
const AIRE_EN_LA_ORILLA = 24;
const AIRE_ENTRE_GLOBOS = 14;
const AIRE_SOBRE_CABEZAS = 12;
const LARGO_DE_PUNTA = 50;

/** Dónde queda la cabeza de alguien; si va caminando, a donde llega. */
export const ubicarCabeza = (personaje) => {
  const { x, piso, z } = { ...personaje, ...personaje.destino };
  const { esc, pierna, torso } = personaje.k;
  const alto =
    pierna[0] + pierna[1] + torso + ESPACIO_BAJO_LOS_PIES + ALTO_DE_CABEZA;
  return { x, arriba: piso - alto * esc * z };
};

const entre = (valor, minimo, maximo) =>
  Math.min(maximo, Math.max(minimo, valor));

/** Recorre el globo a un lado para dejar libre la punta de los demás. */
const centrar = (globo, globos, [izquierda, derecha]) => {
  const medio = globo.ancho / 2;
  const minimo = izquierda + AIRE_EN_LA_ORILLA + medio;
  const maximo = derecha - AIRE_EN_LA_ORILLA - medio;
  if (minimo > maximo) return (izquierda + derecha) / 2;
  let desde = -Infinity;
  let hasta = Infinity;
  for (const otro of globos) {
    if (otro.x < globo.x) desde = Math.max(desde, otro.x + 30 + medio);
    if (otro.x > globo.x) hasta = Math.min(hasta, otro.x - 30 - medio);
  }
  const centro = desde > hasta ? globo.x : entre(globo.x, desde, hasta);
  return entre(centro, minimo, maximo);
};

const seEnciman = (uno, otro) =>
  Math.abs(uno.centro - otro.centro) <
  (uno.ancho + otro.ancho) / 2 + AIRE_ENTRE_GLOBOS;

/** La orilla de abajo más baja que no tapa a nadie. */
const librarCabezas = (globo, cabezas) => {
  let abajo = globo.arriba - LARGO_DE_PUNTA;
  for (const cabeza of cabezas) {
    const lejos = Math.abs(cabeza.x - globo.centro);
    if (lejos < globo.ancho / 2 + MEDIO_ANCHO_DE_CABEZA) {
      abajo = Math.min(abajo, cabeza.arriba - AIRE_SOBRE_CABEZAS);
    }
  }
  return abajo;
};

/** Pone los globos en ese orden, de abajo hacia arriba. */
const apilar = (orden, cabezas) => {
  const puestos = [];
  let cruces = 0;
  for (const globo of orden) {
    let abajo = librarCabezas(globo, cabezas);
    for (const otro of puestos) {
      if (seEnciman(globo, otro)) {
        abajo = Math.min(abajo, otro.abajo - otro.alto - AIRE_ENTRE_GLOBOS);
      }
      const tapaLaPunta = Math.abs(globo.x - otro.centro) < otro.ancho / 2;
      if (tapaLaPunta) cruces += 1;
    }
    puestos.push({ ...globo, abajo });
  }
  return { puestos, cruces };
};

/** Todos los órdenes posibles, como itertools.permutations en Python. */
const ordenes = (lista) => {
  if (lista.length < 2) return [lista];
  return lista.flatMap((primero) => {
    const demas = lista.filter((globo) => globo !== primero);
    return ordenes(demas).map((resto) => [primero, ...resto]);
  });
};

/**
 * Recibe globos con `x`, `arriba` (la cabeza de quien habla), `ancho` y
 * `alto`; les agrega `centro` y `abajo`. El primero de la lista queda
 * hasta arriba, para leerse primero, si así no se cruzan.
 */
export const acomodarGlobos = (globos, cabezas, limites) => {
  const centrados = globos.map((globo) => ({
    ...globo,
    centro: centrar(globo, globos, limites),
  }));
  let mejor = null;
  for (const orden of ordenes(centrados.reverse())) {
    const intento = apilar(orden, cabezas);
    if (!mejor || intento.cruces < mejor.cruces) mejor = intento;
  }
  return mejor.puestos;
};
