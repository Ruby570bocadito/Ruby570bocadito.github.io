import { Fragment, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ABOUT, AWARDS, CERT_IMAGES, CERTS, EMAIL, EVENTS, FEATURED, MORE, PROJECTS, PROOF, RED, SKILLS, UDEMY } from './data.js';
import { useT } from './i18n.jsx';
import { ContactLinks, CvButton, DitherImage, EmailCopy, ExternalLinks, Meta, Reveal, asset } from './shared.jsx';

// El contenido trae algún emoji (🥈, 🏅); en estas versiones se quitan.
const clean = s => String(s).replace(/^[^\p{L}\p{N}]+/u, '').replace(/\s*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\s*/gu, ' ').trim();
const num = (v, lang) => Number(v).toLocaleString(lang === 'es' ? 'es-ES' : 'en-US');

// El título aparece palabra a palabra (sube y se enciende); el lector de pantalla lee el título entero (aria-label).
export function SectionHead({ id, title, lead }) {
  const reduce = useReducedMotion();
  const words = String(title).split(' ');
  return (
    <div className="sec-head">
      <h2 id={`${id}-h`} className="split" aria-label={title}>
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-w" aria-hidden="true">
              <motion.span
                initial={reduce ? false : { opacity: 0, y: '0.4em' }}
                whileInView={{ opacity: 1, y: '0em' }}
                viewport={{ once: true, margin: '0px 0px 10% 0px' }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </h2>
      {lead && <Reveal as="p" i={1} className="lead">{lead}</Reveal>}
    </div>
  );
}

export function Proof({ className = '' }) {
  const { tr } = useT();
  return (
    <ul className={`proof ${className}`}>
      {PROOF.map((p, i) => (
        <Reveal as="li" i={i + 2} key={i}>
          <b>{tr(p.big)}</b>
          <span>{tr(p.small)}</span>
        </Reveal>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ premios ----------------------------------------------- */

export function Awards({ layout = 'ledger', when }) {
  const { t, tr } = useT();
  return (
    <section id="awards" className={`sec awards awards-${layout}`} aria-labelledby="awards-h">
      <div className="wrap">
        <SectionHead id="awards" title={t('awards.title')} lead={t('awards.lead')} />
        <ul className="award-list">
          {AWARDS.map((a, i) => (
            <Reveal as="li" i={i} key={a.id} className="award">
              <a className="award-img" href={asset(a.img)} target="_blank" rel="noreferrer">
                <img src={asset(a.img)} alt={t('awards.cert', { x: `${tr(a.title)} · ${a.project}` })} width={a.w} height={a.h} />
              </a>
              <div className="award-copy">
                <h3>{tr(a.title)}</h3>
                <p className="award-what"><a href={a.href} target="_blank" rel="noreferrer">{a.project}</a> · {a.event}</p>
                <p className="award-when">{tr(when?.[a.id] ?? a.when)}</p>
                <p className="award-note">{tr(a.note)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ proyectos de hackatón --------------------------------- */

export function Stats({ items }) {
  const { tr, lang } = useT();
  return (
    <dl className="stats">
      {items.map(s => (
        <div key={tr(s.label)}>
          <dt>{num(s.to, lang)}{s.suffix ?? ''}</dt>
          <dd>{tr(s.label)}</dd>
        </div>
      ))}
    </dl>
  );
}

function HackCopy({ p, Heading = 'h3' }) {
  const { tr } = useT();
  return (
    <>
      <Heading className="hack-name">{p.name}</Heading>
      <p className="hack-event">{p.kicker}</p>
      {p.award && <p className="hack-award">{clean(tr(p.award))}</p>}
      <p className="hack-text">{tr(p.text)}</p>
      <Stats items={p.stats} />
      <Meta items={p.chips} />
      <ExternalLinks links={p.links} />
    </>
  );
}

export function Hackathons({ layout = 'index', dither }) {
  const { t, tr } = useT();
  const [active, setActive] = useState(0);
  const p = FEATURED[active];
  const onKey = e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const n = (active + (e.key === 'ArrowDown' ? 1 : -1) + FEATURED.length) % FEATURED.length;
    setActive(n);
    document.getElementById(`hk-${FEATURED[n].id}`)?.focus();
  };
  const shot = (q, eager) => (
    <a className="hack-shot" href={q.links[0].href} target="_blank" rel="noreferrer" aria-label={t('hack.watch', { x: q.name })}>
      <DitherImage src={asset(q.img)} alt={t('hack.watch', { x: q.name })} w={1280} h={720} colors={dither} scale={3} eager={eager} />
    </a>
  );
  return (
    <section id="work" className={`sec hack hack-${layout}`} aria-labelledby="work-h">
      <div className="wrap">
        <SectionHead id="work" title={t('hack.title')} lead={t('hack.lead')} />
        {layout === 'index' ? (
          <div className="hack-grid">
            <div className="hack-list" role="tablist" aria-label={t('hack.pick')} aria-orientation="vertical" onKeyDown={onKey}>
              {FEATURED.map((q, i) => (
                <button
                  key={q.id}
                  id={`hk-${q.id}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="hack-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                >
                  <span className="hl-name">{q.name}</span>
                  <span className="hl-event">{q.kicker.split(' · ')[0]}</span>
                  {q.award && <span className="hl-award">{clean(tr(q.award)).split(' · ')[0]}</span>}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={p.id}
                id="hack-panel"
                role="tabpanel"
                aria-labelledby={`hk-${p.id}`}
                className="hack-panel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {shot(p, true)}
                <div className="hack-body"><HackCopy p={p} /></div>
              </motion.article>
            </AnimatePresence>
          </div>
        ) : (
          <div className="hack-rows">
            {FEATURED.map((q, i) => (
              <Reveal as="article" key={q.id} className={`hack-row${i % 2 ? ' is-flip' : ''}`}>
                {shot(q, false)}
                <div className="hack-body"><HackCopy p={q} /></div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ herramientas Blue Team -------------------------------- */

export function Tools({ layout = 'rows', dither }) {
  const { t, tr } = useT();
  return (
    <section id="tools" className={`sec tools tools-${layout}`} aria-labelledby="tools-h">
      <div className="wrap">
        <SectionHead id="tools" title={t('tools.title')} lead={t('tools.lead')} />
        <div className="tool-list">
          {PROJECTS.map((p, i) => (
            <Reveal as="article" key={p.name} className={`tool${i % 2 ? ' is-flip' : ''}`}>
              <a className="tool-shot" href={p.url} target="_blank" rel="noreferrer" aria-label={`${t('tools.github')}: ${p.name}`}>
                {dither
                  ? <DitherImage src={asset(`img/${p.img}`)} alt={p.name} w={p.w} h={p.h} colors={dither} scale={2} />
                  : <img src={asset(`img/${p.img}`)} alt={p.name} width={p.w} height={p.h} />}
              </a>
              <div className="tool-copy">
                <h3>{p.name}</h3>
                <p className="tool-tag">{tr(p.tagline)}</p>
                <p className="tool-text">{tr(p.text)}</p>
                <p className="tool-metric"><b>{p.metric.to}{p.metric.suffix ?? ''}</b> {tr(p.metric.label)}</p>
                <Meta items={p.chips} />
                <a className="arrow" href={p.url} target="_blank" rel="noreferrer">{t('tools.github')}</a>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal as="h3" className="sub">{t('tools.more')}</Reveal>
        <ul className="more">
          {MORE.map((m, i) => (
            <Reveal as="li" i={i} key={m.name}>
              <a href={m.url} target="_blank" rel="noreferrer">
                <b>{m.name}</b>
                <span>{tr(m.text)}</span>
                <small>{tr(m.meta)}</small>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ hackatones y competiciones ---------------------------- */

export function Timeline({ layout = 'table' }) {
  const { t, tr } = useT();
  const rows = [...EVENTS].reverse();
  const result = e => (e.badge ? clean(tr(e.badge)) : t('time.done'));
  return (
    <section id="timeline" className={`sec timeline timeline-${layout}`} aria-labelledby="timeline-h">
      <div className="wrap">
        <SectionHead id="timeline" title={t('time.title')} lead={t('time.lead')} />
        {layout === 'table' ? (
          <Reveal className="tl-scroll">
            <table className="tl-table">
              <thead><tr><th scope="col">{t('time.when')}</th><th scope="col">{t('time.what')}</th><th scope="col">{t('time.result')}</th></tr></thead>
              <tbody>
                {rows.map(e => (
                  <tr key={e.title} className={e.badge ? 'is-win' : ''}>
                    <td>{tr(e.when)}</td>
                    <td>
                      <b>{e.url ? <a href={e.url} target="_blank" rel="noreferrer">{e.title}</a> : e.title}</b>
                      <span>{tr(e.text)}</span>
                    </td>
                    <td>{result(e)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        ) : (
          <ol className="tl-list">
            {rows.map((e, i) => (
              <Reveal as="li" i={i % 3} key={e.title} className={e.badge ? 'is-win' : ''}>
                <span className="tl-when">{tr(e.when)}</span>
                <h3>{e.url ? <a href={e.url} target="_blank" rel="noreferrer">{e.title}</a> : e.title}</h3>
                <p>{tr(e.text)}</p>
                <span className="tl-result">{result(e)}</span>
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ habilidades, certificaciones, Red Team ----------------- */

export function Skills({ groups = SKILLS }) {
  const { t, tr } = useT();
  return (
    <section id="skills" className="sec skills" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionHead id="skills" title={t('skills.title')} lead={t('skills.lead')} />
        <div className="skill-cols">
          {groups.map((g, i) => (
            <Reveal key={g.id} i={i} className={`skill skill-${g.id}`}>
              <h3>{tr(g.title)}</h3>
              <p className="skill-note">{tr(g.note)}</p>
              <ul>{g.chips.map(c => <li key={tr(c)}>{tr(c)}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certs({ shots = 4, udemy = true }) {
  const { t, tr } = useT();
  return (
    <section id="certs" className="sec certs" aria-labelledby="certs-h">
      <div className="wrap">
        <SectionHead id="certs" title={t('certs.title')} />
        <div className="cert-grid">
          <ul className="cert-list">
            {CERTS.map((c, i) => (
              <Reveal as="li" i={i % 4} key={i}>
                <b>{c.title ? tr(c.title) : tr(c.org)}</b>
                {c.title && <span>{tr(c.org)}</span>}
                {c.items && <span className="cert-items">{c.items.map(tr).join(' · ')}</span>}
                {c.state && <small>{tr(c.state)}</small>}
              </Reveal>
            ))}
          </ul>
          <div className="cert-shots">
            {CERT_IMAGES.filter((c, i) => shots >= 4 || i === 0 || /ethical|hackerrank/i.test(String(c.img))).slice(0, shots).map((c, i) => (
              <Reveal key={c.img} i={i} as="a" href={asset(c.img)} target="_blank" rel="noreferrer" className="cert-shot">
                <img src={asset(c.img)} alt={`${tr(c.title)} · ${tr(c.org)}`} width="1304" height="1002" />
              </Reveal>
            ))}
          </div>
        </div>
        {udemy && <details className="udemy">
          <summary>{t('certs.udemy')}</summary>
          <ul>{UDEMY.map(u => <li key={u}>{u}</li>)}</ul>
        </details>}
      </div>
    </section>
  );
}

export function Red() {
  const { t, lang } = useT();
  return (
    <section id="red" className="sec red" aria-labelledby="red-h">
      <div className="wrap">
        <details className="red-box">
          <summary><h2 id="red-h">{t('red.title')}</h2><span className="red-count">{RED.length}</span></summary>
          <p className="lead">{t('red.lead')}</p>
          <ul className="red-list">
            {RED.map(r => (
              <li key={r.name}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  <b>{r.name}</b>
                  {lang === 'es' && <span>{r.text}</span>}
                  <small>{r.meta}</small>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ sobre mí y contacto ----------------------------------- */

export function About({ media, paragraphs = ABOUT.paragraphs }) {
  const { t, tr } = useT();
  return (
    <section id="about" className="sec about" aria-labelledby="about-h">
      <div className="wrap about-grid">
        <Reveal className="about-media">{media}</Reveal>
        <div className="about-copy">
          <Reveal as="h2" id="about-h">{t('about.title')}</Reveal>
          {paragraphs.map((p, i) => <Reveal as="p" i={i + 1} key={i}>{tr(p)}</Reveal>)}
          <Reveal as="blockquote" i={4}>{tr(ABOUT.quote)}</Reveal>
          <dl className="facts">
            {ABOUT.facts.map(f => (
              <div key={tr(f.k)}><dt>{tr(f.k)}</dt><dd>{tr(f.v)}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Contact({ art }) {
  const { t } = useT();
  return (
    <section id="contact" className="sec contact" aria-labelledby="contact-h">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <Reveal as="h2" id="contact-h">{t('contact.title')}</Reveal>
          <Reveal as="p" i={1} className="lead">{t('contact.lead')}</Reveal>
          <Reveal i={2}><a className="big-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a></Reveal>
          <Reveal i={3} className="contact-actions"><CvButton /><EmailCopy /></Reveal>
        </div>
        <div className="contact-side">
          {art}
          <ContactLinks showValues className="contact-links" />
        </div>
      </div>
    </section>
  );
}

export function Footer({ big, old }) {
  const { t, lang } = useT();
  return (
    <footer className="foot">
      {big && <p className="foot-big" aria-hidden="true">{big}</p>}
      <div className="wrap foot-in">
        <p className="foot-name">Rafael Gálvez Silipo</p>
        <p>{t('footer')}</p>
        {old && <a href={old}>{lang === 'es' ? 'Portfolio anterior' : 'Previous portfolio'}</a>}
        <a href="#top">{lang === 'es' ? 'Volver arriba' : 'Back to top'}</a>
      </div>
    </footer>
  );
}
