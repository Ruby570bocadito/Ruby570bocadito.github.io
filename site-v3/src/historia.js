// La historia de la piedra: un solo lienzo fijo detrás de la página y una sola gema que la acompaña.
//   portada      llega en bruto y se talla, cara a cara; luego, cada cara que se toca (o que se enciende sola) se vuelve azul
//                y cuenta qué ataque reconoce
//   piedra       al bajar, el resto de las caras pasa de rojo a azul
//   reglas       el zafiro se abre y cada cara vuela hasta su casilla del gráfico
//   laboratorio  el zafiro, de prisma: entra actividad y salen alarmas (gema/laboratorio.js)
//   camino       seis piedras, del cristal en bruto al zafiro (gema/camino.js)
//   contacto     las caras vuelven y forman una piedra mitad rubí, mitad zafiro
// La gema se coloca en los «huecos» (elementos con data-hueco) y viaja de uno a otro con el desplazamiento.
import { motor, giro } from './gema/motor.js';
import { tallado } from './gema/tallado.js';
import { lote } from './gema/piezas.js';
import { laboratorio } from './gema/laboratorio.js';
import { camino } from './gema/camino.js';
import { calm, onCalm, clamp, lerp, rng, every, spring } from './movimiento.js';
import { CORONA } from './datos/corona.js';

const suave = (t) => t * t * (3 - 2 * t);
const tramo = (x, a, b) => clamp((x - a) / (b - a || 1));

/** Cabeceo e inclinación de la piedra en cada hueco: siempre con la corona a la vista. */
const POSE = {
  portada: [-0.6, 0.18],
  piedra: [-0.86, 0.12],
  reglas: [-0.62, 0.1],
  laboratorio: [-0.7, 0.12],
  contacto: [-0.72, 0.16],
};
const TALLAR = 3.1; // segundos que tarda en tallarse al llegar
const LLEGA = 0.93; // tamaño de la piedra en bruto: crece hasta 1 al tallarse (tools/fijas.mjs hace su foto a esta medida)
const RUBI = [0.878, 0.067, 0.373], RUBI_HONDO = [0.52, 0.02, 0.2];

/** @param casillas botones del gráfico, en su orden  @param alEncender (casilla, porQuien) se ha encendido una cara
 *  @param alTallar (cuántas caras hay ya) mientras la piedra se talla */
