// Trazos básicos: todo se dibuja como texto SVG.
export const O = '#2c1a16'; // color del contorno
export const rad = (g) => (g * Math.PI) / 180;
export const punto = (p, g, l) => [
  p[0] + Math.sin(rad(g)) * l,
  p[1] + Math.cos(rad(g)) * l,
];
export const trazo = (pts, g, c, extra = '') => {
  const d = `M${pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}`;
  return `<path d="${d}" fill="none" stroke="${O}" stroke-width="${g + 6}" stroke-linecap="round" stroke-linejoin="round" ${extra}/><path d="${d}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
};
export const volumen = (pts, g, extra = '') => {
  const lado = (dx, w, col, op) =>
    `<path d="M${pts.map((p) => `${(p[0] + dx).toFixed(1)} ${p[1].toFixed(1)}`).join('L')}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  return lado(g * 0.29, g * 0.4, '#1a0a14', 0.13);
};
export const forma = (d, c, g = 3.5) =>
  `<path d="${d}" fill="${c}" stroke="${O}" stroke-width="${g}" stroke-linejoin="round"/>`;
export const pliegue = (p, w) =>
  `<path d="M${p[0] - w} ${p[1] - 7}q${w * 0.7} 5 ${w * 1.2} 1M${p[0] - w} ${p[1] + 6}q${w * 0.5} 3 ${w * 0.9} -1" fill="none" stroke="#1a0a14" stroke-opacity=".4" stroke-width="2.6" stroke-linecap="round"/>`;
export const L = (d, c, w) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
