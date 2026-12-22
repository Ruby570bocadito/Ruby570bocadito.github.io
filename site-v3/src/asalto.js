// «Prueba a atacarme»: quien mira elige uno de los 13 ataques y ve, paso a paso, la orden que daría, la regla que salta en el
// gráfico y el aviso que las junta. También ordena las casillas: por pasos del ataque o por gravedad.
// Los textos salen de la tabla de ataques que ya está en la página: una sola copia.
import { calm } from './movimiento.js';

const $ = (q, r = document) => r.querySelector(q);
const CURVA = 'cubic-bezier(.2,.9,.25,1)';
const crea = (etiqueta, clase, texto = '') => { const e = document.createElement(etiqueta); e.className = clase; e.textContent = texto; return e; };
const centro = (e, marco) => { const b = e.getBoundingClientRect(), m = marco.getBoundingClientRect(); return [b.left + b.width / 2 - m.left, b.top + b.height / 2 - m.top]; };

/** @param leer lo que devuelve lectura()  @param alMover las casillas han cambiado de sitio */
export function asalto(leer, alMover) {
  const escena = $('.reglas .fija'), lado = $('.reglas-lado'), retos = $('#retos'), caja = $('#asalto'), grafico = $('#grafico'), uniones = $('#uniones'), voz = $('#aviso');
  const dice = caja.dataset, deN = new Map(leer.casillas.map((c) => [+c.dataset.n, c]));
  const ataques = new Map([...$('#tabla-ataques').tBodies[0].rows].map((f) => {
    const [nombre, hace, salta, aviso] = f.cells, alarmas = salta.querySelectorAll('li'), [gravedad, significa] = aviso.querySelectorAll('span');
    return [f.dataset.ataque, {
      nombre: nombre.textContent, visto: f.dataset.visto, cadena: aviso.querySelector('strong').textContent, gravedad: gravedad.textContent, significa: significa.textContent,
      pasos: [...hace.querySelectorAll('li')].map((li, k) => ({ casilla: deN.get(+li.dataset.r), frase: li.children[0].textContent, orden: li.children[1].textContent, alarma: alarmas[k].textContent })),
    }];
  }));
  let vez = 0, reloj = 0, actual = null; // vez: solo sigue contando el último ataque elegido
  const duerme = (ms) => new Promise((sigue) => { reloj = setTimeout(sigue, ms); });
  const sube = (e, delay = 0) => e.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay, easing: CURVA, fill: 'backwards' });

  /** El panel entero, escrito de una vez para que no cambie de alto; cada parte se enseña a su hora. */
  function monta(a) {
    const cabeza = crea('div', 'asalto-cabeza'), mandos = crea('p', 'asalto-mandos'), lista = crea('ol', 'asalto-pasos'), final = crea('div', 'asalto-final');
    const otra = crea('button', '', dice.otra), volver = crea('button', '', dice.volver);
    otra.type = volver.type = 'button';
    otra.addEventListener('click', () => ataca(actual));
    volver.addEventListener('click', () => cierra(true));
    mandos.append(otra, volver);
    cabeza.append(crea('h3', '', a.nombre), mandos);
    const partes = a.pasos.map((p) => {
      const li = crea('li', ''), luz = crea('span', 'asalto-luz'), frase = crea('p', 'asalto-frase', p.frase), orden = crea('code', '', p.orden), alarma = crea('p', 'asalto-alarma', `${dice.salta} ${p.alarma}.`);
      li.append(luz, frase, orden, alarma);
      lista.append(li);
      return { ...p, li, luz, code: orden, linea: alarma };
    });
    const uno = crea('p', ''), dos = crea('p', '', a.significa);
    uno.append(crea('strong', '', a.visto), ` ${dice.aviso} `, crea('strong', '', a.cadena), `, ${a.gravedad}.`);
    final.append(uno, ' ', dos);
    caja.replaceChildren(cabeza, lista, final);
    caja.setAttribute('aria-label', a.nombre);
    return { partes, final };
  }
  const limpia = () => {
    for (const c of leer.casillas) c.removeAttribute('data-saltada');
    uniones.replaceChildren();
    escena.querySelectorAll('.chispa').forEach((c) => c.remove());
  };

  /** La orden se escribe letra a letra. Lo que falta ya ocupa su sitio, invisible. */
  function teclea(code, yo) {
    const todo = code.textContent, falta = crea('span', 'por-escribir', todo), hecho = document.createTextNode('');
    code.replaceChildren(hecho, falta);
    const dura = Math.min(560, 160 + todo.length * 8);
    return new Promise((sigue) => {
      const t0 = performance.now();
      const paso = (t) => {
        if (yo !== vez) return;
        const n = Math.min(todo.length, Math.ceil(((t - t0) / dura) * todo.length));
        hecho.data = todo.slice(0, n); falta.textContent = todo.slice(n);
        if (n < todo.length) requestAnimationFrame(paso); else { code.textContent = todo; sigue(); }
      };
      requestAnimationFrame(paso);
    });
  }
  /** Salta una regla: su casilla late y un cuadrado rubí sale de ella hacia el panel. */
  async function salta({ casilla, luz, linea }, yo) {
    casilla.setAttribute('data-saltada', '');
    casilla.animate([{ scale: 1 }, { scale: 1.9, offset: 0.24 }, { scale: 1 }], { duration: 640, easing: CURVA });
    const b = casilla.getBoundingClientRect();
    if (b.top > 0 && b.bottom < innerHeight) {
      const [x, y] = centro(casilla, escena), [a, c] = centro(luz, escena), chispa = crea('i', 'chispa'), l = b.width, m = luz.offsetWidth / l;
      chispa.style.cssText = `width:${l}px;height:${l}px;left:${x - l / 2}px;top:${y - l / 2}px`;
      escena.append(chispa);
      const vuela = chispa.animate([
        { transform: 'none', easing: 'cubic-bezier(.3,0,.7,1)' },
        { transform: `translate(${(a - x) * 0.45}px, ${(c - y) * 0.45 - 46}px) rotate(120deg) scale(1.25)`, offset: 0.45, easing: 'cubic-bezier(.3,0,.5,1)' },
        { transform: `translate(${a - x}px, ${c - y}px) rotate(270deg) scale(${m})` },
      ], { duration: 460 });
      await vuela.finished.catch(() => {});
      chispa.remove();
      if (yo !== vez) return;
    }
    luz.setAttribute('data-encendida', '');
    luz.animate([{ scale: 1.7 }, { scale: 1 }], { duration: 420, easing: CURVA });
    linea.removeAttribute('data-espera');
    sube(linea);
  }
  /** Las casillas que han saltado, unidas en el orden del ataque. */
  function une(pasos, quieto) {
    const p = pasos.map((x) => centro(x.casilla, grafico));
    uniones.replaceChildren(...p.slice(1).map(([x, y], k) => {
      const [a, b] = p[k], i = document.createElement('i'), giro = `rotate(${Math.atan2(y - b, x - a)}rad)`;
      i.style.cssText = `left:${a}px;top:${b}px;width:${Math.hypot(x - a, y - b)}px;transform:${giro}`;
      if (!quieto) i.animate([{ transform: `${giro} scaleX(0)` }, { transform: `${giro} scaleX(1)` }], { duration: 380, delay: k * 200, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
      return i;
    }));
  }

  /** Representa un ataque de principio a fin. */
  async function ataca(id, { foco = true } = {}) {
    const a = ataques.get(id), yo = ++vez;
    clearTimeout(reloj);
    limpia();
    actual = id;
    leer.toma(true);
    const { partes, final } = monta(a);
    lado.setAttribute('data-atacando', '');
    grafico.setAttribute('data-asalto', '');
    caja.hidden = false;
    if (foco) caja.focus({ preventScroll: true });
    if (!escena.contains(caja) && foco) caja.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    if (calm()) {
      for (const p of partes) { p.casilla.setAttribute('data-saltada', ''); p.luz.setAttribute('data-encendida', ''); }
      une(partes, true);
    } else {
      for (const e of [...partes.flatMap((p) => [p.li, p.linea]), final]) e.setAttribute('data-espera', '');
      caja.animate([{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 100% 0, 0 0)' }, { clipPath: getComputedStyle(caja).clipPath }], { duration: 460, easing: CURVA });
      await duerme(330);
      for (const p of partes) {
        if (yo !== vez) return;
        p.li.removeAttribute('data-espera');
        sube(p.li);
        await teclea(p.code, yo);
        await duerme(110);
        if (yo !== vez) return;
        await salta(p, yo);
        await duerme(230);
      }
      if (yo !== vez) return;
      une(partes);
      await duerme(partes.length * 190);
      if (yo !== vez) return;
      final.removeAttribute('data-espera');
      final.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 520, easing: CURVA });
      [...final.children].forEach((e, k) => sube(e, 120 + k * 70));
    }
    voz.textContent = `${partes.map((p) => p.linea.textContent).join(' ')} ${final.textContent}`; // quien no ve la pantalla lo oye al acabar
  }
  function cierra(foco = false) {
    if (!actual) return;
    vez++; clearTimeout(reloj);
    limpia();
    lado.removeAttribute('data-atacando');
    grafico.removeAttribute('data-asalto');
    caja.hidden = true; caja.replaceChildren();
    voz.textContent = '';
    leer.toma(false);
    if (foco) { const b = $(`[data-ataque="${actual}"]`, retos); b.focus({ preventScroll: true }); if (!calm()) [...retos.children].forEach((e, k) => sube(e, k * 45)); }
    actual = null;
  }
  retos.addEventListener('click', (e) => { const b = e.target.closest('[data-ataque]'); if (b) ataca(b.dataset.ataque); });
  caja.addEventListener('keydown', (e) => { if (e.key === 'Escape') cierra(true); });
  leer.alTocar(() => cierra());

  /* ------------------------------------------------------------ por pasos o por gravedad ------------------------------------- */
  const orden = $('#orden'), rotulos = [...$('#gravedades').children];
  let porGravedad = false;
  /** Una franja con cinco montones de tres filas (o cuatro, si no caben): el ancho de cada uno es, justo, su número de reglas. */
  function coloca(animado) {
    const { casillas } = leer, antes = animado ? casillas.map((c) => getComputedStyle(c).translate) : null;
    for (const c of casillas) { for (const a of c.getAnimations()) a.cancel(); c.style.translate = ''; }
    if (porGravedad) {
      const g = grafico.getBoundingClientRect(), sitios = casillas.map((c) => c.getBoundingClientRect());
      const l = sitios[0].width, paso = l + (sitios[1].left - sitios[0].right), suelo = Math.max(...sitios.map((s) => s.top)) - g.top;
      const montones = leer.montones(true);
      let filas = 2, anchos, aire;
      do {
        filas++;
        anchos = montones.map((m, k) => Math.max(Math.ceil(m.length / filas) * paso, rotulos[k].offsetWidth));
        aire = (g.width - anchos.reduce((a, b) => a + b, 0)) / (montones.length - 1);
      } while (aire < 16 && filas < 6);
      let x = 0;
      montones.forEach((m, k) => {
        rotulos[k].style.left = `${x}px`;
        m.forEach((r, j) => { casillas[r].style.translate = `${x + Math.floor(j / filas) * paso - (sitios[r].left - g.left)}px ${suelo - (j % filas) * paso - (sitios[r].top - g.top)}px`; });
        x += anchos[k] + aire;
      });
    }
    if (animado) {
      const cola = leer.montones(true).flat(), dura = 760;
      cola.forEach((r, k) => { const c = casillas[r]; c.animate([{ translate: antes[r] === 'none' ? '0px 0px' : antes[r] }, { translate: c.style.translate || '0px 0px' }], { duration: dura, delay: k * 3, easing: 'cubic-bezier(.5,0,.1,1)', fill: 'backwards' }); });
      return dura + cola.length * 3 + 30;
    }
    return 0;
  }
  let asienta = 0;
  function ordena(modo) {
    if (porGravedad === (modo === 'gravedad')) return;
    porGravedad = modo === 'gravedad';
    for (const b of orden.children) b.setAttribute('aria-pressed', String(b.dataset.orden === modo));
    grafico.toggleAttribute('data-gravedad', porGravedad);
    uniones.replaceChildren();
    clearTimeout(asienta);
    asienta = setTimeout(rehace, coloca(!calm()));
  }
  const rehace = () => { alMover(); if (actual && uniones.childElementCount === 0 && caja.querySelector('.asalto-final:not([data-espera])')) une(ataques.get(actual).pasos, true); };
  orden.addEventListener('click', (e) => { const b = e.target.closest('[data-orden]'); if (b) ordena(b.dataset.orden); });

  // en pantallas estrechas el gráfico es una lista larga: el ataque se juega debajo, no encima
  const ancho = matchMedia('(min-width: 1180px)'), debajo = $('.reglas-ataque');
  const reparte = () => { (ancho.matches ? lado : debajo).append(retos, caja); if (!ancho.matches) ordena('pasos'); };
  ancho.addEventListener('change', reparte);
  reparte();
  let medida = '';
  new ResizeObserver(() => {
    const m = `${grafico.clientWidth}×${grafico.clientHeight}`;
    if (m === medida) return;
    medida = m;
    if (porGravedad) coloca(false);
    if (uniones.childElementCount) une(ataques.get(actual).pasos, true);
  }).observe(grafico);
  return { ataca, cierra, ordena };
}
