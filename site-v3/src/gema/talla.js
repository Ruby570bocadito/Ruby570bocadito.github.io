// La talla: una piedra convexa con exactamente una cara por regla.
// Cada cara es un plano { n, d } y la piedra es el conjunto de puntos con n·x <= d. La mesa mira a +z.
//
// 132 = 66 arriba + 66 abajo. Arriba: la mesa, 26 triángulos pegados a la cintura y tres filas de 13 cometas; abajo,
// lo mismo con la culata. Es una talla portuguesa: cada fila pasa por el vértice donde se tocan las dos anteriores,
// así que las aristas se encuentran en puntos y no hay caras sueltas.

const RAD = Math.PI / 180;
const G = 13; // simetría

/** Ángulos de cada fila respecto a la cintura, de la cintura hacia fuera. */
export const TALLA = {
  arriba: [42, 38, 33, 26.5],
  abajo: [58, 51, 45.5, 41],
  culata: 0.055,
};

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// Corte de dos rectas en un plano meridiano: sin(a)·cos(δ)·r + cos(a)·z = d
function cruce(a, da, ea, b, db, eb) {
  const A = Math.sin(a) * Math.cos(ea), B = Math.cos(a);
  const C = Math.sin(b) * Math.cos(eb), D = Math.cos(b);
  const k = A * D - B * C;
  return [(da * D - B * db) / k, (A * db - da * C) / k];
}

function media(angulos, signo, capa) {
  const [u, ...filas] = angulos.map((x) => x * RAD);
  const paso = (2 * Math.PI) / G;
  const out = [];
  const pon = (a, d, m, giro, fila) => {
    for (let j = 0; j < m; j++) {
      const f = giro + (j * 2 * Math.PI) / m;
      out.push({ n: [Math.sin(a) * Math.cos(f), Math.sin(a) * Math.sin(f), signo * Math.cos(a)], d, f, fila, capa });
    }
  };
  const du = Math.sin(u);
  pon(u, du, 2 * G, paso / 4, 0);
  // la primera fila nace en los vértices de la cintura; la siguiente, donde se tocan las dos anteriores
  let ant = { a: u, d: du, e: paso / 4 };
  let punto = [1 / Math.cos(paso / 4), 0];
  let z = 0;
  let radio = 0;
  filas.forEach((a, i) => {
    const d = Math.sin(a) * punto[0] + Math.cos(a) * punto[1];
    pon(a, d, G, i % 2 ? paso / 2 : 0, i + 1);
    punto = cruce(ant.a, ant.d, ant.e, a, d, paso / 2);
    ant = { a, d, e: 0 };
    [radio, z] = punto;
  });
  return { out, z, radio, ultima: ant };
}

export function planos(t = TALLA) {
  const up = media(t.arriba, 1, 'arriba');
  const dn = media(t.abajo, -1, 'abajo');
  // la culata: un corte pequeño donde las 13 caras de abajo ya casi se juntan
  const { a, d } = dn.ultima;
  const zc = (d - Math.sin(a) * t.culata) / Math.cos(a);
  return [
    { n: [0, 0, 1], d: up.z, f: 0, fila: 4, capa: 'mesa' },
    ...up.out.reverse(),
    ...dn.out,
    { n: [0, 0, -1], d: zc, f: 0, fila: 4, capa: 'culata' },
  ].map((p, i) => ({ ...p, i }));
}

