// El laboratorio: la piedra hace de prisma. Por un lado entra la actividad de los equipos, la red y el correo (cuadrados blancos);
// casi toda se queda ahí. De vez en cuando una cara se vuelve rubí y sale una alarma hacia los tres sitios donde se ve.
import { rng, lerp } from '../movimiento.js';

const BLANCO = [1, 1, 1], RUBI = [0.878, 0.067, 0.373];

export function laboratorio(seccion, { alEntrar, alSaltar }) {
  const fuentes = [...seccion.querySelectorAll('[data-fuente]')], salidas = [...seccion.querySelectorAll('[data-salida]')];
  const listas = [fuentes[0].parentNode, salidas[0].parentNode];
  const azar = rng(132);
  const granos = Array.from({ length: 34 }, (_, i) => ({ de: i % 3, u: azar(), lado: azar() * 2 - 1, v: 0.13 + azar() * 0.1, l: 0.7 + azar() * 0.6 }));
  const avisos = [];
  let entradas = [], bocas = [], vertical = false, contados = 0, espera = -1;
  /** Dónde empiezan y acaban los haces, desde lo alto de la sección (así no cambian al bajar). */
  function mide() {
    const y0 = seccion.getBoundingClientRect().top;
    vertical = matchMedia('(max-width: 1179px)').matches;
    if (vertical) {
      const [a, b] = listas.map((l) => l.getBoundingClientRect());
      entradas = [{ x: a.left + a.width / 2, y: a.bottom - y0 + 14 }];
      bocas = [{ x: b.left + b.width / 2, y: listas[1].previousElementSibling.getBoundingClientRect().top - y0 - 16 }];
    } else {
      const punto = (li, lado) => { const b = li.getBoundingClientRect(), s = li.firstElementChild.getBoundingClientRect(); return { x: lado > 0 ? b.right + 8 : b.left - 50, y: s.top + s.height / 2 - y0 }; };
      entradas = fuentes.map((li) => punto(li, 1));
      bocas = salidas.map((li) => punto(li, -1));
    }
  }
  const llega = (li) => { li.animate([{ transform: 'none' }, { transform: 'scale(1.9)', offset: 0.25 }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1)', pseudoElement: '::before' }); };
  return {
    mide,
    paso(dt) {
      for (const g of granos) {
        g.u += g.v * dt * (0.55 + g.u); // cada vez más deprisa: el haz se estrecha
        if (g.u < 1) continue;
        g.u = 0; g.lado = azar() * 2 - 1; g.v = 0.13 + azar() * 0.1;
        alEntrar?.();
        if (++contados % 16 === 0) { alSaltar?.(); espera = 0.42; }
      }
      if (espera > 0 && (espera -= dt) <= 0) for (let k = 0; k < bocas.length; k++) avisos.push({ a: k, u: 0 });
      for (let k = avisos.length - 1; k >= 0; k--) {
        const v = avisos[k];
        v.u += dt * (vertical ? 1.1 : 0.72);
        if (v.u >= 1) { avisos.splice(k, 1); for (const li of vertical ? salidas : [salidas[v.a]]) llega(li); }
      }
    },
    /** @param l lote de piezas  @param s dónde está la piedra { x, y, r }  @param y0 lo alto de la sección en la ventana */
    pinta(l, s, y0, escala = 1) {
      const dentro = vertical ? { x: s.x, y: s.y - s.r * 0.5 } : { x: s.x - s.r * 0.6, y: s.y + s.r * 0.04 };
      const fuera = vertical ? { x: s.x, y: s.y + s.r * 0.5 } : { x: s.x + s.r * 0.6, y: s.y + s.r * 0.04 };
      const ancho = vertical ? 46 : 15 * escala, punta = vertical ? 14 : 5 * escala;
      for (const e of entradas) l.haz(e.x, e.y + y0, ancho, dentro.x, dentro.y, punta, BLANCO, 0.13);
      if (!vertical) for (const b of bocas) l.haz(fuera.x, fuera.y, punta, b.x, b.y + y0, ancho, RUBI, 0.34); // en vertical taparía el pie de la piedra
      const enHaz = (a, b, wa, wb, u, lado) => { const L = Math.hypot(b.x - a.x, b.y - a.y) || 1, w = lerp(wa, wb, u) * lado; return [lerp(a.x, b.x, u) - ((b.y - a.y) / L) * w, lerp(a.y, b.y, u) + ((b.x - a.x) / L) * w]; };
      for (const g of granos) {
        const e = entradas[g.de % entradas.length];
        const [x, y] = enHaz({ x: e.x, y: e.y + y0 }, dentro, ancho - 5, punta - 2, g.u, g.lado);
        l.cuadro(x, y, 8.5 * g.l * lerp(1, 0.7, g.u) * escala, BLANCO, Math.min(1, g.u * 12));
      }
      for (const v of avisos) { const b = bocas[v.a]; const u = v.u * v.u * (3 - 2 * v.u); l.cuadro(lerp(fuera.x, b.x, u), lerp(fuera.y, b.y + y0, u), 17 * escala, RUBI); }
    },
  };
}
