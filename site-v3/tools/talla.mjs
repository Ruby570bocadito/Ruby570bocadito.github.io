// Dibuja la talla por arriba, por abajo y de lado, y comprueba que hay una cara por regla.
import { writeFileSync } from 'node:fs';
import { planos, caras, TALLA } from '../src/gema/talla.js';
const vars = [TALLA, { arriba: [44, 36, 26, 14], abajo: [66, 55, 47, 41], culata: 0.055 }, { arriba: [40, 35, 29, 21], abajo: [58, 51, 45.5, 41], culata: 0.06 }];
let svg = '';
vars.forEach((t, k) => {
  const cs = caras(planos(t));
  const by = {};
  for (const c of cs) (by[c.capa + ' ' + c.fila] ??= []).push(c);
  const zs = cs.flatMap((c) => c.poly.map((p) => p[2]));
  console.log('TALLA', k, 'planos', cs.length, 'con superficie', cs.filter((c) => c.area > 1e-3).length, 'z', Math.min(...zs).toFixed(3), Math.max(...zs).toFixed(3));
  console.log(Object.entries(by).map(([n, l]) => `${n}: ${l.length}×${l[0].area.toFixed(3)} (${[...new Set(l.map((c) => c.poly.length))].join('/')} lados)`).join(' · '));
  const view = (sel, pr, ox, oy) => cs.filter(sel).map((c) => `<polygon points="${c.poly.map((p) => { const [x, y] = pr(p); return `${(ox + x * 190).toFixed(1)},${(oy + y * 190).toFixed(1)}`; }).join(' ')}"/>`).join('');
  const oy = 215 + k * 420;
  svg += view((c) => c.n[2] > 0.001, (p) => [p[0], -p[1]], 220, oy) + view((c) => c.n[2] < -0.001, (p) => [p[0], p[1]], 640, oy) + view((c) => c.n[1] < 0, (p) => [p[0], -p[2]], 1060, oy - 50);
});
writeFileSync('proto/talla.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="1270" style="background:#fff"><g fill="none" stroke="#111" stroke-width="1.2">${svg}</g></svg>`);
