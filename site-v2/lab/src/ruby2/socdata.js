// Datos de la versión Ruby: todo comprobado en los repos de Rafa el 16-12-2026 (bluetardigrade, Sabueso, Adarve, SOC Shark),
// en su LinkedIn o en su contenido. OJO: las capturas de las consolas usan datos de demostración de su documentación
// (bluetardigrade/docs/assets/src/fixtures.mjs), así que no se presentan como incidentes reales.
// Lo que hay que confirmar con él está marcado con «CONFIRMAR».
const L = (es, en) => ({ es, en });

// Capturas de sus herramientas (lab/assets/soc), como URL que Vite incluye en el build.
const IMG = import.meta.glob('../../assets/soc/*.webp', { eager: true, query: '?url', import: 'default' });
export const soc = name => IMG[`../../assets/soc/${name}.webp`];

export const HERO2 = {
  role: L('Analista SOC · Blue Team en formación', 'SOC analyst · Blue Team in training'),
  // CONFIRMAR: fechas, jornada y modalidad de la FCT (la revisión de RRHH las pide en la portada).
  available: L('Busco prácticas FCT en un SOC · Málaga', 'Looking for an FCT internship in a SOC · Málaga, Spain'),
  sub: L(
    'Construyo mis propias herramientas para detectar, investigar y responder a ataques, y las pruebo en mi laboratorio.',
    'I build my own tools to detect, investigate and respond to attacks, and I test them in my lab.'
  )
};

export const PROOF2 = [
  { big: '125', small: L('reglas de detección, 77 técnicas de MITRE ATT&CK', 'detection rules, 77 MITRE ATT&CK techniques') },
  { big: '138', small: L('pruebas de detección que el CI repite en cada cambio', 'detection tests that CI replays on every change') },
  { big: L('2.º puesto', '2nd place'), small: L('y Best AI Agent en el Global AI Builder’s Challenge', 'and Best AI Agent at the Global AI Builder’s Challenge') },
  { big: 'eJPTv2', small: L('pentesting práctico de INE: me ayuda a saber qué buscar al defender', 'INE’s hands-on pentesting: it helps me know what to look for when defending') }
];

export const REEL = [
  ['bt-alertas', L('bluetardigrade: cola de alertas', 'bluetardigrade: alert queue'), 1600, 1000],
  ['shark-explicacion', L('SOC Shark: una conversación explicada', 'SOC Shark: a conversation explained'), 1440, 860],
  ['sabueso-hallazgos', L('Sabueso: hallazgos de un caso', 'Sabueso: findings of a case'), 1400, 900],
  ['adarve-consola', L('Adarve: la muralla de controles', 'Adarve: the wall of controls'), 1280, 1000],
  ['bt-cadenas', L('bluetardigrade: cadenas de ataque', 'bluetardigrade: attack chains'), 1600, 1000],
  ['shark-mapa', L('SOC Shark: mapa de la red', 'SOC Shark: network map'), 1440, 800],
  ['sabueso-attack', L('Sabueso: narrativa ATT&CK', 'Sabueso: ATT&CK narrative'), 1400, 900],
  ['adarve-informe', L('Adarve: informe de la ronda', 'Adarve: audit report'), 1280, 1150]
];

