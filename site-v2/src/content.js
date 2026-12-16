// Todo el texto de la web, en español e inglés. Un texto traducible es { es, en }; lo que no cambia con el idioma
// (nombres, enlaces, tecnologías) va tal cual. Los textos de la interfaz (botones, etiquetas) están en src/i18n.jsx.
export { RED } from './red.js';

// Avatares de Rafa en arcilla, como Peri (generados con Muse Image a partir de sus fotos), dentro de public/. Con null se ven las iniciales.
export const AVATAR = 'img/avatar.webp'; // la credencial del inicio
export const AVATAR_SIGN = 'img/avatar-sign.webp'; // la polaroid de "Sobre mí", con el cartel BLUE TEAM ya dibujado

export const LINKS = {
  email: 'rafagasi09@gmail.com',
  github: 'https://github.com/Ruby570bocadito',
  linkedin: 'https://www.linkedin.com/in/rafael-g%C3%A1lvez-silipo-07445a409/',
  cv: '/cv.pdf'
};

export const NAV = [
  { id: 'inicio', label: { es: 'Inicio', en: 'Home' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'logros', label: { es: 'Logros', en: 'Achievements' } },
  { id: 'habilidades', label: { es: 'Habilidades', en: 'Skills' } },
  { id: 'biblioteca', label: { es: 'Biblioteca', en: 'Library' } },
  { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } }
];

export const HERO = {
  roles: { es: ['Blue Team', 'analista SOC', 'threat hunter', 'DFIR'], en: ['Blue Team', 'SOC analyst', 'threat hunter', 'DFIR'] },
  sub: {
    es: 'Estudiante de ciberseguridad en Málaga. Construyo las herramientas que detectan, investigan y responden a los ataques.',
    en: 'Cybersecurity student in Málaga, Spain. I build the tools that detect, investigate and respond to attacks.'
  },
  stats: [
    { to: 125, label: { es: 'reglas ATT&CK en bluetardigrade', en: 'ATT&CK rules in bluetardigrade' } },
    { to: 25, suffix: '+', label: { es: 'repositorios públicos', en: 'public repositories' } },
    { to: 7, label: { es: 'hackatones en 2026, con 3 premios', en: 'hackathons in 2026, with 3 awards' } }
  ]
};

