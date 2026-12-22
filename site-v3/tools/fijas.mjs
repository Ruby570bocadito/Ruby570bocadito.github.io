// Imágenes fijas de la piedra (para cuando no hay WebGL o no hay JavaScript) y la que sale al compartir el enlace.
// node tools/fijas.mjs    con la página de desarrollo en marcha en http://localhost:4190
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const URL_ = 'http://localhost:4190/';
const listo = async (p) => { for (let k = 0; k < 60 && !(await p.eval(`!!document.documentElement.dataset.gema`)); k++) await sleep(100); };

const b = await Browser.launch({ width: 1200, height: 630 });
try {
  const p = await b.newPage({ width: 1200, height: 630, reducedMotion: true });
  await p.goto(URL_, { settleMs: 300 });
  await listo(p);
  const fotos = await p.eval(`(async () => {
    const { motor, giro } = await import('/src/gema/motor.js');
    const L = 1000, c = document.createElement('canvas'); c.width = c.height = L;
    const m = await motor(c, { fotones: 2000 });
    const orden = [...m.cs].sort((a, b) => a.c[2] - b.c[2]).map((x) => x.i);
    const G = giro(.6, -.6, .18), out = {};
    // la de la portada, en la postura y con las caras azules con las que arranca la piedra viva: así el relevo no se nota
    { const e = [...window.gema.motor.estado]; for (const x of m.cs) m.estado[x.i * 4] = e[x.i * 4]; }
    m.empieza(); m.piedra(giro(.25, -.6, .18), L / 2, L / 2, L * .46); out.rubi = c.toDataURL('image/webp', .84).split(',')[1];
    const pinta = (nombre, azul) => {
      for (const x of m.cs) m.estado[x.i * 4] = azul(x) ? 1 : 0;
      m.empieza(); m.piedra(G, L / 2, L / 2, L * .46); out[nombre] = c.toDataURL('image/webp', .84).split(',')[1];
    };
    pinta('mezcla', (x) => orden.indexOf(x.i) < m.N * .86);
    pinta('zafiro', () => true);
    pinta('mitad', (x) => G[0] * x.c[0] + G[3] * x.c[1] + G[6] * x.c[2] > 0);
    // las dos primeras del camino, a medio tallar
    const { tallado } = await import('/src/gema/tallado.js');
    for (const [nombre, q, vuelta] of [['bruto', 0, .7], ['tallando', .2, 3.67]]) {
      const obra = tallado(m); obra.corta(q, -Math.PI / 2, false);
      for (const x of m.cs) m.estado[x.i * 4] = 0;
      m.empieza(); m.tallada([{ giro: giro(vuelta, -.74, .14), x: L / 2, y: L / 2, r: L * .5 * (.78 + .16 * q), talla: obra.talla, piel: true }]);
      out[nombre] = c.toDataURL('image/webp', .84).split(',')[1];
    }
    { // y la piedra en bruto que se ve mientras la tarjeta se prepara: radio 0,36 de la foto = LLEGA en historia.js, con el margen de .hueco-portada::before
      const obra = tallado(m); obra.corta(0);
      for (const x of m.cs) m.estado[x.i * 4] = 0;
      m.empieza(); m.tallada([{ giro: giro(.25 - 3.6, -1.24, .18), x: L / 2, y: L / 2, r: L * .36, talla: obra.talla, piel: true }]);
      out.llega = c.toDataURL('image/webp', .84).split(',')[1];
    }
    return out;
  })()`);
  for (const [k, v] of Object.entries(fotos)) { const d = Buffer.from(v, 'base64'); writeFileSync(`public/img/gema-${k}.webp`, d); console.log(k, Math.round(d.length / 1024) + ' KB'); }

  // el icono para quien guarda la página en el móvil: el mismo de la pestaña, sobre el papel
  const { data: icono } = await p.eval(`(async () => {
    const c = document.createElement('canvas'); c.width = c.height = 180;
    const x = c.getContext('2d'), i = new Image(); i.src = '/src/gema/icono.svg'; await i.decode();
    x.fillStyle = '#e3e6eb'; x.fillRect(0, 0, 180, 180); x.drawImage(i, 20, 16, 140, 140);
    return { data: c.toDataURL('image/png').split(',')[1] };
  })()`);
  writeFileSync('public/img/icono-180.png', Buffer.from(icono, 'base64'));

  // la tarjeta para compartir, en los dos idiomas: la propia portada, sin menú ni etiqueta
  for (const [idioma, archivo, ancho] of [['', 'portada', 480], ['en/', 'portada-en', 570]]) {
  const q = await b.newPage({ width: 1200, height: 630 });
  await q.goto(URL_ + idioma, { settleMs: 300 });
  await listo(q);
  await q.eval(`{ const s = document.createElement('style'); s.textContent = '.cabecera,#etiqueta,.hechos,.acciones,.salto{display:none!important}.portada{padding-top:34px!important;min-height:630px!important}.hueco-portada{top:398px!important;left:75%!important;width:470px!important}.portada-texto{font-size:1.06em;width:${ancho}px!important;margin-top:24px!important}.portada-texto>p+p{margin-top:12px!important}::-webkit-scrollbar{display:none}'; document.head.append(s); gema.mide(); }`);
  for (let k = 0; k < 60 && await q.eval('gema.tallando'); k++) await sleep(150); // que acabe de tallarse
  await sleep(2600);
  const { data } = await q.send('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
  writeFileSync(`public/img/${archivo}.jpg`, Buffer.from(data, 'base64'));
  console.log(archivo + '.jpg', Math.round(data.length * .75 / 1024) + ' KB');
  }
} finally { await b.close(); }
process.exit(0);