// Las cuatro herramientas, cada una con su fase del trabajo de un SOC. La primera va en grande.
export const TOOLS = [
  {
    id: 'bt', phase: L('Detectar y correlacionar', 'Detect and correlate'), tool: 'bluetardigrade', img: 'bt-cadenas', w: 1600, h: 1000,
    text: L(
      'EDR y mini-SOC para Windows. Un sensor ETW en Rust (o Sysmon) envía la actividad de cada equipo a un motor en Go con 125 reglas mapeadas a ATT&CK, que une las alertas en cadenas de ataque y prioriza por riesgo.',
      'EDR and mini-SOC for Windows. A Rust ETW sensor (or Sysmon) sends each host’s activity to a Go engine with 125 rules mapped to ATT&CK, which joins alerts into attack chains and ranks them by risk.'
    ),
    points: [L('13 correlaciones de cadena y línea base por equipo', '13 kill-chain correlations and a per-host baseline'), L('Reglas propias, Sigma y YARA (también en memoria)', 'Custom rules, Sigma and YARA (in memory too)'), L('Importa Suricata, Zeek, osquery y Cowrie; envía a Elasticsearch, Splunk o Slack', 'Imports Suricata, Zeek, osquery and Cowrie; ships to Elasticsearch, Splunk or Slack')],
    url: 'https://github.com/Ruby570bocadito/bluetardigrade'
  },
  {
    id: 'shark', phase: L('Analizar la red', 'Analyse the network'), tool: 'SOC Shark', img: 'shark-explicacion', w: 1440, h: 860,
    text: L('Una alternativa a Wireshark para analistas: conversaciones en vez de paquetes y alertas agrupadas en historias con qué hacer y su técnica ATT&CK.', 'A Wireshark alternative for analysts: conversations instead of packets, and alerts grouped into stories with what to do and their ATT&CK technique.'),
    points: [L('Beaconing, túneles DNS y huellas JA4', 'Beaconing, DNS tunnels and JA4 fingerprints'), L('En vivo en Windows, Linux y macOS; exporta a Elastic o Wazuh', 'Live on Windows, Linux and macOS; exports to Elastic or Wazuh')],
    url: 'https://github.com/Ruby570bocadito/soc-shark'
  },
  {
    id: 'sabueso', phase: L('Hacer forense', 'Do forensics'), tool: 'Sabueso', img: 'sabueso-hallazgos', w: 1400, h: 900,
    text: L('Forense de Windows para peritos: abre imágenes de disco sin modificarlas, analiza la RAM y 25 módulos de artefactos, y marca cada indicio con la regla Sigma o YARA que saltó.', 'Windows forensics for expert witnesses: it opens disk images without changing them, analyses RAM and 25 artifact modules, and tags every indicator with the Sigma or YARA rule that fired.'),
    points: [L('Cadena de custodia con hashes SHA-256 encadenados', 'Chain of custody with chained SHA-256 hashes'), L('Informe pericial firmado, en español o inglés', 'Signed expert report, in Spanish or English')],
    url: 'https://github.com/Ruby570bocadito/Sabueso-Framework'
  },
  {
    id: 'adarve', phase: L('Endurecer', 'Harden'), tool: 'Adarve', img: 'adarve-consola', w: 1280, h: 1000,
    text: L('Revisa Windows, Windows Server y Linux contra 161 controles, puntúa cada equipo, lo mapea a ATT&CK y dice qué arreglar primero. El escaneo nunca cambia nada.', 'It checks Windows, Windows Server and Linux against 161 controls, scores each machine, maps the findings to ATT&CK and says what to fix first. The scan never changes anything.'),
    points: [L('121 controles con arreglo automático y rollback', '121 controls with automatic fixes and rollback'), L('Antes se llamaba Bastion; listo para CI/CD', 'Formerly Bastion; CI/CD-ready')],
    url: 'https://github.com/Ruby570bocadito/Advare'
  }
];

// Cobertura de las 125 reglas de bluetardigrade por táctica de ATT&CK (etiquetas «attack.<táctica>» de rules/).
export const COVERAGE_TOTALS = [
  { n: '125', label: L('reglas de detección', 'detection rules') },
  { n: '77', label: L('técnicas y subtécnicas', 'techniques and sub-techniques') },
  { n: '13 de 14', en: '13 of 14', label: L('tácticas cubiertas', 'tactics covered') },
  { n: '138', label: L('pruebas sintéticas en el CI', 'synthetic tests in CI') }
];
export const TACTICS = [
  { id: 'TA0043', label: L('Reconocimiento', 'Reconnaissance'), n: 2 },
  { id: 'TA0042', label: L('Desarrollo de recursos', 'Resource development'), n: 0 },
  { id: 'TA0001', label: L('Acceso inicial', 'Initial access'), n: 4 },
  { id: 'TA0002', label: L('Ejecución', 'Execution'), n: 9 },
  { id: 'TA0003', label: L('Persistencia', 'Persistence'), n: 15 },
  { id: 'TA0004', label: L('Escalada de privilegios', 'Privilege escalation'), n: 7 },
  { id: 'TA0005', label: L('Evasión de defensas', 'Defense evasion'), n: 25 },
  { id: 'TA0006', label: L('Acceso a credenciales', 'Credential access'), n: 17 },
  { id: 'TA0007', label: L('Descubrimiento', 'Discovery'), n: 7 },
  { id: 'TA0008', label: L('Movimiento lateral', 'Lateral movement'), n: 5 },
  { id: 'TA0009', label: L('Recolección', 'Collection'), n: 5 },
  { id: 'TA0011', label: L('Mando y control', 'Command and control'), n: 6 },
  { id: 'TA0010', label: L('Exfiltración', 'Exfiltration'), n: 4 },
  { id: 'TA0040', label: L('Impacto', 'Impact'), n: 7 }
];
// Rampa de un solo tono, validada con el script de dataviz sobre #171315 (ΔE adyacente ≥ 17, CVD ≥ 12,8).
export const SEVERITY = [
  { id: 'critical', label: L('Crítica', 'Critical'), n: 27, color: '#ffc8d2' },
  { id: 'high', label: L('Alta', 'High'), n: 63, color: '#f97094' },
  { id: 'medium', label: L('Media', 'Medium'), n: 29, color: '#c42c65' },
  { id: 'low', label: L('Baja e informativa', 'Low and info'), n: 6, color: '#6f233d' }
];

