// Usa la página como una persona: ratón, teclado, menú, copiar, idioma, sin WebGL, sin movimiento y sin JavaScript.
// node tools/prueba.mjs [url]      Cada grupo va en su navegador y todos a la vez.
import { pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';
import procesos from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
// el navegador de pruebas arranca sin barras de desplazamiento; con la marca --con-barra se quita esa opción
const lanza = procesos.spawn;
procesos.spawn = (exe, args, o) => lanza(exe, args?.includes('--con-barra') ? args.filter((a) => a !== '--hide-scrollbars' && a !== '--con-barra') : args, o);
syncBuiltinESMExports();
mkdirSync('.fotos', { recursive: true });
const { Browser, sleep } = await import(pathToFileURL(process.env.USERPROFILE + '/.claude/skills/design-taste-frontend/scripts/lib/cdp.mjs').href);
const URL0 = process.argv[2] || 'http://localhost:4190/';
const solo = process.argv[3], L = /\/en\//.test(URL0) ? 'en-' : '';
let bien = 0; const mal = [];
const ok = (n, c, extra = '') => { if (c) bien++; else mal.push(n); console.log(`${c ? 'ok ' : 'MAL'} ${n}${extra !== '' ? '  → ' + extra : ''}`); };

/** Al acabar el recorrido: el título de Contacto, el correo y el CV, todos en la pantalla. */
const AL_FINAL = `['#contacto h2','#contacto .correo','#contacto .acciones'].every((q)=>{const b=document.querySelector(q).getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight})`;

async function con(opciones, fn, { url = URL0, extraArgs = [], js = true, antes = '' } = {}) {
  const b = await Browser.launch({ width: opciones.width || 1440, height: opciones.height || 900, extraArgs });
  try {
    const p = await b.newPage(opciones);
    if (!js) await p.send('Emulation.setScriptExecutionDisabled', { value: true });
    if (antes) await p.send('Page.addScriptToEvaluateOnNewDocument', { source: antes });
    await p.goto(url, { settleMs: 500 });
    if (js) for (let k = 0; k < 60 && !(await p.eval(`!!(document.documentElement.dataset.gema || document.documentElement.classList.contains('sin-gema'))`)); k++) await sleep(120);
    p.raton = (type, x, y, o = {}) => p.send('Input.dispatchMouseEvent', { type, x, y, button: 'none', ...o });
    p.clic = async (x, y) => { await p.raton('mouseMoved', x, y); await p.raton('mousePressed', x, y, { button: 'left', clickCount: 1 }); await p.raton('mouseReleased', x, y, { button: 'left', clickCount: 1 }); };
    p.centro = (q) => p.eval(`(() => { const b=document.querySelector(${JSON.stringify(q)}).getBoundingClientRect(); return [b.left+b.width/2, b.top+b.height/2]; })()`);
    p.tecla = async (key, o = {}) => { const code = key.length === 1 ? 'Key' + key.toUpperCase() : key; const vk = { Tab: 9, Enter: 13, Escape: 27, ArrowRight: 39, ArrowLeft: 37, ArrowUp: 38, ArrowDown: 40, Home: 36, End: 35 }[key]; await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk, text: key === 'Enter' ? '\r' : undefined, ...o }); await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk, ...o }); };
    p.ve = async (y) => { await p.eval(`(async()=>{document.documentElement.style.scrollBehavior='auto';const a=scrollY,b=${typeof y === 'number' ? y : `document.querySelector(${JSON.stringify(y)}).getBoundingClientRect().top+scrollY`},n=Math.max(1,Math.min(24,Math.round(Math.abs(b-a)/180)));for(let i=1;i<=n;i++){scrollTo(0,a+(b-a)*i/n);await new Promise(r=>requestAnimationFrame(r))}})()`); await sleep(300); };
    await fn(p);
    ok(`sin errores en consola (${opciones.nombre})`, p.consoleErrors.length === 0, p.consoleErrors.join(' | ').slice(0, 300));
  } catch (e) { ok(`grupo ${opciones.nombre} completo`, false, e.message); } finally { await b.close(); }
}

