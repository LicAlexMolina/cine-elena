// Punto de entrada de index.html.
import { pintarTextos } from '../textos.js';
import { montarSonido } from './botonDeSonido.js';
import { montarRegalo } from './regalo.js';

montarSonido();
montarRegalo();
pintarTextos();

// Las películas pesan más: se bajan mientras Elena abre el regalo, para
// que la portada aparezca de inmediato.
const { montarCartelera } = await import('./cartelera.js');
montarCartelera();
pintarTextos();