export async function historia(lienzo, { casillas, alEncender, alTallar }) {
  const raiz = document.documentElement;
  const tactil = matchMedia('(pointer: coarse)').matches;
  const inicio = performance.now();
  let m = null;
  try { m = await motor(lienzo, { fotones: tactil ? 45000 : 90000 }); } catch (e) { console.warn('La gema no se ha podido preparar:', e.message); }
  if (!m) { raiz.classList.add('sin-gema'); return null; }
  const tardo = Math.round(performance.now() - inicio);

  const N = m.N;
  const azar = rng(570);
  const $ = (q) => document.querySelector(q);
  const huecos = Object.fromEntries([...document.querySelectorAll('[data-hueco]')].map((e) => [e.dataset.hueco, e]));
  const S = { piedra: $('#piedra'), reglas: $('.reglas'), laboratorio: $('#laboratorio'), camino: $('#camino'), contacto: $('#contacto') };
  const grafico = $('#pasos');

  /* ------------------------------------------------------- qué regla vive en cada cara --------------------------------------- */
  // Corona: las caras de arriba, de mayor a menor, con las reglas de CORONA en su orden. Abajo, las demás.
  const deN = new Map(casillas.map((c, r) => [+c.dataset.n, r]));
  const arriba = m.cs.filter((c) => c.capa !== 'abajo' && c.capa !== 'culata').sort((a, b) => b.area - a.area);
  const abajo = m.cs.filter((c) => c.capa === 'abajo' || c.capa === 'culata');
  const reglaDe = new Int16Array(N); // cara -> casilla
  const usadas = new Set(CORONA);
  arriba.forEach((c, k) => { reglaDe[c.i] = deN.get(CORONA[k]); });
  [...deN.keys()].filter((n) => !usadas.has(n)).forEach((n, k) => { reglaDe[abajo[k].i] = deN.get(n); });
  const caraDe = new Int16Array(N);
  reglaDe.forEach((r, i) => { caraDe[r] = i; });

  /* ----------------------------------------------------------------- estado --------------------------------------------------- */
  const azul = new Float32Array(N), meta = new Float32Array(N), luz = new Float32Array(N), vuelo = new Float32Array(N), suerte = new Float32Array(N);
  const aprendida = new Uint8Array(N); // las que ya se han vuelto azules en la portada
  for (let i = 0; i < N; i++) suerte[i] = azar();
  // en qué orden se vuelven azules al bajar: de la culata a la mesa, con un poco de desorden
  const orden = [...m.cs].sort((a, b) => (a.c[2] + suerte[a.i] * 0.45) - (b.c[2] + suerte[b.i] * 0.45)).map((c) => c.i);
  const turno = new Int16Array(N);
  orden.forEach((i, k) => { turno[i] = k; });
  // el sitio del que vienen las caras en el contacto
  const suelo = Array.from({ length: N }, () => [azar(), azar(), 0.7 + azar() * 0.9]);
  // unas pocas ya son azules al llegar: la piedra se está convirtiendo
  for (const n of [97, 5, 53, 34, 60, 111, 41, 50]) aprendida[caraDe[deN.get(n)]] = 1;
  aprendida.forEach((v, i) => { azul[i] = meta[i] = v; });

  /* ------------------------------------------------------------- las otras escenas -------------------------------------------- */
  const piezas = lote();
  const trozos = []; // lo que salta de la piedra al tallarla
  const lab = laboratorio(S.laboratorio, {
    alEntrar() { const c = m.cs[Math.floor(azar() * N)]; if (defrente(c) > 0.2 && lado(c) < 0) luz[c.i] = Math.max(luz[c.i], 0.3); },
    alSaltar() { // una cara de la derecha, de las que miran de frente, se vuelve rubí un momento
      const c = arriba.filter((x) => x.capa !== 'mesa' && defrente(x) > 0.35 && lado(x) > 0.15);
      if (c.length) { const { i } = c[Math.floor(azar() * Math.min(9, c.length))]; alarma[i] = 1.5; luz[i] = 0.8; }
    },
  });
  const alarma = new Float32Array(N); // segundos que le quedan de ser rubí
  const pasos = camino(m, S.camino);
  let obra = null, tiempo = 0; // la piedra, mientras se talla

  let W = 0, H = 0, vh = 0, dpr = 1, nivel = 0;
  const M = {};
  // Calidad: se elige la mejor que esta tarjeta puede dibujar en `gasto` milisegundos con la piedra en su tamaño más grande.
  // De la 1 en adelante la resolución de la piedra se ajusta en cada fotograma a lo que ocupa: siempre cuesta lo mismo.
  const NIVELES = [
    { muestras: 4, rebotes: 6, filtro: false, dpr: 1.5, fotones: 1, cada: 1 },
    { muestras: 2, rebotes: 5, filtro: true, dpr: 1.5, fotones: 0.7, cada: 2 },
    { muestras: 1, rebotes: 5, filtro: true, dpr: 1.25, fotones: 0.5, cada: 2 },
    { muestras: 1, rebotes: 4, filtro: true, dpr: 1, fotones: 0.35, cada: 3 },
  ];
  let gasto = 7, coste = 0; // coste: ms por píxel, muestra y rebote
  const pide = (r, n) => r * r * 2.3 * n.muestras * n.rebotes * coste;
  const finura = (n) => Math.min(devicePixelRatio || 1, n.dpr * (tactil ? 1.5 : 1));
  function elige() {
    const grande = hueco('piedra').r;
    while (nivel < NIVELES.length - 1 && pide(grande * finura(NIVELES[nivel]), NIVELES[nivel]) > gasto) nivel++;
    const { muestras, rebotes, filtro } = NIVELES[nivel];
    Object.assign(m.calidad, { muestras, rebotes, filtro });
  }
  function mide() {
    W = lienzo.clientWidth; H = lienzo.clientHeight; vh = innerHeight;
    dpr = finura(NIVELES[nivel]);
    const w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; }
    m.fotones(NIVELES[nivel].fotones);
    const y = scrollY;
    M.escena = getComputedStyle(S.reglas.querySelector('.fija')).position === 'sticky'; // en el móvil el gráfico no se queda fijo
    const escena = S.piedra.querySelector('.fija');
    escena.style.top = M.escena ? '' : `${Math.min(0, vh - escena.offsetHeight)}px`; // si es más alta que la pantalla, se pega por abajo
    const caja = (e) => { const b = e.getBoundingClientRect(); return [b.top + y, b.bottom + y]; };
    [M.portada] = caja(huecos.portada); M.portada += huecos.portada.offsetHeight / 2;
    [M.piedra, M.piedraFin] = caja(S.piedra);
    [M.reglas, M.reglasFin] = caja(S.reglas);
    [M.laboratorio, M.laboratorioFin] = caja(S.laboratorio);
    [M.camino, M.caminoFin] = caja(S.camino);
    [M.contacto, M.contactoFin] = caja(S.contacto);
    { // en el móvil la piedra va debajo del texto: se monta cuando se ve su sitio
      const [a, b] = caja(huecos.contacto), abajo = W < 1180;
      M.vuelve = abajo ? a + (b - a) * 0.08 : M.contacto + vh * 0.12;
      M.vuelto = Math.min(abajo ? a + (b - a) * 1.22 : M.contacto + vh * 0.98, M.contactoFin - 4);
    }
    lab.mide();
    M.tarde = M.escena ? 0 : vh * 0.05;
    { // en el móvil la piedra se va con la página y entra por el hueco siguiente; si los dos se ven a la vez (tableta), antes sale rodando
      const p = huecos.piedra.getBoundingClientRect(), f = escena.getBoundingClientRect();
      const seFue = M.piedraFin - (f.bottom - p.top - p.height / 2) + Math.min(p.width, p.height) * 0.46;
      M.cambio = Math.min(seFue, y + hueco('reglas').y - vh * (W >= 1180 ? 1.02 : 0.8)); // en una ventana baja y ancha se la espera antes
      M.rueda = M.cambio < seFue ? vh * 0.16 : 0;
    }
    // las casillas, medidas desde su lista
    const g = grafico.getBoundingClientRect();
    M.casillas = casillas.map((c) => { const b = c.getBoundingClientRect(); return [b.left - g.left + b.width / 2, b.top - g.top + b.height / 2, b.width / 2, b.height / 2]; });
    sucio = true;
  }
  const hueco = (k) => { const b = huecos[k].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: Math.min(b.width, b.height) / 2 }; };

  /* ------------------------------------------------------------ dónde está la piedra ------------------------------------------- */
  const sitio = { x: 0, y: 0, r: 1 };
  const raton = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, mx: 0, my: 0 };
  const extra = { x: 0, v: 0 }; // giro que da la mano
  const pulso = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, mx: 0, my: 0 }; // en el móvil: lo que se inclina el teléfono
  let G = giro(0.25, -0.6, 0.18);
  let vuelta = 0.25;
  let sucio = true;

  function coloca(y, quieto) {
    let a = 'portada', b = 'piedra', k = suave(tramo(y, M.escena ? 0 : M.portada - vh * 0.3, M.piedra + M.tarde));
    const sale = M.piedraFin - vh; // la escena de la piedra se suelta aquí
    if (y >= M.piedra + M.tarde) { a = 'piedra'; k = 0; }
    let entra = 0;
    if (y > sale && M.escena) { b = 'reglas'; k = suave(tramo(y, sale, M.reglas)); }
    else if (y > M.cambio && !M.escena) { a = b = 'reglas'; entra = 1 - suave(tramo(y, M.cambio, M.cambio + vh * 0.24)); }
    else if (y > M.cambio - M.rueda && !M.escena) entra = suave(tramo(y, M.cambio - M.rueda, M.cambio));
    if (zonaAhora === 'laboratorio' || zonaAhora === 'contacto') { a = b = zonaAhora; k = 0; }
    if (quieto) { if (k >= 0.5 && !(M.escena && b === 'reglas')) a = b; k = entra = 0; } // el gráfico ya está hecho: la piedra se queda arriba, no detrás de él
    const A = hueco(a), B = k ? hueco(b) : A;
    sitio.x = lerp(A.x, B.x, k); sitio.y = lerp(A.y, B.y, k); sitio.r = lerp(A.r, B.r, k);
    sitio.cabeceo = lerp(POSE[a][0], POSE[b][0], k); sitio.ladeo = lerp(POSE[a][1], POSE[b][1], k);
    if (!M.escena && k > 0 && k < 1) { // en el móvil el texto ocupa todo el ancho: la piedra rueda fuera por su hueco y entra por el otro
      const Q = k < 0.5 ? A : B, fuera = Math.sin(Math.PI * k);
      sitio.x = Q.x + fuera * (W / 2 + Q.r * 1.25); sitio.y = Q.y; sitio.r = Q.r; sitio.ladeo -= fuera * 1.5;
    }
    if (entra) { const lado = sitio.x > W * 0.58 ? 1 : -1; sitio.x += entra * lado * (W / 2 + sitio.r * 1.25); sitio.ladeo -= entra * lado * 1.5; }
    return a;
  }

  /* ----------------------------------------------------- qué cara hay debajo del puntero --------------------------------------- */
  function apunta(cx, cy) {
    const D = 1.06 / Math.tan(m.par.fov / 2);
    const v = [(cx - sitio.x) / sitio.r, -(cy - sitio.y) / sitio.r, -D];
    const mul = (p) => [G[0] * p[0] + G[1] * p[1] + G[2] * p[2], G[3] * p[0] + G[4] * p[1] + G[5] * p[2], G[6] * p[0] + G[7] * p[1] + G[8] * p[2]];
    const o = mul([0, 0, D]), d = mul(v);
    let entra = -Infinity, sale = Infinity, cara = -1;
    for (const p of m.ps) {
      const nd = p.n[0] * d[0] + p.n[1] * d[1] + p.n[2] * d[2];
      const t = (p.d - (p.n[0] * o[0] + p.n[1] * o[1] + p.n[2] * o[2])) / nd;
      if (nd < 0) { if (t > entra) { entra = t; cara = p.i; } } else if (nd > 0 && t < sale) sale = t;
    }
    return entra < sale ? cara : -1;
  }
  const defrente = (c) => G[2] * c.n[0] + G[5] * c.n[1] + G[8] * c.n[2];
  const lado = (c) => G[0] * c.c[0] + G[3] * c.c[1] + G[6] * c.c[2]; // a la izquierda (menos de 0) o a la derecha de la piedra

  let encendida = -1, desde = -9, tocada = -9;
  const recientes = [];
  function enciende(i, quien) {
    if (i < 0) return;
    encendida = i; desde = reloj;
    aprendida[i] = 1; meta[i] = 1; luz[i] = 1;
    recientes.push(i); if (recientes.length > 24) recientes.shift();
    alEncender?.(reglaDe[i], quien);
    sucio = true;
  }
  /** La siguiente cara que se enciende sola: la que en ese momento pasa más cerca de la etiqueta que la cuenta. */
  const placa = $('#etiqueta');
  function siguiente(quien = 'sola') {
    const b = placa.getBoundingClientRect();
    const px = (b.left + b.width * 0.94 - sitio.x) / sitio.r, py = (sitio.y - b.top) / sitio.r;
    let mejor = null, nota = Infinity;
    for (const c of arriba) {
      if (c.capa === 'mesa' || defrente(c) < 0.3 || recientes.includes(c.i)) continue;
      const x = G[0] * c.c[0] + G[3] * c.c[1] + G[6] * c.c[2], y = G[1] * c.c[0] + G[4] * c.c[1] + G[7] * c.c[2];
      const n = Math.hypot(x - px, y - py) + (aprendida[c.i] ? 0.35 : 0) - c.area * 0.9;
      if (n < nota) { nota = n; mejor = c; }
    }
    enciende((mejor || arriba[0]).i, quien);
  }

  /* ------------------------------------------------------------------ el dedo y el ratón --------------------------------------- */
  const zona = document.querySelector('[data-tocar]');
  let arrastra = null;
  // al inclinar el teléfono la piedra se queda quieta en el aire y la luz corre por dentro. En el iPhone haría
  // falta pedir permiso: no se pide, no llega ningún aviso y la piedra gira sola igual
  if (tactil && window.DeviceOrientationEvent) {
    let cero = null;
    addEventListener('deviceorientation', (e) => {
      if (e.beta === null || e.gamma === null) return;
      const [b, g] = [e.beta * Math.PI / 180, e.gamma * Math.PI / 180], a = -(screen.orientation?.angle || 0) * Math.PI / 180;
      const [x, y, z] = [-Math.cos(b) * Math.sin(g), Math.sin(b), Math.cos(b) * Math.cos(g)]; // dónde está el cielo, visto desde el teléfono
      const lado = Math.asin(clamp(-(x * Math.cos(a) - y * Math.sin(a)), -1, 1)), frente = Math.atan2(x * Math.sin(a) + y * Math.cos(a), z);
      cero ??= [lado, frente];
      const dl = lado - cero[0], df = Math.atan2(Math.sin(frente - cero[1]), Math.cos(frente - cero[1]));
      cero[0] += dl * 0.012; cero[1] += df * 0.012; // la postura en la que se sujeta pasa a ser la de reposo
      pulso.mx = clamp(dl / 0.45, -1, 1); pulso.my = clamp(df / 0.45, -1, 1);
    });
  }
  zona.addEventListener('pointermove', (e) => {
    raton.mx = clamp((e.clientX - sitio.x) / sitio.r, -1.4, 1.4); raton.my = clamp((e.clientY - sitio.y) / sitio.r, -1.4, 1.4);
    if (arrastra) {
      const dx = e.clientX - arrastra.x;
      arrastra.lejos += Math.abs(dx);
      extra.v = clamp(dx / Math.max(e.timeStamp - arrastra.t, 8), -2.4, 2.4) * 3.2;
      extra.x += dx / sitio.r * 0.9;
      arrastra.x = e.clientX; arrastra.t = e.timeStamp;
      sucio = true;
      return;
    }
    if (e.pointerType !== 'mouse' || obra) return;
    const i = apunta(e.clientX, e.clientY);
    tocada = reloj;
    if (i >= 0 && i !== encendida) enciende(i, 'raton'); else if (i >= 0) luz[i] = Math.max(luz[i], 0.75);
  });
  zona.addEventListener('pointerleave', () => { raton.mx = raton.my = 0; });
  zona.addEventListener('pointerdown', (e) => { arrastra = { x: e.clientX, t: e.timeStamp, lejos: 0 }; try { zona.setPointerCapture(e.pointerId); } catch { /* el puntero ya se ha ido */ } });
  const suelta = (e) => {
    if (!arrastra) return;
    if (arrastra.lejos < 9 && e.type === 'pointerup' && !obra) { const i = apunta(e.clientX, e.clientY); tocada = reloj; enciende(i, 'toque'); }
    arrastra = null;
  };
  zona.addEventListener('pointerup', suelta);
  zona.addEventListener('pointercancel', suelta);

  /* -------------------------------------------------------------------- cada fotograma ---------------------------------------- */
  let reloj = 0, cuadro = 0, montado = null, limpio = false, zonaAntes = '', zonaAhora = '';
  let lentos = 0, vistos = 0;
  let posada = 0; // segundos desde que tomó el relevo a su foto: la sombra y las luces del papel entran poco a poco

  function monta(si) { // las casillas de verdad toman el relevo cuando todas las caras han llegado
    if (montado === si) return;
    montado = si;
    S.reglas.classList.toggle('montando', !si);
  }

  /** Tallar la piedra: gira deprisa, cada fila de caras empieza por delante y saltan trozos. */
  function talla(dt) {
    tiempo += dt;
    const q = clamp((tiempo - 0.35) / TALLAR), f = 1 - q;
    const frente = Math.atan2(G[5], G[2]), antes = obra.caras, n = obra.corta(q, frente);
    for (const i of obra.nuevas) {
      luz[i] = 0.55;
      const c = m.cs[i];
      if (defrente(c) < 0.1) continue;
      const x = sitio.x + lado(c) * sitio.r * 1.05, yy = sitio.y - (G[1] * c.c[0] + G[4] * c.c[1] + G[7] * c.c[2]) * sitio.r * 1.05;
      for (let k = 0; k < 3; k++) {
        const a = Math.atan2(yy - sitio.y, x - sitio.x) + (azar() - 0.5) * 1.3, v = sitio.r * (0.7 + azar() * 1.5), haciaTexto = Math.cos(a) < 0 ? 0.5 : 1;
        trozos.push({ x, y: yy, vx: Math.cos(a) * v * haciaTexto, vy: Math.sin(a) * v - sitio.r * 0.5, l: sitio.r * (0.018 + azar() * 0.042), a: azar() * 3, va: (azar() - 0.5) * 16, vida: (0.55 + azar() * 0.5) * haciaTexto ** 0.4, c: azar() < 0.62 ? RUBI : RUBI_HONDO });
      }
    }
    if (n !== antes) alTallar?.(n);
    extra.x = -3.6 * f * f * f; // el torno frena hasta el giro tranquilo de siempre
    if (q >= 1) { obra = null; desde = reloj - 3; }
    return q;
  }
  function vuelan(dt) {
    for (let k = trozos.length - 1; k >= 0; k--) {
      const p = trozos[k];
      p.vida -= dt;
      if (p.vida <= 0) { trozos.splice(k, 1); continue; }
      p.vy += sitio.r * 5.2 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
      piezas.cuadro(p.x, p.y, p.l * Math.min(1, p.vida * 4), p.c, 1, p.a);
    }
  }
  const pintaPiezas = () => m.piezas(piezas.datos, piezas.n);

  function dibuja(dt, t) {
    reloj = t; cuadro++;
    const quieto = calm();
    const y = scrollY;
    const enContacto = y + vh > M.contacto, enLab = y + vh > M.laboratorio && y < M.laboratorioFin;
    zonaAhora = enContacto ? 'contacto' : y + vh > M.camino && y < M.caminoFin ? 'camino' : enLab ? 'laboratorio' : y < M.reglasFin - (M.escena ? vh * 0.02 : 0) ? 'piedra' : '';
    if (!zonaAhora) {
      if (!limpio) { m.empieza(); limpio = true; }
      monta(true);
      return;
    }
    piezas.empieza(W, H);
    if (zonaAhora !== zonaAntes) { // entre una y otra hay secciones que tapan el lienzo: se cambia sin que se vea
      if (zonaAntes) { obra = null; trozos.length = 0; }
      zonaAntes = zonaAhora;
      if (enContacto) for (let i = 0; i < N; i++) { azul[i] = meta[i] = -1; luz[i] = 0; vuelo[i] = quieto ? 0 : 1; }
      else if (enLab) for (let i = 0; i < N; i++) { azul[i] = meta[i] = 1; luz[i] = vuelo[i] = alarma[i] = 0; }
      else for (let i = 0; i < N; i++) { meta[i] = aprendida[i]; vuelo[i] = montado ? 1 : 0; }
      raiz.dataset.gemaEn = zonaAhora;
    }
    if (zonaAhora === 'camino') { recorre(dt, t, y, quieto); return; }

    const donde = coloca(y, quieto);
    if (obra && (quieto || y > vh * 0.75)) { obra = null; alTallar?.(N); } // quien baja deprisa no espera a que acabe
    if (obra) { const q = talla(dt); sitio.cabeceo = lerp(-1.24, sitio.cabeceo, suave(tramo(q, 0.35, 1))); }
    if (!quieto) {
      vuelta += dt * 0.13;
      spring(raton.x, raton.mx, 40, 11, dt); spring(raton.y, raton.my, 40, 11, dt);
      spring(pulso.x, pulso.mx, 60, 14, dt); spring(pulso.y, pulso.my, 60, 14, dt);
      if (!arrastra) { extra.x += extra.v * dt; extra.v *= Math.exp(-dt * 2.2); }
      posada += dt;
    } else posada = 9;
    const guinada = vuelta + extra.x + (enLab ? 0 : y * 0.0011);
    G = giro(guinada + pulso.x.x * 0.3, sitio.cabeceo + raton.y.x * 0.10 + pulso.y.x * 0.2, sitio.ladeo - raton.x.x * 0.07 - pulso.x.x * 0.26);

    /* colores */
    if (obra) meta.fill(0);
    else if (enLab) for (let i = 0; i < N; i++) { alarma[i] -= dt; meta[i] = alarma[i] > 0 ? 0 : 1; }
    else if (!enContacto) {
      // sin movimiento no hay cambio que ver: en su escena, la piedra es ya mitad y mitad
      const q = quieto && M.escena ? (y > M.piedra - vh * 0.5 ? 0.5 : 0) : tramo(y, M.piedra - vh * 0.42, M.piedraFin - vh * 1.12);
      for (let i = 0; i < N; i++) meta[i] = aprendida[i] || turno[i] < q * N * 1.04 ? 1 : 0;
      // en la portada, sola: una cara cada pocos segundos
      if (!quieto && donde === 'portada' && y < vh * 0.5 && reloj - desde > 4.6 && reloj - tocada > 3.2) siguiente();
    }
    else for (const c of m.cs) { // mitad y mitad: al girar, cada cara cambia de lado y de color
      const x = G[0] * c.c[0] + G[3] * c.c[1] + G[6] * c.c[2];
      if (meta[c.i] < 0 || quieto) azul[c.i] = meta[c.i] = x > 0 ? 1 : 0;
      else if (Math.abs(x) > 0.03) meta[c.i] = x > 0 ? 1 : 0;
    }
    const paso = quieto ? 1 : dt / (enContacto ? 0.3 : 0.6);
    for (let i = 0; i < N; i++) {
      azul[i] = meta[i] > azul[i] ? Math.min(meta[i], azul[i] + paso) : Math.max(meta[i], azul[i] - paso * 1.4);
      const suelo = i === encendida && !obra && zonaAhora === 'piedra' && y < vh ? 0.5 : 0; // la que se está contando se queda encendida
      luz[i] += (suelo - luz[i]) * (1 - Math.exp(-dt * (obra ? 6 : 2.6)));
    }

    /* vuelos */
    let fuera = 0, dentro = 0;
    if (quieto || enLab) { vuelo.fill(0); monta(true); S.reglas.classList.remove('sin-lectura'); }
    else {
      const g = enContacto ? null : grafico.getBoundingClientRect();
      const T = M.escena ? tramo(y, M.reglas + vh * 0.04, M.reglas + (M.reglasFin - vh - M.reglas) * 0.62) : 0;
      const C = enContacto ? tramo(y + vh, M.vuelve, M.vuelto) : 0;
      const sigue = 1 - Math.exp(-dt * 13);
      for (let r = 0; r < N; r++) {
        const i = caraDe[r];
        const o = (N + i) * 4;
        let v, x, yy, a, b;
        if (enContacto) {
          const s = suelo[i];
          v = 1 - clamp(C * 1.55 - suerte[i] * 0.55);
          if (W < 1180) { x = sitio.x + (s[0] - 0.5) * W * 1.2; yy = sitio.y + (s[1] - 0.42) * sitio.r * 2.9; } else { x = s[0] * W; yy = (0.06 + s[1] * 0.9) * vh; }
          a = b = 11 * s[2];
        } else {
          const c = M.casillas[r];
          x = g.left + c[0]; yy = g.top + c[1]; a = c[2]; b = c[3];
          v = M.escena ? clamp(T * 1.65 - (r / N) * 0.65) : yy < vh * 0.94 ? 1 : 0;
        }
        if (enContacto || M.escena) { vuelo[i] += (v - vuelo[i]) * sigue; if (Math.abs(vuelo[i] - v) < 0.0025) vuelo[i] = v; }
        else { // sin escena fija (móvil), cada fila sale en cuanto asoma y llega sola: al dejar de deslizar no queda nada a medio camino
          const tranco = dt / lerp(0.55, 1, clamp(M.casillas[r][0] / g.width));
          vuelo[i] += clamp(v - vuelo[i], -tranco * 1.5, tranco);
        }
        if (vuelo[i] > 0) fuera++;
        if (vuelo[i] >= 1) dentro++;
        m.estado[o] = (x / W) * 2 - 1; m.estado[o + 1] = 1 - (yy / H) * 2; m.estado[o + 2] = (a * 2) / W; m.estado[o + 3] = (b * 2) / H;
      }
      if (!enContacto) monta(M.escena ? dentro === N : dentro === N || y + vh * 0.6 > M.reglasFin);
      S.reglas.classList.toggle('sin-lectura', !enContacto && M.escena && T < 0.86); // el panel entra cuando ya no vuela nada por ahí
    }
    for (let i = 0; i < N; i++) { const o = i * 4; m.estado[o] = azul[i]; m.estado[o + 1] = luz[i]; m.estado[o + 2] = vuelo[i]; m.estado[o + 3] = suerte[i]; }

    /* a la tarjeta */
    m.empieza(); limpio = false;
    if (zonaAhora === 'piedra' && dentro === N) { limpio = true; return; } // ya están todas en su sitio: manda la página
    const q = obra ? obra.q : 1, e = lerp(LLEGA, 1, suave(q));
    const x = sitio.x * dpr, yy = (H - sitio.y) * dpr, r = sitio.r * dpr * e;
    const visible = sitio.y + sitio.r * 1.6 > 0 && sitio.y - sitio.r * 2.4 < vh;
    if (enLab) {
      if (!quieto) lab.paso(dt);
      lab.pinta(piezas, sitio, M.laboratorio - y, clamp(W / 1440, 0.8, 1.5));
      pintaPiezas();
    }
    if (visible) {
      const fuerza = clamp(1 - (fuera / N) * 1.25) * suave(clamp(posada / 0.8));
      Object.assign(m.par, enContacto || enLab ? { sombra: 0, brillo: 1.5, halo: 2.4 } : { sombra: 0.2, brillo: 1.15, halo: 1.5 });
      if (fuerza > 0.01) m.papel(G, x, yy, r, fuerza * suave(tramo(q, 0.62, 1)), quieto || cuadro % NIVELES[nivel].cada === 0 || cuadro < 4, { sombra: fuerza });
    }
    if (visible || fuera) {
      m.calidad.escala = clamp(Math.sqrt(gasto / (pide(r, NIVELES[nivel]) || 1e-9)), 0.5, 1);
      if (obra) m.tallada([{ giro: G, x, y: yy, r, talla: obra.talla, piel: true }]);
      else m.piedra(G, x, yy, r, fuera > 0);
    }
    if (trozos.length) { vuelan(dt); pintaPiezas(); }
  }

  /** Las seis piedras del camino, cada una con su luz en el papel. */
  function recorre(dt, t, y, quieto) {
    const lista = pasos.paso(dt, t, { W, H, vh, dpr, quieto, y });
    m.empieza(); limpio = false; monta(true);
    if (!lista.length) return;
    Object.assign(m.par, { sombra: 0.2, brillo: 1.15, halo: 1.5 });
    // la luz de cada piedra se rehace por turnos: giran despacio y no se nota
    lista.forEach((p, k) => m.papel(p.giro, p.x, p.y, p.r, p.claro, quieto || nivel === 0 || cuadro % lista.length === k, { hoja: p.hoja, fila: p.fila, sombra: 1 }));
    const area = Math.sqrt(lista.reduce((a, p) => a + p.r * p.r * (p.piel ? 1.5 : 1.2), 0));
    m.calidad.escala = clamp(Math.sqrt(gasto / (pide(area, NIVELES[nivel]) || 1e-9)), 0.5, 1);
    m.tallada(lista);
  }

  /** Si aun así el equipo no llega a 48 imágenes por segundo, gasta menos. */
  function vigila(dt) {
    vistos++; if (dt > 1 / 48) lentos++;
    if (vistos >= 40) { if (lentos > 20 && gasto > 2) { gasto *= 0.7; elige(); mide(); } vistos = lentos = 0; }
  }

  /* --------------------------------------------------------------------- en marcha -------------------------------------------- */
  mide();
  { // se mide la tarjeta con la piedra de la portada, antes de pintar nada
    const p = hueco('portada');
    m.empieza();
    coste = m.mide(G, W * dpr / 2, H * dpr / 2, p.r * dpr);
    m.empieza(); // y se borra: esa piedra de prueba no tiene que verse
    elige(); mide();
    raiz.dataset.calidad = `${nivel} · ${(coste * 1e6).toFixed(2)} ns`;
  }
  await Promise.all(huecos.portada.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {}))); // que la foto acabe de entrar
  { // llega en bruto y se talla delante de quien entra: si está arriba, no lo ha visto ya en esta visita (idioma.js) y la tarjeta da para ello
    const vista = raiz.classList.contains('tallada'), enPortada = scrollY < vh * 0.4;
    // tallar cuesta algo más del doble que la piedra acabada: a media resolución tiene que caber en el gasto
    const puede = pide(hueco('portada').r * dpr * 0.5, NIVELES[nivel]) < gasto;
    if (!vista && !calm() && puede && enPortada) { obra = tallado(m); obra.corta(0); extra.x = -3.6; alTallar?.(0); }
    raiz.classList.toggle('relevo', scrollY < 8 && (vista || calm() || !!obra)); // la foto y la piedra son idénticas: se cambian de golpe
    if (enPortada) try { sessionStorage.tallada = '1'; } catch { /* sin almacenamiento */ }
  }
  let para = null;
  const anda = () => {
    para?.(); para = null;
    if (calm()) { // sin movimiento: se dibuja solo cuando algo cambia
      para = every((t) => { if (!sucio) return; sucio = false; dibuja(0, t); });
    } else para = every((t, dt) => { if (document.hidden) return; dibuja(dt, t); vigila(dt); });
  };
  addEventListener('scroll', () => { sucio = true; }, { passive: true });
  let espera = 0;
  const luego = () => { clearTimeout(espera); espera = setTimeout(mide, 60); };
  addEventListener('resize', luego);
  new ResizeObserver(luego).observe(document.body);
  document.fonts?.ready.then(mide);
  onCalm(() => { mide(); anda(); });
  lienzo.addEventListener('webglcontextlost', (e) => { e.preventDefault(); para?.(); monta(true); raiz.classList.add('sin-gema'); });
  anda();
  raiz.dataset.gema = tardo;
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('gema-lista'))); // cuando ya se ha dibujado una vez
  return {
    get tallando() { return !!obra; },
    otra() { if (obra) { obra = null; alTallar?.(N); } tocada = reloj; siguiente('boton'); if (calm()) sucio = true; },
    /** Para las capturas y las pruebas. */
    motor: m, sitio, apunta, mide, pulso, get nivel() { return nivel; }, get vuelo() { return vuelo; },
  };
}
