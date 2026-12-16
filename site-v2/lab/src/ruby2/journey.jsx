import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useT } from '../i18n.jsx';
import { SectionHead } from '../sections.jsx';
import { Reveal, asset } from '../shared.jsx';
import { ImageReveal } from './media.jsx';
import { JOURNEY, soc } from './socdata.js';

const T = {
  es: { title: 'Mi trayectoria', lead: 'De programar videojuegos con 10 años a construir herramientas de SOC. La línea se llena a medida que bajas.' },
  en: { title: 'My journey', lead: 'From coding video games at 10 to building SOC tools. The line fills up as you scroll.' }
};

const src = img => (img.startsWith('soc:') ? soc(img.slice(4)) : asset(img));

// Línea de tiempo vertical: la fecha a un lado de la línea y la historia al otro; la línea se rellena con el scroll.
export function Journey() {
  const { tr, lang } = useT();
  const s = T[lang];
  const box = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 75%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <section id="journey" className="sec journey" aria-labelledby="journey-h">
      <div className="wrap">
        <SectionHead id="journey" title={s.title} lead={s.lead} />
        <div className="jr" ref={box}>
          <div className="jr-line" aria-hidden="true">
            <motion.div className="jr-fill" style={{ scaleY: reduce ? 1 : fill }} />
          </div>
          <ol className="jr-list">
            {JOURNEY.map((j, i) => (
              <li key={tr(j.title)} className={`jr-item${i % 2 ? ' is-left' : ''}${j.win ? ' is-win' : ''}${j.next ? ' is-next' : ''}`}>
                <Reveal className="jr-date"><span>{tr(j.when)}</span></Reveal>
                <span className="jr-dot" aria-hidden="true" />
                <Reveal i={1} className="jr-card">
                  <h3>{tr(j.title)}</h3>
                  <p className="jr-when-m">{tr(j.when)}</p>
                  <p>{tr(j.text)}</p>
                  {j.img && <ImageReveal src={src(j.img)} alt={tr(j.title)} w={j.w} h={j.h} className="jr-img" />}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
