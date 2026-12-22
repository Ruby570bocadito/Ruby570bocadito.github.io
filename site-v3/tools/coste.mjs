// Milisegundos de tarjeta que cuesta cada parte del dibujo. node tools/coste.mjs <nombre> [--flags "..."]
import { pathToFileURL } from 'node:url';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const a = process.argv.slice(2); const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const b = await Browser.launch({ width: 1440, height: 900, extraArgs: (opt('flags', '') || '').split(' ').filter(Boolean) });
try {
  const p = await b.newPage({ width: 1440, height: 900, reducedMotion: true });
  await p.goto('http://localhost:4190/', { settleMs: 1200 });
  console.log(a[0] + '\n' + await p.eval(`(async () => {
    const { motor, giro } = await import('/src/gema/motor.js');
    const out = [];
    for (const q of ${opt('casos', '[{muestras:4,rebotes:6,filtro:false,escala:1},{muestras:2,rebotes:5,filtro:true,escala:1},{muestras:1,rebotes:4,filtro:true,escala:1},{muestras:1,rebotes:4,filtro:true,escala:.6}]')}) {
      const c = document.createElement('canvas'); c.width = 1440; c.height = 900;
      const m = await motor(c, { fotones: 90000 }); Object.assign(m.calidad, q); const gl = m.gl, px = new Uint8Array(4);
      const sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      const mide = (fn, n = 5) => { fn(0); sync(); const t = performance.now(); for (let i = 0; i < n; i++) fn(i * .02); sync(); return ((performance.now() - t) / n).toFixed(1); };
      const F = (g) => giro(.25 + g, -.6, .18);
      out.push(JSON.stringify(q)
        + ' | portada: piedra ' + mide((g) => { m.empieza(); m.piedra(F(g), 1037, 306, 302); })
        + ' | primer plano: piedra ' + mide((g) => { m.empieza(); m.piedra(F(g), 1195, 432, 518); })
        + ' | papel nuevo ' + mide((g) => { m.empieza(); m.papel(F(g), 1195, 432, 518, 1, true); })
        + ', repetido ' + mide((g) => { m.empieza(); m.papel(F(g), 1195, 432, 518, 1, false); }));
      gl.getExtension('WEBGL_lose_context').loseContext();
    }
    return out.join('\\n');
  })()`));
} finally { await b.close(); }
process.exit(0);
