// Un lote de formas planas (cuadrados y haces) en píxeles de la página. El motor lo dibuja de una vez.
export function lote(tope = 1200) {
  const datos = new Float32Array(tope * 36);
  let n = 0, W = 1, H = 1;
  const vertice = (x, y, [r, g, b], a) => { const o = n++ * 6; datos[o] = (x / W) * 2 - 1; datos[o + 1] = 1 - (y / H) * 2; datos[o + 2] = r; datos[o + 3] = g; datos[o + 4] = b; datos[o + 5] = a; };
  const cuatro = (p, c, a, a2 = a) => { if (n + 6 > tope * 6) return; for (const k of [0, 1, 2, 0, 2, 3]) vertice(p[k][0], p[k][1], c, k === 1 || k === 2 ? a2 : a); };
  return {
    datos,
    get n() { return n; },
    empieza(w, h) { n = 0; W = w; H = h; },
    /** Un cuadrado de lado `l` con centro en (x, y), girado `ang`. */
    cuadro(x, y, l, color, a = 1, ang = 0) {
      const c = (Math.cos(ang) * l) / 2, s = (Math.sin(ang) * l) / 2;
      cuatro([[x - c + s, y - s - c], [x + c + s, y + s - c], [x + c - s, y + s + c], [x - c - s, y - s + c]], color, a);
    },
    /** Un haz de A a B: medio ancho en cada punta. */
    haz(xa, ya, wa, xb, yb, wb, color, a) {
      const l = Math.hypot(xb - xa, yb - ya) || 1, nx = -(yb - ya) / l, ny = (xb - xa) / l;
      cuatro([[xa + nx * wa, ya + ny * wa], [xb + nx * wb, yb + ny * wb], [xb - nx * wb, yb - ny * wb], [xa - nx * wa, ya - ny * wa]], color, a);
    },
  };
}
