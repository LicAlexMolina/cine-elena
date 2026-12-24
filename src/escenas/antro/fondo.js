// Dibujo de la calle, el antro y el cordón. Piso de la fila: y = 1500.
const focos = Array.from({ length: 18 }, (_, i) => {
  const x = -870 + i * 100,
    u = ((x + 900) % 600) / 600;
  return `<circle class="foco" cx="${x}" cy="${528 + 240 * u * (1 - u)}" r="17" fill="${['#ffd27a', '#ff8a2b', '#9be08a'][i % 3]}" style="animation-delay:${-i * 0.4}s"/>`;
}).join('');

const ventanas = [-560, -180, 200, 580]
  .map(
    (x) =>
      `<rect x="${x}" y="690" width="200" height="300" rx="100" fill="#170b33"/><rect x="${x + 16}" y="706" width="168" height="270" rx="84" fill="#ff9f5a" opacity=".55"/><path d="M${x + 100} 706V976M${x + 16} 840H${x + 184}" stroke="#170b33" stroke-width="10"/>`,
  )
  .join('');

const amor = [
  [600, 900],
  [720, 760],
  [860, 840],
  [1000, 720],
  [1130, 860],
  [1210, 1020],
  [560, 1100],
]
  .map(
    ([x, y], i) =>
      `<g class="amor" style="animation-delay:${-i * 0.5}s"><path d="M${x} ${y + 44}C${x - 60} ${y} ${x - 28} ${y - 38} ${x} ${y - 8} ${x + 28} ${y - 38} ${x + 60} ${y} ${x} ${y + 44}Z"/></g>`,
  )
  .join('');

export const FONDO = `<defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170b33"/><stop offset="1" stop-color="#5a2a86"/></linearGradient>
<linearGradient id="luz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5fa2"/><stop offset="1" stop-color="#ffc46b"/></linearGradient>
<radialGradient id="aura"><stop offset="0" stop-color="#ffc46b" stop-opacity=".8"/><stop offset=".55" stop-color="#ff5fa2" stop-opacity=".4"/><stop offset="1" stop-color="#ff5fa2" stop-opacity="0"/></radialGradient>
<pattern id="muro" width="150" height="80" patternUnits="userSpaceOnUse"><rect width="150" height="80" fill="#3c1c60"/><path d="M0 0H150M0 40H150M38 0V40M112 40V80" stroke="#2f1550" stroke-width="5"/></pattern>
<clipPath id="vano"><rect x="1010" y="520" width="380" height="815"/></clipPath></defs>
<rect x="-1200" y="-900" width="4400" height="1400" fill="url(#cielo)"/>
<g fill="#ffe9b8"><circle cx="180" cy="-60" r="80"/><circle cx="560" cy="-160" r="5"/><circle cx="820" cy="-40" r="4"/><circle cx="1480" cy="-120" r="6"/><circle cx="1240" cy="-220" r="4"/><circle cx="-160" cy="-150" r="5"/></g><circle cx="212" cy="-82" r="68" fill="#1d0f3d"/>
<rect x="-1200" y="140" width="4400" height="1360" fill="url(#muro)"/><rect x="-1200" y="112" width="4400" height="50" fill="#6d3aa0"/>
<g id="ventanas">${ventanas}</g>
<path d="M-900 520Q-600 640 -300 520 0 640 300 520 600 640 900 520" fill="none" stroke="#170b33" stroke-width="7"/><g id="focos">${focos}</g>
<g id="letrero"><rect x="890" y="215" width="620" height="210" rx="40" fill="#170b33" stroke="#ff5fa2" stroke-width="12"/><rect x="914" y="239" width="572" height="162" rx="26" fill="none" stroke="#7de3ff" stroke-width="5"/><text id="nombre" x="1200" y="352" text-anchor="middle" font-family="Limelight,Georgia,serif" fill="#ffd9ea" stroke="#ff5fa2" stroke-width="3"></text></g>
<rect x="-1200" y="1500" width="4400" height="500" fill="#251147"/><rect x="-1200" y="1500" width="4400" height="12" fill="#3a1d66"/>
<rect x="982" y="492" width="436" height="843" fill="#170b33"/><rect x="1010" y="520" width="380" height="815" fill="url(#luz)"/>
<g clip-path="url(#vano)"><g id="fiesta" fill="#a02f78">${[
  [1060, 760],
  [1150, 720],
  [1250, 780],
  [1345, 740],
]
  .map(
    ([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="42"/><path d="M${x - 58} 1340V${y + 110}Q${x - 52} ${y + 56} ${x} ${y + 56}T${x + 58} ${y + 110}V1340Z"/><path d="M${x - 44} ${y + 100}L${x - 62} ${y - 50}M${x + 44} ${y + 100}L${x + 66} ${y - 30}" stroke="#a02f78" stroke-width="26" stroke-linecap="round"/>`,
  )
  .join('')}</g></g>
