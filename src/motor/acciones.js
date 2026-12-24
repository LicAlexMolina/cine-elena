// Ángulos en grados: 0 es hacia abajo.
// t = segundos; s = hacia dónde mira (1 derecha, -1 izquierda).
export const quieto = (t) => ({
  y: 0,
  giro: 0,
  cab: Math.sin(t * 1.3) * 1.2,
  bi: -14,
  ci: -6,
  bd: 14,
  cd: 6,
  pi: -4,
  ri: -2,
  pd: 4,
  rd: 2,
  dir: 0,
});
// Sentado de frente: los muslos se abren un poco y las espinillas bajan.
// Con las piernas dobladas los pies quedan SUBIR_PIES_SENTADO más arriba
// que de pie, así que la escena baja el `piso` esa cantidad.
const PIERNAS_SENTADO = { pi: -35, ri: 8, pd: 35, rd: -8 };
export const SUBIR_PIES_SENTADO = 28;

export const ACCIONES = {
  Saludar: (t, s) => ({
    ...quieto(t),
    cab: Math.sin(t * 3) * 5,
    ...(s > 0
      ? { bi: -118, ci: -168 + Math.sin(t * 9) * 20 }
      : { bd: 118, cd: 168 + Math.sin(t * 9) * 20 }),
  }),
  Caminar: (t, s) => {
    const a = Math.sin(t * 6),
      b = Math.cos(t * 6);
    return {
      ...quieto(t),
      y: -Math.abs(b) * 9,
      giro: 2 * s,
      cab: a * 3,
      bi: -a * 26,
      ci: -a * 26 + 22 * s,
      bd: a * 26,
      cd: a * 26 + 22 * s,
      pi: a * 27,
      ri: a * 27 - s * Math.max(0, b * s) * 48,
      pd: -a * 27,
      rd: -a * 27 - s * Math.max(0, -b * s) * 48,
      dir: s,
      andar: 1,
    };
  },
  Bailar: (t) => {
    const a = Math.sin(t * 5),
      b = Math.sin(t * 10);
    return {
      ...quieto(t),
      y: -Math.abs(a) * 12,
      giro: a * 7,
      cab: -a * 9,
      bi: -95 + b * 14,
      ci: -160 + a * 25,
      bd: 95 + b * 14,
      cd: 160 + a * 25,
      pi: -9 + a * 9,
      ri: -3 + a * 4,
      pd: 9 + a * 9,
      rd: 3 + a * 4,
      lado: a * 26,
    };
  },
  Correr: (t, s) => {
    const a = Math.sin(t * 11),
      b = Math.cos(t * 11);
    return {
      ...quieto(t),
      y: -Math.abs(b) * 24,
      giro: 8 * s,
      cab: a * 2 - 4 * s,
      bi: -a * 48,
      ci: -a * 48 + 85 * s,
      bd: a * 48,
      cd: a * 48 + 85 * s,
      pi: a * 44,
      ri: a * 44 - s * (18 + Math.max(0, b * s) * 78),
      pd: -a * 44,
      rd: -a * 44 - s * (18 + Math.max(0, -b * s) * 78),
      dir: s,
      andar: 2.1,
    };
  },
  Brincar: (t) => {
    const j = Math.max(0, Math.sin(t * 6)),
      d = Math.max(0, -Math.sin(t * 6));
    return {
      ...quieto(t),
      y: -j * 85 + d * 22,
      cab: Math.sin(t * 6) * 4,
      bi: -30 - j * 115,
      ci: -40 - j * 125,
      bd: 30 + j * 115,
      cd: 40 + j * 125,
      pi: -8 - d * 24,
      ri: -4 + d * 22,
      pd: 8 + d * 24,
      rd: 4 - d * 22,
    };
  },
  'Cruzar brazos': (t) => ({
    ...quieto(t),
    cab: Math.sin(t * 1.3) * 1.5,
    bi: -6,
    ci: 98 + Math.sin(t * 2) * 1.5,
    bd: 6,
    cd: -104 + Math.sin(t * 2) * 1.5,
    pi: -7,
    pd: 9,
    rd: 5,
  }),
  Pedir: (t) => {
    const j = Math.max(0, Math.sin(t * 7));
    return {
      ...quieto(t),
      y: -j * 26,
      cab: Math.sin(t * 3.5) * 4,
      bd: 158 + Math.sin(t * 9) * 7,
      cd: 176 + Math.sin(t * 9) * 16,
      bi: -20,
      ci: 35,
    };
  },
  Alegar: (t) => ({
    ...quieto(t),
    cab: Math.sin(t * 4) * 4,
    bd: 38 + Math.sin(t * 5) * 8,
    cd: 108 + Math.sin(t * 5) * 18,
    bi: -30 - Math.sin(t * 5) * 6,
    ci: 60 + Math.sin(t * 5 + 1) * 18,
  }),
  Negar: (t) => ({
    ...quieto(t),
    cab: Math.sin(t * 6) * 7,
    bi: -6,
    ci: 98,
    bd: 6,
    cd: -104,
  }),
  Sorpresa: (t) => ({
    ...quieto(t),
    cab: Math.sin(t * 1.5),
    bi: -26,
    ci: 112,
    bd: 26,
    cd: -112,
  }),
  Señalar: (t, s) => ({
    ...quieto(t),
    cab: Math.sin(t * 5) * 4,
    ...(s < 0
      ? {
          bi: -84 + Math.sin(t * 6) * 5,
          ci: -88 + Math.sin(t * 6) * 5,
          bd: 34,
          cd: -62,
        }
      : {
          bd: 84 + Math.sin(t * 6) * 5,
          cd: 88 + Math.sin(t * 6) * 5,
          bi: -34,
          ci: 62,
        }),
  }),
  Lucirse: (t) => ({
    ...quieto(t),
    cab: 4 + Math.sin(t * 2.4) * 4,
    giro: Math.sin(t * 2.4) * 2,
    bd: 112,
    cd: 166 + Math.sin(t * 7) * 14,
    bi: -46,
    ci: 42,
    pi: -3,
    pd: 12,
    rd: 5,
  }),
  // Sostiene el celular al frente con el brazo del lado al que mira. El
  // brazo va fijo para que el celular de la escena quede en su mano.
  Escanear: (t, s) => {
    if (s < 0) return { ...quieto(t), bi: -28, ci: -112 };
    return { ...quieto(t), bd: 28, cd: 112 };
  },
  // Las dos manos al volante, que se mueve poquito de lado a lado.
  Manejar: (t) => {
    const volantazo = Math.sin(t * 1.2) * 6;
    return {
      ...quieto(t),
      bi: -18,
      ci: 125 + volantazo,
      bd: 18,
      cd: -125 + volantazo,
    };
  },
  // Le frota la espalda a quien tiene al lado, del lado al que mira.
  Frotar: (t, s) => {
    const frota = Math.sin(t * 8) * 14;
    if (s < 0) return { ...quieto(t), bi: -62, ci: -96 + frota };
    return { ...quieto(t), bd: 62, cd: 96 + frota };
  },
  // Los dos brazos hacia el frente y hacia arriba, como para abrazar.
  Abrazar: (t) => ({
    ...quieto(t),
    cab: Math.sin(t * 1.3) * 2,
    bi: -58,
    ci: 70,
    bd: 58,
    cd: -70,
  }),
  // Levanta una copa o una cerveza, con el brazo del lado al que mira.
  Brindar: (t, s) => {
    const sube = Math.sin(t * 3) * 6;
    if (s < 0) return { ...quieto(t), bi: -100 + sube, ci: -150 };
    return { ...quieto(t), bd: 100 - sube, cd: 150 };
  },
  // Le da la mano a quien tiene al lado, del lado al que mira.
  'De la mano': (t, s) => {
    if (s < 0) return { ...quieto(t), bi: -36, ci: -30 };
    return { ...quieto(t), bd: 36, cd: 30 };
  },
  // El celular en la oreja, con la mano del lado al que mira.
  'Al teléfono': (t, s) => {
    if (s < 0) return { ...quieto(t), bi: -140, ci: -220 };
    return { ...quieto(t), bd: 140, cd: 220 };
  },
  // Una mano arriba con el celular y la otra abrazando a quien tiene al
  // lado. La del celular es la del lado al que mira.
  Selfie: (t, s) => {
    if (s < 0) return { ...quieto(t), bi: -160, ci: -175, bd: 58, cd: -70 };
    return { ...quieto(t), bd: 160, cd: 175, bi: -58, ci: 70 };
  },
  // Sentado con las manos en el regazo.
  Sentado: (t) => ({
    ...quieto(t),
    ...PIERNAS_SENTADO,
    bi: -12,
    ci: 35,
    bd: 12,
    cd: -35,
  }),
  Quietos: quieto,
};

// Las mismas acciones de los brazos, pero sentado: 'Alegar sentado', etc.
for (const nombre of ['Alegar', 'Señalar', 'De la mano']) {
  const dePie = ACCIONES[nombre];
  ACCIONES[`${nombre} sentado`] = (t, s) => ({
    ...dePie(t, s),
    ...PIERNAS_SENTADO,
  });
}
