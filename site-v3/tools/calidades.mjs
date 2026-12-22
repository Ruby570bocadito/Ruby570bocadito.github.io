// La misma piedra en cada calidad, lado a lado. node tools/calidades.mjs <salida.jpg> [radio] [azul 0-1]
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const [sal, radio = '330', azul = '0'] = process.argv.slice(2);
const L = Math.round(+radio * 2.1);
const b = await Browser.launch({ width: L * 4, height: L });
try {
  const p = await b.newPage({ width: L * 4, height: L, reducedMotion: true });
  await p.goto('http://localhost:4190/', { settleMs: 600 });
  await p.eval(`(async () => {
    const { motor, giro } = await import('/src/gema/motor.js');
    document.body.innerHTML = ''; document.body.style.cssText = 'margin:0;display:flex;background:#e3e6eb;overflow:hidden';
    for (const q of [{muestras:4,rebotes:6,filtro:false,escala:1},{muestras:2,rebotes:5,filtro:true,escala:1},{muestras:1,rebotes:4,filtro:true,escala:1},{muestras:1,rebotes:4,filtro:true,escala:.65}]) {
      const c = document.createElement('canvas'); c.width = c.height = ${L}; c.style.cssText = 'position:static;width:${L}px;height:${L}px;flex:none;opacity:1'; document.body.append(c);
      const m = await motor(c, { fotones: 60000 }); Object.assign(m.calidad, q);
      for (let i = 0; i < m.N; i++) m.estado[i * 4] = i / m.N < ${azul} ? 1 : 0;
      window.pinta = window.pinta || []; window.pinta.push(() => { m.empieza(); m.piedra(giro(.6, -.6, .18), ${L} / 2, ${L} / 2, ${radio}); });
    }
    const f = () => { window.pinta.forEach((x) => x()); requestAnimationFrame(f); }; f();
  })()`);
  await sleep(700);
  const { data } = await p.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  writeFileSync(sal, Buffer.from(data, 'base64'));
} finally { await b.close(); }
process.exit(0);
