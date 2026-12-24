// Película 2, escena 4: el carro gris oscuro de Elena, en el
// estacionamiento de tierra de la boda. Al fondo, la hacienda con luces.
import { carroDeFrente } from '../comun/carroDeFrente.js';
import { cielo, estrellas, foquitos } from '../comun/escenografia.js';

export const CARRO_DE_ELENA = { color: '#4a4d57', linea: '#34363e' };

const ESTACIONAMIENTO = `${cielo('cieloEspera', '#0f1433', '#2b2d5c', 900)}
${estrellas(16, -100, 650)}<rect x="-2000" y="820" width="5000" height="900"
fill="#7a5f45"/><rect x="-300" y="660" width="1500" height="180"
fill="#f4ece0" opacity=".9"/>${foquitos(-300, 1200, 640, 30)}
<ellipse cx="200" cy="1000" rx="160" ry="40" fill="#6b523b"/><ellipse
cx="750" cy="1080" rx="200" ry="50" fill="#6b523b"/>`;

export const FONDO = carroDeFrente(ESTACIONAMIENTO, CARRO_DE_ELENA);
