import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CONTACTS, CV, EMAIL, NAME } from './data.js';
import { useT } from './i18n.jsx';

export const asset = p => `./${p}`;

/* ------------------------------------------------------------------ cabecera ---------------------------------------------- */

export function LangToggle() {
  const { lang, setLang, t } = useT();
  return (
    <div className="lang" role="group" aria-label={t('lang.label')}>
      {['es', 'en'].map(l => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

export function CvButton({ className = '' }) {
  const { t } = useT();
  return (
    <a className={`btn ${className}`} href={asset(CV.href)} download={CV.file} aria-label={t('cv')}>
      <span className="cv-full" aria-hidden="true">{t('cv')}</span><span className="cv-short" aria-hidden="true">CV</span>
    </a>
  );
}

export function Header({ brand = NAME, nav, aside }) {
  const { t } = useT();
  const links = nav ?? [['#work', t('nav.work')], ['#awards', t('nav.awards')], ['#about', t('nav.about')], ['#contact', t('nav.contact')]];
  const [current, setCurrent] = useState('');
  const key = links.map(l => l[0]).join();
  useEffect(() => {
    const els = links.map(([h]) => document.getElementById(h.slice(1))).filter(Boolean);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setCurrent(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return (
    <header className="hdr">
      <div className="hdr-in">
        <a className="brand" href="#top">{brand}</a>
        <nav className="nav" aria-label={t('nav.label')}>
          {links.map(([href, label]) => <a key={href} href={href} className={current === href.slice(1) ? 'is-current' : undefined} aria-current={current === href.slice(1) ? 'true' : undefined}>{label}</a>)}
        </nav>
        <div className="hdr-end">
          {aside}
          <LangToggle />
          <CvButton className="btn-small" />
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ contacto ---------------------------------------------- */

export function ContactLinks({ className = '', showValues = false }) {
  const { tr } = useT();
  return (
    <ul className={`contacts ${className}`}>
      {CONTACTS.map(c => (
        <li key={c.id}>
          <a href={c.href} target={c.id === 'email' ? undefined : '_blank'} rel="noreferrer">
            <span className="contacts-label">{c.label}</span>
            {showValues && <span className="contacts-value">{tr(c.value)}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function EmailCopy({ className = '' }) {
  const { t } = useT();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch { /* sin portapapeles: el enlace mailto sigue ahí */ }
  };
  return <button type="button" className={`btn-ghost ${className}`} onClick={copy} aria-live="polite">{done ? t('copied') : t('copy')}</button>;
}

/* ------------------------------------------------------------------ movimiento -------------------------------------------- */

// Entrada de cada parte de una sección: sube 24px y aparece, una vez, escalonada por `i`.
export function Reveal({ as = 'div', i = 0, className, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -4% 0px' }}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ dithering --------------------------------------------- */

const BAYER8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21
];
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));

// Una imagen real con una capa de dithering ordenado (Bayer 8×8) en los colores de la paleta encima.
// Al pasar el ratón o enfocar el enlace, la capa se va y se ve la imagen original.
export function DitherImage({ src, alt, w, h, colors, scale = 3, className = '', eager = false }) {
  const canvas = useRef(null);
  const key = colors.join(',');
  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.onload = () => {
      const c = canvas.current;
      if (!alive || !c) return;
      const cw = Math.max(1, Math.round(img.naturalWidth / scale));
      const ch = Math.max(1, Math.round(img.naturalHeight / scale));
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, cw, ch);
      const data = ctx.getImageData(0, 0, cw, ch);
      const d = data.data;
      const pal = colors.map(hex);
      const n = pal.length - 1;
      for (let y = 0; y < ch; y++) {
        for (let x = 0; x < cw; x++) {
          const i = (y * cw + x) * 4;
          const l = (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          const v = Math.min(0.9999, Math.pow(l, 0.9)) * n;
          const base = Math.floor(v);
          const step = v - base > (BAYER8[(y & 7) * 8 + (x & 7)] + 0.5) / 64 ? 1 : 0;
          const col = pal[Math.min(n, base + step)];
          d[i] = col[0];
          d[i + 1] = col[1];
          d[i + 2] = col[2];
          d[i + 3] = 255;
        }
      }
      ctx.putImageData(data, 0, 0);
      c.dataset.ready = '1';
    };
    return () => { alive = false; };
  }, [src, scale, key]);
  return (
    <span className={`dither ${className}`}>
      <img src={src} alt={alt} width={w} height={h} decoding="async" />
      <canvas ref={canvas} aria-hidden="true" />
    </span>
  );
}

/* ------------------------------------------------------------------ utilidades -------------------------------------------- */

export function Meta({ items, className = 'meta' }) {
  const { tr } = useT();
  return <p className={className}>{items.map(tr).join(' · ')}</p>;
}

export function ExternalLinks({ links, className = 'links' }) {
  const { tr } = useT();
  return (
    <p className={className}>
      {links.map(l => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{tr(l.label).replace('▶ ', '')}</a>
      ))}
    </p>
  );
}

export function useVisible(ref, margin = '200px') {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return visible;
}
