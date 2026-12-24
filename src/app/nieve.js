// Copos de nieve de la portada.
const COPOS = 70;
const VELOCIDAD = 0.0005;

const crearCopo = () => ({
  x: Math.random(),
  y: Math.random(),
  radio: 1 + Math.random() * 2.6,
});

const dibujarCopo = (pincel, { width, height }, copo) => {
  copo.y = (copo.y + copo.radio * VELOCIDAD) % 1;
  const vaiven = Math.sin(copo.y * 9 + copo.radio) * 0.02;
  pincel.beginPath();
  pincel.arc(
    (copo.x + vaiven) * width,
    copo.y * height,
    copo.radio,
    0,
    Math.PI * 2,
  );
  pincel.fill();
};

/** Anima la nieve mientras `seVe()` sea verdadero. */
export const nevar = (lienzo, seVe) => {
  const pincel = lienzo.getContext('2d');
  const copos = Array.from({ length: COPOS }, crearCopo);
  const sinMovimiento = matchMedia('(prefers-reduced-motion:reduce)').matches;

  const ajustar = () => {
    lienzo.width = innerWidth;
    lienzo.height = innerHeight;
  };
  const cuadro = () => {
    if (seVe()) {
      pincel.clearRect(0, 0, lienzo.width, lienzo.height);
      pincel.fillStyle = '#fff';
      for (const copo of copos) dibujarCopo(pincel, lienzo, copo);
    }
    if (!sinMovimiento) requestAnimationFrame(cuadro);
  };

  addEventListener('resize', ajustar);
  ajustar();
  cuadro();
};