// "Lo último que he construido": una pestaña por proyecto, del más reciente al más antiguo. img: miniatura de su vídeo (public/img).
// award: el premio, si lo hubo (sale como distintivo en la pestaña y en la ficha). peri: true muestra la animación de Peri revisando mensajes.
export const FEATURED = [
  {
    id: 'lapsed', emoji: '🔗', name: 'Lapsed', img: 'img/ft-lapsed.webp',
    kicker: 'Blind Spot Hackathon · 12 – 13 dic 2026',
    text: {
      es: 'Cuando se cierra un programa de ayuda, nadie vigila los dominios a los que enlazaban sus páginas. Lapsed los encuentra, comprueba cada uno y redacta avisos para los que siguen en riesgo: enlaces de usaid.gov que hoy llevan a webs de apuestas.',
      en: 'When an aid program shuts down, no one watches the domains its pages linked to. Lapsed finds them, checks each one and drafts warnings for the ones still at risk: usaid.gov links that now lead to gambling sites.'
    },
    stats: [
      { to: 820, label: { es: 'dominios externos comprobados', en: 'outside domains checked' } },
      { to: 50, label: { es: 'ya caducados (6,1 %)', en: 'already lapsed (6.1 %)' } },
      { to: 9, label: { es: 'hoy sirven apuestas', en: 'now serve gambling' } },
      { to: 498, label: { es: 'dominios del Banco Mundial como control', en: 'World Bank domains as a control' } }
    ],
    chips: ['Python', 'OSINT', 'RDAP', { es: 'Inteligencia de amenazas', en: 'Threat intelligence' }],
    links: [
      { label: { es: '▶ Vídeo de 2 min', en: '▶ 2-minute video' }, href: 'https://youtu.be/Ad6YvAR3mbo' },
      { label: { es: 'Web y comprobador', en: 'Site and checker' }, href: 'https://ruby570bocadito.github.io/lapsed/' },
      { label: { es: 'Código', en: 'Code' }, href: 'https://github.com/Ruby570bocadito/lapsed' }
    ]
  },
  {
    id: 'errata', emoji: '✉️', name: 'Errata', img: 'img/ft-errata.webp',
    kicker: 'Ryze Hacks 2026',
    text: {
      es: 'Una app que sabe tu respuesta equivocada antes de que la escribas. Encuentra la regla oculta detrás de tus errores, sella su predicción en un sobre y, cuando aciertas a fallar, te enseña tu bug como código. Sin chatbot y sin servidor: todo corre en el móvil.',
      en: 'An app that knows your wrong answer before you write it. It finds the hidden rule behind your mistakes, seals its prediction in an envelope and, when it calls it, shows you your bug as code. No chatbot and no server: everything runs on the phone.'
    },
    stats: [
      { to: 140, label: { es: 'bugs como reglas ejecutables', en: 'bugs as executable rules' } },
      { to: 42, label: { es: 'microhabilidades de 8 a 18 años', en: 'micro-skills for ages 8 to 18' } },
      { to: 0, label: { es: 'servidores y rastreadores', en: 'servers and trackers' } },
      { to: 3, label: { es: 'aciertos seguidos y tu bug queda arreglado', en: 'right answers in a row and your bug is patched' } }
    ],
    chips: ['TypeScript', { es: 'Inferencia bayesiana', en: 'Bayesian inference' }, { es: 'Síntesis de programas', en: 'Program synthesis' }, 'Offline'],
    links: [
      { label: { es: '▶ Vídeo de 77 s', en: '▶ 77-second video' }, href: 'https://youtu.be/lGfQpL4aVEo' },
      { label: { es: 'Probar', en: 'Try it' }, href: 'https://errata-two.vercel.app' },
      { label: { es: 'Código', en: 'Code' }, href: 'https://github.com/Ruby570bocadito/errata' }
    ]
  },
  {
    id: 'ghostrun', emoji: '👻', name: 'Ghostrun', img: 'img/ft-ghostrun.webp',
    kicker: 'Global AI Builder’s Challenge · 21 – 28 nov 2026',
    award: { es: '🥈 2.º puesto general · Best AI Agent', en: '🥈 2nd place overall · Best AI Agent' },
    text: {
      es: 'Fantasmas con IA juegan tu juego antes que nadie. Pegas el enlace y cuatro jugadores con personalidad (el Novato, el Speedrunner, el Impaciente…) lo juegan a la vez, piensan en voz alta y te enseñan dónde se atascarán los jugadores reales, con su repetición y cómo arreglarlo.',
      en: 'AI ghosts play your game first. Paste the link and four players with a personality (the Newbie, the Speedrunner, the Impatient…) play it at once, think out loud and show you where real players will get stuck, with a replay and a suggested fix.'
    },
    stats: [
      { to: 27, suffix: '/30', label: { es: 'fallos plantados encontrados', en: 'planted flaws found' } },
      { to: 1, suffix: '/30', label: { es: 'falsas alarmas', en: 'false alarms' } },
      { to: 45, suffix: ' s', label: { es: 'de media por partida de prueba', en: 'per playtest on average' } },
      { to: 13, label: { es: 'partidas reales en la demo pública', en: 'real playtests in the public demo' } }
    ],
    chips: ['JavaScript', { es: 'Agentes de IA', en: 'AI agents' }, 'Meta Model API', 'Game testing'],
    links: [
      { label: { es: '▶ Vídeo de 2,5 min', en: '▶ 2.5-minute video' }, href: 'https://youtu.be/ibNYpprsoWI' },
      { label: 'Demo', href: 'https://huggingface.co/spaces/Ruby570/ghostrun' },
      { label: 'Devpost', href: 'https://devpost.com/software/ghostrun' },
      { label: { es: 'Código', en: 'Code' }, href: 'https://github.com/Ruby570bocadito/ghostrun' }
    ]
  },
  {
    id: 'throwaway', emoji: '🎭', name: 'Throwaway', img: 'img/ft-throwaway.webp',
    kicker: 'Firebase Hybrid AI Hackathon · Google',
    text: {
      es: 'Antes de publicar algo anónimo, deja que una IA intente desenmascararte. Gemini Nano protege tu borrador en el dispositivo y un Gemini en la nube hace de atacante, solo sobre lo que vas a publicar: tu estilo de escritura y las pistas de ubicación de tus fotos.',
      en: 'Before you post anonymously, let an AI try to unmask you. Gemini Nano protects your draft on the device and a cloud Gemini plays the attacker, only on what you would post: your writing style and the location clues in your photos.'
    },
    stats: [
      { to: 10, label: { es: 'candidatos en la rueda de reconocimiento', en: 'candidates in the attacker’s lineup' } },
      { to: 16, label: { es: 'zonas de la foto revisadas en el móvil', en: 'photo tiles checked on the device' } },
      { to: 0, label: { es: 'borradores originales enviados a la nube', en: 'original drafts sent to the cloud' } },
      { to: 2, label: { es: 'idiomas: español e inglés', en: 'languages: Spanish and English' } }
    ],
    chips: ['TypeScript', 'Firebase AI Logic', 'Gemini Nano', 'MediaPipe'],
    links: [
      { label: { es: '▶ Vídeo', en: '▶ Video' }, href: 'https://youtu.be/g9BGaIio3pU' },
      { label: 'Web', href: 'https://throwaway-hybrid.web.app' },
      { label: { es: 'Código', en: 'Code' }, href: 'https://github.com/Ruby570bocadito/throwaway' }
    ]
  },
  {
    id: 'tinta', emoji: '🐙', name: 'Tinta', img: 'img/ft-tinta.webp',
    kicker: 'Veritas AI High School Hackathon · AI + Health',
    award: { es: '🏅 Mención de Honor · beca de 1.500 $', en: '🏅 Honorable Mention · $1,500 scholarship' },
    text: {
      es: 'Una prueba de escritura con el dedo, de dos minutos, que orienta sobre señales de Alzheimer: mide cuánto tiempo pasa el dedo en el aire y cuántas veces se levanta, no la velocidad. Y dice con honestidad cuándo no puede saberlo. Todo en el móvil, sin enviar datos.',
      en: 'A two-minute finger-writing check that screens for signs of Alzheimer’s: it measures how long the finger stays in the air and how often it lifts, not speed. And it says honestly when it cannot tell. All on the phone, no data sent.'
    },
    stats: [
      { to: 1000, suffix: '+', label: { es: 'proyectos en la competición', en: 'projects in the competition' } },
      { to: 75, suffix: '+', label: { es: 'países participantes', en: 'countries taking part' } },
      { to: 174, label: { es: 'personas en el dataset clínico DARWIN', en: 'people in the DARWIN clinical dataset' } },
      { to: 18, label: { es: 'personas probadas en móviles reales', en: 'people tested on real phones' } }
    ],
    chips: ['Python', 'scikit-learn', 'React', 'Android'],
    links: [
      { label: { es: '▶ Vídeo', en: '▶ Video' }, href: 'https://youtu.be/wcvMvbPzyQg' },
      { label: { es: 'Probar', en: 'Try it' }, href: 'https://ruby570bocadito.github.io/Tinta-Veritas-AI-Hackaton/' },
      { label: { es: 'Código', en: 'Code' }, href: 'https://github.com/Ruby570bocadito/Tinta-Veritas-AI-Hackaton' }
    ]
  },
  {
    id: 'friendlypear', emoji: '🍐', icon: 'img/peri-icon.png', name: 'FriendlyPear', img: 'img/ft-friendlypear.webp', peri: true,
    kicker: 'Meta Global AI Developer Hackathon · Indie track',
    text: {
      es: 'Peri es una pera de arcilla que vive en tu móvil: frena las estafas antes de que se mueva el dinero y pregunta a la familia antes de cualquier paso arriesgado. Pensado para proteger a personas mayores.',
      en: 'Peri is a clay pear who lives in your phone: she stops scams before any money moves and checks with the family before anything risky happens. Built to protect older adults.'
    },
    stats: [
      { to: 91, suffix: ' %', label: { es: 'de 200 estafas nuevas detectadas', en: 'of 200 unseen scams flagged' } },
      { to: 4, suffix: ' %', label: { es: 'de falsas alarmas', en: 'false alarms' } },
      { to: 6, label: { es: 'modelos de Meta, uno por tarea', en: 'Meta models, one job each' } },
      { to: 401, label: { es: 'tests automatizados', en: 'automated tests' } }
    ],
    chips: ['Kotlin', 'Android', { es: 'IA en el dispositivo', en: 'On-device AI' }, 'Español · English'],
    links: [
      { label: { es: '▶ Demo de 3 min', en: '▶ 3-minute demo' }, href: 'https://youtu.be/RylxfEh_EoI' },
      { label: 'Web', href: 'https://ruby570bocadito.github.io/FriendlyPear/' },
      { label: { es: 'Código', en: 'Code' }, href: 'https://github.com/Ruby570bocadito/FriendlyPear' }
    ]
  }
];

