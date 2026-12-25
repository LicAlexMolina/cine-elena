// El final del regalo: los viejitos de La Jolla otra vez, la foto de los
// dos, la carta de Alex encima de ella y "Próximamente". La carta se
// escribe en textos.js (`fin_carta_1` a `fin_carta_4`).
import { corazones } from '../comun/efectos.js';
import { FONDO_RESTAURANTE } from '../maratonJolla/fondoRestaurante.js';
import '../maratonJolla/gente.js';

const PISO = 1540;

// La foto de los dos en La Jolla, de fondo de la carta.
const FOTO_DE_LOS_DOS = 'img/foto_playa.webp';

const verALosViejitos = (foro) => {
  foro.montar(FONDO_RESTAURANTE);
  for (const id of ['#pastel', '#medalla']) {
    foro.svg.querySelector(id).style.display = 'none';
  }
  foro.poner('viejito', 1060, PISO, {
    lado: 1,
    accion: 'De la mano',
    gesto: { mira: 0.8, boca: 0.7 },
  });
  foro.poner('viejita', 1220, PISO, {
    lado: -1,
    accion: 'De la mano',
    gesto: { mira: -0.8, boca: 0.7 },
  });
  corazones(foro, [1140, 760]);
  foro.camara(1140, 1600, 1200, true);
  foro.ordenar();
};

const paginaDeCarta = (numero) => ({
  carta: ['fin_carta_t', `fin_carta_${numero}`],
  pie: `fin_pie_${numero}`,
  foto: FOTO_DE_LOS_DOS,
});

export const final = {
  momentos: [
    { texto: 'fin_viejitos', hacer: verALosViejitos },
    { fotoSola: FOTO_DE_LOS_DOS, pie: 'fin_foto_pie' },
    paginaDeCarta(1),
    paginaDeCarta(2),
    paginaDeCarta(3),
    paginaDeCarta(4),
    { carta: ['fin_c1t', 'fin_c1s'] },
  ],
};
