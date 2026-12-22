// Cabecera, idioma, botones de copiar y las pantallas de las herramientas.
import { calm, onCalm } from './movimiento.js';

const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];

/** La cabecera se aparta al bajar y vuelve al subir. En el móvil, el menú ocupa la pantalla. */
export function cabecera() {
  const cab = $('#cabecera'), boton = $('.boton-menu'), menu = $('#menu');
  let antes = scrollY, acumulado = 0;
  const mira = () => {
    const y = Math.max(0, scrollY), d = y - antes;
    antes = y;
    acumulado = Math.sign(d) === Math.sign(acumulado) ? acumulado + d : d;
    cab.toggleAttribute('data-fondo', y > 24);
    if (y < 90 || acumulado < -36) cab.removeAttribute('data-fuera');
    else if (acumulado > 24 && !cab.contains(document.activeElement)) cab.setAttribute('data-fuera', '');
  };
  addEventListener('scroll', mira, { passive: true });
  mira();
  cab.addEventListener('focusin', () => cab.removeAttribute('data-fuera'));

  const abre = (si) => {
    cab.toggleAttribute('data-abierto', si);
    document.documentElement.classList.toggle('con-menu', si);
    boton.setAttribute('aria-expanded', String(si));
    boton.textContent = si ? boton.dataset.cierra : boton.dataset.abre;
  };
  boton.addEventListener('click', () => abre(boton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abre(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && cab.hasAttribute('data-abierto')) { abre(false); boton.focus(); } });
  matchMedia('(min-width: 1180px)').addEventListener('change', () => abre(false));
}

/** El otro idioma se abre por donde se iba leyendo: se apunta la sección y a qué altura, y public/idioma.js vuelve ahí. */
export function idioma() {
  $('[data-idioma]').addEventListener('click', (e) => {
    try {
      localStorage.setItem('idioma', e.currentTarget.dataset.idioma);
      const linea = innerHeight * 0.4, cajas = $$('main section').map((s) => s.getBoundingClientRect());
      const n = Math.max(0, cajas.filter((b) => b.top <= linea).length - 1);
      sessionStorage.setItem('sitio', JSON.stringify([n, (linea - cajas[n].top) / cajas[n].height]));
    } catch { if (location.hash) e.currentTarget.hash = location.hash; /* sin almacenamiento, al menos la misma sección */ }
  });
}

/** Copiar el email o el resumen para RR. HH. Si el navegador no deja, se selecciona el texto. */
export function copias() {
  const aviso = $('#aviso');
  for (const b of $$('[data-copia]')) {
    const antes = b.textContent;
    let vuelve = 0;
    b.addEventListener('click', async () => {
      const texto = b.dataset.copia === 'correo' ? $('.correo a').textContent.trim() : $('#resumen').content.textContent.trim();
      let bien = true;
      try { await navigator.clipboard.writeText(texto); } catch {
        const a = Object.assign(document.createElement('textarea'), { value: texto });
        a.style.cssText = 'position:fixed;opacity:0';
        document.body.append(a); a.select();
        bien = document.execCommand('copy');
        a.remove(); b.focus();
      }
      if (!bien) return;
      b.textContent = aviso.textContent = b.dataset.hecho;
      b.setAttribute('data-hecho-ya', '');
      clearTimeout(vuelve);
      vuelve = setTimeout(() => { b.textContent = antes; aviso.textContent = ''; b.removeAttribute('data-hecho-ya'); }, 2200);
    });
  }
}

/** Las pantallas: cada herramienta tiene su vídeo y dos capturas. En grande, una ventana fija cambia con el texto; en el móvil, cada
 *  artículo lleva las suyas. Solo se mueve el vídeo que se está viendo, y se puede parar. */
export function pantallas() {
  const ventana = $('.ventana'), mandos = $('.mandos'), textos = $$('.herramienta'), pausa = $('.pausa');
  const todas = $$('.pantalla'), videos = todas.filter((p) => p.tagName === 'VIDEO'), vistas = $$('.vistas');
  const ancho = matchMedia('(min-width: 1180px)');
  const ve = new Map(textos.map((t) => [t.dataset.herramienta, t.dataset.herramienta])); // qué enseña cada una: su vídeo o una captura
  const cerca = new Set();
  let parado = calm(), activa = '', luego = 0;

  const debe = (v) => !parado && !document.hidden && v.hasAttribute('data-activa') && cerca.has(ancho.matches ? 'ventana' : v.dataset.de);
  function marcha() { // el que entra arranca ya; el que se tapa, para cuando ya no se ve
    for (const v of videos) if (debe(v)) v.play().catch(() => {});
    clearTimeout(luego);
    luego = setTimeout(() => { for (const v of videos) if (!debe(v)) v.pause(); }, parado ? 0 : 700);
  }
  function enseña(marco, nueva) { // marco: las pantallas que comparten sitio
    for (const p of marco) {
      p.toggleAttribute('data-sale', p !== nueva && p.hasAttribute('data-activa'));
      p.toggleAttribute('data-activa', p === nueva);
      p.inert = p !== nueva;
    }
    pausa.classList.toggle('sin-uso', ancho.matches && nueva.tagName !== 'VIDEO');
    marcha();
  }
  const suya = (id) => todas.find((p) => p.dataset.de === id && p.dataset.pantalla === ve.get(id));
  function elige(id) {
    if (id === activa) return;
    activa = id;
    for (const t of textos) t.toggleAttribute('data-activa', t.dataset.herramienta === id);
    for (const v of vistas) v.hidden = v.dataset.de !== id;
    enseña(todas, suya(id));
  }
  function reparte() { // cada pantalla va a la ventana o a su artículo
    for (const t of textos) {
      const id = t.dataset.herramienta, casa = $('.herramienta-foto', t);
      for (const p of todas) if (p.dataset.de === id) (ancho.matches ? ventana : casa).append(p);
      (ancho.matches ? mandos : casa).append(vistas.find((v) => v.dataset.de === id));
    }
    activa = '';
    if (ancho.matches) { elige(textos[0].dataset.herramienta); return; }
    for (const v of vistas) v.hidden = false;
    for (const t of textos) enseña(todas.filter((p) => p.dataset.de === t.dataset.herramienta), suya(t.dataset.herramienta));
  }
  for (const v of vistas) v.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ver]');
    if (!b) return;
    const id = v.dataset.de;
    ve.set(id, b.dataset.ver);
    for (const x of v.children) x.setAttribute('aria-pressed', String(x === b));
    enseña(ancho.matches ? todas : todas.filter((p) => p.dataset.de === id), suya(id));
  });
  const centro = new IntersectionObserver((l) => { for (const e of l) if (e.isIntersecting && ancho.matches) elige(e.target.dataset.herramienta); }, { rootMargin: '-45% 0px -45% 0px' });
  const vista = new IntersectionObserver((l) => {
    for (const e of l) cerca[e.isIntersecting ? 'add' : 'delete'](e.target === ventana ? 'ventana' : e.target.dataset.herramienta);
    marcha();
  }, { rootMargin: '0px 0px -12% 0px' });
  vista.observe(ventana);
  for (const t of textos) { centro.observe(t); vista.observe(t); }
  const rotulo = () => { pausa.textContent = parado ? pausa.dataset.reanudar : pausa.dataset.pausar; };
  pausa.addEventListener('click', () => { parado = !parado; rotulo(); marcha(); });
  onCalm(() => { parado = calm(); rotulo(); marcha(); });
  document.addEventListener('visibilitychange', marcha);
  ancho.addEventListener('change', reparte);
  rotulo();
  reparte();
}
