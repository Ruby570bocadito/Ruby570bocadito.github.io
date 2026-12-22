// El motor de la piedra: compila, pinta el estudio una vez y dibuja las caras y la luz que tiran sobre el papel.
import { VERT, ESTUDIO, CARAS_V, CARAS_F, TALLER, PIEZAS_V, PIEZAS_F, PULIDO, FOTONES, FOTON, SOMBRA_V, SOMBRA_F, NIEBLA, PAPEL } from './luz.js';
import { planos, caras, malla, resumen, enBruto } from './talla.js';

const ATRIBUTOS = { p: 0, aPos: 0, aNor: 1, aCara: 2, aCen: 3, aH: 4, aSitio: 5, aXY: 0, aTinte: 1 };
/** Filas del estado: 0 y 1 son la piedra que acompaña a la página; de la 2 en adelante, las del camino. */
export const FILAS = 8;

function programa(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const h = gl.createShader(t);
    gl.shaderSource(h, s);
    gl.compileShader(h);
    gl.attachShader(p, h);
  }
  for (const [k, i] of Object.entries(ATRIBUTOS)) gl.bindAttribLocation(p, i, k);
  gl.linkProgram(p);
  return p;
}
function uniformes(gl, p) {
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) + '\n' + gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('\n'));
  }
  const u = {};
  for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
    const { name } = gl.getActiveUniform(p, i);
    u[name.replace('[0]', '')] = gl.getUniformLocation(p, name);
  }
  return u;
}

export const PARAMETROS = {
  fov: 0.42, exp: 1.7, disp: 0.03, arista: 0.035, piel: 0.09,
  rubi: [0.10, 2.6, 1.5], zafiro: [2.5, 1.05, 0.12], brasaR: [0.10, 0, 0.012], brasaZ: [0, 0.012, 0.10],
  fichaR: [0.878, 0.067, 0.373], fichaZ: [0.059, 0.322, 0.729],
  luz: [-0.62, -0.72, -0.9], fondo: 1.15, campo: 3.2, sombra: 0.20, brillo: 1.15, halo: 1.5,
};

