import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import { useVisible } from './shared.jsx';

/* ------------------------------------------------------------------ gema 3D en ASCII (three.js) --------------------------- */

const GEM_RAMP = ' .:-=+*#%@';

// Un rubí tallado (LatheGeometry con 9 facetas): three.js lo dibuja en un lienzo pequeño y cada píxel se vuelve un carácter
// dentro de un <pre>. Gira solo y se inclina con el ratón. Sin WebGL, se queda el pie de foto.
export function AsciiGem({ label, cols = 70, className = '' }) {
  const box = useRef(null);
  const pre = useRef(null);
  const live = useRef(null);
  const reduce = useReducedMotion();
  const visible = useVisible(box, '120px');

  useEffect(() => {
    const el = box.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return undefined;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0.1, 6.4);
    const profile = [[0, -1.32], [0.98, 0.02], [1.02, 0.16], [0.64, 0.62], [0, 0.62]].map(([x, y]) => new THREE.Vector2(x, y));
    const gem = new THREE.Mesh(
      new THREE.LatheGeometry(profile, 9),
      new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true, roughness: 0.3, metalness: 0.05 })
    );
    gem.rotation.x = 0.62;
    scene.add(gem);
    scene.add(new THREE.AmbientLight(0xffffff, 0.08));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(3, 5, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.7);
    fill.position.set(-4, -1, 2);
    scene.add(fill);
    renderer.setClearColor(0x000000, 1);
    renderer.setPixelRatio(1);

    const read = document.createElement('canvas');
    const rctx = read.getContext('2d', { willReadFrequently: true });
    const s = { tx: 0, ty: 0, raf: 0, last: 0, rows: 0 };
    const fit = () => {
      const w = el.clientWidth || 600;
      const h = el.clientHeight || 600;
      s.rows = Math.max(10, Math.round(cols * 0.6 * (h / w)));
      // Cada carácter mide 0,6 × 1: la cámara usa la proporción que se verá, el lienzo la de la rejilla.
      camera.aspect = (cols * 0.6) / s.rows;
      camera.updateProjectionMatrix();
      renderer.setSize(cols * 3, s.rows * 3, false);
      read.width = cols;
      read.height = s.rows;
      el.style.setProperty('--ascii-size', `${w / (cols * 0.6)}px`);
    };
    const draw = () => {
      renderer.render(scene, camera);
      rctx.drawImage(renderer.domElement, 0, 0, cols, s.rows);
      const d = rctx.getImageData(0, 0, cols, s.rows).data;
      let out = '';
      for (let y = 0; y < s.rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          out += l < 0.05 ? ' ' : GEM_RAMP[Math.min(GEM_RAMP.length - 1, Math.floor(l * GEM_RAMP.length))];
        }
        out += '\n';
      }
      if (pre.current) pre.current.textContent = out;
    };
    s.step = () => {
      gem.rotation.y += 0.011;
      gem.rotation.x += (0.62 + s.ty - gem.rotation.x) * 0.05;
      gem.rotation.z += (s.tx * 0.35 - gem.rotation.z) * 0.05;
      draw();
    };
    live.current = s;
    const onMove = e => {
      s.tx = (e.clientX / innerWidth - 0.5) * 0.9;
      s.ty = (e.clientY / innerHeight - 0.5) * 0.5;
    };
    addEventListener('pointermove', onMove, { passive: true });
    const ro = new ResizeObserver(() => { fit(); draw(); });
    ro.observe(el);
    fit();
    draw();
    return () => {
      cancelAnimationFrame(s.raf);
      removeEventListener('pointermove', onMove);
      ro.disconnect();
      renderer.dispose();
      gem.geometry.dispose();
      gem.material.dispose();
      live.current = null;
    };
  }, [cols]);

  useEffect(() => {
    const s = live.current;
    if (!s || reduce || !visible) return undefined;
    const loop = t => {
      s.raf = requestAnimationFrame(loop);
      if (t - s.last < 33) return;
      s.last = t;
      s.step();
    };
    s.raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(s.raf);
  }, [reduce, visible]);

  return (
    <figure ref={box} className={`ascii-gem ${className}`} data-ui>
      <pre ref={pre} role="img" aria-label={label} />
    </figure>
  );
}

/* ------------------------------------------------------------------ retrato en ASCII -------------------------------------- */

const PORTRAIT_RAMP = ' .`:-=+*cs#%@';

