import { L, O, forma, pliegue, punto, rad, trazo, volumen } from './dibujo.js';

export const mano = (q, p, ang, c, lado, libre, apunta) => {
  if (apunta)
    return `<g transform="translate(${p[0]} ${p[1]}) rotate(${-ang})">${trazo(
      [
        [0, 8],
        [0, 40],
      ],
      8,
      c,
    )}${forma('M-13 0C-15 12 -13 24 0 25 13 24 15 12 13 0Z', c, 3)}${L('M-6 14V23M2 14V24', O, 2)}${q === 'elena' ? '<circle cy="41" r="3.500" fill="#cdb0f2"/>' : ''}</g>`;
  const dedos = [-15, -5, 5, 15].map((a, i) => {
    const f = [Math.sin(rad(a)) * 27, Math.cos(rad(a)) * (i % 3 ? 29 : 25)];
    return [f, trazo([[a * 0.45, 10], f], 7, c)];
  });
  return `<g transform="translate(${p[0]} ${p[1]}) rotate(${-ang})">${trazo(
    [
      [lado * 6, 6],
      [lado * 17, 14],
    ],
    7,
    c,
  )}${dedos.map((d) => d[1]).join('')}<ellipse cy="8" rx="11.5" ry="12.5" fill="${c}"/>${q === 'elena' ? dedos.map((d) => `<circle cx="${d[0][0]}" cy="${d[0][1] + 1}" r="3" fill="#cdb0f2"/>`).join('') + (libre && lado > 0 ? '<path d="M-13 -5H13" stroke="#f7a9b8" stroke-width="7" stroke-linecap="round" stroke-dasharray=".1 6.4"/>' : '') : q !== 'alex' && q !== 'katia' ? '' : q === 'katia' ? (libre && lado > 0 ? '<path d="M-12 -6H12" stroke="#e0b04a" stroke-width="3.500"/>' : '') : libre && lado > 0 ? '<path d="M-14 -7H14" stroke="#1b1a1c" stroke-width="8"/><circle cy="-7" r="8.5" fill="#1b1a1c" stroke="#555" stroke-width="2"/>' : ''}</g>`;
};
export const zapato = (p, dir, c, ang) =>
  `<g transform="translate(${p[0]} ${p[1]}) rotate(${-ang * 0.55}) scale(${dir} 1)">${forma('M-17 -10Q-20 20 -16 22H38Q44 6 22 0L13 -12Z', c)}<path d="M-17 21H40" stroke="#efe4d2" stroke-width="7" stroke-linecap="round"/><path d="M-17 25H40" stroke="${O}" stroke-width="2.5"/></g>`;
/** Un pie sin zapato, visto de arriba: el empeine y los dedos. */
const pieDescalzo = (p, dir, piel) =>
  `<g transform="translate(${p[0]} ${p[1]}) scale(${dir} 1) rotate(-20)">${forma('M-13 -8C-14 10 -19 24 -16 36Q-2 46 17 33C18 20 13 6 13 -8Z', piel)}${L('M-8 32V38M1 32V39M9 29V35', O, 2.2)}</g>`;