/** Prepara la piedra sin parar la página: la tarjeta compila a su ritmo y se espera sin bloquear. `null` si no hay WebGL2. */
export async function motor(canvas, { claro = 0, fotones = 90000, suave = true } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: suave, depth: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const media = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
  const ps = planos();
  const cs = caras(ps);
  const N = ps.length;
  const par = { ...PARAMETROS };
  const fuentes = {
    estudio: [VERT, ESTUDIO], caras: [CARAS_V, CARAS_F], taller: [VERT, TALLER], piezas: [PIEZAS_V, PIEZAS_F], pulido: [VERT, PULIDO], fotones: [FOTONES, FOTON], sombra: [SOMBRA_V, SOMBRA_F], niebla: [VERT, NIEBLA], papel: [VERT, PAPEL],
  };
  const prog = {};
  for (const [k, [v, f]] of Object.entries(fuentes)) prog[k] = programa(gl, v, f); // todas a la vez: compilan en paralelo
  const paralelo = gl.getExtension('KHR_parallel_shader_compile');
  if (paralelo) {
    gl.flush();
    const listo = () => Object.values(prog).every((p) => gl.getProgramParameter(p, paralelo.COMPLETION_STATUS_KHR));
    while (!listo()) { if (gl.isContextLost()) return null; await new Promise((r) => setTimeout(r, 24)); }
  }
  if (gl.isContextLost()) return null;
  const U = {};
  for (const k of Object.keys(prog)) U[k] = uniformes(gl, prog[k]);

  const vao = (datos, trozos, paso) => {
    const a = gl.createVertexArray();
    gl.bindVertexArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW);
    let o = 0;
    for (const [i, n] of trozos) {
      if (i >= 0) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, paso * 4, o * 4); }
      o += n;
    }
    return a;
  };
  const vCuadro = vao(new Float32Array([-1, -1, 3, -1, -1, 3]), [[0, 2]], 2);
  const M = malla(cs);
  const vCaras = vao(M.datos, [[0, 3], [1, 3], [2, 1], [3, 1], [4, 1], [5, 2]], M.paso);

  // fotones: puntos repartidos por igual sobre toda la superficie de la piedra
  const total = cs.reduce((a, c) => a + c.area, 0);
  const fot = [];
  for (const c of cs) {
    const n = Math.round((fotones * c.area) / total);
    // sucesión de baja discrepancia sobre el abanico de triángulos: reparte sin grumos
    const tri = [];
    let ac = 0;
    for (let k = 1; k + 1 < c.poly.length; k++) {
      const [a, b, d] = [c.poly[0], c.poly[k], c.poly[k + 1]];
      const e = b.map((x, i) => x - a[i]), g = d.map((x, i) => x - a[i]);
      ac += Math.hypot(e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]) / 2;
      tri.push([ac, a, e, g]);
    }
    for (let i = 0; i < n; i++) {
      const w = ((i + 0.5) / n) * ac;
      const [, a, e, g] = tri.find((t) => t[0] >= w) || tri[tri.length - 1];
      let r = (i * 0.7548776662466927) % 1, s = (i * 0.5698402909980532) % 1;
      if (r + s > 1) { r = 1 - r; s = 1 - s; }
      fot.push(a[0] + e[0] * r + g[0] * s, a[1] + e[1] * r + g[1] * s, a[2] + e[2] * r + g[2] * s, ...c.n, c.i);
    }
  }
  const nFot = fot.length / 7;
  // barajados: con solo los primeros n se sigue cubriendo la piedra entera, y así se puede gastar menos en un equipo modesto
  const baraja = new Float32Array(fot.length);
  const salto = 48271;
  for (let i = 0, j = 0; i < nFot; i++, j = (j + salto) % nFot) for (let k = 0; k < 7; k++) baraja[i * 7 + k] = fot[j * 7 + k];
  const vFot = vao(baraja, [[0, 3], [1, 3], [2, 1]], 7);
  let nUso = nFot;
  const PUNTO = 8.5;
  // cada fotón lleva su parte de superficie; si se lanzan menos, cada uno mancha más: la misma luz, sin puntitos
  const reparte = (n) => { const punto = PUNTO * Math.sqrt(90000 / n); return { n, punto, fuerza: (total / n) * 1150 * (7 / punto) ** 2 }; };

  // piezas planas: se escriben enteras en cada fotograma
  const bPiezas = gl.createBuffer(), vPiezas = gl.createVertexArray();
  gl.bindVertexArray(vPiezas);
  gl.bindBuffer(gl.ARRAY_BUFFER, bPiezas);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 8);

  // el estudio: un cubo de luz
  const cubo = gl.createTexture();
  const L = 512;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_CUBE_MAP, cubo);
  gl.texStorage2D(gl.TEXTURE_CUBE_MAP, 1, media ? gl.RG16F : gl.RGBA8, L, L);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const entero = () => gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; // si la tarjeta no admite pintar aquí, mejor la foto
  const fb = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.viewport(0, 0, L, L);
  gl.useProgram(prog.estudio);
  gl.uniform1f(U.estudio.uClaro, claro);
  gl.bindVertexArray(vCuadro);
  for (let f = 0; f < 6; f++) {
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + f, cubo, 0);
    if (!f && !entero()) return null;
    gl.uniform1i(U.estudio.uFace, f);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // el estado de cada cara
  const estado = new Float32Array(N * 4 * FILAS);
  const tEstado = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, tEstado);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, N, FILAS);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

  // el papel: donde cae la luz de una piedra, nítida y otra vez muy difusa y en pequeño. Cada piedra tiene su hoja
  const hojas = [];
  function hoja(k) {
    if (hojas[k]) return hojas[k];
    const h = k ? { C: 384, CN: 64, baja: 1, parte: 0.3 } : { C: 768, CN: 128, baja: 0, parte: 1 };
    for (const [nombre, lado, niveles, unidad] of [['luz', h.C, 6, gl.TEXTURE2], ['niebla', h.CN, 1, gl.TEXTURE3]]) {
      const t = h[nombre] = gl.createTexture();
      gl.activeTexture(unidad);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, niveles, media ? gl.RGBA16F : gl.RGBA8, lado, lado);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, niveles > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fb = h['fb' + nombre] = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      if (!entero()) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); return null; }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return (hojas[k] = h);
  }
  if (!hoja(0)) return null;

  // la piedra aparte, para las calidades que se pulen después
  const calidad = { muestras: 4, rebotes: 6, escala: 1, filtro: false };
  const tGema = [null, 0, 0];
  const fbg = gl.createFramebuffer(); // donde queda la piedra lista para pulir
  const fbm = gl.createFramebuffer(), rColor = gl.createRenderbuffer(), rFondo = gl.createRenderbuffer(); // donde se dibuja, con los contornos suavizados
  const finos = Math.min(4, gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA8, gl.SAMPLES)[0] || 0);
  const aparte = () => {
    const [W, H] = [canvas.width, canvas.height];
    if (tGema[1] === W && tGema[2] === H) { gl.bindFramebuffer(gl.FRAMEBUFFER, fbm); return; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbg);
    gl.deleteTexture(tGema[0]);
    tGema.splice(0, 3, gl.createTexture(), W, H);
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, tGema[0]);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, W, H);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tGema[0], 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbm);
    for (const [r, formato, sitio] of [[rColor, gl.RGBA8, gl.COLOR_ATTACHMENT0], [rFondo, gl.DEPTH_COMPONENT16, gl.DEPTH_ATTACHMENT]]) {
      gl.bindRenderbuffer(gl.RENDERBUFFER, r);
      gl.renderbufferStorageMultisample(gl.RENDERBUFFER, finos, formato, W, H);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, sitio, gl.RENDERBUFFER, r);
    }
  };

  // la talla, una vez por programa
  const R = resumen(ps);
  for (const k of ['caras', 'fotones', 'taller']) {
    const u = U[k];
    gl.useProgram(prog[k]);
    gl.uniform4fv(u.S0, R.g0.S); gl.uniform4fv(u.C0, R.g0.C); gl.uniform2fv(u.E0, R.g0.E);
    gl.uniform2fv(u.S1, R.g1.S); gl.uniform2fv(u.C1, R.g1.C); gl.uniform2fv(u.E1, R.g1.E);
    gl.uniform2fv(u.S2, R.g2.S); gl.uniform2fv(u.C2, R.g2.C); gl.uniform2fv(u.E2, R.g2.E);
    if (k === 'taller') continue; // ahí cada cara lleva su distancia: ver tallada()
    gl.uniform4fv(u.D0, R.g0.D); gl.uniform2fv(u.D1, R.g1.D); gl.uniform2fv(u.D2, R.g2.D);
    gl.uniform2f(u.uMC, R.mesa, R.culata);
  }
  const bruto = enBruto(cs);
  // el grano del cristal en bruto: un cubo de azar, siempre el mismo
  const grano = new Uint8Array(32 ** 3 * 4);
  for (let i = 0, s = 570; i < grano.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; grano[i] = s >>> 24; }
  gl.activeTexture(gl.TEXTURE5);
  gl.bindTexture(gl.TEXTURE_3D, gl.createTexture());
  gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RGBA8, 32, 32, 32);
  gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, 0, 32, 32, 32, gl.RGBA, gl.UNSIGNED_BYTE, grano);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.useProgram(prog.taller); gl.uniform1i(U.taller.uRuido, 5);
  gl.useProgram(prog.taller); gl.uniform4fv(U.taller.uBruto, bruto.planos.flatMap((b) => [...b.n, b.d]));
  for (const k of ['caras', 'fotones', 'sombra', 'taller']) { gl.useProgram(prog[k]); gl.uniform1i(U[k].uEstado, 1); }
  for (const k of ['caras', 'taller']) { gl.useProgram(prog[k]); gl.uniform1i(U[k].uEstudio, 0); }
  gl.useProgram(prog.papel); gl.uniform1i(U.papel.uLuzTex, 2); gl.uniform1i(U.papel.uNiebla, 3);
  gl.useProgram(prog.niebla); gl.uniform1i(U.niebla.uLuzTex, 2);
  gl.useProgram(prog.pulido); gl.uniform1i(U.pulido.uGema, 4);

  const luz = () => { const l = Math.hypot(...par.luz); return par.luz.map((x) => x / l); };
  const LEJOS = 1.06 / Math.tan(par.fov / 2); // de la cámara al centro de la piedra
  const comun = (u, giro) => { // lo que comparten la piedra acabada y la que se está tallando
    gl.uniformMatrix3fv(u.uGiro, false, giro);
    gl.uniform3f(u.uCam, giro[2] * LEJOS, giro[5] * LEJOS, giro[8] * LEJOS);
    gl.uniform1f(u.uD, LEJOS);
    for (const [k, v] of [['uRubi', par.rubi], ['uZafiro', par.zafiro], ['uBrasaR', par.brasaR], ['uBrasaZ', par.brasaZ], ['uFichaR', par.fichaR], ['uFichaZ', par.fichaZ]]) gl.uniform3fv(u[k], v);
    gl.uniform1f(u.uExp, par.exp);
    gl.uniform1f(u.uDisp, par.disp);
    gl.uniform1f(u.uArista, par.arista);
    gl.uniform1f(u.uPiel, par.piel);
    gl.uniform1i(u.uMuestras, calidad.muestras);
    gl.uniform1i(u.uRebotes, calidad.rebotes);
  };
  /** Dibuja con `pinta(ancho, alto)`: directamente o, en las calidades que se pulen, aparte y suavizando después. */
  const conPulido = (pinta, recorte) => {
    const W = canvas.width, H = canvas.height, q = calidad;
    if (!q.filtro) { gl.viewport(0, 0, W, H); pinta(W, H); return; }
    const w = Math.round(W * q.escala), h = Math.round(H * q.escala);
    aparte(); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.viewport(0, 0, w, h);
    pinta(w, h);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fbm);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fbg);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, W, H);
    if (recorte) { const [x, y, r] = recorte; gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.floor(x - r), Math.floor(y - r), Math.ceil(r * 2), Math.ceil(r * 2)); }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(prog.pulido);
    gl.uniform2f(U.pulido.uParte, w / W, h / H);
    gl.uniform1f(U.pulido.uTras, par.sombra ? 0.88 : 0.04);
    gl.bindVertexArray(vCuadro);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.BLEND);
    gl.disable(gl.SCISSOR_TEST);
  };
  return {
    gl, N, ps, cs, par, estado, canvas, calidad, bruto,
    /** Cuántos fotones se lanzan (entre 0 y 1). */
    fotones(parte) { nUso = Math.max(2000, Math.round(nFot * parte)); },
    /** Sube el estado de las caras y deja el lienzo limpio. */
    empieza() {
      gl.activeTexture(gl.TEXTURE1);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, N, FILAS, gl.RGBA, gl.FLOAT, estado);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    },
    /** La luz y la sombra que la piedra tira sobre el papel. (x, y) centro y r radio, en píxeles del lienzo, y hacia arriba.
     *  Con `nueva` en false reutiliza los fotones del fotograma anterior: solo cambia el sitio donde caen.
     *  `hoja` y `fila`: 0 para la piedra principal; las del camino llevan las suyas. `sombra`: cuánta, si no es la de siempre. */
    papel(giro, x, y, r, fuerza = 1, nueva = true, { hoja: k = 0, fila = 0, sombra = fuerza } = {}) {
      const w = luz(), h = hoja(k);
      if (!h) return;
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, null);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, h.luz);
      if (nueva || !h.hecha) {
        h.hecha = true;
        const f = reparte(Math.max(2000, Math.round(nUso * h.parte)));
        gl.bindFramebuffer(gl.FRAMEBUFFER, h.fbluz);
        gl.viewport(0, 0, h.C, h.C);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog.sombra);
        gl.uniform1i(U.sombra.uFila, fila);
        gl.uniformMatrix3fv(U.sombra.uGiro, false, giro);
        gl.uniform3fv(U.sombra.uLuz, w);
        gl.uniform1f(U.sombra.uFondo, par.fondo);
        gl.uniform1f(U.sombra.uCampo, par.campo);
        gl.bindVertexArray(vCaras);
        gl.drawArrays(gl.TRIANGLES, 0, M.n);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.useProgram(prog.fotones);
        gl.uniform1i(U.fotones.uFila, fila);
        gl.uniformMatrix3fv(U.fotones.uGiro, false, giro);
        gl.uniform3fv(U.fotones.uLuz, w);
        gl.uniform1f(U.fotones.uFondo, par.fondo);
        gl.uniform1f(U.fotones.uCampo, par.campo);
        gl.uniform1f(U.fotones.uPunto, f.punto * h.C / 768);
        gl.uniform1f(U.fotones.uFuerza, f.fuerza);
        gl.uniform3fv(U.fotones.uRubi, par.rubi);
        gl.uniform3fv(U.fotones.uZafiro, par.zafiro);
        gl.bindVertexArray(vFot);
        gl.drawArrays(gl.POINTS, 0, f.n);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.disable(gl.BLEND);
        gl.bindFramebuffer(gl.FRAMEBUFFER, h.fbniebla);
        gl.viewport(0, 0, h.CN, h.CN);
        gl.useProgram(prog.niebla);
        gl.uniform1f(U.niebla.uBaja, h.baja);
        gl.bindVertexArray(vCuadro);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, h.niebla);
      gl.enable(gl.BLEND);
      const l = 2 * par.campo * r;
      gl.viewport(x - l / 2, y - l / 2, l, l);
      gl.useProgram(prog.papel);
      gl.uniform1f(U.papel.uSombra, par.sombra * sombra);
      gl.uniform1f(U.papel.uBrillo, par.brillo * fuerza);
      gl.uniform1f(U.papel.uHalo, par.halo * fuerza);
      gl.bindVertexArray(vCuadro);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.BLEND);
    },
    /** La piedra (y las caras sueltas) con centro (x, y) y radio r. `sueltas`: hay caras volando, no se descartan las de atrás. */
    piedra(giro, x, y, r, sueltas = false) {
      const W = canvas.width, H = canvas.height;
      conPulido(() => {
        gl.enable(gl.DEPTH_TEST);
        if (sueltas) gl.disable(gl.CULL_FACE); else gl.enable(gl.CULL_FACE);
        gl.useProgram(prog.caras);
        comun(U.caras, giro);
        gl.uniform4f(U.caras.uCuadro, (x / W) * 2 - 1, (y / H) * 2 - 1, (2 * r) / W, (2 * r) / H);
        gl.bindVertexArray(vCaras);
        gl.drawArrays(gl.TRIANGLES, 0, M.n);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);
      }, sueltas ? null : [x, y, r * 1.08]);
    },
    /** Piedras a medio tallar: { giro, x, y, r, fila, talla (ver enGrupos), piel: ¿queda cristal en bruto?, tinte (0 rubí, 1 zafiro) }. */
    tallada(lista) {
      conPulido((w) => {
        const e = w / canvas.width, u = U.taller;
        gl.useProgram(prog.taller);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.bindVertexArray(vCuadro);
        for (const { giro, x, y, r, fila = 0, talla, piel = false, tinte = 0 } of lista) {
          const lado = piel ? 1.66 : 1.08, l = lado * r * e;
          comun(u, giro);
          gl.viewport(Math.round(x * e - l), Math.round(y * e - l), Math.round(l * 2), Math.round(l * 2));
          gl.uniform1i(u.uFila, fila);
          gl.uniform1f(u.uLado, lado);
          gl.uniform1f(u.uPx, 1 / (r * e));
          gl.uniform1f(u.uTinte, tinte);
          gl.uniform1i(u.uNB, piel ? bruto.planos.length : 0);
          gl.uniform4fv(u.Q0, talla.Q0); gl.uniform2fv(u.Q1, talla.Q1); gl.uniform2fv(u.Q2, talla.Q2); gl.uniform2fv(u.uMC, talla.MC);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
        gl.disable(gl.BLEND);
      });
    },
    /** Triángulos planos de color: x, y (de -1 a 1), rojo, verde, azul y opacidad por vértice. */
    piezas(datos, n) {
      if (!n) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindVertexArray(vPiezas);
      gl.bindBuffer(gl.ARRAY_BUFFER, bPiezas);
      gl.bufferData(gl.ARRAY_BUFFER, datos.subarray(0, n * 6), gl.DYNAMIC_DRAW);
      gl.useProgram(prog.piezas);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.TRIANGLES, 0, n);
      gl.disable(gl.BLEND);
    },
    /** Lo que tarda esta tarjeta, en milisegundos por píxel, muestra y rebote. Dibuja unas cuantas veces y espera a que acabe. */
    mide(giro, x, y, r) {
      const antes = { ...calidad }, px = new Uint8Array(4);
      const una = () => { this.piedra(giro, x, y, r); gl.bindFramebuffer(gl.FRAMEBUFFER, fbg); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
      const prueba = (muestras, rebotes, tope) => {
        Object.assign(calidad, { muestras, rebotes, escala: 1, filtro: true });
        una();
        let mejor = Infinity;
        for (let k = 0, fin = performance.now() + tope; k < 8 && performance.now() < fin; k++) { const t = performance.now(); una(); una(); mejor = Math.min(mejor, (performance.now() - t) / 2); }
        return mejor / (r * r * 2.3 * muestras * rebotes); // 2.3 r²: lo que ocupa la piedra vista en esta postura
      };
      let ms = prueba(1, 4, 45);
      if (ms * r * r * 9.2 < 2.5) ms = Math.min(ms, prueba(4, 6, 40)); // a una tarjeta rápida hay que pedirle más para que la medida valga
      Object.assign(calidad, antes);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return ms;
    },
  };
}

/** Giro de la piedra: `guinada` alrededor de su eje, `cabeceo` hacia quien mira, `ladeo` en pantalla. Por columnas. */
export function giro(guinada, cabeceo, ladeo = 0) {
  const [cy, sy, cp, sp, cr, sr] = [Math.cos(guinada), Math.sin(guinada), Math.cos(cabeceo), Math.sin(cabeceo), Math.cos(ladeo), Math.sin(ladeo)];
  const Rz = [cy, sy, 0, -sy, cy, 0, 0, 0, 1]; // con cabeceo 0 la mesa mira a la cámara
  const Rx = [1, 0, 0, 0, cp, sp, 0, -sp, cp];
  const Rr = [cr, sr, 0, -sr, cr, 0, 0, 0, 1];
  const mul = (A, B) => { const o = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.push(A[r] * B[c * 3] + A[3 + r] * B[c * 3 + 1] + A[6 + r] * B[c * 3 + 2]); return o; };
  return mul(Rr, mul(Rx, Rz));
}
