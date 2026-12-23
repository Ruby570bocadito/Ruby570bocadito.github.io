// La página en 30 segundos: baja sola por lo importante, con una frase en cada parada. Para quien lee veinte currículos seguidos.
// Cualquier gesto la detiene donde esté. Con #30s en la dirección empieza sola, para poder mandar el enlace.
import { calm } from './movimiento.js';

const $ = (q, r = document) => r.querySelector(q);
const arriba = (e) => e.getBoundingClientRect().top + scrollY;

export function recorrido(ataque) {
  const caja = $('#recorrido'), texto = $('.recorrido-texto', caja), barra = $('.recorrido-barra span', caja), para = $('.recorrido-para', caja), boton = $('[data-recorrido]');
  const paradas = [...$('template', caja).content.children].map((p) => ({ en: p.dataset.en, s: +p.dataset.s, dice: p.textContent }));
  const total = paradas.reduce((a, p) => a + p.s, 0);
  const ancho = matchMedia('(min-width: 1180px)');
  let vez = 0, relojes = [], avance = null;
  const tras = (ms, fn) => relojes.push(setTimeout(fn, ms));

  /** Hasta dónde se baja en cada parada y qué pasa al llegar. */
  const sitio = {
    inicio: () => 0,
    piedra: () => { const s = $('#piedra'); return ancho.matches ? arriba(s) + s.offsetHeight - innerHeight * 1.1 : arriba(s) + s.offsetHeight - innerHeight; },
    reglas: () => { const s = $('.reglas'); return ancho.matches ? arriba(s) + s.offsetHeight - innerHeight * 1.04 : arriba($('.retos')) - 32; }, // el ataque se abre en el sitio de la lista
    herramientas: () => arriba($('.banco')) - innerHeight * (ancho.matches ? 0.06 : 0),
    laboratorio: () => (ancho.matches ? arriba($('.lab-mapa')) - innerHeight * 0.05 : arriba($('.hueco-lab')) - innerHeight * 0.32), // en el móvil, con la piedra entera a la vista
    hackatones: () => arriba($('.mazo')) - innerHeight * (ancho.matches ? 0.08 : 0.2),
    contacto: () => Math.min(document.documentElement.scrollHeight - innerHeight, arriba($('#contacto h2')) - innerHeight * 0.07), // con el título a la vista
  };
  const alLlegar = {
    reglas: async (yo) => {
      await ataque.ataca('7a2e', { foco: false });
      // en el móvil el ataque no cabe entero encima de la barra: cuando se unen las tres alarmas, sube lo justo para leer el aviso
      const sobra = $('.asalto-final')?.getBoundingClientRect().bottom - caja.getBoundingClientRect().top + 16;
      if (yo === vez && !ancho.matches && sobra > 0) baja(scrollY + sobra, 650, yo);
    },
    herramientas: (yo) => { const f = document.querySelectorAll('.herramienta')[ancho.matches ? 3 : 1]; if (!calm()) baja(ancho.matches ? arriba(f) - innerHeight * 0.3 : arriba(f) - 20, 2500, yo); },
    // en grande se abre el otro premiado; en el móvil se baja hasta la lista, con los diplomas de Ghostrun y el premio de Tinta a la vez
    hackatones: (yo) => { if (ancho.matches) tras(700, () => $('#lam-tinta').click()); else tras(700, () => baja(arriba($('#lam-tinta')) - innerHeight * 0.42, 1200, yo)); },
    // en el móvil el título y la piedra no caben a la vez: después de leerlo, baja hasta que la piedra se monta, con el email todavía arriba
    contacto: (yo) => { if (!ancho.matches && !calm()) tras(1000, () => baja(arriba($('.correo')) - 24, 1300, yo)); },
  };

  function baja(hasta, ms, yo) {
    const desde = scrollY, y = Math.max(0, Math.min(hasta, document.documentElement.scrollHeight - innerHeight));
    if (calm()) { scrollTo({ top: y, behavior: 'instant' }); return Promise.resolve(); }
    return new Promise((llega) => {
      const t0 = performance.now();
      const paso = (t) => {
        if (yo !== vez) return;
        const u = Math.min(1, Math.max(0, (t - t0) / ms)), k = u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2;
        scrollTo({ top: desde + (y - desde) * k, behavior: 'instant' });
        if (u < 1) requestAnimationFrame(paso); else llega();
      };
      requestAnimationFrame(paso);
    });
  }

  function empieza() {
    const yo = ++vez;
    relojes.forEach(clearTimeout); relojes = [];
    caja.hidden = false;
    document.documentElement.classList.add('en-recorrido');
    para.focus({ preventScroll: true });
    avance?.cancel();
    avance = barra.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: total * 1000, fill: 'forwards' });
    if (!calm()) caja.animate([{ transform: 'translateY(calc(100% + 60px))' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.16,.92,.24,1)' });
    let t = 0;
    paradas.forEach((p, k) => {
      tras(t * 1000, async () => {
        if (yo !== vez) return;
        texto.textContent = p.dice;
        caja.toggleAttribute('data-claro', p.en === 'laboratorio' || p.en === 'contacto'); // sobre la noche, en blanco
        if (!calm()) texto.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.2,.9,.25,1)' });
        const hasta = sitio[p.en](), lejos = Math.abs(hasta - scrollY) / innerHeight;
        await baja(hasta, k ? Math.min(1500, 700 + lejos * 260) : Math.min(700, lejos * 200), yo);
        if (yo === vez) alLlegar[p.en]?.(yo);
      });
      t += p.s;
    });
    tras(t * 1000, () => acaba());
  }
  /** @param foco adónde va el foco: a la sección en la que se ha quedado */
  function acaba() {
    if (caja.hidden) return;
    vez++;
    relojes.forEach(clearTimeout); relojes = [];
    const tenia = caja.contains(document.activeElement);
    document.documentElement.classList.remove('en-recorrido');
    const cierra = () => { caja.hidden = true; avance?.cancel(); };
    if (tenia) { // el foco se queda en el título de lo que se está viendo
      const h = [...document.querySelectorAll('h1, h2')].reduce((a, b) => (Math.abs(b.getBoundingClientRect().top - innerHeight * 0.25) < Math.abs(a.getBoundingClientRect().top - innerHeight * 0.25) ? b : a));
      h.tabIndex = -1; h.focus({ preventScroll: true });
    }
    if (calm()) cierra(); else caja.animate([{ transform: 'none' }, { transform: 'translateY(calc(100% + 60px))' }], { duration: 380, easing: 'cubic-bezier(.6,0,.9,.4)' }).finished.then(cierra, () => {});
  }
  boton.addEventListener('click', empieza);
  para.addEventListener('click', acaba);
  // quien toca, manda
  const gesto = (e) => { if (!caja.hidden && !caja.contains(e.target)) acaba(); };
  addEventListener('wheel', () => { if (!caja.hidden) acaba(); }, { passive: true });
  addEventListener('touchmove', gesto, { passive: true });
  addEventListener('pointerdown', gesto);
  addEventListener('keydown', (e) => { if (!caja.hidden && ['Escape', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) acaba(); });
  return {
    /** La piedra ya está: si el enlace pide el recorrido, empieza. */
    lista() { if (location.hash === '#30s') setTimeout(empieza, 500); },
    empieza, acaba,
  };
}
