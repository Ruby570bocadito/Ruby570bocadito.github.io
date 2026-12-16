import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useT } from '../i18n.jsx';
import { soc } from './socdata.js';

// Una imagen real, sin filtros: se descubre de abajo arriba al entrar en pantalla y se acerca un poco con el ratón.
export function ImageReveal({ src, alt, w, h, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`reveal-img ${className}`}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <img src={src} alt={alt} width={w} height={h} decoding="async" />
    </motion.span>
  );
}

// Tira de capturas reales que se desliza sola (se para al pasar el ratón; quieta con movimiento reducido).
export function Reel({ items, label }) {
  const { tr } = useT();
  return (
    <div className="reel" role="region" aria-label={label}>
      <div className="reel-track">
        {[0, 1].map(copy => (
          <ul key={copy} className="reel-set" aria-hidden={copy === 1 ? 'true' : undefined}>
            {items.map(([name, caption, w, h]) => (
              <li key={name}>
                <figure>
                  <img src={soc(name)} alt={copy ? '' : tr(caption)} width={w} height={h} decoding="async" />
                  <figcaption>{tr(caption)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export const youtubeId = url => url.match(/(?:youtu\.be\/|v=)([\w-]{11})/)?.[1];

// Vídeo de YouTube que solo se carga al pulsar (youtube-nocookie): la portada es la miniatura real del vídeo.
export function LiteVideo({ url, title, poster }) {
  const { lang } = useT();
  const [on, setOn] = useState(false);
  const id = youtubeId(url);
  if (on && id) {
    return (
      <div className="lite-video is-on">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${lang}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className="lite-video" onClick={() => setOn(true)} aria-label={lang === 'es' ? `Reproducir el vídeo de ${title}` : `Play the ${title} video`}>
      <img src={poster} alt="" width="1280" height="720" decoding="async" />
      <span className="lite-play" aria-hidden="true"><i /></span>
    </button>
  );
}
