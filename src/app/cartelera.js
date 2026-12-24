// Pósters. Una película con `escenas` ya se puede ver; sin ellas dice
// "Muy pronto".
import { reproducir } from './cine.js';
import { $ } from './pagina.js';

const ANCHO_POSTER = 278;

export const CARTELERA = [
  {
    escenas: [
      'antro',
      'pasarela',
      'fiestaAntro',
      'carro',
      'cantabar',
      'escaleras',
      'graduacion',
    ],
    genero: 'Comedia romántica',
    dibujo:
      '<rect width="260" height="240" fill="#5b2a86"/><circle cx="130" cy="112" r="82" fill="#ff5fa2"/><path d="M84 142Q82 72 108 70 130 84 152 70 178 72 176 142Z" fill="#8a4b22"/><path d="M148 72Q178 70 176 142H150Z" fill="#6b3616"/><path d="M85 124H175V140H85Z" fill="#ffd27a"/><path d="M28 124Q62 160 130 156T232 124Q222 180 130 182T28 124Z" fill="#a65d2c"/>',
  },
  {
    escenas: [
      'bodaChat',
      'bodaDepa',
      'bodaCamino',
      'bodaEspera',
      'bodaFiesta',
      'bodaBanquita',
      'bodaPiquito',
      'bodaBaches',
      'bodaAirbnb',
      'bodaRegreso',
    ],
    genero: 'Romance',
    dibujo:
      '<rect width="260" height="240" fill="#ff9f7a"/><circle cx="130" cy="240" r="130" fill="#ffd08a"/><g id="cup"><path d="M82 62H128Q130 122 105 126 80 122 82 62Z" fill="#fff6e0"/><path d="M83 86H127Q124 120 105 122 86 120 83 86Z" fill="#f2b233"/><path d="M103 124H107V184H122V190H88V184H103Z" fill="#fff6e0"/></g><use href="#cup" transform="translate(50 0)"/><path d="M130 46C112 28 122 16 130 26 138 16 148 28 130 46Z" fill="#c3213a"/>',
  },
  {
    escenas: [
      'maratonInvitacion',
      'maratonLlegada',
      'maratonPaseo',
      'maratonCarrera',
      'maratonJolla',
    ],
    genero: 'Drama deportivo',
    dibujo:
      '<rect width="260" height="240" fill="#ffb45e"/><rect y="150" width="260" height="90" fill="#1d7fa8"/><circle cx="130" cy="150" r="100" fill="#ffd98f"/><rect y="150" width="260" height="90" fill="#1d7fa8"/><path d="M0 172Q32 160 65 172T130 172 195 172 260 172V180Q227 168 195 180T130 180 65 180 0 180Z" fill="#8fd3e8"/><path d="M92 0H120L144 98H122Z" fill="#c3213a"/><path d="M168 0H140L116 98H138Z" fill="#e4455c"/><circle cx="130" cy="130" r="42" fill="#d99420"/><circle cx="130" cy="130" r="33" fill="#ffd154"/><text x="130" y="143" text-anchor="middle" font-size="36" font-family="Limelight,serif" fill="#7a4a08">21</text>',
  },
  {
    escenas: ['puebla'],
    genero: 'Romance de caminar y platicar',
    dibujo:
      '<rect width="260" height="240" fill="#2a6fb0"/><path d="M0 0H260V26H0Z" fill="#f4d35e"/><path d="M0 26H260V40H0Z" fill="#fff6e0"/><ellipse cx="130" cy="204" rx="88" ry="13" fill="#174d80"/><path d="M178 122Q222 118 212 152 204 176 170 170V158Q196 160 198 146 198 134 178 136Z" fill="#fff6e0"/><path d="M68 108H186Q188 198 127 200 66 198 68 108Z" fill="#fff6e0"/><path d="M150 108H186Q188 190 138 199 158 170 150 108Z" fill="#d5dcea"/><ellipse cx="127" cy="109" rx="59" ry="13" fill="#6b3616"/><path d="M127 116C116 107 121 101 127 106 133 101 138 107 127 116Z" fill="#fff6e0"/>',
  },
  {
    escenas: ['julio', 'final'],
    genero: 'Animada',
    dibujo:
      '<rect width="260" height="240" fill="#167a78"/><path d="M0 178Q130 150 260 178V240H0Z" fill="#7fcf9a"/><ellipse cx="184" cy="192" rx="38" ry="15" fill="#5a321c" transform="rotate(-20 184 192)"/><ellipse cx="130" cy="180" rx="50" ry="52" fill="#9a5b33"/><ellipse cx="130" cy="190" rx="30" ry="36" fill="#d79a66"/><circle cx="94" cy="66" r="13" fill="#7c4526"/><circle cx="166" cy="66" r="13" fill="#7c4526"/><circle cx="130" cy="98" r="50" fill="#9a5b33"/><circle cx="111" cy="92" r="6" fill="#24120a"/><circle cx="149" cy="92" r="6" fill="#24120a"/><ellipse cx="130" cy="112" rx="24" ry="15" fill="#d79a66"/><ellipse cx="130" cy="104" rx="8" ry="5" fill="#24120a"/><path d="M122 122H138V136H122Z" fill="#fff"/><path d="M130 122V136" stroke="#c9b9a5" stroke-width="2"/><path d="M130 204C98 178 114 154 130 172 146 154 162 178 130 204Z" fill="#e4455c"/>',
  },
];

const dibujarPoster = (pelicula, indice) => {
  const boton = pelicula.escenas
    ? `<button data-pelicula="${indice}">Ver película</button>`
    : '';
  const aviso = pelicula.escenas ? '' : '<br>Muy pronto';
  return `<article>
<svg viewBox="0 0 260 240" aria-hidden="true">${pelicula.dibujo}</svg>
<div><h2 data-t="car_${indice + 1}"></h2>
<p>${pelicula.genero}${aviso}</p>${boton}</div></article>`;
};

const recorrer = (sentido) =>
  $('row').scrollBy({ left: sentido * ANCHO_POSTER, behavior: 'smooth' });

const abrirPelicula = (evento) => {
  const { pelicula } = evento.target.dataset;
  if (pelicula === undefined) return;
  reproducir(CARTELERA[pelicula].escenas, () =>
    $('row').focus({ preventScroll: true }),
  );
};

export const montarCartelera = () => {
  $('row').innerHTML = CARTELERA.map(dibujarPoster).join('');
  $('row').onclick = abrirPelicula;
  $('prev').onclick = () => recorrer(-1);
  $('next').onclick = () => recorrer(1);
};
