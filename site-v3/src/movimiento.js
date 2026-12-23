// Movimiento: un solo reloj, muelles, bucles que solo corren en pantalla y entradas. Sin dependencias: vale igual en
// React, en Vite o en una página suelta. Todas las piezas de esta carpeta se apoyan aquí.
//
//   import { every, spring, frames, rises, calm } from './movimiento.js';
//   const s = { x: 0, v: 0 };
//   frames(el, (dt) => { spring(s, meta, 90, 15, dt); el.style.transform = `translateX(${s.x}px)`; });
//
// Origen: los laboratorios Abismo (reloj y muelles) y La caja de cebos (descanso y despertar), diciembre de 2026.

const quiet = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
/** ¿La persona ha pedido menos movimiento? Se pregunta cada vez: puede cambiar con la página abierta. */
export const calm = () => !!quiet?.matches;
/** Avisa cuando cambia; devuelve la función que deja de escuchar. */
export function onCalm(fn) {
  quiet?.addEventListener('change', fn);
  return () => quiet?.removeEventListener('change', fn);
}

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;

/** Azar con semilla: el mismo dibujo en cada visita y en cada captura. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ el reloj ---------------------------------------------- */

const jobs = new Set();
let raf = 0;
let last = 0;
function tick(now) {
  raf = jobs.size ? requestAnimationFrame(tick) : 0;
  const dt = clamp((now - last) / 1000 || 0.016, 0, 0.05); // una pestaña que vuelve no da un salto
  last = now;
  for (const job of jobs) job(now / 1000, dt);
}
/** Llama a job(segundos, delta) en cada fotograma hasta que se llama a la función que devuelve. */
export function every(job) {
  jobs.add(job);
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return () => jobs.delete(job);
}

/** Bucle que solo trabaja con `el` cerca de la pantalla y la pestaña delante: fn(delta, segundos).
 *  Si fn devuelve false, descansa hasta wake(). `fps` pone un tope (30 en los lienzos). `leave` corre al salir de la
 *  pantalla: ahí se termina lo que estaba a medias, para que nadie vuelva y lo encuentre congelado. */
export function frames(el, fn, { fps = 0, margin = '80px', leave } = {}) {
  let near = false;
  let awake = true;
  let off = null;
  let acc = 0;
  const stop = () => { off?.(); off = null; };
  const step = (t, dt) => {
    if (fps) {
      acc += dt;
      if (acc < 1 / fps - 0.002) return;
      dt = Math.min(0.05, acc);
      acc = 0;
    }
    if (fn(dt, t) === false) { awake = false; stop(); }
  };
  const go = () => { if (!off && near && awake && !document.hidden) { acc = 0; off = every(step); } };
  const io = new IntersectionObserver(([e]) => {
    const was = near;
    near = e.isIntersecting;
    if (near) go();
    else { stop(); if (was) leave?.(); }
  }, { rootMargin: margin });
  io.observe(el);
  const tab = () => (document.hidden ? stop() : go());
  document.addEventListener('visibilitychange', tab);
  return {
    get near() { return near; },
    wake() { awake = true; go(); },
    stop() { stop(); io.disconnect(); document.removeEventListener('visibilitychange', tab); },
  };
}

/* ------------------------------------------------------------------ muelles ----------------------------------------------- */

/** Un muelle con freno hacia `to`: k es la fuerza y c el freno. Cambia y devuelve s = { x, v }.
 *  Se pasa un poco y vuelve si c < 2·√k; con c ≈ 2·√k llega sin rebote. */
export function spring(s, to, k, c, dt) {
  const n = Math.max(1, Math.ceil(dt * 120)); // pasos cortos: un muelle duro no explota con 20 fps
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
  return s;
}

/** El mismo muelle como curva de CSS: { easing: 'linear(…)', ms }. Para botones y entradas sin JavaScript en marcha.
 *  Se calcula una vez y se copia al CSS: node -e "import('./movimiento.js').then(m => console.log(m.cssSpring(300, 17)))" */
export function cssSpring(k, c, points = 34) {
  const w0 = Math.sqrt(k);
  const z = c / (2 * w0);
  if (z >= 1) throw new Error('cssSpring: solo muelles que rebotan (c < 2·√k)');
  const wd = w0 * Math.sqrt(1 - z * z);
  const at = (t) => 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
  let end = 0;
  for (let t = 0; t < 4; t += 0.002) if (Math.abs(1 - at(t)) > 0.004) end = t;
  const list = Array.from({ length: points + 1 }, (_, i) => +at((end * i) / points).toFixed(3));
  list[points] = 1;
  return { easing: `linear(${list.join(', ')})`, ms: Math.round(end * 1000) };
}

/* ------------------------------------------------------------------ entradas ---------------------------------------------- */

/** Cada parte con data-rise sube y aparece una vez al llegar a la pantalla (el estilo, en ilustrado.css; --i la escalona).
 *  Una parte solo se esconde cuando falta menos de una pantalla para verla: lo que está más abajo, o a lo que se llega
 *  de un salto, está siempre puesto; y sin JavaScript o con movimiento reducido no se esconde nada. (Para una captura de
 *  la página entera, recórrela antes o pide movimiento reducido.) */
export function rises(root = document, { alEntrar } = {}) {
  if (calm()) return () => {};
  const parts = [...root.querySelectorAll('[data-rise]:not([data-in])')];
  const near = new IntersectionObserver((list) => {
    for (const e of list) {
      const below = e.boundingClientRect.top > innerHeight * 0.94;
      e.target.toggleAttribute('data-wait', e.isIntersecting && below);
    }
  }, { rootMargin: '0px 0px 85% 0px' });
  const view = new IntersectionObserver((list) => {
    for (const { target, isIntersecting } of list) {
      if (!isIntersecting) continue;
      near.unobserve(target);
      view.unobserve(target);
      if (target.hasAttribute('data-wait')) alEntrar?.(target);
      target.setAttribute('data-in', '');
      target.removeAttribute('data-wait');
    }
  }, { rootMargin: '0px 0px -7% 0px', threshold: 0.01 });
  for (const p of parts) { near.observe(p); view.observe(p); }
  return () => { near.disconnect(); view.disconnect(); };
}
