// Imágenes por segundo en cada escena, con el lienzo dibujando de verdad. node tools/ritmo.mjs <url> <nombre> [--flags "..."] [--w --h --dsf --movil]
import { pathToFileURL } from 'node:url';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const a = process.argv.slice(2); const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const w = +opt('w', 1440), h = +opt('h', 900);
const b = await Browser.launch({ width: w, height: h, extraArgs: (opt('flags', '') || '').split(' ').filter(Boolean) });
try {
  const p = await b.newPage({ width: w, height: h, dsf: +opt('dsf', 1), mobile: a.includes('--movil') });
  await p.goto(a[0], { settleMs: 300 });
  for (let k = 0; k < 80 && !(await p.eval(`!!document.documentElement.dataset.gema`)); k++) await sleep(100);
  await sleep(1500);
  const r = await p.eval(`(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const gl = gema.motor.gl, ext = gl.getExtension('WEBGL_debug_renderer_info');
    const top = (q) => document.querySelector(q).getBoundingClientRect().top + scrollY, vh = innerHeight;
    const mide = async (n, y0, y1, ms) => { const t = []; let antes = performance.now(); const ini = antes;
      while (performance.now() - ini < ms) { await new Promise((r) => requestAnimationFrame(r)); const x = performance.now(); t.push(x - antes); antes = x; scrollTo(0, y0 + (y1 - y0) * Math.min(1, (x - ini) / ms)); }
      t.sort((a, b) => a - b); return n + ': ' + Math.round(1000 / (t.reduce((a, b) => a + b) / t.length)) + ' fps, peor 5 % ' + t[Math.floor(t.length * .95)].toFixed(0) + ' ms, nivel ' + gema.nivel; };
    const out = [ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '?', 'preparada en ' + document.documentElement.dataset.gema + ' ms'];
    out.push(await mide('portada', 0, 0, 2500));
    out.push(await mide('primer plano', top('#piedra'), top('#piedra') + vh * .8, 3000));
    out.push(await mide('despiece', top('.reglas'), top('.reglas') + vh * .8, 3000));
    out.push(await mide('laboratorio', top('.lab-mapa') - 60, top('.lab-mapa') + vh * .2, 2500));
    out.push(await mide('camino', top('#camino') - vh * .4, top('#camino'), 2500));
    out.push(await mide('contacto', 1e9, 1e9, 2500));
    return out.join('\\n  ');
  })()`);
  console.log(a[1] + '\n  ' + r);
} finally { await b.close(); }
process.exit(0);
