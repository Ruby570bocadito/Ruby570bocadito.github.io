import portrait from '../../assets/avatar-black.webp';
import { AsciiPortrait, RichTerminal, bar, richTable } from '../ascii.jsx';
import { AWARDS, EMAIL, HACKATHONS, HERO, NAME } from '../data.js';
import { useT } from '../i18n.jsx';
import Dither from '../reactbits/Dither.jsx';
import '../reactbits/Dither.css';
import { About, Awards, Certs, Contact, Footer, Hackathons, Proof, Red, Skills, Timeline, Tools } from '../sections.jsx';
import { ContactLinks, CvButton, Header, Reveal } from '../shared.jsx';
import '../styles/base.css';
import '../styles/blueteam.css';

// Blue Team: azul marino, cian y ámbar para los premios. Un terminal al estilo de Textualize Rich sobre un fondo con dithering.
const DITHER = ['#06101C', '#123A5A', '#4CC9F0', '#E7EEF7'];
const DAY = 864e5;

// Alertas de ejemplo de mi laboratorio, con el formato de bluetardigrade.
const FEED = [
  ['03:12:44', 'alta', 'T1059.001', { es: 'PowerShell codificado lanzado desde Word', en: 'Encoded PowerShell launched from Word' }],
  ['03:12:51', 'media', 'T1071.004', { es: 'Consultas DNS con forma de túnel', en: 'DNS queries shaped like a tunnel' }],
  ['03:13:02', 'alta', 'T1053.005', { es: 'Tarea programada nueva: «OneDriveUpdate»', en: 'New scheduled task: “OneDriveUpdate”' }],
  ['03:13:40', 'baja', 'T1082', { es: 'Enumeración del sistema con systeminfo', en: 'System discovery with systeminfo' }],
  ['03:14:05', 'crítica', 'T1003.001', { es: 'Acceso a la memoria de lsass.exe', en: 'Memory access to lsass.exe' }]
];
const SEV = { alta: 'high', media: 'medium', baja: 'low', crítica: 'critical' };

export default function BlueTeam() {
  const { t, tr, lang } = useT();
  const es = lang === 'es';
  const table = richTable(
    [es ? 'Premio' : 'Award', es ? 'Proyecto' : 'Project', es ? 'Evento' : 'Event'],
    AWARDS.map(a => [tr(a.title), a.project, a.event.replace(' Builder’s Challenge', '').replace(' High School Hackathon', '')])
  );
  const width = Math.max(...HACKATHONS.map(e => e.title.length));
  const lines = [
    [['$ ', 'k'], ['whoami', '']],
    [[`${NAME} · ${t('role')} · Málaga`, 'b']],
    [['']],
    [['$ ', 'k'], [es ? 'rafa premios' : 'rafa awards', '']],
    ...table.map((row, i) => [[row, i === 1 ? 'h' : i === 0 || i === 2 || i === table.length - 1 ? 'm' : 'g']]),
    [['']],
    [['$ ', 'k'], [es ? 'rafa hackatones --2026' : 'rafa hackathons --2026', '']],
    ...HACKATHONS.map(e => {
      const days = Math.round((new Date(e.end) - new Date(e.start)) / DAY) + 1;
      return [[e.title.padEnd(width + 2), 'b'], [bar(days, 10, 10), 'k'], [` ${days} ${es ? (days === 1 ? 'día' : 'días') : days === 1 ? 'day' : 'days'}`, 'm']];
    }),
    [['']],
    [['$ ', 'k'], ['tail -f bluetardigrade/alerts.log', '']],
    [[es ? '# alertas de ejemplo de mi laboratorio' : '# sample alerts from my lab', 'm']]
  ];
  const feed = FEED.map(([time, sev, tech, msg]) => [
    [`${time}  `, 'm'],
    [(es ? sev : SEV[sev]).padEnd(9), sev === 'baja' ? 'm' : 'r'],
    [tech.padEnd(11), 'k'],
    [tr(msg), 'b']
  ]);

  return (
    <div className="page v-blueteam" id="top">
      <Header />
      <main>
        <section className="hero" aria-labelledby="hero-h">
          <div className="hero-bg" aria-hidden="true">
            <Dither palette={['#06101C', '#0A1A2D', '#0E2540', '#123456']} colorNum={4} pixelSize={3} waveSpeed={0.025} waveFrequency={2.4} waveAmplitude={0.28} mouseRadius={0.5} mouseEffect="erase" clickRipple={false} />
          </div>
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
            <Reveal i={2} className="hero-term">
              <RichTerminal title="rafa@soc: ~" lines={lines} feed={feed} label={es ? 'Terminal con mis premios, mis hackatones y alertas de ejemplo' : 'Terminal with my awards, my hackathons and sample alerts'} />
            </Reveal>
          </div>
          <div className="wrap"><Proof className="hero-proof" /></div>
        </section>
        <Tools layout="rows" />
        <Awards layout="ledger" />
        <Hackathons layout="index" dither={DITHER} />
        <Timeline layout="table" />
        <Skills />
        <Certs />
        <Red />
        <About media={<AsciiPortrait src={portrait} cols={72} label={es ? 'Retrato de Rafa en arcilla, dibujado con caracteres' : 'Clay portrait of Rafa, drawn with characters'} />} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
