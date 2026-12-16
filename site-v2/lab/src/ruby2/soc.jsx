import { motion, useReducedMotion } from 'motion/react';
import { useT } from '../i18n.jsx';
import { SectionHead } from '../sections.jsx';
import { Reveal } from '../shared.jsx';
import { ImageReveal } from './media.jsx';
import { COVERAGE_TOTALS, LAB, SEVERITY, TACTICS, TOOLS, TRIAGE, soc } from './socdata.js';

const EASE = [0.22, 1, 0.36, 1];
const T = {
  es: {
    toolsTitle: 'Mis herramientas de SOC', toolsLead: 'Cuatro herramientas propias, una por fase: detectar y correlacionar, analizar la red, hacer forense y endurecer. Las capturas usan los datos de demostración de su documentación.',
    code: 'Ver el código',
    covTitle: 'Cobertura de MITRE ATT&CK', covLead: 'Las reglas de bluetardigrade, contadas en su repositorio. Así sé qué vigilo y qué no.',
    chart: 'Reglas por táctica de ATT&CK', rules: 'reglas', rule: 'regla',
    covNote: 'Una regla puede no llevar táctica: hay 113 etiquetas de táctica en 125 reglas. Desarrollo de recursos no tiene reglas porque ocurre fuera de la red que vigilo.',
    sev: 'Reglas por gravedad', seeData: 'Ver los datos en una tabla', tactic: 'Táctica',
    triTitle: 'Así trío una alerta', triLead: 'Con una prueba sintética de mi repositorio, no con un incidente real: el volcado de LSASS con comsvcs.dll. Es la misma prueba que el CI repite en cada cambio.',
    evTitle: 'El evento de la prueba', ruleTitle: 'La regla que tiene que saltar',
    labTitle: 'Mi laboratorio', sources: 'Fuentes', engine: 'Detección', outputs: 'Dónde lo veo', tests: 'Lo que prueban las 138 pruebas del CI', tools: 'Herramientas, con contexto'
  },
  en: {
    toolsTitle: 'My SOC tools', toolsLead: 'Four tools of my own, one per phase: detect and correlate, analyse the network, do forensics and harden. Screenshots use the demo data from their documentation.',
    code: 'View the code',
    covTitle: 'MITRE ATT&CK coverage', covLead: 'bluetardigrade’s rules, counted in its repository. This is how I know what I watch and what I don’t.',
    chart: 'Rules per ATT&CK tactic', rules: 'rules', rule: 'rule',
    covNote: 'A rule may carry no tactic: there are 113 tactic tags across 125 rules. Resource development has no rules because it happens outside the network I watch.',
    sev: 'Rules by severity', seeData: 'See the data as a table', tactic: 'Tactic',
    triTitle: 'How I triage an alert', triLead: 'With a synthetic test from my repository, not a real incident: an LSASS dump with comsvcs.dll. It is the same test that CI replays on every change.',
    evTitle: 'The test event', ruleTitle: 'The rule that must fire',
    labTitle: 'My lab', sources: 'Sources', engine: 'Detection', outputs: 'Where I see it', tests: 'What the 138 CI tests cover', tools: 'Tools, with context'
  }
};
const useS = () => T[useT().lang];

/* ------------------------------------------------------------------ herramientas -------------------------------------------- */

