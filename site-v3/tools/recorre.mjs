// Recorre la página como una persona (desplazándose) y hace una foto en cada parada. Un solo navegador.
// node tools/recorre.mjs <url> <prefijo> --en "0,0.5,1,#reglas,fin" [--w 1440 --h 900 --dsf 1 --movil --quieto --pausa 700 --js "expr" --flags "..."]
import { pathToFileURL } from 'node:url';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const has = (k) => a.includes('--' + k);
const w = +opt('w', 1440), h = +opt('h', 900), pausa = +opt('pausa', 700);
const b = await Browser.launch({ width: w, height: h, extraArgs: (opt('flags', '') || '').split(' ').filter(Boolean) });
try {
  const p = await b.newPage({ width: w, height: h, dsf: +opt('dsf', 1), mobile: has('movil'), reducedMotion: has('quieto') });
  if (has('sinjs')) await p.send('Emulation.setScriptExecutionDisabled', { value: true });
  await p.goto(a[0], { settleMs: 600 });
  for (let k = 0; k < (has('sinjs') ? 1 : 60) && !(await p.eval(`!!(document.documentElement.dataset.gema || document.documentElement.classList.contains('sin-gema'))`)); k++) await sleep(150);
  await sleep(+opt('espera', 1500));
  if (opt('js')) { const r = await p.eval(opt('js')); if (r !== undefined) console.log(typeof r === 'string' ? r : JSON.stringify(r)); await sleep(400); }
  let k = 0;
  for (const parada of opt('en', '0').split(',')) {
    const hasta = await p.eval(`(() => { const s=${JSON.stringify(parada)}; const m=document.documentElement.scrollHeight-innerHeight; if (s==='fin') return m; if (s[0]==='#'||s[0]==='.') { const [q,d]=s.split('+'); return Math.min(m, document.querySelector(q).getBoundingClientRect().top+scrollY+(+d||0)*innerHeight); } return Math.min(m, s*innerHeight); })()`);
    // en pasos, como una rueda, para que pasen las cosas que dependen del desplazamiento
    await p.eval(`(async () => { document.documentElement.style.scrollBehavior='auto'; const a=scrollY, b=${hasta}, n=Math.max(1, Math.min(26, Math.round(Math.abs(b-a)/160))); for (let i=1;i<=n;i++){ scrollTo(0, a+(b-a)*i/n); await new Promise(r=>requestAnimationFrame(r)); } })()`);
    await sleep(pausa);
    const f = `${a[1]}-${String(k++).padStart(2, '0')}.jpg`;
    for (let q = 0; ; q++) { try { await p.screenshot({ path: f, format: 'jpeg', quality: 86 }); break; } catch (e) { if (q > 4) throw e; await sleep(400); } }
  }
  const info = await p.eval(`JSON.stringify({alto: +(document.documentElement.scrollHeight/innerHeight).toFixed(2), ancho: document.documentElement.scrollWidth, gema: document.documentElement.dataset.gema, clases: document.documentElement.className})`);
  console.log(info);
  if (p.consoleErrors.length) console.log('ERRORES', p.consoleErrors.join('\n'));
} finally { await b.close(); }
process.exit(0);