const grupos = {
  async portada() {
    // la entrada: se apunta todo lo que dice la etiqueta desde el primer instante
    await con({ nombre: 'entrada', width: 1440, height: 900 }, async (p) => {
      for (let k = 0; k < 60 && !(await p.eval(`!!llegada.at(-1)?.[2]`)); k++) await sleep(50);
      const f = await p.eval(`(()=>{const h=document.querySelector('.hueco-portada'),e=getComputedStyle(h,'::before'),k=llegada.findIndex((x)=>x[2]);return {sale:llegada.find((x)=>x[1]>.5)?.[0],relevo:llegada[k]?.[0],antes:llegada[k-1]?.[1],despues:+e.opacity,foto:parseFloat(e.width)*.36,viva:gema.sitio.r*.93}})()`);
      ok('mientras se prepara la piedra se ve su foto, hasta el relevo', f.sale < f.relevo && f.antes === 1 && f.despues === 0, JSON.stringify(f));
      ok('la foto y la piedra viva miden lo mismo', Math.abs(f.foto - f.viva) < 1, `${f.foto.toFixed(1)} y ${f.viva.toFixed(1)} px de radio`);
      for (let k = 0; k < 80 && await p.eval(`gema.tallando`); k++) await sleep(100);
      const van = await p.eval(`dichos.map((t)=>+(t.match(/(\\d+)/)||[])[1]).filter((n)=>!isNaN(n))`);
      ok('la piedra se talla al llegar y la etiqueta cuenta las caras hasta 132', van.length > 12 && van[0] < 40 && van.at(-1) === 132 && van.every((n, k) => !k || n >= van[k - 1]), `${van.length} cuentas: ${van.slice(0, 5).join(', ')}, …, ${van.slice(-2).join(', ')}`);
      await p.goto(URL0, { settleMs: 1200 });
      ok('la piedra con la que se mide la tarjeta no llega a verse', await p.eval(`llegada.length>1 && !fantasma`), await p.eval(`fantasma+' fotogramas'`)); // aquí está lista antes de que la foto acabe de entrar
      ok('y en la misma visita no se repite', !(await p.eval(`gema.tallando`)) && await p.eval(`gema.motor.estado.length>0 && !/^0 /.test(document.querySelector('.etiqueta-regla,#etiqueta span:nth-child(2)').textContent)`));
    }, { antes: `window.dichos=[];window.llegada=[];window.fantasma=0;
      { const suyo=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(...a){const g=suyo.apply(this,a);if(this.id==='gema')window.glGema=g;return g} }
      (function mira(){
        const r=document.documentElement,e=document.querySelector('#etiqueta'),h=document.querySelector('.hueco-portada'),g=window.glGema;
        const t=e&&!e.hidden&&e.children[1]?e.children[1].textContent:'';if(t&&dichos.at(-1)!==t)dichos.push(t);
        if(h&&!llegada.at(-1)?.[2])llegada.push([Math.round(performance.now()),+getComputedStyle(h,'::before').opacity,r.classList.contains('gema-lista')]);
        if(g&&!r.dataset.gema){ // lo que está a punto de salir en pantalla, justo en el centro
          const f=g.getParameter(g.FRAMEBUFFER_BINDING),px=new Uint8Array(4);g.bindFramebuffer(g.FRAMEBUFFER,null);
          g.readPixels(g.drawingBufferWidth>>1,g.drawingBufferHeight>>1,1,1,g.RGBA,g.UNSIGNED_BYTE,px);g.bindFramebuffer(g.FRAMEBUFFER,f);if(px[3])fantasma++;
        }
        requestAnimationFrame(mira)})()` });
    await con({ nombre: 'portada', width: 1440, height: 900 }, async (p) => {
      // tabulador, recién cargada: la primera parada es «Saltar al contenido»
      await p.tecla('Tab');
      ok('la primera parada del teclado es saltar al contenido', await p.eval(`document.activeElement.className`) === 'salto');
      const paradas = []; for (let i = 0; i < 12; i++) { await p.tecla('Tab'); paradas.push(await p.eval(`document.activeElement.textContent.trim().replace(/\\s+/g,' ').slice(0,18)`)); }
      ok('el orden de teclado es el de lectura', paradas[0] === 'Rafa Gálvez' && paradas.some((x) => /^(Descargar|Download) CV$/.test(x)) && paradas.findIndex((x) => /^(Escríbeme|Email me)$/.test(x)) > paradas.findIndex((x) => /CV$/.test(x)), paradas.join(' · '));
      await p.eval(`document.activeElement.blur()`);
      const dice = () => p.eval(`document.querySelector('#etiqueta').innerText`);
      for (let k = 0; k < 60 && await p.eval(`gema.tallando`); k++) await sleep(120);
      await sleep(600);
      const [x, y] = await p.centro('.hueco-portada');
      await p.raton('mouseMoved', x + 150, y - 40); await sleep(500);
      const a = await dice();
      await p.raton('mouseMoved', x - 120, y - 90); await sleep(500);
      const b = await dice();
      ok('al pasar por la gema cambia la etiqueta', a !== b && /^(Si|If) /.test(b), b.replace(/\n/g, ' ').slice(0, 90));
      const g0 = await p.eval(`gema.sitio.x`);
      await p.raton('mousePressed', x, y, { button: 'left', clickCount: 1, buttons: 1 });
      for (let i = 1; i <= 12; i++) { await p.raton('mouseMoved', x + i * 18, y, { button: 'left', buttons: 1 }); await sleep(12); }
      await p.raton('mouseReleased', x + 216, y, { button: 'left', clickCount: 1 });
      ok('se puede arrastrar sin mover la página', g0 === await p.eval(`gema.sitio.x`));
      const [tx, ty] = await p.centro('#etiqueta');
      const c0 = await dice(); await p.clic(tx, ty); await sleep(500);
      ok('la etiqueta enciende otra cara al pulsarla', c0 !== await dice());
      ok('lleva su frase, su regla y aviso accesible', await p.eval(`document.querySelector('#etiqueta').getAttribute('aria-live')==='polite'`));
      // cabecera
      await p.ve(900); await p.ve(1500);
      ok('la cabecera se aparta al bajar', await p.eval(`document.querySelector('#cabecera').hasAttribute('data-fuera')`));
      await p.ve(1300);
      ok('y vuelve al subir', await p.eval(`!document.querySelector('#cabecera').hasAttribute('data-fuera')`));
      const cv = await p.eval(`(async()=>{const a=document.querySelector('.boton-cv');const r=await fetch(a.href);return [a.download,r.status,r.headers.get('content-type')]})()`);
      ok('el CV se descarga con su nombre', cv[0] === 'Rafael-Galvez-Silipo-CV.pdf' && cv[1] === 200, cv.join(' '));
    });
  },
  async grafico() {
    await con({ nombre: 'gráfico', width: 1440, height: 900 }, async (p) => {
      await p.ve('.reglas'); const y = await p.eval(`document.querySelector('.reglas').getBoundingClientRect().top+scrollY`);
      await p.ve(y + 1100); await sleep(900);
      ok('todas las caras han llegado a su casilla', await p.eval(`!document.querySelector('.reglas').classList.contains('montando') && gema.vuelo.every(v=>v===1)`));
      const lee = () => p.eval(`document.querySelector('#lectura').innerText`);
      const [cx, cy] = await p.eval(`(()=>{const b=document.querySelectorAll('.casilla')[40].getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})()`);
      const a = await lee(); await p.raton('mouseMoved', cx, cy); await sleep(300);
      const b = await lee();
      ok('al pasar por una casilla se lee su regla', a !== b && /^(Salta si|Fires if) /.test(b), b.replace(/\n+/g, ' ').slice(0, 130));
      ok('la casilla elegida está en rubí', await p.eval(`getComputedStyle(document.querySelector('.casilla[data-activa]')).backgroundColor`) === 'rgb(224, 17, 95)');
      await p.eval(`document.querySelector('.casilla[tabindex="0"]').focus()`);
      const i0 = await p.eval(`[...document.querySelectorAll('.casilla')].indexOf(document.activeElement)`);
      await p.tecla('ArrowRight'); const i1 = await p.eval(`[...document.querySelectorAll('.casilla')].indexOf(document.activeElement)`);
      await p.tecla('ArrowDown'); const paso = await p.eval(`document.activeElement.closest('.paso').dataset.paso`);
      ok('las flechas recorren las casillas', i1 === i0 + 1 && !!paso, `${i0}→${i1}, luego «${paso}»`);
      ok('una sola parada de tabulador en el gráfico', await p.eval(`document.querySelectorAll('.casilla[tabindex="0"]').length`) === 1);
      ok('132 casillas y 132 filas en la tabla', await p.eval(`document.querySelectorAll('.casilla').length===132 && document.querySelectorAll('#tabla-reglas tbody tr').length===132`));
      const cuadra = await p.eval(`[...document.querySelectorAll('.paso')].every(e=>+e.querySelector('.paso-n').textContent===e.querySelectorAll('.casilla').length)`);
      ok('las cuentas de cada columna cuadran', cuadra);
      // el orden de casillas y filas es el mismo
      ok('cada casilla cuenta su propia fila', await p.eval(`[...document.querySelectorAll('.casilla')].every((c,i)=>c.getAttribute('aria-label')===document.querySelectorAll('#tabla-reglas tbody tr')[i].cells[2].textContent)`));
      // «Prueba a atacarme»: se elige un ataque con el ratón y se ve entero
      const [fx, fy] = await p.centro('.ficha[data-ataque="7a2e"]'); await p.clic(fx, fy); await sleep(300);
      ok('el panel del ataque se abre y recibe el foco', await p.eval(`!document.querySelector('#asalto').hidden && document.activeElement.id==='asalto' && document.querySelector('#asalto h3').textContent==='Ransomware'`));
      for (let k = 0; k < 90 && !(await p.eval(`!!document.querySelector('.asalto-final:not([data-espera])')`)); k++) await sleep(120);
      await sleep(500);
      const at = await p.eval(`(()=>{const q=(s)=>document.querySelectorAll(s).length;return {luces:q('.asalto-luz[data-encendida]'),saltadas:q('.casilla[data-saltada]'),uniones:q('.uniones i'),fin:document.querySelector('.asalto-final').innerText.slice(0,120),voz:document.querySelector('#aviso').textContent.length,ordenes:[...document.querySelectorAll('.asalto-pasos code')].map(c=>c.textContent).join(' ; ')}})()`);
      ok('saltan sus tres reglas, se unen y se cuenta el aviso', at.luces === 3 && at.saltadas === 3 && at.uniones === 2 && /Preparación de ransomware|Ransomware preparation/.test(at.fin) && at.voz > 60 && /vssadmin/.test(at.ordenes), JSON.stringify(at));
      const tapa = await p.eval(`(()=>{const a=document.querySelector('#asalto').getBoundingClientRect();return [...document.querySelectorAll('.casilla')].filter(c=>{const b=c.getBoundingClientRect();return b.right>a.left&&b.left<a.right&&b.top<a.bottom&&b.bottom>a.top}).length})()`);
      ok('el panel no tapa ninguna casilla', tapa === 0);
      await p.tecla('Escape'); await sleep(500);
      ok('Escape lo cierra y devuelve el foco a su botón', await p.eval(`document.querySelector('#asalto').hidden && document.activeElement.dataset.ataque==='7a2e' && !document.querySelector('.casilla[data-saltada]')`));
      // por gravedad
      const [gx, gy] = await p.centro('[data-orden="gravedad"]'); await p.clic(gx, gy); await sleep(1700);
      const mont = await p.eval(`(()=>{const g=document.querySelector('#grafico').getBoundingClientRect(),v={},vistos=new Set();let fuera=0;for(const c of document.querySelectorAll('.casilla')){const b=c.getBoundingClientRect();v[c.dataset.s]=(v[c.dataset.s]||0)+1;vistos.add(Math.round(b.left)+','+Math.round(b.top));if(b.left<g.left-1||b.right>g.right+1||b.top<g.top-1||b.bottom>g.bottom+1)fuera++}return {v,distintas:vistos.size,fuera,rotulos:[...document.querySelectorAll('.gravedades li')].map(l=>l.innerText.replace(/\s+/g,' ')).join(', '),visible:getComputedStyle(document.querySelector('.gravedades')).opacity}})()`);
      ok('por gravedad: cinco montones, sin pisarse ni salirse', mont.distintas === 132 && mont.fuera === 0 && mont.v.critical === 28 && mont.v.high === 68 && mont.v.medium === 29 && mont.v.low === 4 && mont.v.info === 3 && mont.visible === '1', JSON.stringify(mont));
      await p.eval(`document.querySelector('.casilla[tabindex="0"]').focus()`); await p.tecla('Home'); await p.tecla('ArrowDown');
      ok('y las flechas saltan de montón en montón', await p.eval(`document.activeElement.dataset.s`) === 'high');
      await p.clic(...await p.centro('[data-orden="pasos"]')); await sleep(1700);
      ok('vuelve al orden del ataque', await p.eval(`[...document.querySelectorAll('.casilla')].every(c=>!c.style.translate) && document.querySelector('[data-orden="pasos"]').getAttribute('aria-pressed')==='true'`));
      await p.ve('.reglas-pie'); await p.eval(`document.querySelector('.todas summary').click()`); await sleep(200);
      ok('la tabla se abre', await p.eval(`document.querySelector('.tabla-caja').getBoundingClientRect().height>300`));
    });
  },
  async medio() {
    await con({ nombre: 'herramientas y hackatones', width: 1440, height: 900 }, async (p) => {
      const activa = () => p.eval(`document.querySelector('.pantalla[data-activa]').dataset.pantalla`);
      const vistas = [];
      for (const id of ['bluetardigrade', 'shark', 'sabueso', 'adarve']) {
        const y = await p.eval(`(()=>{const b=document.querySelector('[data-herramienta="${id}"]').getBoundingClientRect();return b.top+scrollY+b.height/2-innerHeight/2})()`);
        await p.ve(y); await sleep(900);
        vistas.push([await activa(), await p.eval(`(()=>{const v=document.querySelector('.pantalla[data-activa]');return !v.paused&&v.currentTime>0&&v.videoWidth>0})()`)].join(':'));
      }
      ok('cada texto enseña su pantalla, y se mueve', vistas.join() === 'bluetardigrade:true,shark:true,sabueso:true,adarve:true', vistas.join(' '));
      const [px, py] = await p.centro('.pausa'); await p.clic(px, py); await sleep(250);
      ok('se pueden pausar', await p.eval(`document.querySelector('.pantalla[data-activa]').paused && /^(Reanudar|Resume|Play)$/.test(document.querySelector('.pausa').textContent)`));
      ok('solo se mueve una a la vez', await p.eval(`[...document.querySelectorAll('video')].filter(v=>!v.paused).length`) === 0);
      // cada herramienta enseña además dos capturas, que se abren en grande
      const [vx, vy] = await p.eval(`(()=>{const b=document.querySelector('.vistas:not([hidden]) button:nth-child(2)').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})()`);
      await p.clic(vx, vy); await sleep(900);
      ok('las pestañas cambian la pantalla', await activa() === 'adarve-1' && await p.eval(`document.querySelector('.vistas:not([hidden]) [aria-pressed="true"]').dataset.ver`) === 'adarve-1', await activa());
      const [ix, iy] = await p.centro('.pantalla[data-activa]'); await p.clic(ix, iy);
      for (let k = 0; k < 60 && !(await p.eval(`document.querySelector('#visor img').naturalWidth>0`)); k++) await sleep(50);
      await sleep(800);
      const v1 = await p.eval(`(()=>{const d=document.querySelector('#visor'),i=d.querySelector('img'),b=i.getBoundingClientRect();return {abierto:d.open,ancho:Math.round(b.width),natural:i.naturalWidth,dentro:b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight,pie:d.querySelector('.visor-pie').textContent,alt:i.alt}})()`);
      ok('la captura se abre en grande, entera y con su descripción', v1.abierto && v1.natural > 0 && v1.dentro && v1.ancho > 700 && v1.pie.length > 20 && v1.pie === v1.alt, JSON.stringify(v1));
      await p.clic(...await p.centro('#visor [data-acerca]')); await sleep(600);
      const lupa = await p.eval(`(()=>{const m=document.querySelector('.visor-marco'),i=m.querySelector('img');return [i.getBoundingClientRect().width,i.naturalWidth,m.scrollWidth>m.clientWidth||m.scrollHeight>m.clientHeight,document.querySelector('#visor [data-acerca]').textContent]})()`);
      await p.clic(...await p.centro('#visor [data-acerca]')); await sleep(600);
      ok('Acercar la pone a su tamaño real y Alejar la devuelve', lupa[0] === lupa[1] && lupa[2] && /^(Alejar|Zoom out)$/.test(lupa[3]) && Math.abs(await p.eval(`document.querySelector('#visor img').getBoundingClientRect().width`) - v1.ancho) < 2, JSON.stringify(lupa));
      await p.tecla('ArrowRight'); await sleep(400);
      ok('las flechas pasan a la siguiente', await p.eval(`document.querySelector('#visor .visor-pie').textContent`) !== v1.pie);
      await p.tecla('Escape'); await sleep(800);
      ok('Escape cierra y el foco vuelve a la miniatura', await p.eval(`!document.querySelector('#visor').open && document.activeElement.matches('a[data-visor="adarve"]')`));
      await p.raton('mouseMoved', 4, 4); // que el ratón no quede encima de una lámina
      await p.ve(await p.eval(`document.querySelector('#laminas').getBoundingClientRect().top+scrollY-120`));
      const ab = () => p.eval(`document.querySelector('.hack[data-activa] h3').textContent`);
      const orden = [await ab()];
      for (const id of ['tinta', 'errata', 'throwaway']) {
        const q = await p.eval(`(()=>{const c=document.querySelector('#lam-${id}').style.clipPath.match(/[\\d.]+px/g).map(parseFloat);const b=document.querySelector('#laminas').getBoundingClientRect();return [b.left+(c[0]+c[2]+c[4]+c[5])/4, b.top+b.height*.45]})()`);
        await p.clic(q[0], q[1]); await sleep(950); orden.push(await ab());
      }
      ok('las láminas abren su hackatón', orden.join() === 'Ghostrun,Tinta,Errata,Throwaway', orden.join(' → '));
      await p.eval(`document.querySelector('.lamina[aria-selected="true"]').focus()`); await p.tecla('ArrowLeft'); await sleep(300);
      ok('y con las flechas', await ab() === 'Errata' && await p.eval(`document.activeElement.id`) === 'lam-errata');
      ok('las fichas ocultas no se pueden tabular', await p.eval(`[...document.querySelectorAll('.hack:not([data-activa])')].every(e=>getComputedStyle(e).visibility==='hidden')`));
    });
  },
  async final() {
    await con({ nombre: 'contacto', width: 1440, height: 900 }, async (p) => {
      const c = p.browser || null;
      await p.eval(`navigator.clipboard.writeText = async (t) => { window.copiado = t; }`);
      await p.ve('#contacto'); await p.ve(await p.eval(`document.documentElement.scrollHeight-innerHeight`)); await sleep(1200);
      ok('la piedra se ha montado, mitad y mitad', await p.eval(`(()=>{const e=gema.motor.estado,N=gema.motor.N;let a=0,f=0;for(let i=0;i<N;i++){a+=e[i*4];f+=e[i*4+2]}return f===0&&a/N>.3&&a/N<.7})()`));
      const [x, y] = await p.centro('[data-copia="correo"]'); await p.clic(x, y); await sleep(200);
      ok('copia el email', await p.eval(`copiado`) === 'rafagasi09@gmail.com' && /^(Copiado|Copied)$/.test(await p.eval(`document.querySelector('#aviso').textContent`)));
      const [u, v] = await p.centro('[data-copia="resumen"]'); await p.clic(u, v); await sleep(200);
      ok('copia el resumen para RR. HH.', /^Rafael Gálvez Silipo\n(Busca prácticas|Looking for)/.test(await p.eval(`copiado`)), (await p.eval(`copiado.length`)) + ' letras');
      const largo = await p.eval(`document.documentElement.scrollWidth<=innerWidth`);
      ok('no hay desplazamiento lateral', largo);
      const l = await p.eval(`[...document.querySelectorAll('main a[href^="http"]')].filter(a=>a.rel!=='noopener'||a.target!=='_blank').length`);
      ok('los enlaces de fuera se abren aparte', l === 0);
    });
  },
  async portatil() {
    // de un 1366 × 768 con la barra de marcadores y un Full HD al 150 % para arriba
    const portatiles = [[1366, 657], [1366, 607], [1280, 593], [1280, 640], [1180, 640], [1280, 720], [1536, 730], [1440, 789], [1920, 950]];
    for (let k = 0; k < portatiles.length; k += 3) await Promise.all(portatiles.slice(k, k + 3).map(([w, h]) => con({ nombre: `portátil ${w}×${h}`, width: w, height: h }, async (p) => {
      await sleep(1600);
      const r = await p.eval(`(()=>{const b=(q)=>document.querySelector(q).getBoundingClientRect(),n=b('.nombre'),s=gema.sitio;return {hechos:Math.round(innerHeight-b('.hechos').bottom),etiqueta:Math.round(innerHeight-b('.etiqueta').bottom),piedra:Math.round(s.y-s.r*.8-n.bottom),r:Math.round(s.r),lado:Math.round(b('.etiqueta').left-b('.hechos').right)}})()`);
      ok(`la portada cabe entera y la piedra no toca el nombre (${w}×${h})`, r.hechos >= 8 && r.etiqueta >= 8 && r.piedra >= -14 && r.r > 120, JSON.stringify(r));
      await p.screenshot({ path: `.fotos/pt-${L}${w}x${h}.jpg`, quality: 84 });
      // el gráfico entero en la pantalla y ninguno de los trece ataques lo toca
      await p.ve(await p.eval(`(()=>{const s=document.querySelector('.reglas');return s.getBoundingClientRect().top+scrollY+s.offsetHeight-innerHeight*1.04})()`)); await sleep(1500);
      const e = await p.eval(`(async()=>{const r=(e)=>e.getBoundingClientRect(),cas=[...document.querySelectorAll('.casilla')].map(r),lado=document.querySelector('.reglas-lado'),orden=r(document.querySelector('#orden')),z=(ms)=>new Promise(o=>setTimeout(o,ms));
        const libre=()=>{const L=r(lado),n=[...lado.children].filter(x=>!x.hidden&&x.offsetHeight).map(r);return Math.round(Math.min(...cas.filter(b=>b.right>L.left-4).map(b=>b.top))-Math.max(...n.map(b=>b.bottom)))};
        const S={fija:getComputedStyle(document.querySelector('.reglas .fija')).position,montado:!document.querySelector('.reglas').classList.contains('montando'),titulo:Math.round(r(document.querySelector('.reglas h2')).top),pie:Math.round(innerHeight-Math.max(...[...document.querySelectorAll('.paso-pie')].map(x=>r(x).bottom))),lista:libre(),texto:cas.filter(b=>b.top<orden.bottom&&b.left<orden.right-80&&b.left<orden.left+420).length};
        S.ataques=Math.min(...await(async()=>{const v=[];for(const f of [...document.querySelectorAll('.ficha')]){f.click();await z(40);v.push(libre())}return v})());return S})()`);
      ok(`y el gráfico cabe con sus ataques (${w}×${h})`, e.fija === 'sticky' && e.montado && e.titulo > 0 && e.pie >= 0 && e.lista >= 0 && e.texto === 0 && e.ataques >= 0, JSON.stringify(e));
    })));
  },
  async barra() { // con la barra de desplazamiento de Windows, que quita 15 px de ancho
    for (const [w, h] of [[1366, 657], [1440, 900], [1920, 950], [1190, 800], [820, 900], [584, 386], [420, 800]]) await con({ nombre: `con barra ${w}×${h}`, width: w, height: h }, async (p) => {
      const r = await p.eval(`(async()=>{document.documentElement.style.scrollBehavior='auto';const A=document.documentElement.clientWidth,m=document.querySelector('.portada-texto').getBoundingClientRect().left,malos=new Set();
        const enTira=(e)=>{for(let q=e.parentElement;q&&q!==document.body;q=q.parentElement)if(q.scrollWidth>q.clientWidth+1&&/auto|scroll/.test(getComputedStyle(q).overflowX))return true;return false};
        const mira=()=>{for(const e of document.querySelectorAll('h1 span,h2,h3,p,li,a,button:not(.lamina),dt,dd,figure img,.casilla,.ventana,.laminas,.mazo,.certificado,summary')){const g=document.createRange();g.selectNodeContents(e);const b=/^(IMG|BUTTON|DIV)$/.test(e.tagName)?e.getBoundingClientRect():g.getBoundingClientRect();if(!b.width||!b.height||getComputedStyle(e).visibility==='hidden'||enTira(e)||e.closest('.menu,.oculto,details:not([open]) > :not(summary),.hack:not([data-activa])'))continue;if(b.right>A-m*.35)malos.add((e.className||e.tagName)+' '+(e.textContent||'').trim().slice(0,18)+' '+Math.round(b.right)+'/'+A)}};
        for(let y=0;y<document.documentElement.scrollHeight;y+=innerHeight*.8){scrollTo(0,y);await new Promise(r=>setTimeout(r,30));mira()} scrollTo(0,0);
        const n=document.querySelector('.nombre'),g=document.createRange();g.selectNodeContents(n);return {barra:innerWidth-A,lateral:document.documentElement.scrollWidth-A,izq:Math.round(m),der:Math.round(A-g.getBoundingClientRect().right),malos:[...malos].slice(0,6)}})()`);
      ok(`nada se corta por la derecha (${w}×${h})`, r.barra >= 10 && r.lateral <= 0 && r.malos.length === 0, JSON.stringify(r));
      await sleep(500); await p.screenshot({ path: `.fotos/b-${L}${w}.jpg`, quality: 84 });
    }, { extraArgs: ['--con-barra'] });
  },
  async movil() {
    // el gráfico se arma mientras se desliza: al parar en cualquier punto no queda ninguna pieza en el aire
    await con({ nombre: 'filas', width: 390, height: 844, dsf: 1, mobile: true }, async (p) => {
      for (let k = 0; k < 60 && !(await p.eval(`!!document.documentElement.dataset.gema`)); k++) await sleep(100);
      const base = await p.eval(`(()=>{document.documentElement.style.scrollBehavior='auto';return document.querySelector('.pasos').getBoundingClientRect().top + scrollY})()`), paradas = [];
      for (const d of [-600, -420, -150, 120, -300]) {
        await p.eval(`(async()=>{const a=scrollY,z=${base + d};for(let k=1;k<=16;k++){scrollTo(0,a+(z-a)*k/16);await new Promise(r=>setTimeout(r,16))}})()`);
        await sleep(250);
        const tarda = await p.eval(`(async()=>{const t=performance.now(),bien=()=>{const v=[...gema.vuelo];return !v.some(x=>x>0&&x<1)&&v.filter(x=>x===1).length===[...document.querySelectorAll('.casilla')].filter(e=>{const b=e.getBoundingClientRect();return b.top+b.height/2<innerHeight*.94}).length};while(!bien()&&performance.now()-t<4000)await new Promise(r=>requestAnimationFrame(r));return Math.round(performance.now()-t)+250})()`);
        paradas.push([tarda, ...await p.eval(`(()=>{const v=[...gema.vuelo];return [v.filter(x=>x>0&&x<1).length, v.filter(x=>x===1).length, [...document.querySelectorAll('.casilla')].filter(e=>{const b=e.getBoundingClientRect();return b.top+b.height/2<innerHeight*.94}).length]})()`)]);
      }
      ok('en el móvil, al dejar de deslizar cada pieza está en su casilla o en la gema', paradas.every(([ms, aire, llegadas, deben]) => ms < 2500 && aire === 0 && llegadas === deben) && paradas[3][2] > paradas[0][2], JSON.stringify(paradas));
    });
    await con({ nombre: 'móvil', width: 390, height: 844, dsf: 2, mobile: true }, async (p) => {
      const [x, y] = await p.centro('.boton-menu'); await p.clic(x, y); await sleep(350);
      ok('el menú se abre', await p.eval(`getComputedStyle(document.querySelector('#menu')).visibility==='visible' && document.querySelector('.boton-menu').getAttribute('aria-expanded')==='true'`));
      await p.screenshot({ path: '.fotos/menu.jpg', quality: 80 });
      await p.tecla('Escape'); await sleep(350);
      ok('y se cierra con Escape', await p.eval(`getComputedStyle(document.querySelector('#menu')).visibility==='hidden'`));
      ok('«Descargar CV» se ve entero', await p.eval(`(()=>{const b=document.querySelector('.boton-cv').getBoundingClientRect(),m=document.querySelector('.boton-menu').getBoundingClientRect();return b.left>0&&b.right<=m.left&&m.right<=innerWidth})()`));
      ok('no hay desplazamiento lateral', await p.eval(`document.documentElement.scrollWidth<=innerWidth`));
      // el ataque se juega debajo del gráfico
      await p.ve('.reglas-ataque'); await sleep(300);
      await p.clic(...await p.centro('.ficha[data-ataque="c0a5"]')); await sleep(700);
      for (let k = 0; k < 90 && !(await p.eval(`!!document.querySelector('.asalto-final:not([data-espera])')`)); k++) await sleep(120);
      const am = await p.eval(`(()=>{const a=document.querySelector('#asalto'),b=a.getBoundingClientRect();return {top:Math.round(b.top),ancho:Math.round(b.width),h:innerHeight,luces:a.querySelectorAll('.asalto-luz[data-encendida]').length,pasos:a.querySelectorAll('li').length,cortado:[...a.querySelectorAll('p,code,h3')].filter(e=>e.scrollWidth>e.clientWidth+1).length}})()`);
      ok('en el móvil el ataque ocupa el ancho y se ve desde el principio', am.ancho === 390 && am.top > -40 && am.top < am.h * 0.5 && am.luces === am.pasos && !am.cortado, JSON.stringify(am));
      await p.screenshot({ path: '.fotos/ataque-movil.jpg', quality: 80 });
      await p.ve('[data-herramienta="shark"]');
      await p.clic(...await p.eval(`(()=>{const b=document.querySelector('[data-herramienta="shark"] .vistas button:nth-child(3)').getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]})()`)); await sleep(800);
      ok('y las pestañas de cada herramienta van en su artículo', await p.eval(`(()=>{const a=document.querySelector('[data-herramienta="shark"]'),v=a.querySelector('.pantalla[data-activa]'),b=v.getBoundingClientRect(),q=a.querySelector('.vistas').getBoundingClientRect();return v.dataset.pantalla==='shark-2'&&b.width===350&&b.bottom<=q.top&&a.querySelectorAll('.pantalla').length===3})()`));
      const fotos = await p.eval(`[...document.querySelectorAll('.herramienta-foto')].map((f)=>{const r=(e)=>e.getBoundingClientRect(),v=r(f.querySelector('.vistas'));return [...f.querySelectorAll('.pantalla')].map((x)=>Math.round(v.top-r(x).bottom)).concat(Math.round(r(f).height))})`);
      ok('las pestañas van pegadas a su pantalla en las cuatro herramientas', fotos.length === 4 && fotos.every((f) => f.join() === fotos[0].join() && f.slice(0, -1).every((x) => x >= 0 && x <= 14)), JSON.stringify(fotos));
      // una captura en el móvil: se abre de cerca, se recorre con el dedo y al tocarla se ve entera
      await p.clic(...await p.centro('[data-herramienta="shark"] .pantalla[data-activa]')); await sleep(1100);
      const visto = () => p.eval(`(()=>{const d=document.querySelector('#visor'),m=d.querySelector('.visor-marco'),i=m.querySelector('img').getBoundingClientRect(),q=d.querySelector('.visor-mandos').getBoundingClientRect();return {abierto:d.open,cerca:d.hasAttribute('data-cerca'),recorre:m.scrollWidth-m.clientWidth,ancho:Math.round(i.width),alto:Math.round(i.height),marco:m.clientHeight,mandos:q.right<=innerWidth&&q.bottom<=innerHeight,lateral:document.documentElement.scrollWidth-innerWidth}})()`);
      const v1 = await visto(); await p.screenshot({ path: '.fotos/lupa.jpg', quality: 80 });
      await p.clic(195, 300); await sleep(700); const v2 = await visto();
      ok('en el móvil la captura se abre de cerca y se puede recorrer', v1.abierto && v1.cerca && v1.recorre > 600 && v1.alto >= v1.marco && v1.mandos && v1.lateral <= 0, JSON.stringify(v1));
      ok('y al tocarla se ve entera', !v2.cerca && v2.ancho <= 350 && v2.recorre <= 0, JSON.stringify(v2));
      await p.tecla('Escape'); await sleep(700);
      const chicos = await p.eval(`[...document.querySelectorAll('a,button,summary')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&getComputedStyle(e).visibility!=='hidden'&&!e.matches('.casilla,.salto,.lamina')&&b.height<24}).map(e=>e.textContent.trim().slice(0,20)+':'+Math.round(e.getBoundingClientRect().height))`);
      ok('todo lo que se toca mide al menos 24 px', chicos.length === 0, chicos.join(', '));
      // hackatones apilados: se toca una capa, se abre debajo y no se mueve del sitio
      await p.ve('#hackatones'); await p.eval(`scrollTo(0, document.querySelector('#lam-lapsed').getBoundingClientRect().top + scrollY - 420)`); await sleep(400);
      const t0 = await p.eval(`document.querySelector('#lam-lapsed').getBoundingClientRect().top`);
      const [lx, ly] = await p.centro('#lam-lapsed'); await p.clic(lx, ly); await sleep(900);
      const e = await p.eval(`(()=>{const l=document.querySelector('#lam-lapsed').getBoundingClientRect(), v=[...document.querySelectorAll('.hack')].filter(h=>h.getBoundingClientRect().height>0), h=v[0].getBoundingClientRect(); return {top:l.top, abiertas:v.length, id:v[0].id, junto:Math.abs(h.top-l.bottom), n:document.querySelectorAll('.lamina[aria-selected=true]').length, nombre:document.querySelector('#lam-lapsed').getBoundingClientRect().height}})()`);
      ok('en el móvil la capa tocada se abre y su ficha sale debajo', e.abiertas === 1 && e.id === 'hack-lapsed' && e.n === 1 && e.junto < 12, JSON.stringify(e));
      ok('y no se mueve de donde estaba', Math.abs(e.top - t0) < 2, `${t0} → ${e.top}`);
      await p.screenshot({ path: '.fotos/capa.jpg', quality: 80 });
    });
    // tableta: de pie, la ficha sale debajo de su imagen; tumbada, al lado. Se prueban todas las capas
    for (const [n, w, h, lado] of [['de pie', 768, 1024, false], ['tumbada', 1024, 768, true], ['móvil tumbado', 844, 390, true]]) await con({ nombre: `tableta ${n}`, width: w, height: h, mobile: true }, async (p) => {
      const r = await p.eval(`(async()=>{document.documentElement.style.scrollBehavior='auto';const malas=[];for(const l of document.querySelectorAll('.lamina')){const id=l.id.slice(4);scrollTo(0,l.getBoundingClientRect().top+scrollY-200);await new Promise(r=>setTimeout(r,60));l.click();await new Promise(r=>setTimeout(r,120));
        const a=l.getBoundingClientRect(),b=document.querySelector('#hack-'+id).getBoundingClientRect(),vis=[...document.querySelectorAll('.hack')].filter(x=>x.offsetHeight).length;
        const bien=${lado}?(Math.abs(b.top-a.top)<30&&b.left>=a.right):(Math.abs(b.top-a.bottom)<30&&Math.abs(b.left-a.left)<2);
        if(!bien||vis!==1||document.documentElement.scrollWidth>innerWidth)malas.push(id+' '+[a.top,a.bottom,a.right,b.top,b.left].map(Math.round));}
        for(const e of document.querySelectorAll('.lamina-premio'))if(e.scrollWidth>e.clientWidth+1)malas.push('premio cortado');return malas})()`);
      ok(`las seis capas abren su ficha ${lado ? 'al lado' : 'debajo'} (${n})`, r.length === 0, r.join(' | '));
    });
    // la piedra nunca pasa por encima de un texto: se baja despacio y se mira en cada parada
    const pisa = `(async () => {
      document.documentElement.style.scrollBehavior = 'auto'; const cuadro = () => new Promise((r) => requestAnimationFrame(r));
      const cajas = [...document.querySelectorAll('.portada-texto, .hechos, .piedra h2, .piedra-texto, .reglas-texto')];
      const fin = document.querySelector('.reglas').getBoundingClientRect().top + scrollY + innerHeight * .9, malas = [];
      for (let y = 0; y < fin; y += innerHeight * .06) {
        scrollTo(0, y); await cuadro(); await cuadro(); await cuadro();
        const { x, y: gy, r } = gema.sitio;
        for (const c of cajas) for (const n of c.querySelectorAll('h1,h2,p,li,a')) { const g = document.createRange(); g.selectNodeContents(n);
          for (const q of g.getClientRects()) { if (q.bottom < 0 || q.top > innerHeight || q.right < 0 || !q.width) continue;
            const dx = Math.max(q.left - x, 0, x - q.right) / r, dy = Math.max(q.top - gy, 0, gy - q.bottom) / (r * .84);
            if (dx * dx + dy * dy < .96) { malas.push(Math.round(y / innerHeight * 100) / 100 + ' ' + n.textContent.trim().slice(0, 22)); break; } } }
      } return [...new Set(malas)]; })()`;
    for (const [n, w, h] of [['móvil', 390, 844], ['móvil con barras', 390, 664], ['móvil bajo', 360, 640], ['tableta', 768, 1024], ['móvil tumbado', 844, 390], ['ventana baja', 584, 386]]) await con({ nombre: `piedra ${n}`, width: w, height: h, mobile: true }, async (p) => {
      if (w > h) ok(`la primera pantalla enseña nombre, botón y piedra (${n})`, await p.eval(`['.nombre','.portada .boton'].every(q=>{const b=document.querySelector(q).getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight+2})&&gema.sitio.y-gema.sitio.r*.3<innerHeight`));
      const m = await p.eval(pisa); ok(`la piedra no pisa ningún texto (${n})`, m.length === 0, m.slice(0, 6).join(' | '));
    });
    for (const [w, h] of [[390, 664], [360, 640], [820, 1180]]) await con({ nombre: `menú ${w}×${h}`, width: w, height: h, mobile: true }, async (p) => {
      await p.clic(...await p.centro('.boton-menu')); await sleep(350);
      ok(`el menú cabe entero (${w}×${h})`, await p.eval(`(()=>{const m=document.querySelector('#menu');return m.scrollHeight<=m.clientHeight&&m.querySelectorAll('a').length===7})()`), await p.eval(`(()=>{const m=document.querySelector('#menu');return m.scrollHeight+' de '+m.clientHeight})()`));
    });
    await con({ nombre: 'móvil estrecho', width: 320, height: 640, dsf: 2, mobile: true }, async (p) => {
      ok('cabe en 320 px', await p.eval(`document.documentElement.scrollWidth<=innerWidth`) && await p.eval(`document.querySelector('.boton-menu').getBoundingClientRect().right<=innerWidth`), await p.eval(`document.querySelector('.boton-menu').getBoundingClientRect().right+' de '+innerWidth`));
      await p.screenshot({ path: '.fotos/320.jpg', quality: 80 });
    });
  },
  async paseo() {
    await Promise.all([
      con({ nombre: 'recorrido entero', width: 1440, height: 900 }, async (p) => { // con el enlace #30s empieza solo
        for (let k = 0; k < 45; k++) { await sleep(1000); if (await p.eval(`frases.length>0&&document.querySelector('#recorrido').hidden`)) break; }
        const donde = await p.eval(`frases`);
        ok('el recorrido cuenta sus siete paradas y acaba en el contacto', donde.length === 7 && await p.eval(`${AL_FINAL} && document.activeElement.id==='t-contacto' && !document.documentElement.classList.contains('en-recorrido')`), donde.length + ' paradas: ' + donde.map((d) => d.slice(0, 22)).join(' · '));
      }, { url: URL0 + '#30s', antes: `window.frases=[];addEventListener('DOMContentLoaded',()=>{const t=document.querySelector('.recorrido-texto');new MutationObserver(()=>{const x=t.textContent;if(x&&frases.at(-1)!==x)frases.push(x)}).observe(t,{childList:true,characterData:true,subtree:true})})` }),
      con({ nombre: 'recorrido parado', width: 1440, height: 900 }, async (p) => {
        await p.clic(...await p.centro('[data-recorrido]')); await sleep(4200);
        const y0 = await p.eval(`[document.querySelector('#recorrido').hidden, scrollY]`);
        await p.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 700, y: 400, deltaX: 0, deltaY: 60 }); await sleep(1600);
        const y1 = await p.eval(`[document.querySelector('#recorrido').hidden, scrollY]`); await sleep(900);
        ok('la rueda lo para donde está', !y0[0] && y0[1] > 100 && y1[0] && Math.abs(y1[1] - await p.eval(`scrollY`)) < 3, JSON.stringify([y0, y1]));
        await p.eval(`scrollTo({top:0,behavior:'instant'})`); await sleep(500);
        await p.clic(...await p.centro('[data-recorrido]')); await sleep(900);
        await p.tecla('Enter'); await sleep(900);
        ok('y el botón Parar, con el teclado', await p.eval(`document.querySelector('#recorrido').hidden`));
      }),
      con({ nombre: 'recorrido en móvil', width: 390, height: 844, dsf: 1, mobile: true }, async (p) => {
        await p.clic(...await p.centro('[data-recorrido]'));
        for (let k = 0; k < 45; k++) { await sleep(1000); if (k === 14 || k === 24) await p.screenshot({ path: `.fotos/paseo-movil-${k}.jpg`, quality: 78 }); if (await p.eval(`document.querySelector('#recorrido').hidden`)) break; }
        ok('en el móvil también llega al final', await p.eval(`${AL_FINAL} && document.querySelector('#recorrido').hidden`));
        await p.screenshot({ path: '.fotos/paseo-movil-fin.jpg', quality: 78 });
      }),
      con({ nombre: 'recorrido en un portátil bajo', width: 1280, height: 593 }, async (p) => {
        await p.clic(...await p.centro('[data-recorrido]')); await sleep(9000);
        for (let k = 0; k < 60 && !(await p.eval(`!!document.querySelector('.asalto-final:not([data-espera])')`)); k++) await sleep(100);
        await sleep(560);
        const r = await p.eval(`(()=>{const a=document.querySelector('#asalto').getBoundingClientRect(),b=document.querySelector('#recorrido').getBoundingClientRect(),c=[...document.querySelectorAll('.casilla[data-saltada]')].map(x=>x.getBoundingClientRect());return {arriba:Math.round(a.top),aire:Math.round(b.top-a.bottom),casillas:c.length,vistas:c.filter(x=>x.top>a.bottom&&x.bottom<b.top+4).length,alarma:!!document.querySelector('.asalto-final:not([data-espera])')}})()`);
        ok('en un portátil bajo se ve el ataque entero con sus casillas', r.arriba > 0 && r.aire > 0 && r.casillas === 3 && r.vistas === 3 && r.alarma, JSON.stringify(r));
        for (let k = 0; k < 30 && !(await p.eval(`document.querySelector('#recorrido').hidden`)); k++) await sleep(1000);
        ok('y acaba con el título y los botones a la vista', await p.eval(AL_FINAL));
      }),
    ]);
  },
  async escenas() {
    await con({ nombre: 'laboratorio y camino', width: 1440, height: 900 }, async (p) => {
      const color = (x, y, r = 26) => p.eval(`(async()=>{const c=document.querySelector('#gema'),k=c.width/innerWidth;return new Promise(ok=>requestAnimationFrame(()=>{const o=document.createElement('canvas');o.width=o.height=${r}*2;const g=o.getContext('2d');g.drawImage(c,(${x}-${r})*k,(${y}-${r})*k,${r}*2*k,${r}*2*k,0,0,${r}*2,${r}*2);const d=g.getImageData(0,0,${r}*2,${r}*2).data;let s=[0,0,0,0];for(let i=0;i<d.length;i+=4)for(let j=0;j<4;j++)s[j]+=d[i+j];ok(s.map(v=>Math.round(v/(d.length/4))))}))})()`);
      await p.ve(await p.eval(`document.querySelector('.lab-mapa').getBoundingClientRect().top+scrollY-80`)); await sleep(1500);
      const [lx, ly] = await p.centro('.hueco-lab'), azul = await color(lx, ly);
      ok('la piedra del laboratorio es un zafiro', await p.eval(`document.documentElement.dataset.gemaEn`) === 'laboratorio' && azul[2] > 90 && azul[2] > azul[0] * 1.6, azul.join());
      const haz = await p.eval(`(()=>{const li=document.querySelector('[data-salida]'),a=li.getBoundingClientRect(),h=document.querySelector('.hueco-lab').getBoundingClientRect();const x1=h.left+h.width*.8,y1=h.top+h.height*.52,x2=a.left-50,y2=a.top+li.querySelector('strong').offsetHeight/2;return [x1+(x2-x1)*.6,y1+(y2-y1)*.6]})()`), rubi = await color(haz[0], haz[1], 6);
      ok('y de ella salen los haces rubí', rubi[0] > 60 && rubi[0] > rubi[2] * 1.4, rubi.join());
      await p.ve('#camino'); await sleep(2600);
      const piedras = [];
      for (const h of ['bruto', 'tallando', 'rubi', 'mitad', 'casi', 'zafiro']) { const [x, y] = await p.centro(`[data-hito="${h}"]`); piedras.push([h, ...(await color(x, y, 30))]); }
      ok('las seis piedras del camino están vivas, de rubí a zafiro', piedras.every((c) => c[4] > 200) && piedras.slice(0, 3).every((c) => c[1] > c[3]) && piedras[5][3] > piedras[5][1] * 1.4, piedras.map((c) => c.join(',')).join(' '));
    });
    if (!/4190/.test(URL0)) await con({ nombre: 'cambio de idioma', width: 1440, height: 900 }, async (p) => {
      const sitio = `(()=>{const l=innerHeight*.4,s=[...document.querySelectorAll('main section')].filter(x=>x.getBoundingClientRect().top<=l).pop(),b=s.getBoundingClientRect();return [document.documentElement.lang,s.getAttribute('aria-labelledby')||s.id,+((l-b.top)/b.height).toFixed(2)]})()`;
      await p.ve(await p.eval(`document.querySelector('#hackatones').getBoundingClientRect().top+scrollY+300`)); await sleep(300);
      const a = await p.eval(sitio); await p.eval(`document.querySelector('[data-idioma]').click()`); await sleep(1600);
      const b = await p.eval(sitio);
      ok('el otro idioma se abre por donde se iba leyendo', a[0] !== b[0] && a[1] === b[1] && Math.abs(a[2] - b[2]) < 0.02, a.join(' ') + ' → ' + b.join(' '));
    });
  },
  async resto() {
    await con({ nombre: 'sin movimiento', width: 1440, height: 900, reducedMotion: true }, async (p) => {
      await p.ve('.reglas'); await p.ve(await p.eval(`document.querySelector('.reglas').getBoundingClientRect().top+scrollY+900`)); await sleep(300);
      ok('sin movimiento: el gráfico está hecho', await p.eval(`!document.querySelector('.reglas').classList.contains('montando') && getComputedStyle(document.querySelector('.lectura')).opacity==='1' && getComputedStyle(document.querySelector('.casilla')).opacity==='1'`));
      const trece = await p.eval(`(()=>{const malos=[],n=132;for(const b of [...document.querySelectorAll('.ficha')]){b.click();const id=b.dataset.ataque,pasos=document.querySelectorAll('#tabla-ataques tr[data-ataque="'+id+'"] td:nth-child(2) li').length,s=document.querySelectorAll('.casilla[data-saltada]').length,l=document.querySelectorAll('.asalto-luz[data-encendida]').length,f=document.querySelector('.asalto-final').innerText;if(!pasos||l!==pasos||s<1||s>pasos||f.length<40||/undefined|null/.test(document.querySelector('#asalto').innerText))malos.push(id)}document.querySelector('.asalto-mandos button:last-child').click();return [document.querySelectorAll('.ficha').length,malos.join()]})()`);
      ok('sin movimiento: los 13 ataques se cuentan enteros de golpe', trece[0] === 13 && !trece[1], trece.join(' '));
      ok('sin movimiento: los vídeos no arrancan', await p.eval(`[...document.querySelectorAll('video')].every(v=>v.paused)`));
      await p.ve(await p.eval(`document.documentElement.scrollHeight-innerHeight`));
      ok('sin movimiento: no queda nada escondido', await p.eval(`[...document.querySelectorAll('[data-rise],[data-entra]')].every(e=>getComputedStyle(e).opacity==='1')`));
    });
    await con({ nombre: 'sin WebGL', width: 1440, height: 900 }, async (p) => {
      ok('sin WebGL: se avisa y se ve todo', await p.eval(`document.documentElement.classList.contains('sin-gema') && getComputedStyle(document.querySelector('.casilla')).opacity==='1'`));
      const fijas = await p.eval(`(async()=>{const m=[];for(const h of document.querySelectorAll('.hueco')){if(h.dataset.hito==='hueco')continue;const u=getComputedStyle(h).backgroundImage.match(/url\\("(.+?)"\\)/)?.[1];if(!u||(await fetch(u)).status!==200)m.push(h.className+' '+(h.dataset.hito||'')+' '+u)}return m})()`);
      ok('sin WebGL: cada piedra tiene su foto', fijas.length === 0, fijas.join(' | '));
      await p.screenshot({ path: '.fotos/singl.jpg', quality: 80 });
    }, { extraArgs: ['--disable-gpu', '--disable-3d-apis'] });
    // la tarjeta falla de tres formas: no compila, no admite las texturas o se cae a mitad. Siempre queda la foto y todo se lee
    const foto = `(()=>{const h=document.querySelector('.hueco-portada'),b=h.getBoundingClientRect(),f=getComputedStyle(h).backgroundImage+getComputedStyle(h,'::before').backgroundImage+getComputedStyle(h,'::after').backgroundImage;return document.documentElement.classList.contains('sin-gema')&&/gema-/.test(f)&&b.width>200&&getComputedStyle(document.querySelector('.casilla')).opacity==='1'&&getComputedStyle(document.querySelector('.gema')).display==='none'})()`;
    const proto = 'const g=WebGL2RenderingContext.prototype;';
    for (const [n, antes] of [['no compila', proto + 'const o=g.getProgramParameter;g.getProgramParameter=function(p,k){return k===this.LINK_STATUS?false:o.call(this,p,k)}'], ['no admite las texturas', proto + 'g.checkFramebufferStatus=()=>0'], ['se cae a mitad', '']]) {
      await con({ nombre: `gráfica que ${n}`, width: 1440, height: 900 }, async (p) => {
        if (!antes) { await p.eval(`document.querySelector('.gema').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()`); await sleep(500); }
        ok(`si la tarjeta ${n}, sale la foto y se lee todo`, await p.eval(foto));
      }, { antes });
    }
    await con({ nombre: 'inglés', width: 1440, height: 900 }, async (p) => {
      ok('?lang=en lleva a la versión inglesa', await p.eval(`location.pathname.endsWith('/en/') && document.documentElement.lang==='en'`), await p.eval(`location.pathname`));
      ok('y la recuerda', await p.eval(`localStorage.getItem('idioma')`) === 'en');
      const es = await p.eval(`document.body.innerText.match(/\\b(regla|reglas|ataque|prácticas|herramienta|para el|con los|Salta)\\b/gi)`);
      ok('no queda español suelto', !es, es ? es.slice(0, 8).join(', ') : '');
      await sleep(1500); await p.screenshot({ path: '.fotos/en.jpg', quality: 82 });
    }, { url: URL0 + '?lang=en' });
  },
};
await Promise.all(Object.entries(grupos).filter(([n]) => !solo || solo.split(',').includes(n)).map(([, f]) => f()));
console.log(`\n${bien} bien, ${mal.length} mal${mal.length ? ': ' + mal.join(' | ') : ''}`);
process.exit(mal.length ? 1 : 0);
