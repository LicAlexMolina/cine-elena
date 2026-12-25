// Qué suena en cada momento de la historia. A la izquierda va la clave de
// su texto en textos.js y a la derecha un sonido de efectos.js. Para
// quitar un sonido, borra su renglón.
import { sonar } from './efectos.js';
import { empezarMusica } from './musica.js';

const SONIDOS = {
  // Los baches
  carro_baches: 'bache',
  boda_terraceria: 'bache',

  // La puerta del cuarto
  mar_lista: 'tocarPuerta',

  // Los mensajes
  grad_instagram: 'mensaje',
  boda_chat: 'mensaje',
  boda_viernes: 'mensaje',
  boda_presumeme: 'mensaje',
  boda_foto: 'mensaje',
  boda_desayuno: 'mensaje',
  boda_cena: 'mensaje',
  boda_depa: 'mensaje',
  boda_bienvenido: 'mensaje',
  boda_lejos: 'mensaje',
  boda_airbnb: 'mensaje',
  mar_broma: 'mensaje',

  // Los besos y los corazoncitos
  esc_ligando: 'brillo',
  grad_guapo: 'brillo',
  boda_mano: 'brillo',
  boda_pierna: 'brillo',
  boda_piquito: 'brillo',
  boda_primer: 'brillo',
  boda_beso: 'brillo',
  boda_abrazo: 'brillo',
  mar_hielo: 'brillo',
  mar_paralizado: 'brillo',
  mar_pareja: 'brillo',
  mar_beso: 'brillo',
  mar_banca: 'brillo',
  mar_viejitos: 'brillo',
  mar_abrazo: 'brillo',
  pue_depa: 'brillo',
  pue_amor: 'brillo',
  jul_si: 'brillo',
  fin_viejitos: 'brillo',

  // El juego de los castores
  jul_link: 'brincos',
  jul_saltar: 'brinco',
  jul_perdiste: 'perdiste',
  jul_quinto: 'pregunta',
  jul_rapido: 'respuesta',
};

// Desde la foto de los dos empieza la música, y sigue en la carta.
const EMPIEZA_LA_MUSICA = 'fin_foto_pie';

/** Toca lo que le corresponde a un momento, si tiene algo. */
export const sonarMomento = ({ texto, carta, pie }) => {
  const clave = texto ?? carta?.[0] ?? pie;
  if (clave in SONIDOS) sonar(SONIDOS[clave]);
  if (clave === EMPIEZA_LA_MUSICA) empezarMusica();
};
