import { useT } from '../i18n.jsx';
import { SectionHead } from '../sections.jsx';
import { Reveal, asset } from '../shared.jsx';
import { AWARDS3 } from './socdata.js';

const T = {
  es: { title: 'Premios', lead: 'Tres reconocimientos en 2026, en dos hackatones, cada uno con su certificado.' },
  en: { title: 'Awards', lead: 'Three awards in 2026, at two hackathons, each with its certificate.' }
};

// Los dos premios de Ghostrun juntos (mismo hackatón) y la Mención de Honor de Tinta.
export function AwardsRuby() {
  const { tr, lang } = useT();
  const s = T[lang];
  return (
    <section id="awards" className="sec awards2" aria-labelledby="awards-h">
      <div className="wrap">
        <SectionHead id="awards" title={s.title} lead={s.lead} />
        <div className="aw-list">
          {AWARDS3.map((a, i) => (
            <Reveal as="article" key={a.id} i={i} className={`aw${a.imgs.length > 1 ? ' is-double' : ''}`}>
              <div className="aw-imgs">
                {a.imgs.map(([src, w, h, alt]) => (
                  <a key={src} href={asset(src)} target="_blank" rel="noreferrer" className="aw-img">
                    <img src={asset(src)} alt={tr(alt)} width={w} height={h} />
                  </a>
                ))}
              </div>
              <div className="aw-copy">
                <h3>{tr(a.title)}</h3>
                <p className="aw-what"><a href={a.href} target="_blank" rel="noreferrer">{a.project}</a> · {a.event}</p>
                <p className="aw-when">{tr(a.when)}</p>
                <p>{tr(a.note)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
