import { TextField } from '../ascii.jsx';
import { EMAIL, HERO, NAME } from '../data.js';
import { useT } from '../i18n.jsx';
import { About, Awards, Certs, Contact, Footer, Hackathons, Proof, Red, Skills, Timeline, Tools } from '../sections.jsx';
import { ContactLinks, CvButton, DitherImage, Header, Reveal, asset } from '../shared.jsx';
import '../styles/base.css';
import '../styles/signal.css';

// Signal: negro y naranja señal, el más llamativo. Nombre enorme en Archivo ancho y un campo de caracteres vivo con el 570 de Ruby570.
const DITHER = ['#0F0F0F', '#5A2008', '#FF5A1F', '#F3F0EA'];

export default function Signal() {
  const { t, tr, lang } = useT();
  return (
    <div className="page v-signal" id="top">
      <Header />
      <main>
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap">
            <Reveal as="h1" id="hero-h">{NAME}</Reveal>
            <div className="hero-row">
              <Reveal as="p" i={1} className="hero-role">{t('role')}<br />{t('place')}</Reveal>
              <Reveal as="p" i={2} className="hero-sub">{tr(HERO.sub)}</Reveal>
              <Reveal i={3} className="hero-actions">
                <CvButton />
                <a className="btn-ghost" href={`mailto:${EMAIL}`}>{t('write')}</a>
              </Reveal>
            </div>
            <Reveal i={3} className="hero-field">
              <TextField word="570" ink="#4a4744" accent="#FF5A1F" label={lang === 'es' ? 'Campo de caracteres animado con el número 570' : 'Animated field of characters showing the number 570'} />
            </Reveal>
            <div className="hero-foot">
              <ContactLinks className="hero-contacts" />
              <p className="hero-note">{lang === 'es' ? '570 viene de Ruby570, mi alias. El campo reacciona al ratón.' : '570 comes from Ruby570, my handle. The field reacts to your pointer.'}</p>
            </div>
          </div>
          <div className="wrap"><Proof className="hero-proof" /></div>
        </section>
        <Awards layout="band" />
        <Hackathons layout="rows" dither={DITHER} />
        <Tools layout="stack" />
        <Timeline layout="list" />
        <Skills />
        <Certs />
        <Red />
        <About
          media={(
            <a href={asset('img/avatar-sign.webp')} target="_blank" rel="noreferrer" className="about-dither">
              <DitherImage src={asset('img/avatar-sign.webp')} alt={lang === 'es' ? 'Rafa en arcilla con un cartel de Blue Team' : 'Rafa in clay holding a Blue Team sign'} w={800} h={1200} colors={DITHER} scale={4} />
            </a>
          )}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
