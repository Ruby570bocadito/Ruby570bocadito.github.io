// Todo el contenido sale de la web actual (src/content.js y src/library.js): aquí solo se reordena para el laboratorio.
import { ABOUT, CERTS, EVENTS, FEATURED, HERO, LINKS as BASE, MORE, PROJECTS, RED, SKILLS, UDEMY } from '../../src/content.js';
import { BOOKS } from '../../src/library.js';

const L = (es, en) => ({ es, en });

export { ABOUT, CERTS, EVENTS, FEATURED, HERO, MORE, PROJECTS, RED, SKILLS, UDEMY };

export const NAME = 'Rafa Gálvez';
export const FULL_NAME = 'Rafael Gálvez Silipo';
export const CV = { href: 'cv.pdf', file: 'Rafael-Galvez-Silipo-CV.pdf' };

export const CONTACTS = [
  { id: 'email', label: 'Email', value: BASE.email, href: `mailto:${BASE.email}` },
  { id: 'linkedin', label: 'LinkedIn', value: 'rafael-gálvez-silipo', href: BASE.linkedin },
  { id: 'github', label: 'GitHub', value: 'Ruby570bocadito', href: BASE.github },
  { id: 'youtube', label: 'YouTube', value: L('vídeos de mis proyectos', 'videos of my projects'), href: 'https://www.youtube.com/@meetperi' }
];
export const EMAIL = BASE.email;

// Los tres premios de 2026, cada uno con su certificado escaneado (public/certs).
export const AWARDS = [
  {
    id: 'global-2', title: L('2.º puesto general', '2nd place overall'), project: 'Ghostrun', event: 'Global AI Builder’s Challenge',
    when: L('5 dic 2026', 'Dec 5, 2026'), img: 'certs/globalai-2nd-place.webp', w: 950, h: 722,
    note: L('Fantasmas con IA que prueban tu juego antes del cierre de la game jam. Hecho en solitario en una semana.', 'AI ghosts that playtest your game before the jam deadline. Built solo in one week.'),
    href: 'https://devpost.com/software/ghostrun'
  },
  {
    id: 'global-agent', title: L('Best AI Agent', 'Best AI Agent'), project: 'Ghostrun', event: 'Global AI Builder’s Challenge',
    when: L('5 dic 2026', 'Dec 5, 2026'), img: 'certs/globalai-best-ai-agent.webp', w: 955, h: 730,
    note: L('El premio de la categoría de IA, además del 2.º puesto general.', 'The AI category award, on top of 2nd place overall.'),
    href: 'https://devpost.com/software/ghostrun'
  },
  {
    id: 'veritas', title: L('Mención de Honor', 'Honorable Mention'), project: 'Tinta', event: 'Veritas AI High School Hackathon',
    when: L('21 nov 2026', 'Nov 21, 2026'), img: 'certs/veritas-honorable-mention.webp', w: 1280, h: 868,
    note: L('Y una beca de 1.500 $, entre más de 1.000 proyectos de más de 75 países.', 'And a $1,500 scholarship, among 1,000+ projects from 75+ countries.'),
    href: 'https://github.com/Ruby570bocadito/Tinta-Veritas-AI-Hackaton'
  }
];

// Certificados con imagen (eJPT, Cisco, BIG school…), para enseñarlos de verdad y no solo nombrarlos.
export const CERT_IMAGES = BOOKS.filter(b => b.kind === 'certificaciones' && b.image && b.shelf === 'cert')
  .map(b => ({ title: b.title, org: b.org, date: b.date, img: b.image }));

export const PROOF = [
  { big: L('2.º puesto', '2nd place'), small: L('y Best AI Agent en el Global AI Builder’s Challenge', 'and Best AI Agent at the Global AI Builder’s Challenge') },
  { big: L('Mención de Honor', 'Honorable Mention'), small: L('entre más de 1.000 proyectos en Veritas AI', 'among 1,000+ projects at Veritas AI') },
  { big: 'eJPTv2', small: L('certificación práctica de pentesting, INE Security', 'hands-on pentesting certification, INE Security') }
];

// Los hackatones de 2026 que tienen proyecto, en orden de fecha (para tablas y líneas de tiempo).
export const HACKATHONS = EVENTS.filter(e => e.start && e.start >= '2026-01-01');
export const COMPETITIONS = EVENTS.filter(e => !e.start || e.start < '2026-01-01');
