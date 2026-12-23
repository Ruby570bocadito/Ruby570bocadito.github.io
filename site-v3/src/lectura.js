// El gráfico de las 132 reglas y la etiqueta de la portada: los dos cuentan una regla con una frase que entiende cualquiera.
// Los textos salen de la tabla que ya está en la página: una sola copia.
import { calm } from './movimiento.js';
import { PASEO } from './datos/corona.js';

const $ = (q, r = document) => r.querySelector(q);

/** Cambia el contenido con un gesto corto: el texto nuevo sube a su sitio. */
function cambia(el, pone, quieto) {
  pone();
  if (quieto || calm()) return;
  for (const [k, p] of [...el.children].entries()) {
    if (p.classList.contains('oculto')) continue;
    p.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: k * 45, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'backwards' });
  }
}

export function lectura() {
  const caja = $('#lectura'), pasos = $('#pasos'), grafico = $('#grafico');
  const casillas = [...pasos.querySelectorAll('.casilla')];
  const reglas = [...$('#tabla-reglas').tBodies[0].rows].map((f) => {
    const [paso, frase, nombre, gravedad, tecnica] = [...f.cells].map((c) => c.textContent);
    return { paso, oficial: f.cells[0].dataset.oficial, frase, nombre, gravedad, tecnica, s: f.dataset.s };
  });
  casillas.forEach((c, r) => { c.dataset.s = reglas[r].s; }); // el tono de cada una cuando se ordenan por gravedad
  const indices = casillas.map((_, r) => r);
  const porPasos = [...pasos.children].map((p) => indices.filter((r) => p.contains(casillas[r])));
  const porGravedad = [...$('#gravedades').children].map((g) => indices.filter((r) => reglas[r].s === g.dataset.s));
  const montones = (graves = grafico.hasAttribute('data-gravedad')) => (graves ? porGravedad : porPasos);
  const d = caja.dataset;
  let actual = -1, manos = false, tomado = false, avisa = null; // tomado: el gráfico es de un ataque (asalto.js)
  const escribe = ([frase, regla, mitre], x) => {
    frase.textContent = `${d.salta} ${x.frase}.`;
    regla.textContent = `${d.regla} ${d.abre}${x.nombre}${d.cierra}, ${d.gravedad} ${x.gravedad}.`;
    mitre.textContent = x.tecnica ? `${x.oficial}. ${d.tecnica} ${x.tecnica} ${d.mitre}.` : `${d.sin}.`;
  };

  function elige(r, { foco = false, quieto = false } = {}) {
    if (r === actual) return;
    casillas[actual]?.removeAttribute('data-activa');
    if (casillas[actual]) casillas[actual].tabIndex = -1;
    actual = r;
    const c = casillas[r], x = reglas[r];
    c.setAttribute('data-activa', '');
    c.tabIndex = 0;
    if (foco) c.focus({ preventScroll: true });
    for (const p of pasos.children) p.toggleAttribute('data-activo', p.contains(c));
    cambia(caja, () => escribe(caja.children, x), quieto);
  }
  // en el móvil el panel va encima del gráfico: guarda el alto de la regla más larga, y así la página no se mueve al cambiar de una a otra
  const chico = matchMedia('(max-width: 1179px)');
  let medido = 0;
  function guarda() {
    if (medido === innerWidth) return;
    medido = innerWidth;
    if (!chico.matches) { caja.style.removeProperty('--alto'); return; }
    const pruebas = document.createElement('div');
    pruebas.setAttribute('aria-hidden', 'true');
    pruebas.style.cssText = `position:absolute;left:0;top:0;visibility:hidden;width:${caja.offsetWidth}px`;
    for (const x of reglas) {
      const c = caja.cloneNode(true);
      c.removeAttribute('id'); c.style.cssText = 'position:static;margin:0;--alto:0px';
      escribe(c.children, x);
      pruebas.append(c);
    }
    caja.after(pruebas);
    const alto = Math.max(...[...pruebas.children].map((c) => c.offsetHeight));
    pruebas.remove();
    caja.style.setProperty('--alto', `${alto}px`);
  }
  (document.fonts?.ready || Promise.resolve()).then(guarda);
  addEventListener('resize', guarda);
  const usa = () => { if (!manos) { manos = true; caja.setAttribute('aria-live', 'polite'); } if (tomado) avisa?.(); };

  // ratón y dedo: vale con caer cerca de una casilla
  const mas = (e) => {
    const directa = e.target.closest?.('.casilla');
    if (directa) return casillas.indexOf(directa);
    let mejor = -1, lejos = 34 ** 2;
    casillas.forEach((c, r) => {
      const b = c.getBoundingClientRect(), k = (b.left + b.width / 2 - e.clientX) ** 2 + (b.top + b.height / 2 - e.clientY) ** 2;
      if (k < lejos) { lejos = k; mejor = r; }
    });
    return mejor;
  };
  pasos.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || tomado) return; const r = mas(e); if (r >= 0) { usa(); elige(r); } });
  pasos.addEventListener('click', (e) => { const r = mas(e); if (r >= 0) { usa(); elige(r); } });
  pasos.addEventListener('focusin', (e) => { if (e.target.matches('.casilla:focus-visible')) { usa(); elige(casillas.indexOf(e.target)); } });
  // teclado: una sola parada de tabulador y flechas para recorrerlas
  pasos.addEventListener('keydown', (e) => {
    const c = e.target.closest('.casilla');
    if (!c) return;
    const m = montones(), fila = m.flat(), r = casillas.indexOf(c), k = fila.indexOf(r), suyo = m.findIndex((x) => x.includes(r)), ultima = fila.length - 1;
    const vecino = (dir) => m[suyo + dir]?.[0] ?? r;
    const a = { ArrowRight: fila[Math.min(ultima, k + 1)], ArrowLeft: fila[Math.max(0, k - 1)], ArrowDown: vecino(1), ArrowUp: vecino(-1), Home: fila[0], End: fila[ultima] }[e.key];
    if (a === undefined) return;
    e.preventDefault(); usa(); elige(a, { foco: true });
  });

  // mientras nadie lo toca, el gráfico enseña unas cuantas él solo
  const deN = new Map(casillas.map((c, r) => [+c.dataset.n, r]));
  let k = 0, reloj = 0;
  elige(deN.get(PASEO[0]), { quieto: true });
  new IntersectionObserver(([e]) => {
    clearInterval(reloj);
    if (e.isIntersecting && !manos && !calm()) reloj = setInterval(() => { if (manos) return clearInterval(reloj); if (!document.hidden) elige(deN.get(PASEO[++k % PASEO.length])); }, 4200);
  }, { threshold: 0.6 }).observe(pasos);
  return {
    casillas, reglas, montones,
    /** Un ataque se queda con el gráfico: no hay ninguna encendida hasta que lo devuelve. */
    toma(si) { manos = true; tomado = si; casillas[actual].toggleAttribute('data-activa', !si); },
    alTocar(fn) { avisa = fn; },
  };
}