// Convierte una imagen en caracteres (como ascii-magic): aparece descifrándose y luego parpadea un poco donde pasa el ratón.
export function AsciiPortrait({ src, cols = 92, label, className = '' }) {
  const pre = useRef(null);
  const box = useRef(null);
  const reduce = useReducedMotion();
  const visible = useVisible(box, '0px');
  const [grid, setGrid] = useState(null);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.src = src;
    img.onload = () => {
      if (!alive) return;
      const rows = Math.round(cols * (img.naturalHeight / img.naturalWidth) * 0.6);
      const c = document.createElement('canvas');
      c.width = cols;
      c.height = rows;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, cols, rows);
      const d = ctx.getImageData(0, 0, cols, rows).data;
      const target = new Array(rows * cols);
      for (let i = 0; i < rows * cols; i++) {
        const l = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
        const v = Math.pow(Math.min(1, l * 1.2), 0.8);
        target[i] = v < 0.07 ? ' ' : PORTRAIT_RAMP[Math.min(PORTRAIT_RAMP.length - 1, Math.floor(v * PORTRAIT_RAMP.length))];
      }
      setGrid({ target, rows, cols, order: target.map(() => Math.random()) });
    };
    return () => { alive = false; };
  }, [src, cols]);

  // El tamaño de letra se ajusta para que las columnas llenen el ancho (JetBrains Mono: 0,6 em por carácter).
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => { el.style.setProperty('--ascii-size', `${el.clientWidth / (cols * 0.6)}px`); });
    ro.observe(el);
    return () => ro.disconnect();
  }, [cols]);

  useEffect(() => {
    if (!grid || !pre.current) return undefined;
    const { target, rows, cols: cs, order } = grid;
    const text = progress => {
      let out = '';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cs; x++) {
          const i = y * cs + x;
          const ch = target[i];
          if (ch === ' ' || order[i] < progress) out += ch;
          else out += order[i] < progress + 0.25 ? PORTRAIT_RAMP[(Math.random() * PORTRAIT_RAMP.length) | 0] : ' ';
        }
        out += '\n';
      }
      return out;
    };
    if (reduce || !visible) {
      pre.current.textContent = text(reduce ? 1 : pre.current.dataset.done ? 1 : 0);
      return undefined;
    }
    let raf = 0;
    let start = 0;
    let last = 0;
    const done = pre.current.dataset.done === '1';
    const mouse = { x: -1, y: -1 };
    const onMove = e => {
      const r = pre.current.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * cs;
      mouse.y = ((e.clientY - r.top) / r.height) * rows;
    };
    pre.current.addEventListener('pointermove', onMove);
    const loop = t => {
      raf = requestAnimationFrame(loop);
      if (!start) start = t;
      if (t - last < 40) return;
      last = t;
      const p = done ? 1.3 : Math.min(1.3, (t - start) / 1600);
      if (p < 1.3) {
        pre.current.textContent = text(p);
        return;
      }
      pre.current.dataset.done = '1';
      // Al terminar: solo los caracteres cerca del ratón cambian.
      const chars = text(1.3).split('');
      if (mouse.x >= 0) {
        for (let y = Math.max(0, (mouse.y | 0) - 4); y < Math.min(rows, mouse.y + 4); y++) {
          for (let x = Math.max(0, (mouse.x | 0) - 7); x < Math.min(cs, mouse.x + 7); x++) {
            const idx = y * (cs + 1) + x;
            if (chars[idx] !== ' ' && Math.random() < 0.35) chars[idx] = PORTRAIT_RAMP[(Math.random() * PORTRAIT_RAMP.length) | 0];
          }
        }
      }
      pre.current.textContent = chars.join('');
    };
    raf = requestAnimationFrame(loop);
    const el = pre.current;
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
    };
  }, [grid, reduce, visible]);

  return (
    <figure ref={box} className={`ascii-portrait ${className}`} data-ui>
      <pre ref={pre} role="img" aria-label={label} />
    </figure>
  );
}

/* ------------------------------------------------------------------ terminal al estilo Rich -------------------------------- */

// Tablas con bordes redondeados como las de Textualize Rich: anchos calculados con el texto real de cada idioma.
export function richTable(headers, rows) {
  const w = headers.map((h, c) => Math.max(h.length, ...rows.map(r => String(r[c]).length)) + 2);
  const line = (l, m, r) => l + w.map(n => '─'.repeat(n)).join(m) + r;
  const row = cells => '│' + cells.map((v, c) => ` ${String(v).padEnd(w[c] - 1)}`).join('│') + '│';
  return [line('╭', '┬', '╮'), row(headers), line('├', '┼', '┤'), ...rows.map(row), line('╰', '┴', '╯')];
}

export const bar = (value, max, size = 14) => {
  const n = Math.round((value / max) * size);
  return '█'.repeat(n) + '░'.repeat(size - n);
};