// El caso de triaje, con piezas reales del repositorio: la prueba sintética sim-lsass-comsvcs (el mismo esquema que
// envía el sensor; el CI la repite), la regla que debe saltar, la correlación «Campaña de robo de credenciales» y la regla
// compañera de Sysmon 10. CONFIRMAR con Rafa la redacción de cada paso.
export const TRIAGE = {
  event: [
    '# scenarios/rules/windows/lsass_dump_comsvcs.yaml',
    'host: LAB-SIM-LSASS-COMSVCS',
    'user: CORP\\sim',
    'events:',
    '  - type: process.create',
    '    process:',
    '      name: rundll32.exe',
    '      command_line: rundll32.exe C:\\Windows\\System32\\comsvcs.dll,',
    '        MiniDump 744 C:\\Windows\\Temp\\lsass.dmp full'
  ].join('\n'),
  rule: [
    '# rules/windows/lsass_dump_comsvcs.yaml',
    '- name: "Volcado de LSASS via comsvcs.dll"',
    '  severity: critical',
    '  event_type: process.create',
    '  conditions:',
    '    - {field: process.name, operator: ieq, value: "rundll32.exe"}',
    '    - {field: process.command_line, operator: icontains, value: "comsvcs.dll"}',
    '    - {field: process.command_line, operator: icontains, value: "MiniDump"}',
    '  tags: ["attack.t1003.001", "attack.credential-access"]'
  ].join('\n'),
  facts: [
    [L('Qué es', 'What it is'), L('Una prueba sintética del repositorio, no un incidente real', 'A synthetic test from the repository, not a real incident')],
    [L('Técnica', 'Technique'), 'T1003.001 · LSASS Memory'],
    [L('Evento', 'Event'), 'process.create · rundll32.exe'],
    [L('Regla que debe saltar', 'Rule that must fire'), L('Volcado de LSASS vía comsvcs.dll (crítica)', 'LSASS dump via comsvcs.dll (critical)')]
  ],
  steps: [
    {
      title: L('Revisión inicial', 'Initial review'),
      text: L('rundll32.exe carga comsvcs.dll y llama a MiniDump sobre el PID 744 para escribir lsass.dmp en Temp. Es volcar la memoria de LSASS para robar credenciales (T1003.001), y sin ninguna herramienta ofensiva en disco: solo binarios de Windows.', 'rundll32.exe loads comsvcs.dll and calls MiniDump on PID 744 to write lsass.dmp into Temp. That is dumping LSASS memory to steal credentials (T1003.001), with no offensive tool on disk: only Windows binaries.')
    },
    {
      title: L('Clasificación', 'Classification'),
      text: L('Crítica y urgente: si fuera real, quien la lanzó ya tendría las credenciales que había en memoria en ese equipo.', 'Critical and urgent: if it were real, whoever ran it would already hold the credentials that were in memory on that host.')
    },
    {
      title: L('Correlación', 'Correlation'),
      text: L('Busco más técnicas de volcado en el mismo equipo. bluetardigrade tiene una cadena para eso, «Campaña de robo de credenciales»: comsvcs.dll, procdump sobre lsass.exe y copia de la colmena SAM en 5 minutos. En su prueba sintética, las tres juntas abren un incidente crítico.', 'I look for more dumping techniques on the same host. bluetardigrade has a chain for that, “Credential theft campaign”: comsvcs.dll, procdump on lsass.exe and a copy of the SAM hive within 5 minutes. In its synthetic test, the three together open a critical incident.')
    },
    {
      title: L('Decisión', 'Decision'),
      text: L('En la prueba, verdadero positivo esperado: el CI falla si la regla deja de saltar. En una empresa: aislar el equipo, rotar las credenciales que pasaron por él y escalar a respuesta a incidentes con el evento y la cadena.', 'In the test, an expected true positive: CI fails if the rule stops firing. In a company: isolate the host, rotate the credentials that went through it and escalate to incident response with the event and the chain.')
    },
    {
      title: L('Mejora', 'Improvement'),
      text: L('Esta regla depende de la línea de comandos. Su compañera avisa antes y sin importar la herramienta: cuando un proceso abre lsass.exe con permiso de lectura de memoria (Sysmon 10). La máscara se comprueba por el bit PROCESS_VM_READ y no con una lista de valores, que se esquiva añadiendo cualquier otro permiso.', 'This rule depends on the command line. Its companion fires earlier, whatever the tool: when a process opens lsass.exe with memory-read access (Sysmon 10). The mask is checked by the PROCESS_VM_READ bit, not against a list of values, which can be dodged by adding any other right.')
    }
  ]
};