export const PROJECTS = [
  {
    emoji: '🐻',
    logo: 'logos/bluetardigrade.svg',
    name: 'bluetardigrade',
    tagline: { es: 'Un SOC autoalojado para endpoints Windows', en: 'A self-hosted SOC for Windows endpoints' },
    text: {
      es: 'Sensor ETW en Rust, motor de detección en Go y consola en vivo. Correlación de kill chain, puntuación de riesgo por equipo y evidencias forenses por cada alerta.',
      en: 'Rust ETW sensor, Go detection engine and a live console. Kill-chain correlation, per-host risk scoring and a forensic evidence bundle for every alert.'
    },
    metric: { to: 125, label: { es: 'reglas mapeadas a MITRE ATT&CK', en: 'rules mapped to MITRE ATT&CK' } },
    chips: ['Rust', 'Go', 'Next.js', 'ETW', 'ATT&CK'],
    img: 'bluetardigrade.webp', w: 1600, h: 1000,
    bar: { es: 'bluetardigrade — alertas', en: 'bluetardigrade — alerts' },
    url: 'https://github.com/Ruby570bocadito/bluetardigrade'
  },
  {
    emoji: '🦈',
    logo: 'logos/soc-shark.svg',
    name: 'SOC Shark',
    tagline: { es: 'Tu red, explicada en lenguaje sencillo', en: 'Your network, explained in plain language' },
    text: {
      es: 'Una alternativa a Wireshark para analistas SOC: conversaciones en vez de paquetes, y alertas agrupadas en historias con qué hacer y su técnica ATT&CK.',
      en: 'A Wireshark alternative for SOC analysts: conversations instead of packets, and alerts grouped into stories with what to do and their ATT&CK technique.'
    },
    metric: { to: 3, label: { es: 'sistemas en vivo: Windows, Linux y macOS', en: 'live platforms: Windows, Linux and macOS' } },
    chips: ['Rust', 'JA4', 'Beaconing', 'DNS tunneling'],
    img: 'socshark.webp', w: 1440, h: 860,
    bar: { es: 'soc-shark — explicación', en: 'soc-shark — explanation' },
    url: 'https://github.com/Ruby570bocadito/soc-shark'
  },
  {
    emoji: '🔬',
    logo: 'logos/sabueso.svg',
    name: 'Sabueso',
    tagline: { es: 'Forense de Windows para peritos', en: 'Windows forensics for expert witnesses' },
    text: {
      es: 'De la imagen de disco al informe pericial firmado: gestión de casos, cadena de custodia demostrable, RAM, Sigma y YARA, súper-timeline y narrativa ATT&CK.',
      en: 'From disk image to signed expert report: case management, provable chain of custody, RAM, Sigma and YARA, super-timeline and an ATT&CK narrative.'
    },
    metric: { to: 20, suffix: '+', label: { es: 'módulos de artefactos', en: 'artifact modules' } },
    chips: ['DFIR', 'Sigma', 'YARA', 'STIX 2.1'],
    img: 'forense.webp', w: 1400, h: 900,
    bar: { es: 'sabueso — resumen del caso', en: 'sabueso — case summary' },
    url: 'https://github.com/Ruby570bocadito/Sabueso-Framework'
  },
  {
    emoji: '🏰',
    name: 'Adarve',
    tagline: { es: 'Auditoría y hardening de Windows y Linux', en: 'Windows and Linux auditing and hardening' },
    text: {
      es: 'Antes se llamaba Bastion. Puntuación de postura mapeada a ATT&CK, vista de superficie de ataque y hardening seguro con prueba en seco, copia previa y rollback automático. Listo para CI/CD.',
      en: 'Formerly Bastion. Posture score mapped to ATT&CK, attack-surface view and safe hardening with a dry run, a backup first and automatic rollback. CI/CD-ready.'
    },
    metric: { to: 161, label: { es: 'controles de seguridad', en: 'security controls' } },
    chips: ['Go', 'Hardening', 'Windows Server', 'CI/CD'],
    img: 'bastion.webp', w: 1280, h: 1000,
    bar: { es: 'adarve — consola', en: 'adarve — console' },
    url: 'https://github.com/Ruby570bocadito/Advare'
  }
];

