import { AsciiGem } from '../ascii.jsx';
import { EMAIL, HERO, NAME } from '../data.js';
import { useT } from '../i18n.jsx';
import { About, Awards, Certs, Contact, Footer, Hackathons, Proof, Red, Skills, Timeline, Tools } from '../sections.jsx';
import { ContactLinks, CvButton, Header, Reveal, asset } from '../shared.jsx';
import '../styles/base.css';
import '../styles/ruby.css';

// Ruby: casi negro y rubí. La idea sale de su alias, Ruby570: un rubí tallado que three.js dibuja con caracteres.
const DITHER = ['#0D0B0C', '#4A0C25', '#E0115F', '#F4EEEA'];

export default function Ruby() {
  const { t, tr, lang } = useT();
  return (
    <div className="page v-ruby" id="top">
      <Header />
      <main>
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <Reveal as="h1" id="hero-h">{NAME}</Reveal>
              <Reveal as="p" i={1} className="hero-role">{t('role')} · {t('place')}</Reveal>
              <Reveal as="p" i={2} className="hero-sub">{tr(HERO.sub)}</Reveal>
              <Reveal i={3} className="hero-actions">
                <CvButton />
                <a className="btn-ghost" href={`mailto:${EMAIL}`}>{t('write')}</a>
              </Reveal>
              <Reveal i={4}><ContactLinks className="hero-contacts" /></Reveal>
            </div>
            <figure className="hero-art">
              <AsciiGem label={lang === 'es' ? 'Un rubí tallado dibujado con caracteres ASCII' : 'A cut ruby drawn with ASCII characters'} />
              <figcaption>{lang === 'es' ? 'ruby570, mi alias en GitHub, tallado en caracteres' : 'ruby570, my GitHub handle, cut in characters'}</figcaption>
            </figure>
          </div>
          <div className="wrap"><Proof className="hero-proof" /></div>
        </section>
        <Awards layout="ledger" />
        <Hackathons layout="index" dither={DITHER} />
        <Tools layout="rows" dither={DITHER} />
        <Timeline layout="table" />
        <Skills />
        <Certs />
        <Red />
        <About media={<img src={asset('img/avatar-sign.webp')} alt={lang === 'es' ? 'Rafa en arcilla con un cartel de Blue Team' : 'Rafa in clay holding a Blue Team sign'} width="800" height="1200" />} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
