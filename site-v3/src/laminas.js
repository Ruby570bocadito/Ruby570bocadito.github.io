// Los hackatones: seis láminas cortadas en diagonal que se reparten el ancho. La elegida se abre y enseña su imagen entera;
// las demás se quedan en tiras. Solo se mueven recortes (clip-path) y transformaciones, con muelles.
// En el móvil y la tableta se apilan como capas, y la ficha de la abierta sale justo debajo.
import { calm, clamp, lerp, every, spring } from './movimiento.js';

export function laminas() {
  const caja = document.getElementById('laminas');
  const tiras = [...caja.children];
  const fichas = tiras.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  const imagenes = tiras.map((t) => t.querySelector('img'));
  const focos = tiras.map((t) => t.dataset.foco.split(',').map(Number));
  const grande = matchMedia('(min-width: 1180px)');
  const s = tiras.map((_, i) => ({ x: i ? 0 : 1, v: 0 }));
  let abierta = 0, para = null, W = 0, H = 0;

  function pinta() {
    const corte = H * 0.16, foto = (H * 16) / 9, n = tiras.length, hueco = 6;
    const abierto = Math.min(foto - corte * 0.2, W * 0.66, W - (n - 1) * 116), cerrado = (W - abierto) / (n - 1);
    const anchos = s.map((q) => lerp(cerrado, abierto, q.x));
    const suma = anchos.reduce((a, b) => a + b, 0);
    let x = 0;
    tiras.forEach((t, i) => {
      const w = (anchos[i] / suma) * W, izq = i ? hueco / 2 : 0, der = i < n - 1 ? hueco / 2 : 0;
      const a = i ? corte / 2 : 0, b = i < n - 1 ? corte / 2 : 0;
      t.style.clipPath = `polygon(${x + a + izq}px 0, ${x + w + b - der}px 0, ${x + w - b - der}px 100%, ${x - a + izq}px 100%)`;
      // cerrada: de cerca, sobre el punto que mejor la cuenta; abierta: la imagen entera
      const k = clamp(s[i].x), [fx, fy, zoom] = focos[i], z = lerp(zoom, 1, k);
      const px = clamp(x + w / 2 - lerp(fx, 0.5, k) * foto * z, x + w + b - foto * z, x - a), py = clamp(H / 2 - lerp(fy, 0.5, k) * H * z, H - H * z, 0);
      imagenes[i].style.transform = `translate3d(${px}px,${py}px,0) scale(${z})`;
      t.lastElementChild.style.transform = `translate3d(${x - a + izq + (i ? 9 : 0)}px,0,0)`;
      x += w;
    });
  }
  function mide() {
    caja.setAttribute('aria-orientation', grande.matches ? 'horizontal' : 'vertical');
    if (!grande.matches) { tiras.forEach((t, i) => { t.style.clipPath = imagenes[i].style.transform = t.lastElementChild.style.transform = ''; }); return; }
    W = caja.clientWidth; H = imagenes[0].clientHeight;
    pinta();
  }
  function mueve() {
    if (calm()) { s.forEach((q, i) => { q.x = i === abierta ? 1 : 0; q.v = 0; }); pinta(); return; }
    para ??= every((_, dt) => {
      let vivo = false;
      s.forEach((q, i) => { const a = i === abierta ? 1 : 0; spring(q, a, 130, 19, dt); if (Math.abs(q.x - a) > 0.001 || Math.abs(q.v) > 0.01) vivo = true; else { q.x = a; q.v = 0; } });
      pinta();
      if (!vivo) { para(); para = null; }
    });
  }
  function abre(i, foco) {
    if (i === abierta) return;
    abierta = i;
    const antes = tiras[i].getBoundingClientRect().top;
    tiras.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    fichas.forEach((f, k) => f.toggleAttribute('data-activa', k === i));
    if (foco) tiras[i].focus();
    if (!calm()) fichas[i].querySelectorAll('.hack-quien, .hack-que, .hack-diplomas').forEach((p, k) => p.animate([{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 60 + k * 70, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'backwards' }));
    if (grande.matches) { mueve(); return; }
    // al cerrarse la de arriba todo sube: la que se ha tocado se queda donde estaba
    scrollBy({ top: tiras[i].getBoundingClientRect().top - antes, behavior: 'instant' });
    if (!calm()) imagenes[i].parentNode.animate([{ clipPath: 'inset(0 0 62% 42%)' }, { clipPath: 'inset(0)' }], { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1)' });
  }
  let intento = 0;
  tiras.forEach((t, i) => {
    t.addEventListener('click', () => abre(i));
    t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && grande.matches) { clearTimeout(intento); intento = setTimeout(() => abre(i), 110); } });
    t.addEventListener('pointerleave', () => clearTimeout(intento));
    t.addEventListener('keydown', (e) => {
      const n = tiras.length, a = { ArrowRight: (i + 1) % n, ArrowDown: (i + 1) % n, ArrowLeft: (i + n - 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
      if (a === undefined) return;
      e.preventDefault(); abre(a, true);
    });
  });
  new ResizeObserver(mide).observe(caja);
  grande.addEventListener('change', () => { s.forEach((q, i) => { q.x = i === abierta ? 1 : 0; q.v = 0; }); mide(); });
  mide();
}