export const MORE = [
  { emoji: '🧬', name: 'ttpblast', text: { es: 'BLAST para telemetría: encuentra variantes de una cadena de ataque en Sysmon y te dice con un E-value si es casualidad.', en: 'BLAST for telemetry: finds variants of a known attack chain in Sysmon and tells you with an E-value whether it is chance.' }, meta: { es: 'Rust · investigación', en: 'Rust · research' }, url: 'https://github.com/Ruby570bocadito/ttpblast' },
  { emoji: '⚔️', logo: 'logos/area-ai.svg', name: 'area·ai', text: { es: 'Laboratorio Red vs Blue con agentes de IA: el lado defensivo detecta, parchea y caza, y los dos bandos aprenden campaña tras campaña.', en: 'Red vs Blue lab with AI agents: the defenders detect, patch and hunt, and both sides learn campaign after campaign.' }, meta: 'TypeScript · 514 tests', url: 'https://github.com/Ruby570bocadito/area-ai' },
  { emoji: '🕵️', name: 'rastro', text: { es: 'Pega un enlace de phishing y mira cómo se despliega la campaña: dominios hermanos, zona horaria del grupo y borradores de denuncia.', en: 'Paste a phishing link and watch the whole campaign unfold: sibling domains, the crew’s time zone and abuse-report drafts.' }, meta: 'Python · phishing', url: 'https://github.com/Ruby570bocadito/rastro' }
];