// El laboratorio, solo con lo que está comprobado (README de bluetardigrade y su LinkedIn).
export const LAB = {
  sources: [
    { name: L('Equipos Windows', 'Windows hosts'), text: L('Sysmon o mi sensor ETW en Rust: procesos, memoria, registro, ficheros y red.', 'Sysmon or my Rust ETW sensor: processes, memory, registry, files and network.') },
    { name: L('Red y señuelos', 'Network and decoys'), text: L('Registros de Suricata, Zeek, osquery, Cowrie y el firewall de Windows, importados con el collector.', 'Suricata, Zeek, osquery, Cowrie and Windows firewall logs, imported with the collector.') },
    { name: L('Correo', 'Mail'), text: L('Ficheros EML para detectar phishing, sin abrir nunca los enlaces.', 'EML files to detect phishing, without ever opening the links.') }
  ],
  engine: { name: 'bluetardigrade', text: L('125 reglas, 13 correlaciones, línea base y riesgo por equipo.', '125 rules, 13 correlations, a per-host baseline and risk score.') },
  outputs: [
    { name: L('Consola SOC', 'SOC console'), text: L('Cola de alertas, incidentes y respuesta activa.', 'Alert queue, incidents and active response.') },
    { name: 'Elastic', text: L('Búsqueda y paneles con Elasticsearch y Kibana.', 'Search and dashboards with Elasticsearch and Kibana.') },
    { name: L('Avisos', 'Notifications'), text: L('Webhook, Slack o el móvil.', 'Webhook, Slack or a phone.') }
  ],
  tests: [
    L('Volcado de LSASS con comsvcs.dll y procdump', 'LSASS dumps with comsvcs.dll and procdump'),
    L('Kerberoasting y DCSync en Active Directory', 'Kerberoasting and DCSync in Active Directory'),
    L('Password spraying desde un equipo', 'Password spraying from a host'),
    L('Phishing: enlaces engañosos, punycode y macros', 'Phishing: misleading links, punycode and macros'),
    L('Escaneos detectados por el IDS y accesos al señuelo', 'Scans seen by the IDS and decoy logins'),
    L('13 cadenas de intrusión completas', '13 complete intrusion chains')
  ],
  tools: [
    ['Sysmon · ETW', L('Telemetría de endpoints; el sensor ETW lo escribí en Rust.', 'Endpoint telemetry; I wrote the ETW sensor in Rust.')],
    ['Suricata · Zeek', L('Importo sus registros de red con el collector de bluetardigrade.', 'I import their network logs with bluetardigrade’s collector.')],
    ['Elastic (Kibana)', L('Mi SIEM de laboratorio: donde busco y visualizo los eventos.', 'My lab SIEM: where I search and visualise events.')],
    ['Wazuh · Splunk', L('Destinos de exportación de mis herramientas; integrados, no operados.', 'Export targets of my tools; integrated, not operated.')],
    ['Sigma · YARA', L('Reglas en bluetardigrade y en Sabueso.', 'Rules in bluetardigrade and Sabueso.')],
    ['MITRE ATT&CK', L('Todas mis reglas y hallazgos llevan su técnica.', 'All my rules and findings carry their technique.')]
  ],
  // CONFIRMAR: ruta SOC Analyst de HTB Academy (deducido de sus apuntes en el escritorio, octubre de 2026).
  training: L('Estudiando la ruta SOC Analyst de HTB Academy: gestión de incidentes, triaje de alertas y SIEM con Kibana.', 'Studying the HTB Academy SOC Analyst path: incident handling, alert triage and SIEM with Kibana.'),
  honest: L('Todavía no he trabajado en un SOC. Pruebo cada regla con telemetría real en mi laboratorio y con 138 pruebas sintéticas que el CI repite en cada cambio.', 'I have not worked in a SOC yet. I test every rule with real telemetry in my lab and with 138 synthetic tests that CI replays on every change.')
};

