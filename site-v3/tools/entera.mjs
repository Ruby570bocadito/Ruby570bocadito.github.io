// Foto de la página entera sin ejecutar nada en ella (sirve con JavaScript apagado). node tools/entera.mjs <url> <salida> [--w --h --movil --conjs]
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const a = process.argv.slice(2); const opt = (k, d) => { const i = a.indexOf('--' + k); return i < 0 ? d : a[i + 1]; };
const w = +opt('w', 1440), h = +opt('h', 900);
const b = await Browser.launch({ width: w, height: h });
try {
  const p = await b.newPage({ width: w, height: h, mobile: a.includes('--movil') });
  if (!a.includes('--conjs')) await p.send('Emulation.setScriptExecutionDisabled', { value: true });
  await p.send('Page.navigate', { url: a[0] }); await sleep(2500);
  const { cssContentSize: s } = await p.send('Page.getLayoutMetrics');
  const tope = Math.ceil(s.height), n = Math.ceil(tope / 6000);
  for (let i = 0; i < n; i++) {
    const { data } = await p.send('Page.captureScreenshot', { format: 'jpeg', quality: 80, captureBeyondViewport: true, clip: { x: 0, y: i * 6000, width: w, height: Math.min(6000, tope - i * 6000), scale: w > 800 ? .5 : 1 } });
    writeFileSync(`${a[1]}-${i}.jpg`, Buffer.from(data, 'base64'));
  }
  console.log('alto', (tope / h).toFixed(1), 'pantallas,', n, 'fotos');
} finally { await b.close(); }
process.exit(0);