// La primera en grande (captura y texto lado a lado); las otras tres en una fila, con su captura encima.
export function SocTools() {
  const { tr } = useT();
  const s = useS();
  return (
    <section id="soc" className="sec soc" aria-labelledby="soc-h">
      <div className="wrap">
        <SectionHead id="soc" title={s.toolsTitle} lead={s.toolsLead} />
        <div className="bento">
          {TOOLS.map((x, i) => (
            <Reveal as="article" key={x.id} i={i % 3} className={`bento-item${i === 0 ? ' is-main' : ''}`}>
              <a className="bento-shot" href={x.url} target="_blank" rel="noreferrer">
                <ImageReveal src={soc(x.img)} alt={`${x.tool} · ${tr(x.phase)}`} w={x.w} h={x.h} />
              </a>
              <div className="bento-copy">
                <h3>{x.tool}</h3>
                <p className="bento-phase">{tr(x.phase)}</p>
                <p>{tr(x.text)}</p>
                <ul>{x.points.map(p => <li key={tr(p)}>{tr(p)}</li>)}</ul>
                <a className="arrow" href={x.url} target="_blank" rel="noreferrer">{s.code}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ cobertura de ATT&CK ------------------------------------ */

export function AttackCoverage() {
  const { tr, lang } = useT();
  const s = useS();
  const reduce = useReducedMotion();
  const max = Math.max(...TACTICS.map(t => t.n));
  const total = SEVERITY.reduce((a, b) => a + b.n, 0);
  return (
    <section id="attack" className="sec cov" aria-labelledby="cov-h">
      <div className="wrap">
        <SectionHead id="cov" title={s.covTitle} lead={s.covLead} />
        <dl className="cov-totals">
          {COVERAGE_TOTALS.map((c, i) => (
            <Reveal key={tr(c.label)} i={i}>
              <dt>{lang === 'en' && c.en ? c.en : c.n}</dt>
              <dd>{tr(c.label)}</dd>
            </Reveal>
          ))}
        </dl>
        <div className="cov-grid">
          <figure className="cov-chart">
            <figcaption>{s.chart}</figcaption>
            <ul className="bars">
              {TACTICS.map((t, i) => (
                <li key={t.id} className={t.n === 0 ? 'is-zero' : t.n === max ? 'is-max' : ''} aria-label={`${tr(t.label)}: ${t.n} ${t.n === 1 ? s.rule : s.rules}`}>
                  <span className="bar-label" aria-hidden="true">{tr(t.label)}</span>
                  <span className="bar-track" aria-hidden="true">
                    <motion.span
                      className="bar-fill"
                      style={{ width: `${(t.n / max) * 100}%` }}
                      initial={reduce ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
                      transition={{ duration: 0.9, delay: i * 0.045, ease: EASE }}
                    />
                  </span>
                  <span className="bar-value" aria-hidden="true">{t.n}</span>
                </li>
              ))}
            </ul>
            <p className="cov-note">{s.covNote}</p>
          </figure>
          <figure className="sev">
            <figcaption>{s.sev}</figcaption>
            <div className="sev-bar" role="img" aria-label={SEVERITY.map(v => `${tr(v.label)}: ${v.n}`).join(', ')}>
              {SEVERITY.map((v, i) => (
                <motion.span
                  key={v.id}
                  style={{ flexGrow: v.n, background: v.color }}
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: EASE }}
                />
              ))}
            </div>
            <ul className="sev-legend">
              {SEVERITY.map(v => (
                <li key={v.id}>
                  <i style={{ background: v.color }} aria-hidden="true" />
                  <b>{v.n}</b>
                  <span>{tr(v.label)} · {Math.round((v.n / total) * 100)} %</span>
                </li>
              ))}
            </ul>
            <details className="cov-table">
              <summary>{s.seeData}</summary>
              <table>
                <thead><tr><th scope="col">{s.tactic}</th><th scope="col">ID</th><th scope="col">{s.rules}</th></tr></thead>
                <tbody>{TACTICS.map(t => <tr key={t.id}><td>{tr(t.label)}</td><td>{t.id}</td><td>{t.n}</td></tr>)}</tbody>
              </table>
            </details>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ caso de triaje -------------------------------------------- */

export function TriageCase() {
  const { tr } = useT();
  const s = useS();
  return (
    <section id="triage" className="sec triage" aria-labelledby="triage-h">
      <div className="wrap">
        <SectionHead id="triage" title={s.triTitle} lead={s.triLead} />
        <div className="triage-grid">
          <div className="triage-evidence">
            <dl className="triage-facts">
              {TRIAGE.facts.map(([k, v]) => (
                <div key={tr(k)}><dt>{tr(k)}</dt><dd>{tr(v)}</dd></div>
              ))}
            </dl>
            <figure className="triage-code">
              <figcaption>{s.evTitle}</figcaption>
              <pre><code>{TRIAGE.event}</code></pre>
            </figure>
            <figure className="triage-code">
              <figcaption>{s.ruleTitle}</figcaption>
              <pre><code>{TRIAGE.rule}</code></pre>
            </figure>
          </div>
          <ol className="triage-steps">
            {TRIAGE.steps.map((st, i) => (
              <Reveal as="li" key={tr(st.title)} i={i}>
                <h3>{tr(st.title)}</h3>
                <p>{tr(st.text)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ laboratorio ----------------------------------------------- */

function Link({ i }) {
  const reduce = useReducedMotion();
  return (
    <span className="lab-link" aria-hidden="true">
      <motion.span
        className="lab-link-line"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 + i * 0.25, ease: EASE }}
      />
    </span>
  );
}

export function LabMap() {
  const { tr } = useT();
  const s = useS();
  const node = (n, i, core) => (
    <Reveal key={tr(n.name)} i={i} className={`lab-node${core ? ' is-core' : ''}`}>
      <b>{tr(n.name)}</b>
      <span>{tr(n.text)}</span>
    </Reveal>
  );
  return (
    <section id="lab" className="sec lab" aria-labelledby="lab-h">
      <div className="wrap">
        <SectionHead id="lab" title={s.labTitle} lead={tr(LAB.honest)} />
        <div className="lab-flow" data-ui>
          <div className="lab-col"><h3>{s.sources}</h3>{LAB.sources.map((n, i) => node(n, i))}</div>
          <Link i={0} />
          <div className="lab-col lab-mid"><h3>{s.engine}</h3>{node(LAB.engine, 1, true)}</div>
          <Link i={1} />
          <div className="lab-col"><h3>{s.outputs}</h3>{LAB.outputs.map((n, i) => node(n, i + 2))}</div>
        </div>
        <div className="lab-grid">
          <div>
            <h3>{s.tests}</h3>
            <ul className="lab-attacks">{LAB.tests.map(a => <li key={tr(a)}>{tr(a)}</li>)}</ul>
            <p className="lab-training">{tr(LAB.training)}</p>
          </div>
          <div>
            <h3>{s.tools}</h3>
            <dl className="lab-tools">
              {LAB.tools.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{tr(v)}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
