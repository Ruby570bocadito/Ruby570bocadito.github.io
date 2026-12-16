import portrait from '../../assets/avatar-black.webp';
import { AsciiPortrait } from '../ascii.jsx';
import { EMAIL, HERO, NAME } from '../data.js';
import { useT } from '../i18n.jsx';
import PixelBlast from '../reactbits/PixelBlast.jsx';
import '../reactbits/PixelBlast.css';
import { About, Awards, Certs, Contact, Footer, Hackathons, Proof, Red, Skills, Timeline, Tools } from '../sections.jsx';
import { ContactLinks, CvButton, Header, Reveal, asset } from '../shared.jsx';
import '../styles/base.css';
import '../styles/phosphor.css';

// Phosphor: negro verdoso y lima (el verde de Peri). Tu avatar de arcilla, pasado por Muse Image a fondo negro, en caracteres.
const DITHER = ['#0A0D09', '#25380F', '#B6F23A', '#EAF2E3'];

export default function Phosphor() {
  const { t, tr, lang } = useT();
  return (
    <div className="page v-phosphor" id="top">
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
              <AsciiPortrait src={portrait} cols={84} label={lang === 'es' ? 'Retrato de Rafa en arcilla, dibujado con caracteres' : 'Clay portrait of Rafa, drawn with characters'} />
              <figcaption>{lang === 'es' ? 'Mi avatar de arcilla, dibujado con caracteres. Pasa el ratón por encima.' : 'My clay avatar, drawn with characters. Move your pointer over it.'}</figcaption>
            </figure>
          </div>
          <div className="wrap"><Proof className="hero-proof" /></div>
        </section>
        <Hackathons layout="rows" dither={DITHER} />
        <Awards layout="band" />
        <Tools layout="rows" dither={DITHER} />
        <Skills />
        <Timeline layout="list" />
        <Certs />
        <Red />
        <About media={<img src={asset('img/avatar-sign.webp')} alt={lang === 'es' ? 'Rafa en arcilla con un cartel de Blue Team' : 'Rafa in clay holding a Blue Team sign'} width="800" height="1200" />} />
        <Contact
          art={(
            <div className="pixel-wrap" aria-hidden="true">
              <PixelBlast variant="square" pixelSize={5} color="#B6F23A" patternScale={2.4} patternDensity={0.9} speed={0.35} edgeFade={0.35} transparent hoverEffect="reveal" glow={0.2} twinkle={0.15} />
            </div>
          )}
        />
      </main>
      <Footer />
    </div>
  );
}