// La franja animada: arriba lo que hago, abajo con qué lo hago (igual en los dos idiomas).
export const MARQUEE_WORDS = ['Blue Team', 'SOC', 'DFIR', 'Detection Engineering', 'Threat Hunting', 'Hardening'];
export const MARQUEE_TECH = ['Python', 'Rust', 'Go', 'Sigma', 'YARA', 'MITRE ATT&CK', 'Sysmon', 'ETW', 'Docker', 'AWS', 'Wireshark'];

// start/end en formato AAAA-MM-DD: con ellos se calcula "faltan X días" o "terminado".
export const EVENTS = [
  { icon: '🌱', type: { es: 'Competición', en: 'Competition' }, title: 'Desafío Cátedra Hedy Lamarr', text: { es: 'Fase 2 del desafío de la Universidad de Málaga y Ericsson: cómo mejorar el mundo a nuestro alrededor, de manera sostenible, con inteligencia artificial.', en: 'Phase 2 of the University of Málaga and Ericsson challenge: how to improve the world around us, sustainably, with artificial intelligence.' }, when: { es: 'Mar 2024 · ETSI Telecomunicación', en: 'Mar 2024 · ETSI Telecommunication' }, badge: { es: 'Diploma · Concurso Hilda Ericsson', en: 'Diploma · Hilda Ericsson Contest' } },
  { icon: '🏆', type: { es: 'Robótica', en: 'Robotics' }, title: 'ASTI Challenge', text: { es: 'Capitán de un equipo de robótica que quedó primero en Málaga y se clasificó para la final nacional. Robot, coordinación y estrategia bajo presión.', en: 'Captain of a robotics team that placed first in Málaga and qualified for the national final in Spain. Robot, coordination and strategy under pressure.' }, when: { es: 'Capitán del equipo', en: 'Team captain' }, badge: { es: '1.º Málaga · Finalista nacional', en: '1st in Málaga · National finalist' }, burst: true },
  { icon: '🍐', type: { es: 'Hackatón', en: 'Hackathon' }, title: 'Meta Global AI Developer Hackathon', text: { es: 'FriendlyPear: un agente de voz con IA que protege a personas mayores de las estafas. Todo el código, en nueve días.', en: 'FriendlyPear: an AI voice agent that protects older adults from scams. All the code, in nine days.' }, when: { es: '26 oct – 4 nov 2026', en: 'Oct 26 – Nov 4, 2026' }, start: '2026-10-26', end: '2026-11-04', url: 'https://github.com/Ruby570bocadito/FriendlyPear' },
  { icon: '⚡', type: { es: 'Hackatón', en: 'Hackathon' }, title: 'Megahackatón Generación FP', text: { es: 'Hackatón de Diverxia Consulting para estudiantes de FP: innovación y trabajo en equipo en un solo día.', en: 'Diverxia Consulting hackathon for vocational students: innovation and teamwork in a single day.' }, when: { es: '4 nov 2026', en: 'Nov 4, 2026' }, start: '2026-11-04', end: '2026-11-04' },
  { icon: '🐙', type: { es: 'Hackatón', en: 'Hackathon' }, title: 'Veritas AI High School Hackathon', text: { es: 'Tinta, una prueba de escritura que orienta sobre el Alzheimer. Mención de Honor entre más de 1.000 proyectos de 75 países.', en: 'Tinta, a handwriting check that screens for Alzheimer’s. Honorable Mention among 1,000+ projects from 75 countries.' }, when: { es: '14 – 15 nov 2026 · online', en: 'Nov 14 – 15, 2026 · online' }, start: '2026-11-14', end: '2026-11-15', url: 'https://github.com/Ruby570bocadito/Tinta-Veritas-AI-Hackaton', badge: { es: '🏅 Mención de Honor · beca 1.500 $', en: '🏅 Honorable Mention · $1,500' } },
  { icon: '🎭', type: { es: 'Hackatón', en: 'Hackathon' }, title: 'Firebase Hybrid AI Hackathon', text: { es: 'Throwaway: Gemini Nano te protege en el dispositivo mientras un Gemini en la nube intenta desenmascararte antes de publicar.', en: 'Throwaway: Gemini Nano protects you on the device while a cloud Gemini tries to unmask you before you post.' }, when: { es: '15 – 24 nov 2026 · Google', en: 'Nov 15 – 24, 2026 · Google' }, start: '2026-11-15', end: '2026-11-24', url: 'https://github.com/Ruby570bocadito/throwaway' },
  { icon: '👻', type: { es: 'Hackatón', en: 'Hackathon' }, title: 'Global AI Builder’s Challenge', text: { es: 'Ghostrun: fantasmas con IA que prueban tu juego antes del cierre de la game jam. Hecho en solitario en una semana.', en: 'Ghostrun: AI ghosts that playtest your game before the jam deadline. Built solo in one week.' }, when: { es: '21 – 28 nov 2026 · Devpost', en: 'Nov 21 – 28, 2026 · Devpost' }, start: '2026-11-21', end: '2026-11-28', url: 'https://devpost.com/software/ghostrun', badge: { es: '🥈 2.º puesto general · Best AI Agent', en: '🥈 2nd overall · Best AI Agent' }, burst: true },
  { icon: '✉️', type: { es: 'Hackatón', en: 'Hackathon' }, title: 'Ryze Hacks 2026', text: { es: 'Errata: una app que predice tu respuesta equivocada antes de que la escribas y te enseña tu error como código.', en: 'Errata: an app that predicts your wrong answer before you write it and shows you your mistake as code.' }, when: { es: 'dic 2026 · Devpost', en: 'Dec 2026 · Devpost' }, start: '2026-12-10', end: '2026-12-10', url: 'https://github.com/Ruby570bocadito/errata' },
  { icon: '🔗', type: { es: 'Hackatón', en: 'Hackathon' }, title: 'Blind Spot Hackathon', text: { es: 'Lapsed: enlaces de programas de ayuda cerrados que hoy llevan a webs de apuestas, y avisos para los dominios que siguen en riesgo.', en: 'Lapsed: links from shut-down aid programs that now lead to gambling sites, and warnings for the domains still at risk.' }, when: { es: '12 – 13 dic 2026', en: 'Dec 12 – 13, 2026' }, start: '2026-12-12', end: '2026-12-13', url: 'https://github.com/Ruby570bocadito/lapsed' }
];

