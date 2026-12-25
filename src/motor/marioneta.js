// Una marioneta: calcula la pose de un personaje y lo dibuja.
import { PERSONAJES } from '../personajes/registro.js';
import { ACCIONES, quieto } from './acciones.js';
import { brazo, pierna, torso } from './cuerpo.js';
import { L, O, forma, trazo } from './dibujo.js';
import { encogerMuslo, faldaSentada, piernaSentada } from './sentado.js';
import { vestidoPegado } from './vestidoPegado.js';

const imagen = (p) =>
  `<image href="img/${p[0]}.webp" x="${p[1] - 3}" y="${p[2] - 3}" width="${p[3] + 6}" height="${p[4] + 6}" preserveAspectRatio="none"/>`;

// Cierra el pecho donde lo corta `busto`.
const orillaDelBusto = ({ cintura }) =>
  L(`M${-cintura - 3} 103Q0 109 ${cintura + 3} 103`, O, 3.5);

export class Marioneta {
  constructor(quien, lado) {
    Object.assign(this, {
      quien,
      lado,
      k: PERSONAJES[quien].cuerpo,
      p: quieto(0),
      ropa: Object.keys(PERSONAJES[quien].ropa)[0],
      accion: 'Saludar',
      x: 0,
      piso: 945,
      z: 1,
      gesto: null,
      apunta: 0,
      pelo: 0,
      vel: 0,
      guino: 2 + Math.random() * 2,
    });
    this.g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  }
  paso(t, dt) {
    const meta = {
        lado: 0,
        andar: 0,
        encoge: 0,
        baja: 0,
        ...ACCIONES[this.accion](t + (this.lado < 0 ? 0.35 : 0), this.lado),
      },
      f = 1 - Math.exp(-dt * 13);
    const antes = this.p.cab + this.p.giro + (this.p.y || 0) * 0.25;
    for (const c in meta)
      this.p[c] =
        (this.p[c] || 0) + (meta[c] - (this.p[c] || 0)) * (c === 'dir' ? 1 : f);
    const mov =
      (this.p.cab + this.p.giro + this.p.y * 0.25 - antes) /
      Math.max(dt, 0.008);
    this.vel += (-this.pelo * 70 - mov * 2.2 - this.vel * 7) * dt;
    this.pelo = Math.max(-16, Math.min(16, this.pelo + this.vel * dt));
    if ((this.guino -= dt) < -0.13) this.guino = 1.8 + Math.random() * 3;
    this.dibuja(t);
  }
  dibuja(t) {
    const { quien: q, k, p } = this,
      quien = PERSONAJES[q],
      r = quien.ropa[this.ropa],
      c = quien.cabeza,
      T = k.torso,
      C = k.cadera * 0.52,
      // Con vestido pegado las piernas abren menos y no se salen de la tela.
      abre = r.pasoCorto || 1,
      sentado = p.encoge > 0.01,
      kp = sentado ? encogerMuslo(k, p.encoge) : k,
      dibujaPierna = sentado ? piernaSentada : pierna,
      conFaldaSentada = sentado && r.falda;
    const resp = Math.sin(t * 2.2) * 1.6,
      alto = k.pierna[0] + k.pierna[1];
    const suelo = this.piso - (alto + 24 + T) * k.esc * this.z;
    const di = p.dir || -1,
      dd = p.dir || 1;
    const g = {
      ropa: r,
      ojo: this.guino < 0 ? 0 : 1,
      mira: ['Quietos', 'Saludar', 'Cruzar brazos'].includes(this.accion)
        ? 0
        : this.lado * 0.7,
      ceja: Math.max(0, -p.y / 85) + (this.accion === 'Saludar' ? 0.35 : 0),
      boca:
        {
          Saludar: 0.5 + 0.5 * Math.sin(t * 9 + this.lado),
          Bailar: 0.5,
          Brincar: 1,
          Correr: 0.4,
        }[this.accion] || 0,
    };
    Object.assign(g, this.gesto);
    const cab = `translate(0 ${-c.cuello + resp + (p.baja || 0)}) scale(${c.esc}) translate(${-c.cx} ${-c.cy}) rotate(${p.cab + c.recta} ${c.cx} ${c.cy - 14})`;
    this.g.setAttribute(
      'transform',
      `translate(${(this.x + p.lado * this.z).toFixed(1)} ${suelo.toFixed(1)}) scale(${(k.esc * this.z).toFixed(4)})`,
    );
    const brazoDerecho = brazo(
      q,
      k,
      r,
      [k.hombro - 9, 25],
      p.bd,
      p.cd,
      -1,
      this.apunta > 0,
    );
    // Un <g> de la escena: ahí el brazo pasa por encima de otra persona.
    if (this.brazoEncima) {
      this.brazoEncima.setAttribute(
        'transform',
        this.g.getAttribute('transform'),
      );
      this.brazoEncima.innerHTML = brazoDerecho;
    }
    const sombra = `<ellipse cx="0" cy="${T + kp.pierna[0] + kp.pierna[1] + 22}" rx="${98 + p.y * 0.4}" ry="12" fill="#6b3a20" opacity=".35"/>`;
    const piernas = `<g transform="rotate(${-p.giro} 0 ${T})">${dibujaPierna(kp, r, [-C, T - 4], p.pi * abre, p.ri * abre, di)}${dibujaPierna(kp, r, [C, T - 4], p.pd * abre, p.rd * abre, dd)}</g>`;
    const tronco = r.pegado
      ? vestidoPegado(k, r)
      : torso(k, conFaldaSentada ? { ...r, falda: null } : r);
    // Con `busto` (el id de un clipPath) solo sale de los hombros al pecho.
    this.g.innerHTML = `${this.busto ? '' : sombra}
<g transform="translate(0 ${p.y}) rotate(${p.giro} 0 ${T})">
${quien.peloDetras ? `<g transform="${cab}"><g transform="rotate(${this.pelo * 0.7 + Math.sin(t * 1.7)} 0 -20)">${quien.peloDetras}</g></g>` : ''}${this.busto ? '' : piernas}
${r.piernas && !r.falda && !this.busto ? forma(`M${-k.cadera} ${T - 14}H${k.cadera}L${k.cadera - 2} ${T + 20}H${-k.cadera + 2}Z`, r.piernas, 0) + L(`M${-k.cadera - 1} ${T}L${-k.cadera + 1} ${T + 20}M${k.cadera + 1} ${T}L${k.cadera - 1} ${T + 20}`, O, 3.5) : ''}
${trazo(
  [
    [0, -52],
    [0, 6],
  ],
  k.ancho ? 66 : 42,
  k.piel,
)}
${this.busto ? `<g clip-path="url(#${this.busto})">${torso(k, r)}</g>${orillaDelBusto(k)}` : tronco}${conFaldaSentada ? faldaSentada(k, r, kp.pierna[0]) : ''}
${r.cuello ? forma('M-25 -34Q0 -24 25 -34L28 4Q0 26 -28 4Z', r.cuello) + L('M-13 -24V8M0 -22V11M13 -24V8', '#1a2444', 2.4) : `<path d="M${k.ancho ? -33 : -21} -12Q0 ${k.ancho ? 14 : 8} ${k.ancho ? 33 : 21} -12V-50H${k.ancho ? -33 : -21}Z" fill="${k.piel}"/>`}${r.cuello ? '' : `<path d="M${k.ancho ? -32 : -20} -46H${k.ancho ? 32 : 20}V-22Q0 ${k.ancho ? 2 : -6} ${k.ancho ? -32 : -20} -22Z" fill="${k.sombra}" opacity=".75"/>`}
${q === 'katia' ? L('M-22 -10Q-10 30 0 34 10 30 22 -10', '#e0b04a', 2.4) + `<circle cy="37" r="4.500" fill="#efbd4e" stroke="${O}" stroke-width="1.500"/>` : ''}${brazo(q, k, r, [-k.hombro + 9, 25], p.bi, p.ci, 1, this.apunta < 0)}${this.brazoEncima ? '' : brazoDerecho}
<g transform="${cab}">${c.img.map(imagen).join('')}${quien.coronilla || ''}${c.mechon.map((m, i) => `<g transform="rotate(${this.pelo + Math.sin(t * 1.7 + i) * 1.4} ${m[0]} ${m[1]})">${quien.mechones[i]}</g>`).join('')}${quien.cara(g, k)}</g></g>`;
  }
}
