// g = { ojo: 0-1 abierto, boca: 0-1, mira: -1 a 1, ceja: 0-1 }
import { L, O } from './dibujo.js';

export const ojo = (x, g, k, chica) => {
  const m = x < 0 ? -1 : 1,
    id = `o${chica ? 'e' : 'a'}${m > 0 ? 1 : 0}`;
  const alm = chica
    ? 'M-14 2C-9 -12 8 -14 15 -3 10 9 -7 11 -14 2Z'
    : 'M-12 1C-7 -9 7 -9 12 0 7 7 -7 8 -12 1Z';
  const cerrado = g.ojo < 0.5;
  return `<g transform="translate(${x} 0) scale(${m} 1)">${cerrado ? L(chica ? 'M-13 0Q1 10 14 -1M14 -1L19 1' : 'M-11 0Q0 7 11 0', O, chica ? 3.6 : 3.2) : `<clipPath id="${id}"><path d="${alm}"/></clipPath><path d="${alm}" fill="#fff"/><g clip-path="url(#${id})"><circle cx="${g.mira * 3.5 * m}" cy="-1" r="${chica ? 8.4 : 6.6}" fill="#4a2a1c"/><circle cx="${g.mira * 3.5 * m}" cy="-1" r="${chica ? 4.6 : 3.6}" fill="#170b08"/><circle cx="${(g.mira * 3.5 + 2.6) * m}" cy="-4.4" r="${chica ? 2.7 : 2}" fill="#fff"/></g>${chica ? L('M-14 2C-9 -12 8 -14 15 -3L20 -8M11 -9L15 -13', O, 3.6) : L('M-12 1C-7 -9 7 -9 12 0', O, 3)}`}</g>`;
};
export const oreja = (x, y, rx, ry, g, k) =>
  `<g transform="translate(${x} ${y}) rotate(${g})"><ellipse rx="${rx}" ry="${ry}" fill="${k.piel}" stroke="${O}" stroke-width="2.800"/>${L(`M${rx * 0.35} ${-ry * 0.5}Q${-rx * 0.6} ${-ry * 0.3} ${-rx * 0.1} ${ry * 0.25}`, '#c4714a', 2.2)}</g>`;