const L = (es, en) => ({ es, en });

export const SKILLS = [
  { id: 'blue', icon: '🛡️', title: 'Blue Team', note: L('Mi enfoque principal', 'My main focus'), chips: [L('Análisis SOC', 'SOC analysis'), L('SIEM y EDR', 'SIEM & EDR'), 'Microsoft Defender', L('Ingeniería de detección', 'Detection engineering'), 'Sigma · YARA', 'MITRE ATT&CK', L('Respuesta a incidentes', 'Incident response'), L('Forense digital', 'Digital forensics'), 'Threat hunting', 'Hardening', L('Análisis de tráfico', 'Traffic analysis'), L('Detección de phishing', 'Phishing detection')] },
  { id: 'red', icon: '🔴', title: 'Red Team', note: L('Para entender a quien ataca', 'To understand attackers'), chips: [L('Pentesting web, redes y Wi-Fi', 'Web, network & Wi-Fi pentesting'), L('Hacking de Active Directory', 'Active Directory attacks'), L('Simulación de adversarios', 'Adversary emulation'), L('Ingeniería social', 'Social engineering'), L('Escalada de privilegios', 'Privilege escalation'), 'Metasploit', 'OSINT', L('Análisis de malware', 'Malware analysis'), L('Ingeniería inversa', 'Reverse engineering'), 'Android'] },
  { id: 'ai', icon: '🤖', title: L('IA aplicada', 'Applied AI'), note: L('Un multiplicador, nunca un piloto automático', 'A force multiplier, never an autopilot'), chips: [L('IA para defensa', 'AI for defense'), L('IA ofensiva', 'Offensive AI'), L('Agentes de IA', 'AI agents'), L('LLMs locales (Ollama)', 'Local LLMs (Ollama)'), L('Modelos de Meta', 'Meta models')] },
  { id: 'sys', icon: '🖥️', title: L('Sistemas y cloud', 'Systems & cloud'), note: L('Los cimientos', 'The foundations'), chips: [L('Windows a fondo', 'Windows in depth'), L('Linux a fondo', 'Linux in depth'), 'Active Directory', L('Redes', 'Networking'), 'AWS', L('Docker (uso y creación)', 'Docker (using & building)'), L('Virtualización', 'Virtualization')] },
  { id: 'code', icon: '💻', title: L('Lenguajes', 'Languages'), note: L('Del más usado al menos', 'Most used first'), chips: ['Python', 'Bash', 'PowerShell', 'Go', 'Rust', 'C#', 'TypeScript', 'Kotlin', 'HTML · CSS'] }
];