<g id="hojaI" class="hoja"><rect x="1010" y="520" width="190" height="815" fill="#7a2547"/><rect x="1036" y="560" width="138" height="300" rx="10" fill="#5c1735"/><rect x="1036" y="910" width="138" height="380" rx="10" fill="#5c1735"/><circle cx="1178" cy="940" r="11" fill="#ffd27a"/></g>
<g id="hojaD" class="hoja"><rect x="1200" y="520" width="190" height="815" fill="#8c2d53"/><rect x="1226" y="560" width="138" height="300" rx="10" fill="#6b1d3f"/><rect x="1226" y="910" width="138" height="380" rx="10" fill="#6b1d3f"/><circle cx="1222" cy="940" r="11" fill="#ffd27a"/></g>
${[
  [950, 500, 1335],
  [905, 590, 1390],
  [860, 680, 1445],
]
  .map(
    ([x, w, y], i) =>
      `<rect x="${x}" y="${y}" width="${w}" height="56" fill="${['#4b2a78', '#43246d', '#3b1f62'][i]}"/><rect x="${x}" y="${y}" width="${w}" height="11" fill="#6d3aa0"/>`,
  )
  .join('')}
<path d="M1080 1335H1320L1350 1500H1050Z" fill="#a8264b"/><path d="M1068 1390H1332M1058 1445H1342" stroke="#7d1937" stroke-width="8"/><path d="M1050 1500H1350L1400 1640H1000Z" fill="#8a1f3f"/>
${[
  [948, 1500],
  [1452, 1500],
]
  .map(
    ([x, y]) =>
      `<ellipse cx="${x}" cy="${y - 38}" rx="58" ry="46" fill="#ff8a2b" stroke="#2c1a16" stroke-width="5"/><ellipse cx="${x}" cy="${y - 38}" rx="26" ry="46" fill="#ffa653"/><path d="M${x - 4} ${y - 82}q-2 -24 20 -28" stroke="#3f7a3a" stroke-width="12" fill="none"/><path d="M${x - 32} ${y - 48}l12 -18 12 18zM${x + 8} ${y - 48}l12 -18 12 18zM${x - 34} ${y - 30}h68q-34 32 -68 0z" fill="#5c1735"/>`,
  )
  .join('')}
<g id="pausa"><rect x="-1200" y="-900" width="4400" height="3000" fill="#170b33" opacity=".84"/><ellipse id="halo" cx="890" cy="1150" rx="620" ry="640" fill="url(#aura)"/><g id="amor" fill="#ff8dbb">${amor}</g></g>
<g id="gente"></g>
<g id="cordon"><path id="cuerda" d="M822 1290Q900 1390 978 1290" fill="none" stroke="#7d1937" stroke-width="22" stroke-linecap="round"/><path id="cuerda2" d="M822 1286Q900 1384 978 1286" fill="none" stroke="#d3314f" stroke-width="12" stroke-linecap="round"/>
<path d="M240 1300Q340 1400 440 1300 540 1400 640 1300 730 1390 822 1300" fill="none" stroke="#7d1937" stroke-width="20"/><path d="M240 1296Q340 1394 440 1296 540 1394 640 1296 730 1384 822 1296" fill="none" stroke="#d3314f" stroke-width="11"/>
${[-160, 40, 240, 440, 640, 822, 978].map((x) => `<rect x="${x - 7}" y="1290" width="14" height="250" fill="#d9a441" stroke="#2c1a16" stroke-width="4"/><circle cx="${x}" cy="1282" r="17" fill="#ffd27a" stroke="#2c1a16" stroke-width="4"/><ellipse cx="${x}" cy="1545" rx="42" ry="13" fill="#b9832f" stroke="#2c1a16" stroke-width="4"/>`).join('')}
<path d="M-160 1300Q-60 1400 40 1300 140 1400 240 1300" fill="none" stroke="#d3314f" stroke-width="13"/></g>`;
