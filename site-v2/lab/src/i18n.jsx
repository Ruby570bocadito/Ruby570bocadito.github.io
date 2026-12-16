import { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Español por defecto; ?lang=en o el botón ES | EN lo cambian y se recuerda.
const UI = {
  es: {
    'nav.label': 'Secciones', 'nav.work': 'Proyectos', 'nav.awards': 'Premios', 'nav.about': 'Sobre mí', 'nav.contact': 'Contacto',
    'lang.label': 'Idioma', 'cv': 'Descargar CV', 'write': 'Escríbeme', 'copy': 'Copiar email', 'copied': 'Copiado',
    'role': 'Blue Team y SOC', 'place': 'Málaga, España', 'available': 'Disponible para prácticas (FCT)',
    'awards.title': 'Premios', 'awards.lead': 'Tres reconocimientos en 2026, cada uno con su certificado.',
    'awards.cert': 'Certificado de {x}',
    'hack.title': 'Proyectos de hackatón', 'hack.lead': 'Siete hackatones entre octubre y diciembre de 2026. Cada proyecto tiene vídeo, demo y código abierto.',
    'hack.pick': 'Elige un proyecto', 'hack.watch': 'Ver el vídeo de {x}',
    'tools.title': 'Herramientas Blue Team', 'tools.lead': 'Cada una nació de una pregunta real sobre cómo detectar, investigar o frenar un ataque. Capturas reales y código abierto.',
    'tools.github': 'Ver en GitHub', 'tools.more': 'Más investigación defensiva',
    'time.title': 'Hackatones y competiciones', 'time.lead': 'Con poco tiempo, presión real y algo que funciona al final.',
    'time.when': 'Fecha', 'time.what': 'Evento', 'time.result': 'Resultado', 'time.done': 'Participé',
    'skills.title': 'Habilidades', 'skills.lead': 'Defensa primero, con el conocimiento ofensivo como ventaja.',
    'certs.title': 'Certificaciones y formación', 'certs.udemy': '17 cursos de Udemy',
    'red.title': 'Mi etapa Red Team', 'red.lead': 'Empecé por el lado ofensivo. Todo se hizo en laboratorios aislados y autorizados; el detalle está en cada repositorio.',
    'about.title': 'Sobre mí', 'contact.title': 'Hablemos',
    'contact.lead': 'Busco prácticas y oportunidades junior en ciberseguridad, sobre todo SOC y Blue Team. Suelo responder en menos de 24 horas.',
    'footer': 'Hecho en Málaga con React, three.js y muchos caracteres ASCII.',
    'stat.hack': 'hackatones en 2026', 'stat.awards': 'premios', 'stat.repos': 'repositorios públicos', 'stat.rules': 'reglas ATT&CK en bluetardigrade'
  },
  en: {
    'nav.label': 'Sections', 'nav.work': 'Work', 'nav.awards': 'Awards', 'nav.about': 'About', 'nav.contact': 'Contact',
    'lang.label': 'Language', 'cv': 'Download CV', 'write': 'Email me', 'copy': 'Copy email', 'copied': 'Copied',
    'role': 'Blue Team & SOC', 'place': 'Málaga, Spain', 'available': 'Open to an internship (FCT)',
    'awards.title': 'Awards', 'awards.lead': 'Three awards in 2026, each with its certificate.',
    'awards.cert': '{x} certificate',
    'hack.title': 'Hackathon projects', 'hack.lead': 'Seven hackathons between October and December 2026. Every project has a video, a demo and open-source code.',
    'hack.pick': 'Pick a project', 'hack.watch': 'Watch the {x} video',
    'tools.title': 'Blue Team tools', 'tools.lead': 'Each one started from a real question about how to detect, investigate or stop an attack. Real screenshots, open source.',
    'tools.github': 'View on GitHub', 'tools.more': 'More defensive research',
    'time.title': 'Hackathons and competitions', 'time.lead': 'Little time, real pressure and something that works at the end.',
    'time.when': 'Date', 'time.what': 'Event', 'time.result': 'Result', 'time.done': 'Took part',
    'skills.title': 'Skills', 'skills.lead': 'Defense first, with offensive knowledge as an edge.',
    'certs.title': 'Certifications and education', 'certs.udemy': '17 Udemy courses',
    'red.title': 'My Red Team stage', 'red.lead': 'I started on the offensive side. Everything ran in isolated, authorized labs; each repository has the details.',
    'about.title': 'About me', 'contact.title': 'Let’s talk',
    'contact.lead': 'I’m looking for an internship or a junior role in cybersecurity, especially SOC and Blue Team. I usually reply within 24 hours.',
    'footer': 'Made in Málaga with React, three.js and a lot of ASCII characters.',
    'stat.hack': 'hackathons in 2026', 'stat.awards': 'awards', 'stat.repos': 'public repositories', 'stat.rules': 'ATT&CK rules in bluetardigrade'
  }
};

const Ctx = createContext(null);

function firstLang() {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    return localStorage.getItem('lab-lang') ?? 'es';
  } catch {
    return 'es';
  }
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(firstLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('lab-lang', lang); } catch { /* sin almacenamiento */ }
  }, [lang]);
  const value = useMemo(() => ({
    lang,
    setLang,
    t: (key, vars) => {
      const s = UI[lang][key] ?? UI.es[key] ?? key;
      return vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : s;
    },
    tr: v => (v == null ? '' : typeof v === 'string' ? v : v[lang] ?? v.es)
  }), [lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useT = () => useContext(Ctx);