export const CERTS = [
  { org: 'INE Security', title: 'eJPTv2 — Junior Penetration Tester', state: L('Obtenida · julio 2026', 'Earned · July 2026'), star: true },
  { org: 'Palo Alto Networks', title: 'Cybersecurity Fundamentals', state: L('Completado', 'Completed') },
  { org: 'HackerRank', title: 'Go (Basic)', state: L('Obtenida · noviembre 2026', 'Earned · November 2026') },
  { org: 'Cisco Networking Academy', items: ['Ethical Hacker', L('Introducción a la Ciberseguridad', 'Introduction to Cybersecurity'), L('Conceptos básicos de redes', 'Networking Basics'), 'Linux Unhatched', 'Python Essentials 1'] },
  { org: 'Hack4u · BIG school', items: [L('Introducción al Hacking (Hack4u)', 'Introduction to Hacking (Hack4u)'), L('Ciberseguridad y Hacking Ético (BIG school)', 'Cybersecurity & Ethical Hacking (BIG school)'), L('Iniciación al Desarrollo con IA (BIG school)', 'Intro to Building with AI (BIG school)')] },
  { org: L('DigitechFP · 2025 – actualidad', 'DigitechFP · 2025 – present'), title: L('SMR — Sistemas Microinformáticos y Redes', 'SMR — Computer Systems & Networks'), state: L('En curso', 'In progress') },
  { org: 'EVAD · 2019 – 2024', title: L('Programación de videojuegos — C# y Unity', 'Game programming — C# & Unity'), items: [L('Cursos inicial, medio, avanzado y avanzado II', 'Beginner, intermediate, advanced and advanced II courses'), L('Bootcamp de programación con Unity', 'Unity programming bootcamp')] }
];

// Títulos oficiales de los cursos (iguales en los dos idiomas).
export const UDEMY = [
  'Máster en Pentesting y Hacking Ético', 'Curso Completo de Hacking Ético y Ciberseguridad', 'Curso Completo de Hacking Ético: Aprende Todo',
  'Hacking Ético con Kali Linux', 'Hacking Ético con Metasploit Framework', 'Curso de Hacking Ético Web: Pentesting en Webs',
  'Hacking Ético a Redes Wi-Fi', 'Escalada de Privilegios en Linux', 'Hacking Ético: Virus, Troyanos, Spywares y Malware',
  'Hacking Ético a PC con Malware', 'Hacking Ético a Dispositivos Móviles Android', 'Hacking Ético desde Dispositivos Android',
  'Hacking Ético a Redes Sociales', 'Seguridad Informática desde Cero: Detectar y Defenderte del Phishing', 'Curso de OSINT para Principiantes',
  'Anonimato en la Red: Privacidad y Deep Web', 'ChatGPT para Hacking Ético'
];