// Premios: los dos de Ghostrun juntos (mismo hackatón); el certificado va a nombre del proyecto.
export const AWARDS3 = [
  {
    id: 'global', title: L('2.º puesto general y Best AI Agent', '2nd place overall and Best AI Agent'), project: 'Ghostrun', event: 'Global AI Builder’s Challenge',
    when: L('Hackatón del 21 al 28 nov · premios el 5 dic 2026', 'Hackathon Nov 21–28 · awards on Dec 5, 2026'),
    imgs: [['certs/globalai-2nd-place.webp', 950, 722, L('Certificado del 2.º puesto general', '2nd place overall certificate')], ['certs/globalai-best-ai-agent.webp', 955, 730, L('Certificado de Best AI Agent', 'Best AI Agent certificate')]],
    note: L('Fantasmas con IA que prueban tu juego antes del cierre de la game jam. Los certificados van a nombre del proyecto; lo hice yo solo, en una semana.', 'AI ghosts that playtest your game before the jam deadline. The certificates are issued to the project; I built it alone, in one week.'),
    href: 'https://devpost.com/software/ghostrun'
  },
  {
    id: 'veritas', title: L('Mención de Honor y beca de 1.500 $', 'Honorable Mention and a $1,500 scholarship'), project: 'Tinta', event: 'Veritas AI High School Hackathon',
    when: L('Hackatón del 14 al 15 nov · premio el 21 nov 2026', 'Hackathon Nov 14–15 · award on Nov 21, 2026'),
    imgs: [['certs/veritas-honorable-mention.webp', 1280, 868, L('Certificado de la Mención de Honor', 'Honorable Mention certificate')]],
    note: L('Entre más de 1.000 proyectos de más de 75 países, en el track de IA y salud, en solitario.', 'Among 1,000+ projects from 75+ countries, in the AI and health track, solo.'),
    href: 'https://github.com/Ruby570bocadito/Tinta-Veritas-AI-Hackaton'
  }
];

// Trayectoria: siete hitos (la revisión de RRHH pidió quitar los que no suman para un SOC).
export const JOURNEY = [
  { when: L('Oct 2025', 'Oct 2025'), title: L('SMR en DigitechFP', 'SMR at DigitechFP'), text: L('Empiezo el grado de Sistemas Microinformáticos y Redes y capitaneo el equipo de robótica: 1.º de Málaga y finalista nacional en la ASTI.', 'I start the IT Systems and Networks programme and captain the robotics team: 1st in Málaga and national finalist at ASTI.') },
  { when: L('Jul 2026', 'Jul 2026'), title: 'eJPTv2', text: L('Certificación práctica de pentesting de INE: reconocimiento, explotación y pivoting.', 'INE’s hands-on pentesting certification: recon, exploitation and pivoting.'), img: 'certs/ejpt.webp', w: 1304, h: 1002 },
  { when: L('2026', '2026'), title: L('Etapa Red Team, en laboratorio', 'Red Team stage, in the lab'), text: L('C2, Active Directory y malware en laboratorios aislados, para entender cómo piensa quien ataca.', 'C2, Active Directory and malware in isolated labs, to understand how attackers think.') },
  { when: L('Sep – Oct 2026', 'Sep – Oct 2026'), title: L('Paso al Blue Team', 'Moving to the Blue Team'), text: L('bluetardigrade, SOC Shark, Sabueso y Adarve: detección, red, forense y hardening.', 'bluetardigrade, SOC Shark, Sabueso and Adarve: detection, network, forensics and hardening.'), img: 'soc:bt-alertas', w: 1600, h: 1000 },
  { when: L('Oct 2026', 'Oct 2026'), title: L('Ruta SOC Analyst de HTB Academy', 'HTB Academy SOC Analyst path'), text: L('Gestión de incidentes, triaje de alertas y SIEM. En curso.', 'Incident handling, alert triage and SIEM. In progress.') },
  { when: L('26 oct – 13 dic 2026', 'Oct 26 – Dec 13, 2026'), title: L('Siete hackatones en siete semanas', 'Seven hackathons in seven weeks'), text: L('Meta, Diverxia, Veritas AI, Firebase, Global AI, Ryze Hacks y Blind Spot. Mención de Honor con Tinta; 2.º puesto general y Best AI Agent con Ghostrun.', 'Meta, Diverxia, Veritas AI, Firebase, Global AI, Ryze Hacks and Blind Spot. Honorable Mention with Tinta; 2nd place overall and Best AI Agent with Ghostrun.'), win: true },
  { when: L('2027', '2027'), title: L('Prácticas en un SOC', 'An internship in a SOC'), text: L('Lo siguiente: aplicar todo esto en un equipo real.', 'Next: putting all of this to work in a real team.'), next: true }
];

