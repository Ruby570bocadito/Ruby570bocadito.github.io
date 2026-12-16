import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Magnet from '../../../src/reactbits/Magnet.jsx';
import { AsciiGem } from '../ascii.jsx';
import { EMAIL, NAME } from '../data.js';
import { useT } from '../i18n.jsx';
import { AwardsRuby } from '../ruby2/awards.jsx';
import { Journey } from '../ruby2/journey.jsx';
import { Reel } from '../ruby2/media.jsx';
import { HackProjects } from '../ruby2/projects.jsx';
import { AttackCoverage, LabMap, SocTools } from '../ruby2/soc.jsx';
import { ABOUT2, HERO2, PROOF2, REEL, SKILLS2 } from '../ruby2/socdata.js';
import { About, Certs, Contact, Footer, Red, Skills } from '../sections.jsx';
import { ContactLinks, CvButton, Header, Reveal, asset } from '../shared.jsx';
import '../styles/base.css';
import '../styles/ruby.css';
import '../styles/ruby2.css';

// Ruby 3: orden y recortes de la 2.ª revisión de RRHH (rrhh-review/opinion-rrhh-2.md): las cuatro herramientas visibles
// sin pulsar nada (el caso de triaje se quitó a petición de Rafa), premios unidos, proyectos y trayectoria más cortos,
// y la etapa Red Team plegada al final. Todo lo que se cuenta está comprobado en sus repositorios.
export default function Ruby() {
  const { t, tr, lang } = useT();
  const es = lang === 'es';
  const hero = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const gemY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const nav = [['#soc', 'SOC'], ['#work', t('nav.work')], ['#awards', t('nav.awards')], ['#journey', es ? 'Trayectoria' : 'Journey'], ['#contact', t('nav.contact')]];
  return (
    <div className="page v-ruby v-ruby2" id="top">
      <Header nav={nav} aside={<a className="hdr-fct" href="#contact"><i aria-hidden="true" />{es ? 'Prácticas FCT' : 'FCT internship'}</a>} />
      <main>
        <section className="hero" aria-labelledby="hero-h" ref={hero}>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <Reveal as="h1" id="hero-h">{NAME}</Reveal>
              <Reveal as="p" i={1} className="hero-role">{tr(HERO2.role)}</Reveal>
              <Reveal as="p" i={2} className="hero-avail"><i aria-hidden="true" />{tr(HERO2.available)}</Reveal>
              <Reveal as="p" i={3} className="hero-sub">{tr(HERO2.sub)}</Reveal>
              <Reveal i={4} className="hero-actions">
                <Magnet padding={60} magnetStrength={3}><CvButton /></Magnet>
                <a className="btn-ghost" href={`mailto:${EMAIL}`}>{t('write')}</a>
              </Reveal>
              <Reveal i={5}><ContactLinks className="hero-contacts" /></Reveal>
            </div>
            <motion.figure className="hero-art" style={{ y: reduce ? 0 : gemY }}>
              <AsciiGem label={es ? 'Un rubí tallado dibujado con caracteres ASCII' : 'A cut ruby drawn with ASCII characters'} />
              <figcaption>{es ? 'Ruby570bocadito, mi alias en GitHub, tallado en caracteres' : 'Ruby570bocadito, my GitHub handle, cut in characters'}</figcaption>
            </motion.figure>
          </div>
          <div className="wrap">
            <ul className="proof hero-proof">
              {PROOF2.map((p, i) => (
                <Reveal as="li" i={i + 2} key={i}>
                  <b>{tr(p.big)}</b>
                  <span>{tr(p.small)}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
        <Reel items={REEL} label={es ? 'Capturas de mis herramientas' : 'Screenshots of my tools'} />
        <SocTools />
        <LabMap />
        <AttackCoverage />
        <HackProjects />
        <AwardsRuby />
        <Skills groups={SKILLS2} />
        <Certs shots={4} udemy={false} />
        <Journey />
        <About paragraphs={ABOUT2} media={<img src={asset('img/avatar-sign.webp')} alt={es ? 'Rafa en arcilla con un cartel de Blue Team' : 'Rafa in clay holding a Blue Team sign'} width="800" height="1200" />} />
        <Contact />
        <Red />
      </main>
      <Footer big={NAME} old="./antiguo/" />
    </div>
  );
}