/** El polígono de cada cara: un cuadrado enorme en su plano, recortado por todos los demás. */
export function caras(ps = planos()) {
  return ps.map((p, i) => {
    const u = norm(cross(Math.abs(p.n[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], p.n));
    const v = cross(p.n, u);
    const o = p.n.map((x) => x * p.d);
    let poly = [[-4, -4], [4, -4], [4, 4], [-4, 4]].map(([a, b]) => o.map((x, k) => x + u[k] * a + v[k] * b));
    for (let j = 0; j < ps.length && poly.length; j++) {
      if (j === i) continue;
      const q = ps[j];
      const s = poly.map((x) => dot(q.n, x) - q.d);
      const next = [];
      for (let a = 0; a < poly.length; a++) {
        const b = (a + 1) % poly.length;
        const da = s[a] <= 1e-7;
        const db = s[b] <= 1e-7;
        if (da) next.push(poly[a]);
        if (da !== db) {
          const w = s[a] / (s[a] - s[b]);
          next.push(poly[a].map((x, k) => x + (poly[b][k] - x) * w));
        }
      }
      poly = next;
    }
    poly = poly.filter((x, a) => { const y = poly[(a + 1) % poly.length]; return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) > 1e-4; });
    let area = 0;
    let c = [0, 0, 0];
    for (let a = 1; a + 1 < poly.length; a++) {
      const e = poly[a].map((x, k) => x - poly[0][k]);
      const g = poly[a + 1].map((x, k) => x - poly[0][k]);
      const w = Math.hypot(...cross(e, g)) / 2;
      area += w;
      c = c.map((x, k) => x + (w * (poly[0][k] + poly[a][k] + poly[a + 1][k])) / 3);
    }
    return { ...p, poly, area, c: area ? c.map((x) => x / area) : o, u, v };
  });
}

/** La talla resumida para la gráfica. Las 130 caras en corona solo usan 52 direcciones (acimutes): 13 con cuatro caras,
 *  13 con dos y 26 con dos. Con eso un rayo prueba 52 grupos en vez de 132 planos sueltos. */
export function resumen(ps = planos()) {
  const fila = (capa, n) => ps.find((p) => p.capa === capa && p.fila === n);
  const sc = (l) => ({
    S: l.map((p) => Math.hypot(p.n[0], p.n[1])),
    C: l.map((p) => p.n[2]),
    D: l.map((p) => p.d),
  });
  const paso = (2 * Math.PI) / G;
  const dirs = (n, giro) => Array.from({ length: n }, (_, j) => { const f = giro + (j * 2 * Math.PI) / n; return [Math.cos(f), Math.sin(f)]; }).flat();
  return {
    g0: { ...sc([fila('arriba', 1), fila('arriba', 3), fila('abajo', 1), fila('abajo', 3)]), E: dirs(G, 0) },
    g1: { ...sc([fila('arriba', 2), fila('abajo', 2)]), E: dirs(G, paso / 2) },
    g2: { ...sc([fila('arriba', 0), fila('abajo', 0)]), E: dirs(2 * G, paso / 4) },
    mesa: ps.find((p) => p.capa === 'mesa').d,
    culata: ps.find((p) => p.capa === 'culata').d,
  };
}

/** La malla: cada cara es un abanico desde su centro. El borde lleva puntos en los mismos ángulos que un cuadrado, para
 *  que una cara pueda convertirse en una casilla sin saltos.
 *  Por vértice: posición (3), normal (3), cara (1), centro (1 en el centro, 0 en el borde), distancia al borde (1),
 *  sitio en la casilla (2, de -1 a 1). */
