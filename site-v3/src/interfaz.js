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
  // el enlace de la sección que se está leyendo queda marcado
  const enlaces = $$('a', menu), partes = new Map(enlaces.map((a) => [document.querySelector(a.hash).closest('section'), a]));
  const lee = new IntersectionObserver((l) => {
    for (const e of l) if (e.isIntersecting) for (const a of enlaces) { if (a === partes.get(e.target)) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
  }, { rootMargin: '-42% 0px -57% 0px' });
  for (const s of [$('#inicio'), $('#piedra'), ...partes.keys()]) lee.observe(s);
}

/** En el móvil, la barra del navegador toma el color de lo que tiene debajo: papel, zafiro o noche. */
export function barra() {
  const meta = $('meta[name="theme-color"]');
  if (!meta || !matchMedia('(pointer: coarse)').matches) return;
  let espera = 0, ahora = '';
  const mira = () => {
    espera = 0;
    for (const e of document.elementsFromPoint(innerWidth / 2, 1)) {
      const color = getComputedStyle(e).backgroundColor;
      if (!color.startsWith('rgb(')) continue; // transparente o a medias: manda lo de detrás
      if (color !== ahora) meta.content = ahora = color;
      return;
    }
  };
  const luego = () => { espera ||= setTimeout(mira, 130); };
  addEventListener('scroll', luego, { passive: true });
  $('#cabecera').addEventListener('transitionend', luego); // al abrir o cerrar el menú, y al irse o volver la cabecera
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
  const todas = $$('.pantalla'), videos = todas.filter((p) => p.firstElementChild.tagName === 'VIDEO'), vistas = $$('.vistas');
  const ancho = matchMedia('(min-width: 1180px)');
  const ve = new Map(textos.map((t) => [t.dataset.herramienta, t.dataset.herramienta])); // qué enseña cada una: su vídeo o una captura
  const cerca = new Set();
  let parado = calm(), activa = '', luego = 0;

  const debe = (p) => !parado && !document.hidden && p.hasAttribute('data-activa') && cerca.has(ancho.matches ? 'ventana' : p.dataset.de);
  function marcha() { // el que entra arranca ya; el que se tapa, para cuando ya no se ve
    for (const p of videos) if (debe(p)) p.firstElementChild.play().catch(() => {});
    clearTimeout(luego);
    luego = setTimeout(() => { for (const p of videos) if (!debe(p) && p.firstElementChild !== document.fullscreenElement) p.firstElementChild.pause(); }, parado ? 0 : 700);
  }
  function enseña(marco, nueva) { // marco: las pantallas que comparten sitio
    for (const p of marco) {
      p.toggleAttribute('data-sale', p !== nueva && p.hasAttribute('data-activa'));
      p.toggleAttribute('data-activa', p === nueva);
      p.inert = p !== nueva;
    }
    pausa.classList.toggle('sin-uso', ancho.matches && !videos.includes(nueva));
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
      if (!ancho.matches) casa.append($('.amplia', casa));
      (ancho.matches ? mandos : casa).append(vistas.find((v) => v.dataset.de === id));
    }
    cerca.clear();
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
  const vista = new IntersectionObserver(([e]) => { cerca[e.isIntersecting ? 'add' : 'delete']('ventana'); marcha(); }, { rootMargin: '0px 0px -12% 0px' });
  vista.observe(ventana);
  for (const t of textos) centro.observe(t);

  // en el móvil las herramientas son un mazo: cada carta tapa a la anterior. Solo cuenta la pantalla que de verdad se ve
  let pide = 0;
  const destapadas = () => {
    pide = 0;
    if (ancho.matches) return;
    const cajas = textos.map((t) => $('.herramienta-foto', t).getBoundingClientRect()), arribas = textos.map((t) => t.getBoundingClientRect().top);
    const antes = [...cerca].join();
    textos.forEach((t, i) => {
      const seVe = Math.min(innerHeight, cajas[i].bottom, arribas[i + 1] ?? Infinity) - Math.max(0, cajas[i].top);
      cerca[seVe > innerHeight * 0.14 ? 'add' : 'delete'](t.dataset.herramienta);
    });
    if ([...cerca].join() !== antes) marcha();
  };
  addEventListener('scroll', () => { pide ||= requestAnimationFrame(destapadas); }, { passive: true });
  const altos = new ResizeObserver((l) => { for (const { target } of l) target.style.setProperty('--alto', `${target.offsetHeight}px`); destapadas(); });
  for (const t of textos) altos.observe(t);
  // quien va con el teclado y vuelve a una carta tapada: las de encima se apartan. Para saber cuánto hay que subir
  // se mira dónde caería la siguiente si ninguna carta se quedara pegada
  const suelta = (t) => {
    for (const x of textos) x.style.position = 'static';
    const y = t.getBoundingClientRect().top;
    for (const x of textos) x.style.position = '';
    return y;
  };
  textos.forEach((t, i) => t.addEventListener('focusin', (e) => {
    if (ancho.matches || !e.target.matches(':focus-visible')) return;
    const sigue = textos[i + 1] ? suelta(textos[i + 1]) : Infinity;
    if (sigue < e.target.getBoundingClientRect().bottom + 40) scrollBy({ top: sigue - innerHeight, behavior: 'instant' });
    const { top } = e.target.getBoundingClientRect();
    if (top < 90) scrollBy({ top: top - 120, behavior: 'instant' });
  }));

  /** En grande: una captura se abre en el visor; un vídeo, a pantalla completa y tumbado si el móvil deja. */
  function amplia(p) {
    if (!videos.includes(p)) { p.click(); return; }
    const v = p.firstElementChild;
    v.play().catch(() => {});
    if (v.requestFullscreen) v.requestFullscreen().then(() => screen.orientation?.lock?.('landscape')).catch(() => {});
    else v.webkitEnterFullscreen?.();
  }
  for (const t of textos) t.addEventListener('click', (e) => {
    if (ancho.matches) return;
    if (e.target.closest('.amplia')) amplia($('.pantalla[data-activa]', t));
    else if (e.target.matches('video')) amplia(e.target.parentNode);
  });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) marcha(); });
  const rotulo = () => { pausa.textContent = parado ? pausa.dataset.reanudar : pausa.dataset.pausar; };
  pausa.addEventListener('click', () => { parado = !parado; rotulo(); marcha(); });
  onCalm(() => { parado = calm(); rotulo(); marcha(); });
  document.addEventListener('visibilitychange', marcha);
  ancho.addEventListener('change', reparte);
  rotulo();
  reparte();
}