/** La etiqueta que cuelga de la gema en la portada. Es un botón: también enciende otra cara. */
export function etiqueta(reglas) {
  const el = $('#etiqueta'), [si, regla] = el.children;
  const es = document.documentElement.lang === 'es';
  let gema = null;
  el.addEventListener('click', () => gema?.otra());
  return {
    lista(g) { gema = g; if (!g) return; el.hidden = false; if (!si.textContent) g.otra(); },
    /** Mientras la piedra se talla, la etiqueta cuenta las caras. */
    talla(n) {
      const t = (n < reglas.length ? el.dataset.van : el.dataset.son).replace('{n}', n);
      if (!si.textContent) el.hidden = false;
      if (si.textContent !== el.dataset.cara) si.textContent = el.dataset.cara;
      regla.textContent = t;
    },
    cuenta(r, quien) {
      const x = reglas[r];
      el.toggleAttribute('aria-live', false);
      if (quien === 'boton' || quien === 'toque') el.setAttribute('aria-live', 'polite');
      cambia(el, () => {
        si.textContent = es ? `Si ${x.frase},` : `If ${x.frase},`;
        regla.textContent = es ? `salta la regla «${x.nombre}».` : `the rule “${x.nombre}” fires.`;
      }, el.hidden);
    },
  };
}