export function malla(cs = caras()) {
  const out = [];
  const esquinas = [1, 3, 5, 7].map((k) => (k * Math.PI) / 4);
  for (const c of cs) {
    const pts2 = c.poly.map((p) => { const q = p.map((x, k) => x - c.c[k]); return [dot(q, c.u), dot(q, c.v)]; });
    const ang = (q) => { const a = Math.atan2(q[1], q[0]); return a < 0 ? a + 2 * Math.PI : a; };
    const angs = [...pts2.map(ang), ...esquinas].sort((a, b) => a - b).filter((a, i, l) => !i || a - l[i - 1] > 1e-3);
    // corte del rayo de ángulo a con el polígono
    const borde = (a) => {
      const dx = Math.cos(a), dy = Math.sin(a);
      let t = Infinity;
      for (let i = 0; i < pts2.length; i++) {
        const [x1, y1] = pts2[i], [x2, y2] = pts2[(i + 1) % pts2.length];
        const ex = x2 - x1, ey = y2 - y1;
        const det = dx * -ey + dy * ex;
        if (Math.abs(det) < 1e-12) continue;
        const r = (x1 * -ey + y1 * ex) / det;
        const s = (dx * y1 - dy * x1) / det;
        if (r > 0 && s >= -1e-6 && s <= 1 + 1e-6) t = Math.min(t, r);
      }
      return [dx * t, dy * t];
    };
    const b = angs.map((a) => {
      const q = borde(a);
      const k = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      return { p: c.c.map((x, i) => x + c.u[i] * q[0] + c.v[i] * q[1]), q, s: [Math.cos(a) * k, Math.sin(a) * k] };
    });
    for (let i = 0; i < b.length; i++) {
      const A = b[i], B = b[(i + 1) % b.length];
      const h = Math.abs(A.q[0] * B.q[1] - A.q[1] * B.q[0]) / Math.hypot(B.q[0] - A.q[0], B.q[1] - A.q[1]);
      out.push(...c.c, ...c.n, c.i, 1, h, 0, 0, ...A.p, ...c.n, c.i, 0, h, ...A.s, ...B.p, ...c.n, c.i, 0, h, ...B.s);
    }
  }
  return { datos: new Float32Array(out), paso: 11, n: out.length / 11 };
}

/* ------------------------------------------------------------------ la piedra en bruto ------------------------------------ */

/** El cristal del que sale la piedra: un prisma de seis lados, como crece el corindón, con las esquinas rotas.
 *  Cada plano: [vuelta en grados, altura en grados (0 de lado, 90 arriba), cuánto sobra por fuera de la piedra acabada]. */
const BRUTO = [
  [8, 3, 0.075], [69, -4, 0.10], [126, 2, 0.06], [188, -2, 0.095], [247, 4, 0.07], [309, -3, 0.11],
  [25, 84, 0.24], [200, -85, 0.17],
  [38, 43, 0.12], [160, 51, 0.10], [282, 38, 0.13], [98, -49, 0.10], [221, -41, 0.12], [340, -53, 0.09],
];

/** Los planos del cristal en bruto y, para cada cara, a qué distancia lo roza por primera vez: ahí empieza a existir. */
export function enBruto(cs = caras()) {
  const puntos = cs.flatMap((c) => c.poly);
  const bs = BRUTO.map(([f, e, margen]) => {
    const [a, b] = [f * RAD, e * RAD];
    const n = [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)];
    return { n, d: Math.max(...puntos.map((p) => dot(n, p))) + margen };
  });
  const vertices = [];
  for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) for (let k = j + 1; k < bs.length; k++) {
    const [p, q, r] = [bs[i], bs[j], bs[k]], qr = cross(q.n, r.n), det = dot(p.n, qr);
    if (Math.abs(det) < 1e-5) continue;
    const rp = cross(r.n, p.n), pq = cross(p.n, q.n);
    const v = [0, 1, 2].map((x) => (p.d * qr[x] + q.d * rp[x] + r.d * pq[x]) / det);
    if (bs.every((b) => dot(b.n, v) <= b.d + 1e-6)) vertices.push(v);
  }
  return { planos: bs, vertices, roce: Float32Array.from(cs, (c) => Math.max(...vertices.map((v) => dot(c.n, v)))) };
}

/** Las distancias de las caras, puestas como las espera la gráfica (ver TALLER en luz.js). `d` va por número de cara. */
export function enGrupos(d, out = { Q0: new Float32Array(52), Q1: new Float32Array(26), Q2: new Float32Array(52), MC: new Float32Array(2) }) {
  for (let j = 0; j < G; j++) {
    out.Q0.set([d[39 - j], d[13 - j], d[92 + j], d[118 + j]], j * 4);
    out.Q1.set([d[26 - j], d[105 + j]], j * 2);
  }
  for (let j = 0; j < 2 * G; j++) out.Q2.set([d[65 - j], d[66 + j]], j * 2);
  out.MC.set([d[0], d[131]]);
  return out;
}
