import { planos, caras } from '../src/gema/talla.js';
for (const arriba of [[42,38,33,26.5],[43,39.5,35.5,30],[44,40,35,28],[42,38.5,34.5,29],[45,41,36.5,31]]) {
  const cs = caras(planos({ arriba, abajo: [58, 51, 45.5, 41], culata: 0.055 }));
  const mesa = cs[0];
  const r = Math.max(...mesa.poly.map((p) => Math.hypot(p[0], p[1])));
  const a = (f) => cs.find((c) => c.capa === 'arriba' && c.fila === f).area.toFixed(3);
  console.log(arriba.join('/'), 'alto', mesa.d.toFixed(3), 'mesa r', r.toFixed(3), 'áreas', a(0), a(1), a(2), a(3), 'caras', cs.filter((c) => c.area > 1e-3).length);
}
