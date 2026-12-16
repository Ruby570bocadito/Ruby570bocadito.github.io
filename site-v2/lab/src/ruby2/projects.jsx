import { FEATURED } from '../data.js';
import { useT } from '../i18n.jsx';
import { SectionHead, Stats } from '../sections.jsx';
import { ExternalLinks, Meta, Reveal, asset } from '../shared.jsx';
import { LiteVideo } from './media.jsx';

// Lapsed (inteligencia de amenazas) en grande; el resto en una lista corta. Ghostrun y Tinta ya están en Premios.
const MAIN = 'lapsed';
const REST = ['friendlypear', 'throwaway', 'errata'];
const T = {
  es: {
    title: 'Proyectos de hackatón', lead: 'Siete hackatones en siete semanas, de octubre a diciembre de 2026. El más cercano al SOC, primero.',
    why: 'Inteligencia de amenazas: dominios caducados de programas de ayuda que hoy sirven apuestas.',
    rest: 'Los demás proyectos',
    note: 'Ghostrun y Tinta están en Premios. En la Megahackatón de Diverxia trabajamos un día en equipo y no hay repositorio público.'
  },
  en: {
    title: 'Hackathon projects', lead: 'Seven hackathons in seven weeks, October to December 2026. The one closest to SOC work comes first.',
    why: 'Threat intelligence: lapsed domains of aid programmes that now serve gambling.',
    rest: 'The other projects',
    note: 'Ghostrun and Tinta are under Awards. At Diverxia’s Megahackatón we worked as a team for a day and there is no public repository.'
  }
};

export function HackProjects() {
  const { tr, lang } = useT();
  const s = T[lang];
  const pick = id => FEATURED.find(p => p.id === id);
  const p = pick(MAIN);
  return (
    <section id="work" className="sec hp" aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead id="work" title={s.title} lead={s.lead} />
        <Reveal as="article" className="hp-row">
          <LiteVideo url={p.links[0].href} title={p.name} poster={asset(p.img)} />
          <div className="hp-copy">
            <h3>{p.name}</h3>
            <p className="hack-event">{p.kicker}</p>
            <p className="hp-why">{s.why}</p>
            <p>{tr(p.text)}</p>
            <Stats items={p.stats} />
            <Meta items={p.chips} />
            <ExternalLinks links={p.links.slice(1)} />
          </div>
        </Reveal>
        <h3 className="sub">{s.rest}</h3>
        <ul className="hp-list">
          {REST.map((id, i) => {
            const q = pick(id);
            return (
              <Reveal as="li" key={id} i={i}>
                <LiteVideo url={q.links[0].href} title={q.name} poster={asset(q.img)} />
                <div>
                  <h4>{q.name}</h4>
                  <p className="hack-event">{q.kicker.split(' · ')[0]}</p>
                  <p>{tr(q.text).split('. ')[0]}.</p>
                  <ExternalLinks links={q.links.slice(1)} />
                </div>
              </Reveal>
            );
          })}
        </ul>
        <p className="hp-note">{s.note}</p>
      </div>
    </section>
  );
}