// Habilidades con el SOC delante: SIEM y EDR nombrados; fuera lo que no tiene evidencia en la web (AWS, Defender).
export const SKILLS2 = [
  { id: 'blue', title: 'Blue Team · SOC', note: L('Mi enfoque principal', 'My main focus'), chips: [L('Triaje de alertas', 'Alert triage'), L('Ingeniería de detección (Sigma, YARA, reglas propias)', 'Detection engineering (Sigma, YARA, custom rules)'), 'MITRE ATT&CK', L('Respuesta a incidentes', 'Incident response'), L('Forense de Windows: disco y RAM', 'Windows forensics: disk and RAM'), L('Análisis de tráfico', 'Traffic analysis'), 'Threat hunting', 'Hardening'] },
  { id: 'tools', title: L('SIEM, EDR y red', 'SIEM, EDR and network'), note: L('Las que uso en mi laboratorio', 'The ones I use in my lab'), chips: [L('Elastic y Kibana (SIEM)', 'Elastic and Kibana (SIEM)'), L('bluetardigrade (mi EDR)', 'bluetardigrade (my EDR)'), 'Sysmon · ETW', 'Suricata · Zeek', L('Wazuh y Splunk (integración)', 'Wazuh and Splunk (integration)'), 'Wireshark'] },
  { id: 'red', title: 'Red Team', note: L('Para entender a quien ataca', 'To understand attackers'), chips: [L('Pentesting web y de redes', 'Web and network pentesting'), L('Ataques a Active Directory', 'Active Directory attacks'), L('Escalada de privilegios', 'Privilege escalation'), 'Metasploit', 'OSINT'] },
  { id: 'sys', title: L('Sistemas y redes', 'Systems and networks'), note: L('Lo que estudio en SMR', 'What I study in SMR'), chips: [L('Windows y Windows Server', 'Windows and Windows Server'), 'Linux', 'Active Directory', L('Redes TCP/IP', 'TCP/IP networking'), L('Docker y máquinas virtuales para mis laboratorios', 'Docker and VMs for my labs')] },
  { id: 'code', title: L('Lenguajes', 'Languages'), note: L('Para el SOC, primero', 'SOC ones first'), chips: ['Python', 'PowerShell', 'Bash', 'Go', 'Rust', 'TypeScript', 'C#', 'Kotlin'] }
];

// «Sobre mí» sin repetir los hackatones (ya están en Proyectos y en Premios).
export const ABOUT2 = [
  L('Empecé a programar con unos 10 años, haciendo videojuegos con C# y Unity. Con el tiempo me interesó más entender cómo funcionan los sistemas por debajo, y eso me llevó a la ciberseguridad.', 'I started programming at around 10, making video games with C# and Unity. Over time I became more interested in how systems work underneath, and that led me to cybersecurity.'),
  L('Mis primeros años en seguridad fueron en el lado ofensivo: C2, Active Directory, investigación de malware. Saber cómo funcionan los ataques es lo que me pasó al otro lado: hoy construyo herramientas que los detectan, investigan y responden.', 'My first years in security were on the offensive side: C2, Active Directory, malware research. Knowing how attacks work is what pulled me to the other side: today I build tools that detect, investigate and respond to them.')
];
