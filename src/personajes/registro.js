// Aquí se juntan los personajes. El motor los busca por su clave.
import { alex } from './alex.js';
import { elena } from './elena.js';
import { hector } from './hector.js';
import { katia } from './katia.js';
import { mama } from './mama.js';
import { sebas } from './sebas.js';

export const PERSONAJES = { alex, elena, hector, katia, mama, sebas };

export const registrar = (clave, personaje) => {
  PERSONAJES[clave] = personaje;
};