export const ABOUT = {
  paragraphs: [
    L('Empecé a programar con unos 10 años, haciendo videojuegos con C# y Unity. Con el tiempo me interesó más entender cómo funcionan los sistemas por debajo, y eso me llevó a la ciberseguridad.',
      'I started programming at around 10, making video games with C# and Unity. Over time I became more interested in how systems work underneath, and that led me to cybersecurity.'),
    L('Mis primeros años en seguridad fueron en el lado ofensivo: C2, Active Directory, investigación de malware. Saber cómo funcionan los ataques es lo que me pasó al otro lado. Hoy construyo herramientas que los detectan, investigan y responden.',
      'My first years in security were on the offensive side. Knowing how attacks work is exactly what pulled me to the other side: today I build tools that detect, investigate and respond to them.'),
    L('Entre octubre y diciembre de 2026 me metí en siete hackatones. Siempre la misma receta: un problema real, poco tiempo, una demo que funciona y medir los resultados con honestidad. Me llevé un 2.º puesto general, el premio a Best AI Agent y una Mención de Honor.',
      'Between October and December 2026 I took part in seven hackathons. Always the same recipe: a real problem, little time, a demo that works and honest measurement of the results. I came away with a 2nd place overall, the Best AI Agent award and an Honorable Mention.')
  ],
  quote: L('No quiero solo saber usar una herramienta. Quiero entender cómo funciona, por qué funciona y cómo podría construirla yo.',
    'I don’t just want to know how to use a tool. I want to understand how it works, why it works, and how I could build it myself.'),
  facts: [
    { k: L('Ubicación', 'Location'), v: L('Málaga, España', 'Málaga, Spain') },
    { k: L('Estudios', 'Studies'), v: L('SMR — Sistemas y Redes', 'SMR — Systems & Networks') },
    { k: L('Objetivo', 'Goal'), v: L('Analista SOC · Blue Team', 'SOC analyst · Blue Team') },
    { k: 'Extra', v: L('Capitán de robótica', 'Robotics team captain') }
  ]
};

// Lo que dice Peri según la sección que se ve, con qué pose (public/peri/pose) y, si la hay, qué animación repite.
export const PERI_LINES = {
  inicio: { pose: 'wave1', idle: 'wave', line: L('¡Hola! Soy Peri 🍐 Te acompaño por la web de Rafa.', 'Hi! I’m Peri 🍐 I’ll walk you through Rafa’s site.') },
  proyectos: { pose: 'detective', line: L('Todo esto lo ha construido Rafa desde cero 🛠️', 'Rafa built all of this from scratch 🛠️') },
  red: { pose: 'surprised', line: L('¡Zona roja! Tranquilidad: todo en laboratorios aislados 🧪', 'Red zone! Don’t worry: all in isolated labs 🧪') },
  logros: { pose: 'medal', line: L('¡2.º puesto y Best AI Agent en el Global AI! 🏆', '2nd place and Best AI Agent at Global AI! 🏆') },
  habilidades: { pose: 'hero', line: L('Defensa primero, siempre 🛡️', 'Defense first, always 🛡️') },
  certificaciones: { pose: 'glasses', line: L('eJPTv2, Cisco, Palo Alto, HackerRank… y 17 cursos 📚', 'eJPTv2, Cisco, Palo Alto, HackerRank… and 17 courses 📚') },
  biblioteca: { pose: 'thumbsup', line: L('¡Bienvenido a la biblioteca! 📚 Saca el libro que quieras', 'Welcome to the library! 📚 Pull out any book you like') },
  'sobre-mi': { pose: 'tea', line: L('Empezó con 10 años haciendo videojuegos 🎮', 'He started at 10, making video games 🎮') },
  contacto: { pose: 'phone', line: L('¡Escríbele! Responde en menos de 24 h 💌', 'Write to him! He replies within 24 h 💌') },
  tip: { pose: 'idea' }
};

export const TIPS = [
  L('Si alguien te pide un código por teléfono, es una estafa. Cuelga 🔐', 'If someone asks for a code over the phone, it’s a scam. Hang up 🔐'),
  L('Activa la verificación en dos pasos en todo lo importante ✅', 'Turn on two-step verification for everything that matters ✅'),
  L('Las prisas son la mejor arma del estafador: respira y comprueba ⏱️', 'Rushing you is a scammer’s best weapon: breathe and check ⏱️'),
  L('Mira el dominio con calma antes de escribir tu contraseña 🔎', 'Check the domain calmly before typing your password 🔎'),
  L('¿Un familiar con número nuevo pidiendo dinero? Llámale al de siempre 📞', 'A relative with a new number asking for money? Call their usual one 📞')
];
