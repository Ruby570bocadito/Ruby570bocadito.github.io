// Graba en vídeo el recorrido de la página, a tiempo real. node tools/graba.mjs <url> <salida.mp4> [ancho] [alto] [--movil]
import { pathToFileURL } from 'node:url';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const a = process.argv.slice(2).filter((x) => !x.startsWith('--')), movil = process.argv.includes('--movil');
const [url, salida, w = 1280, h = 720] = a;
// [adónde, segundos de viaje, segundos de pausa]; las posiciones van en pantallas desde el principio de cada sección
const RUTA = movil
  ? [['main', 0, 0, 5.4], ['.piedra', .05, 1.8, .4], ['.piedra', .8, 1.8, .4], ['.reglas', .1, 1.6, .2], ['.reglas', 1.5, 3, .3], ['button.ficha', -.42, 1.4, 'ataque'], ['#herramientas', .5, 1.8, 1.2], ['#laboratorio', .95, 2.4, 1.6], ['#hackatones', .15, 2.2, .8], ['#sobre', 0, 1.6, .5], ['#camino', .1, 1.4, .8], ['#contacto', .1, 2.4, 2.4]]
  : [['main', 0, 0, 5.6], ['.piedra', 0, 1.3, .1], ['.piedra', .62, 1.8, .3], ['.reglas', 0, 1.2, .1], ['.reglas', 1.02, 3.2, 'ataque'], ['#herramientas', .38, 1.3, .9], ['#herramientas', 1.6, 1.9, .5], ['#laboratorio', .08, 1.6, 2], ['#hackatones', .1, 1.4, 'capas'], ['.sobre', 0, 1, .4], ['#camino', 0, 1, 1.4], ['#formacion', .06, 1, .5], ['#contacto', .06, 1.8, 2.2]];
const dir = mkdtempSync(join(tmpdir(), 'graba-'));
const b = await Browser.launch({ width: +w, height: +h });
const fotos = [];
try {
  const p = await b.newPage({ width: +w, height: +h, dsf: 1, mobile: movil });
  await p.goto(url, { settleMs: 0 }); // se graba desde el principio: la piedra se talla al llegar
  b.on(p.sessionId, 'Page.screencastFrame', ({ data, metadata, sessionId }) => { fotos.push([metadata.timestamp, data]); p.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await p.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: +w, maxHeight: +h, everyNthFrame: 1 });
  await p.send('Runtime.evaluate', { awaitPromise: true, expression: `(async()=>{document.documentElement.style.scrollBehavior='auto';const e=(t)=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,dt=()=>new Promise(r=>requestAnimationFrame(r));
    for(const [q,k,viaje,pausa] of ${JSON.stringify(RUTA)}){const a=scrollY,z=Math.min(document.querySelector(q).getBoundingClientRect().top+scrollY+k*innerHeight,document.documentElement.scrollHeight-innerHeight),t0=performance.now();
      while(viaje){const t=Math.min(1,(performance.now()-t0)/1000/viaje);scrollTo(0,a+(z-a)*e(t));if(t>=1)break;await dt()}
      if(pausa==='ataque'){await new Promise(r=>setTimeout(r,900));document.querySelector('button.ficha').click();await new Promise(r=>setTimeout(r,6200))}else if(pausa==='capas'){await new Promise(r=>setTimeout(r,700));for(const id of ['tinta','friendlypear','errata']){document.querySelector('#lam-'+id).click();await new Promise(r=>setTimeout(r,900))}}else await new Promise(r=>setTimeout(r,pausa*1000))}})()` }, 80000);
  await p.send('Page.stopScreencast');
} finally { await b.close(); }
let lista = '';
fotos.forEach(([t, d], i) => { const f = `${String(i).padStart(5, '0')}.jpg`; writeFileSync(join(dir, f), Buffer.from(d, 'base64')); lista += `file '${f}'\nduration ${Math.max(.001, (fotos[i + 1]?.[0] ?? t + .03) - t).toFixed(4)}\n`; });
writeFileSync(join(dir, 'lista.txt'), lista);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', join(dir, 'lista.txt'), '-vf', 'fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-crf', '22', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', salida]);
rmSync(dir, { recursive: true, force: true });
console.log(fotos.length, 'fotogramas en', (fotos.at(-1)[0] - fotos[0][0]).toFixed(1), 's');
process.exit(0);