// Un terminal que va añadiendo líneas de un registro (las de `feed`) cada pocos segundos.
export function RichTerminal({ title, lines, feed = [], label, className = '' }) {
  const reduce = useReducedMotion();
  const box = useRef(null);
  const visible = useVisible(box, '0px');
  const [n, setN] = useState(Math.min(3, feed.length));
  useEffect(() => {
    if (reduce || !visible || feed.length === 0) return undefined;
    const id = setInterval(() => setN(v => v + 1), 2200);
    return () => clearInterval(id);
  }, [reduce, visible, feed.length]);
  const shown = feed.length ? Array.from({ length: Math.min(4, n) }, (_, i) => feed[(n - Math.min(4, n) + i) % feed.length]) : [];
  return (
    <figure ref={box} className={`rich ${className}`} data-ui aria-label={label}>
      <figcaption className="rich-bar"><span>{title}</span><span>bash</span></figcaption>
      <pre className="rich-body">
        {lines.map((segs, i) => (
          <span key={i} className="ln">
            {segs.map(([text, cls], j) => <span key={j} className={cls}>{text}</span>)}
            {'\n'}
          </span>
        ))}
        {shown.map((segs, i) => (
          <span key={`f${n}-${i}`} className={`ln${i === shown.length - 1 && !reduce ? ' ln-new' : ''}`}>
            {segs.map(([text, cls], j) => <span key={j} className={cls}>{text}</span>)}
            {'\n'}
          </span>
        ))}
        <span className="cursor" aria-hidden="true">▍</span>
      </pre>
    </figure>
  );
}

/* ------------------------------------------------------------------ campo de caracteres (textmode) ------------------------ */

// Un campo de caracteres animado con ruido; la palabra `word` aparece dentro con el color de acento, y el ratón lo agita.
export function TextField({ word = '570', ink = '#5b5a56', accent = '#FF5A1F', font = '"Space Mono", monospace', label, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const visible = useVisible(ref, '80px');
  const shared = useRef({ mouse: { x: -1e4, y: -1e4 } });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const s = shared.current;
    const CW = 11;
    const CH = 18;
    const RAMP = ' .·:-=+*#%';
    const fit = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.max(1, r.width * dpr);
      canvas.height = Math.max(1, r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.w = r.width;
      s.h = r.height;
      s.cols = Math.ceil(r.width / CW);
      s.rows = Math.ceil(r.height / CH);
      // Máscara de la palabra, del tamaño de la rejilla.
      const m = document.createElement('canvas');
      m.width = s.cols;
      m.height = s.rows;
      const mc = m.getContext('2d', { willReadFrequently: true });
      mc.fillStyle = '#fff';
      mc.textAlign = 'center';
      mc.textBaseline = 'middle';
      mc.font = `800 ${Math.floor(s.rows * 0.95)}px Archivo, sans-serif`;
      mc.save();
      mc.scale(1.7, 1);
      mc.fillText(word, s.cols * 0.7 / 1.7, s.rows * 0.54);
      mc.restore();
      const md = mc.getImageData(0, 0, s.cols, s.rows).data;
      s.mask = new Float32Array(s.cols * s.rows).map((_, i) => md[i * 4 + 3] / 255);
    };
    const draw = t => {
      const time = t / 1000;
      ctx.clearRect(0, 0, s.w, s.h);
      ctx.font = `500 15px ${font}`;
      ctx.textBaseline = 'top';
      const hot = [];
      ctx.fillStyle = ink;
      for (let y = 0; y < s.rows; y++) {
        for (let x = 0; x < s.cols; x++) {
          const n = (Math.sin(x * 0.11 + time * 0.7) + Math.sin(y * 0.23 - time * 0.5) + Math.sin((x + y) * 0.06 + time * 0.35)) / 6 + 0.5;
          const dx = x * CW - s.mouse.x;
          const dy = y * CH - s.mouse.y;
          const ripple = Math.max(0, 1 - Math.hypot(dx, dy) / 160) * 0.6;
          const m = s.mask[y * s.cols + x];
          const v = Math.min(0.999, n * 0.42 + ripple + m * 0.62);
          const ch = RAMP[Math.floor(v * RAMP.length)];
          if (ch === ' ') continue;
          if (m > 0.5) hot.push([ch, x, y]);
          else ctx.fillText(ch, x * CW, y * CH);
        }
      }
      ctx.fillStyle = accent;
      for (const [ch, x, y] of hot) ctx.fillText(ch, x * CW, y * CH);
    };
    fit();
    s.draw = draw;
    draw(0);
    const ro = new ResizeObserver(() => { fit(); draw(performance.now()); });
    ro.observe(canvas);
    const onMove = e => {
      const r = canvas.getBoundingClientRect();
      s.mouse.x = e.clientX - r.left;
      s.mouse.y = e.clientY - r.top;
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => {
      ro.disconnect();
      removeEventListener('pointermove', onMove);
    };
  }, [word, ink, accent, font]);

  useEffect(() => {
    const s = shared.current;
    if (reduce || !visible || !s.draw) return undefined;
    let raf = 0;
    let last = 0;
    const loop = t => {
      raf = requestAnimationFrame(loop);
      if (t - last < 33) return;
      last = t;
      s.draw(t);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce, visible]);

  return <canvas ref={ref} className={`textfield ${className}`} role="img" aria-label={label} />;
}
