// El camino: seis momentos de la misma piedra, del cristal en bruto al zafiro. Al llegar a la pantalla, cada una pasa de lo que
// era la anterior a lo que es ella.
import { FILAS, giro } from './motor.js';
import { tallado } from './tallado.js';
import { clamp, lerp, spring } from '../movimiento.js';

// cuánto está tallada y qué parte es ya azul
const ETAPAS = { bruto: [0, 0], tallando: [0.2, 0], rubi: [1, 0], mitad: [1, 0.5], casi: [1, 0.84], zafiro: [1, 1] };

export function camino(m, seccion) {
  const { N, cs, estado } = m;
  // el azul avanza de un lado a otro de la piedra: el lugar de cada cara en esa cola
  const cola = new Float32Array(N);
  [...cs].sort((a, b) => a.c[0] - b.c[0]).forEach((c, k) => { cola[c.i] = (k + 0.5) / N; });
  const piedras = [...seccion.querySelectorAll('[data-hito]')].filter((e) => ETAPAS[e.dataset.hito]).slice(0, FILAS - 2).map((el, k, l) => {
    const es = ETAPAS[el.dataset.hito], era = k ? ETAPAS[l[k - 1].dataset.hito] : es;
    const p = { el, k, fila: k + 2, es, era, obra: tallado(m), va: 0, vista: false, turno: 0, gira: { x: 0, v: 0 }, crece: { x: 0, v: 0 }, hecho: -1 };
    el.closest('li').addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') p.gira.v = 3.4; });
    return p;
  });
  function pon(p, q) {
    if (q === p.hecho) return;
    p.hecho = q;
    const corte = lerp(p.era[0], p.es[0], q), azul = lerp(p.era[1], p.es[1], q);
    p.obra.corta(corte, -Math.PI / 2, false);
    for (let i = 0; i < N; i++) { const o = (p.fila * N + i) * 4; estado[o] = cola[i] < azul ? 1 : 0; estado[o + 1] = 0; estado[o + 2] = 0; }
  }
  return {
    /** Prepara las que se ven y devuelve su lista para el motor. */
    paso(dt, t, { W, H, vh, dpr, quieto, y }) {
      const lista = [];
      let espera = 0;
      for (const p of piedras) {
        const b = p.el.getBoundingClientRect();
        const seVe = b.bottom > -80 && b.top < vh + 80;
        if (!p.vista && b.top < vh * 0.86 && b.bottom > 0) p.vista = true;
        if (p.vista) p.turno += dt; else if (!quieto) espera++;
        const ya = quieto ? 1 : clamp((p.turno - 0.25 - (p.k - espera) * 0.14) / 1.25);
        pon(p, ya >= 1 ? 1 : Math.round(ya * 90) / 90);
        if (quieto) p.crece.x = 1; else if (p.vista) spring(p.crece, 1, 60, 12, dt);
        p.gira.x += p.gira.v * dt; p.gira.v *= Math.exp(-dt * 1.5);
        if (!seVe) continue;
        const piel = p.obra.q < 1, r = (b.width / 2) * lerp(0.62, piel ? lerp(0.78, 0.94, p.obra.q) : 0.98, clamp(p.crece.x, 0, 1.15));
        const vuelta = quieto ? (p.k === 1 ? 3.67 : 0.7 + p.k * 1.07) : t * 0.2 + p.k * 1.07 + p.gira.x + y * 0.0008; // quieta, la segunda enseña a la vez lo tallado y lo que falta
        const G = giro(vuelta, -0.74, 0.14);
        lista.push({ giro: G, x: (b.left + b.width / 2) * dpr, y: (H - b.top - b.height / 2) * dpr, r: r * dpr, fila: p.fila, hoja: p.k + 1, talla: p.obra.talla, piel, tinte: 0, claro: clamp((p.obra.q - 0.45) / 0.55) });
      }
      return lista;
    },
  };
}