/** La parte de abajo de un traje de baño completo, sin costura arriba. */
export const calzonDeBano = ({ cadera: c, torso: T }, color) => {
  const orilla = `M${-c} ${T - 6}L${-c + 1} ${T + 20}Q${-c * 0.5} ${T + 24} ${-c * 0.16} ${T + 40}Q0 ${T + 44} ${c * 0.16} ${T + 40}Q${c * 0.5} ${T + 24} ${c - 1} ${T + 20}L${c} ${T - 6}`;
  return `<path d="${orilla}Z" fill="${color}"/>${L(orilla, O, 3.5)}`;
};
export const pierna = (k, r, cad, a, b, dir) => {
  const rod = punto(cad, a, k.pierna[0]),
    tob = punto(rod, b, k.pierna[1]);
  let s = '';
  if (!r.piernas || r.corto)
    s +=
      trazo([cad, rod, tob], k.gp * 0.56, k.piel) +
      volumen([cad, rod, tob], k.gp * 0.56);
  s += r.descalzo
    ? pieDescalzo(tob, dir, k.piel)
    : zapato(tob, dir, r.zapato, b);
  if (r.botas) {
    const c = punto(rod, b, k.pierna[1] * 0.3),
      f = punto(rod, b, k.pierna[1] - 6);
    s +=
      trazo([c, f], k.gp * 0.8, r.botas) +
      volumen([c, f], k.gp * 0.8) +
      L(
        `M${c[0] - 12} ${c[1] + 18}q12 20 24 0M${c[0] - 10} ${c[1] + 34}q10 18 20 0`,
        '#d9a56c',
        2.6,
      );
  }
  if (r.piernas)
    s += r.corto
      ? trazo(
          [cad, punto(cad, a, k.pierna[0] * 0.72)],
          k.gp,
          r.piernas,
          'style="stroke-linecap:butt"',
        ) +
        volumen(
          [cad, punto(cad, a, k.pierna[0] * 0.7)],
          k.gp,
          'style="stroke-linecap:butt"',
        )
      : trazo(
          [cad, rod, punto(rod, b, k.pierna[1] - 20)],
          k.gp * 0.84,
          r.piernas,
        ) +
        volumen([cad, rod, punto(rod, b, k.pierna[1] - 22)], k.gp * 0.84) +
        pliegue(rod, k.gp * 0.3);
  return s;
};
export const brazo = (q, k, r, h, a, b, lado, apunta) => {
  const codo = punto(h, a, k.brazo[0]),
    mun = punto(codo, b, k.brazo[1]);
  let s =
    trazo([h, codo, mun], k.gb * 0.68, k.piel) +
    volumen([h, codo, mun], k.gb * 0.68) +
    mano(q, mun, b, k.piel, lado, r.largo < 1, apunta);
  if (r.manga && r.largo)
    s +=
      r.largo < 1
        ? trazo([h, punto(h, a, k.brazo[0] * r.largo * 1.6)], k.gb, r.manga) +
          volumen([h, punto(h, a, k.brazo[0] * r.largo * 1.6)], k.gb)
        : trazo([h, codo, punto(codo, b, k.brazo[1] - 13)], k.gb, r.manga) +
          volumen([h, codo, punto(codo, b, k.brazo[1] - 14)], k.gb) +
          pliegue(codo, k.gb * 0.32);
  return s;
};
export const torso = (k, r) => {
  const { hombro: s, cintura: w, cadera: c, torso: T } = k,
    escote = r.escote || (r.cuello ? 22 : k.hombro < 70 ? 78 : 34);
  const fig = (a = 0) =>
    `M${-24 - a} -6Q${-s} -2 ${-s - 8} 18L${-w} ${T * 0.56}Q${-w - 2} ${T * 0.75} ${-c} ${T}H${c}Q${w + 2} ${T * 0.75} ${w} ${T * 0.56}L${s + 8} 18Q${s} -2 ${24 + a} -6Q0 ${escote} ${-24 - a} -6Z`;
  let x = `<path d="M-34 -8H34L26 50H-26Z" fill="${k.piel}"/>`;
  x += forma(fig(), r.top);
  if (r.falda) {
    const v = c * r.vuelo,
      b = T + r.bajo;
    x +=
      forma(
        `M${-w} ${T * 0.55}Q${-c - 4} ${T * 0.8} ${-v - 10} ${b}Q${-v * 0.5} ${b + 16} 0 ${b + 5}T${v + 10} ${b}Q${c + 4} ${T * 0.8} ${w} ${T * 0.55}Z`,
        r.falda,
      ) +
      [-0.45, 0.1, 0.55]
        .map(
          (f) =>
            `<path d="M${w * f} ${T * 0.66}Q${v * f * 0.8} ${T} ${v * f} ${b - 4}" fill="none" stroke="${r.falda2}" stroke-width="5" stroke-linecap="round"/>`,
        )
        .join('');
  }
  if (r.falda)
    x += forma(
      `M${-w - 1} ${T * 0.525}Q0 ${T * 0.545} ${w + 1} ${T * 0.525}V${T * 0.59}Q0 ${T * 0.61} ${-w - 1} ${T * 0.59}Z`,
      r.falda2,
    );
  if (r.flores)
    x += [
      [-30, 50],
      [22, 74],
      [-12, 108],
      [-46, 215],
      [20, 190],
      [48, 260],
      [-14, 285],
    ]
      .map(
        ([a, b], i) =>
          `<g fill="${['#ffd9e2', '#ffe08a'][i % 2]}"><circle cx="${a - 5}" cy="${b}" r="5"/><circle cx="${a + 5}" cy="${b}" r="5"/><circle cx="${a}" cy="${b - 6}" r="5"/><circle cx="${a}" cy="${b + 5}" r="5"/></g><circle cx="${a}" cy="${b}" r="3" fill="#e4677f"/>`,
      )
      .join('');
  if (r.saco)
    x += [-1, 1]
      .map(
        (l) =>
          forma(
            `M${l * 25} -8Q${l * s} -4 ${l * (s + 9)} 18L${l * (w + 7)} ${T * 0.56}L${l * (c + 6)} ${T + 14}H${l * 24}Q${l * 30} ${T * 0.4} ${l * 25} -8Z`,
            l < 0 ? r.saco : r.saco,
          ) +
          forma(
            `M${l * 25} -10L${l * 50} 22 ${l * 31} 62 ${l * 17} 14Z`,
            r.saco2,
          ),
      )
      .join('');
  if (r.falda)
    x += `<path d="M${s * 0.55} 6Q${s} 2 ${s + 5} 18L${w - 1} ${T * 0.545}H${w * 0.5}Q${w * 0.8} ${T * 0.3} ${s * 0.55} 6Z" fill="#1a0a14" opacity=".13"/>`;
  else
    x +=
      `<path d="M${s * 0.55} 6Q${s} 2 ${s + 5} 18L${w - 1} ${T * 0.56}Q${w} ${T * 0.75} ${c - 2} ${T - 2}H${c * 0.35}Q${w * 0.75} ${T * 0.5} ${s * 0.55} 6Z" fill="#1a0a14" opacity=".15"/>` +
      (r.saco
        ? ''
        : `<path d="M${-w + 4} ${T * 0.6}q${w * 0.35} 9 ${w * 0.6} 2M${w - 6} ${T * 0.68}q${-w * 0.3} 10 ${-w * 0.55} 5" fill="none" stroke="#1a0a14" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>`);
  if (r.flecos)
    x += [-1, 1]
      .map(
        (l) =>
          L(
            [30, 40, 50, 60, 70]
              .map(
                (a) => `M${l * (a - 4)} ${T - 6}V${T + 38 + (a % 20 ? 0 : 7)}`,
              )
              .join(''),
            O,
            7,
          ) +
          L(
            [30, 40, 50, 60, 70]
              .map(
                (a) => `M${l * (a - 4)} ${T - 8}V${T + 37 + (a % 20 ? 0 : 7)}`,
              )
              .join(''),
            r.flecos,
            4,
          ),
      )
      .join('');
  if (r.panuelo)
    x +=
      forma('M-27 -8Q0 10 27 -8L32 6Q18 30 0 52 -18 30 -32 6Z', r.panuelo) +
      [
        [-14, 10],
        [0, 16],
        [14, 10],
        [-6, 27],
        [7, 28],
        [0, 39],
      ]
        .map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.200" fill="#fff"/>`)
        .join('');
  if (r.mono)
    x +=
      forma('M0 18L-21 7V31ZM0 18L21 7V31Z', r.mono) +
      `<circle cy="18" r="5" fill="${r.mono}" stroke="${O}" stroke-width="2.5"/>`;
  if (r.rayas)
    x += L(
      [-54, -40, -26, -12, 14, 28, 42, 56]
        .map((a) => `M${a} 26V${T - 5}`)
        .join(''),
      r.rayas,
      1.6,
    );
  if (r.bolsa)
    x += `<path d="M16 62H52V98L34 106 16 98Z" fill="none" stroke="#b9b09f" stroke-width="2.500"/><path d="M34 94V80M34 80C24 80 24 70 34 72 44 70 44 80 34 80Z" stroke="#c8423f" stroke-width="3" fill="#e4605c"/>`;
  if (r.cierre)
    x +=
      [-1, 1]
        .map((l) =>
          forma(
            `M0 40L${l * 6} 8L${l * 27} -22L${l * 42} -4L${l * 24} 30Z`,
            r.cierre,
          ),
        )
        .join('') +
      L('M0 34V92', O, 6) +
      L('M0 36V90', '#d9d3c4', 2.6);
  if (r.camisa)
    x +=
      [-1, 1]
        .map((l) =>
          forma(
            `M${l * 4} 24L${l * 26} -20L${l * 44} 2L${l * 27} 42Z`,
            r.camisa,
          ),
        )
        .join('') +
      L(`M0 28V${T - 4}`, '#120d10', 2) +
      [60, 100, 140, 180]
        .map((y) => `<circle cx="6" cy="${y}" r="2.600" fill="#8c8a92"/>`)
        .join('');
  if (r.metro)
    x += [-1, 1]
      .map(
        (l) =>
          trazo(
            [
              [l * 24, -8],
              [l * 33, 60],
              [l * 30, T * 0.8],
            ],
            11,
            '#f6cf4f',
          ) +
          L(
            [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84, 0.96]
              .map(
                (f) =>
                  `M${l * (25 + 8 * Math.min(1, f * 2)) - 5} ${T * 0.8 * f}h6`,
              )
              .join(''),
            '#5a4312',
            1.8,
          ),
      )
      .join('');
  if (r.numero)
    x += `<rect x="-36" y="62" width="72" height="50" rx="4" fill="#fff" stroke="${O}" stroke-width="3"/><text y="98" text-anchor="middle" font-size="31" font-weight="800" font-family="Nunito,sans-serif" fill="#22304d">${r.numero}</text>`;
  return x;
};
