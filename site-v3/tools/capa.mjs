// Fotografía los hackatones con cada capa abierta. node tools/capa.mjs <prefijo> <ancho> <alto> [ids,separados,por,comas] [url]
import { pathToFileURL } from 'node:url';
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const [prefijo, w, h, ids = 'ghostrun,tinta,friendlypear,lapsed,errata,throwaway', url = 'http://localhost:4190/'] = process.argv.slice(2);
const b = await Browser.launch({ width: +w, height: +h });
try {
  const p = await b.newPage({ width: +w, height: +h, dsf: 1, mobile: +w < 700 });
  await p.goto(url, { settleMs: 600 });
  await p.eval(`document.documentElement.style.scrollBehavior='auto'`);
  let k = 0;
  for (const id of ids.split(',')) {
    if (!(await p.eval(`!!document.querySelector('#lam-${id}')`))) { console.log('no existe', id, await p.eval(`[...document.querySelectorAll('.lamina')].map(l=>l.id).join()`)); continue; }
    await p.eval(`scrollTo(0, document.querySelector('#lam-${id}').getBoundingClientRect().top + scrollY - 180); document.querySelector('#lam-${id}').click()`); await sleep(1100);
    await p.screenshot({ path: `${prefijo}-${k++}.jpg`, quality: 84 });
    const cortados = await p.eval(`[...document.querySelectorAll('.lamina-nombre > *, .lamina-nombre')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.slice(0,30))`);
    if (cortados.length) console.log(id, 'texto cortado:', cortados.join(' | '));
  }
} finally { await b.close(); }
