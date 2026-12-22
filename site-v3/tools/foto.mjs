// Fotos de una página en el Chrome instalado. node tools/foto.mjs <url> <salida.png|jpg> [--w 1440 --h 900 --dsf 1 --wait 1500 --movil --quieto --js "expr" --y 0 --full --flags "..."]
import { pathToFileURL } from 'node:url';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const has = (k) => a.includes('--' + k);
const w = +opt('w', 1440), h = +opt('h', 900), dsf = +opt('dsf', 1);
const b = await Browser.launch({ width: w, height: h, extraArgs: (opt('flags', '') || '').split(' ').filter(Boolean) });
try {
  const p = await b.newPage({ width: w, height: h, dsf, mobile: has('movil'), reducedMotion: has('quieto') });
  await p.goto(a[0], { settleMs: +opt('wait', 1500) });
  if (opt('y')) { await p.eval(`window.scrollTo(0, ${opt('y')})`); await sleep(900); }
  if (opt('js')) { const r = await p.eval(opt('js')); if (r !== undefined) console.log(typeof r === 'string' ? r : JSON.stringify(r)); await sleep(+opt('after', 400)); }
  const out = a[1];
  if (out && out !== '-') for (let k = 0; ; k++) {
    try { await p.screenshot({ path: out, format: out.endsWith('png') ? 'png' : 'jpeg', quality: 88, fullPage: has('full') }); break; } catch (e) { if (k > 4) throw e; await sleep(500); }
  }
  if (p.consoleErrors.length) console.log('ERRORES', p.consoleErrors.join('\n'));
} finally { await b.close(); }
process.exit(0);
