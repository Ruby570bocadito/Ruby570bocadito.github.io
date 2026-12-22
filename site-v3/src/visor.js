// Las imágenes en grande, sin salir de la página: capturas de las herramientas, diplomas y certificados.
// La miniatura crece hasta llenar la pantalla. Flechas, gestos y Escape; al cerrar, se vuelve a la miniatura de la que salió.
// Una captura entera no se lee en un móvil: allí se abre ya de cerca y se recorre con el dedo.
import { calm } from './movimiento.js';

const CURVA = 'cubic-bezier(.2,.9,.25,1)';

export function visor() {
  const d = document.getElementById('visor'), marco = d.querySelector('.visor-marco'), img = marco.querySelector('img'), pie = d.querySelector('.visor-pie');
  const pasos = d.querySelectorAll('[data-paso]'), lupa = d.querySelector('[data-acerca]');
  let grupo = [], k = 0, cerca = false;
  const foto = (i) => grupo[i].querySelector('img');
  const mide = (e) => e.getBoundingClientRect();

  /** De cerca, la imagen va a su tamaño real; en el móvil, además, llena la pantalla de arriba abajo.
   *  @param punto el de la pantalla que se ha tocado: se queda debajo del dedo */
  function acerca(si, punto) {
    const w = +img.getAttribute('width'), h = +img.getAttribute('height'), W = marco.clientWidth, H = marco.clientHeight;
    const cabe = Math.min(W / w, H / h, 1), real = innerWidth < 700 ? Math.max(W / w, H / h, 0.8) : 1;
    lupa.hidden = real < cabe * 1.15; // si apenas crece, no hace falta lupa
    cerca = si && !lupa.hidden;
    const a = mide(img);
    d.toggleAttribute('data-cerca', cerca);
    img.style.width = `${Math.round(w * (cerca ? real : cabe))}px`; // con su medida puesta, el hueco no salta mientras baja
    lupa.textContent = cerca ? lupa.dataset.aleja : lupa.dataset.acerca;
    const m = mide(marco), [x, y] = punto || [a.left + a.width / 2, a.top + a.height / 2];
    if (cerca) marco.scrollTo(((x - a.left) / a.width) * w * real - (x - m.left), ((y - a.top) / a.height) * h * real - (y - m.top));
    return a;
  }
  /** Lo mismo, pero viendo cómo crece o encoge. */
  function cambia(punto) {
    const a = acerca(!cerca, punto), b = mide(img);
    if (!calm()) img.animate([{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 420, easing: CURVA });
  }
  function pon(i, deCerca = cerca) {
    k = (i + grupo.length) % grupo.length;
    const f = foto(k);
    img.src = grupo[k].href;
    for (const n of ['width', 'height']) img.setAttribute(n, f.getAttribute(n));
    img.alt = pie.textContent = f.alt;
    acerca(false); acerca(deCerca);
    marco.scrollTo(0, 0);
    if (grupo.length > 1) for (const n of [1, -1]) new Image().src = grupo[(k + n + grupo.length) % grupo.length].href; // las de al lado, para que la flecha no espere
    return img.decode().catch(() => {});
  }
  /** Cambia con la miniatura y la imagen grande como si fueran la misma. */
  function pasa(de, a, fn) {
    if (!document.startViewTransition || calm()) { fn(); return; }
    de.style.viewTransitionName = 'foto';
    let hasta;
    const t = document.startViewTransition(async () => { de.style.viewTransitionName = ''; await fn(); hasta = a(); hasta.style.viewTransitionName = 'foto'; });
    t.finished.finally(() => { hasta.style.viewTransitionName = ''; });
  }
  const grande = () => (cerca ? marco : img); // de cerca, lo que se ve es el marco: la imagen sobresale
  function abre(a) {
    grupo = [...document.querySelectorAll(`a[data-visor="${a.dataset.visor}"]`)];
    for (const b of pasos) b.hidden = grupo.length < 2;
    pasa(a.firstElementChild, grande, () => { d.showModal(); return pon(grupo.indexOf(a), innerWidth < 700 && a.matches('.pantalla')); });
  }
  function cierra() {
    if (!d.open) return;
    const a = grupo[k], b = mide(a), seVe = b.bottom > 0 && b.top < innerHeight && b.width > 0;
    const fin = () => { d.close(); a.focus({ preventScroll: true }); };
    if (seVe) pasa(grande(), () => a.firstElementChild, fin); else fin();
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[data-visor]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // quien quiere otra pestaña, la tiene
    e.preventDefault(); abre(a);
  });
  d.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.paso) pon(k + +b.dataset.paso);
    else if (b === lupa) cambia();
    else if (e.target === img) { if (!lupa.hidden) cambia([e.clientX, e.clientY]); }
    else if (b || e.target === d || e.target === marco) cierra(); // también al tocar fuera de la imagen
  });
  d.addEventListener('cancel', (e) => { e.preventDefault(); cierra(); });
  d.addEventListener('keydown', (e) => {
    const n = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (!n) return;
    if (cerca) { e.preventDefault(); marco.scrollBy({ left: n[0] * 160, top: n[1] * 160, behavior: calm() ? 'auto' : 'smooth' }); }
    else if (n[0] && grupo.length > 1) { e.preventDefault(); pon(k + n[0]); }
  });
  addEventListener('resize', () => { if (d.open) { const si = cerca; acerca(false); acerca(si); } });
  let x0 = null; // con la imagen entera, pasar el dedo cambia de imagen; de cerca, la recorre
  d.addEventListener('touchstart', (e) => { x0 = !cerca && e.touches.length === 1 && (visualViewport?.scale ?? 1) < 1.05 ? e.touches[0].clientX : null; }, { passive: true });
  d.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 48 && grupo.length > 1) pon(k - Math.sign(dx)); });
}
