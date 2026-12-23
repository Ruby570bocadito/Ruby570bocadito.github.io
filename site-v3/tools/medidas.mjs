// Mide cada titular con la letra de verdad y escribe src/datos/medidas.json: cuánto ocupa su tinta (en em) en una línea y en dos,
// por dónde conviene partirlo y cuánto aire deja la primera letra a su izquierda. Con eso, en el CSS cada titular se talla al
// ancho justo de su sitio, de margen a margen, como el nombre de la portada. Se vuelve a pasar si cambia un titular:
//   node tools/medidas.mjs
import { pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync } from 'node:fs';
const { Browser } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const T = await import('../src/textos.js');
const titulares = [
  T.PIEDRA.titulo, T.REGLAS.titulo, T.ATAQUES.titulo, T.HERRAMIENTAS.titulo, ...T.HERRAMIENTAS.lista.map((x) => x.verbo),
  T.LABORATORIO.titulo, T.HACKATONES.titulo, T.SOBRE.titulo, T.CAMINO.titulo, T.FORMACION.titulo, T.FORMACION.saberTitulo, T.CONTACTO.titulo,
].flat();
const ESPACIO = -0.045, PALABRA = 0.05; // el mismo letter-spacing y word-spacing que lleva .renglones en estilo.css
const CORREO = { peso: 700, espacio: -0.035 }; // y el de .correo
const b = await Browser.launch({ width: 800, height: 600 });
const medidas = {};
try {
  const p = await b.newPage({ width: 800, height: 600 });
  const r = await p.eval(`(async () => {
    const f = new FontFace('Geologica', Uint8Array.from(atob('${readFileSync(new URL('../src/fuentes/geologica-latin.woff2', import.meta.url)).toString('base64')}'), (c) => c.charCodeAt(0)), { weight: '100 900' });
    await f.load(); document.fonts.add(f);
    const x = document.createElement('canvas').getContext('2d');
    const tinta = (s, peso = 760, espacio = ${ESPACIO}) => { x.font = peso + ' 1000px Geologica'; x.letterSpacing = espacio * 1000 + 'px'; x.wordSpacing = '${PALABRA * 1000}px'; const m = x.measureText(s); return { ancho: (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 1000, izq: -m.actualBoundingBoxLeft / 1000 }; };
    const sal = {};
    for (const s of ${JSON.stringify(titulares)}) {
      const una = tinta(s), palabras = s.split(' ');
      let dos = null;
      for (let k = 1; k < palabras.length; k++) {
        const a = palabras.slice(0, k).join(' '), c = palabras.slice(k).join(' '), A = tinta(a), C = tinta(c), ancho = Math.max(A.ancho, C.ancho);
        if (!dos || ancho < dos.ancho) dos = { ancho, k, izq: [A.izq, C.izq], anchos: [A.ancho, C.ancho] };
      }
      sal[s] = { una, dos };
    }
    // el correo va subrayado: cuenta el ancho entero, no solo la tinta
    x.font = '${CORREO.peso} 1000px Geologica'; x.letterSpacing = '${CORREO.espacio * 1000}px';
    sal[${JSON.stringify(T.ENLACES.correo)}] = { una: { ancho: x.measureText(${JSON.stringify(T.ENLACES.correo)}).width / 1000 + 0.02, izq: 0 }, dos: null };
    return JSON.stringify(sal);
  })()`);
  const n = (v) => +v.toFixed(4);
  for (const [s, { una, dos }] of Object.entries(JSON.parse(r))) {
    medidas[s] = dos ? { una: n(una.ancho), dos: n(dos.ancho), parte: dos.k, izq: dos.izq.map(n) } : { una: n(una.ancho), izq: [n(una.izq)] };
    const pal = s.split(' ');
    console.log(`${s.padEnd(36)} una ${una.ancho.toFixed(2).padStart(5)} em (${Math.round(1375 / una.ancho)} px a 1440)` + (dos ? `   dos ${dos.ancho.toFixed(2)} em (${Math.round(350 / dos.ancho)} px a 390)   ${pal.slice(0, dos.k).join(' ')} / ${pal.slice(dos.k).join(' ')}   [${dos.anchos.map((v) => v.toFixed(2)).join(' · ')}]` : `   (${Math.round(350 / una.ancho)} px a 390)`));
  }
} finally { await b.close(); }
writeFileSync(new URL('../src/datos/medidas.json', import.meta.url), JSON.stringify(medidas, null, 1) + '\n');
process.exit(0);
