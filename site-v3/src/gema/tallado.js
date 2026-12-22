// De cristal en bruto a 132 caras. Una cara empieza a existir cuando su plano roza el cristal y crece según se hunde hasta
// su sitio: basta con mover distancias, la forma sale sola (ver TALLER en luz.js).
import { enGrupos } from './talla.js';

// Por filas, de la cintura a la mesa: cuándo empieza cada una y cuánto tarda en dar la vuelta (de 0 a 1 del tallado).
const FILAS = [[0.02, 0.2], [0.24, 0.16], [0.41, 0.15], [0.56, 0.14], [0.76, 0]];
const DURA = [0.1, 0.09, 0.09, 0.09, 0.2];
const cede = (v) => 1 - (1 - v) ** 3;

/** @param m el motor. `corta(q, frente)` deja en `talla` la piedra en ese momento (0 en bruto, 1 acabada) y devuelve cuántas caras
 *  hay ya; `frente` es la vuelta que mira a quien está delante: por ahí empieza cada fila. `nuevas` son las que acaban de nacer. */
export function tallado(m) {
  const { ps, N, bruto } = m;
  const d = new Float32Array(N), va = new Float32Array(N), nuevas = [];
  const talla = enGrupos(d);
  const obra = {
    talla, nuevas, va, q: 0, caras: 0,
    get enBruto() { return obra.q < 1; },
    corta(q, frente = 0, seguido = true) {
      obra.q = q; nuevas.length = 0; obra.caras = 0;
      for (let i = 0; i < N; i++) {
        const p = ps[i], polo = p.capa === 'mesa' || p.capa === 'culata', f = polo ? 4 : p.fila;
        const giro = polo ? 0 : Math.abs(((((p.f - frente) / Math.PI + 1) % 2) + 2) % 2 - 1); // 0 delante, 1 detrás
        const v = q >= 1 ? 1 : Math.min(1, Math.max(0, (q - FILAS[f][0] - giro * FILAS[f][1]) / DURA[f]));
        const antes = va[i];
        va[i] = seguido ? Math.max(antes, v) : v;
        if (va[i] > 0) { obra.caras++; if (antes <= 0) nuevas.push(i); }
        d[i] = bruto.roce[i] + 0.004 + (p.d - bruto.roce[i] - 0.004) * cede(va[i]);
      }
      enGrupos(d, talla);
      return obra.caras;
    },
  };
  return obra;
}
