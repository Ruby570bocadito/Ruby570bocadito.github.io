// Todo el texto de la página, en español y en inglés: [es, en]. Lo que no cambia con el idioma va tal cual.
// Las 132 reglas viven en datos/reglas.json (las genera tools/reglas.py a partir del repositorio de bluetardigrade).
//
// POR CONFIRMAR con Rafa: fechas, jornada y modalidad de la FCT. El nivel de inglés (B1) sale de su CV.

/** Dónde vivirá la página publicada: solo para lo que tiene que llevar la dirección completa (compartir y buscadores). */
export const SITIO = 'https://ruby570bocadito.github.io/';

export const ENLACES = {
  correo: 'rafagasi09@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rafael-g%C3%A1lvez-silipo-07445a409/',
  github: 'https://github.com/Ruby570bocadito',
  youtube: 'https://www.youtube.com/@meetperi',
  repo: 'https://github.com/Ruby570bocadito/',
  cv: 'Rafael-Galvez-Silipo-CV.pdf',
};

export const CABEZA = {
  titulo: ['Rafa Gálvez · Prácticas en un SOC, Málaga', 'Rafa Gálvez · SOC internship, Málaga (Spain)'],
  resumen: [
    'Estudio ciberseguridad en Málaga y busco prácticas de FCT en un SOC. He escrito 132 reglas que detectan ataques y cuatro herramientas de defensa.',
    'I study cybersecurity in Málaga, Spain, and I am looking for an internship in a SOC. I have written 132 rules that detect attacks and four defence tools.',
  ],
};

export const MENU = [
  ['reglas', ['Reglas', 'Rules']],
  ['herramientas', ['Herramientas', 'Tools']],
  ['laboratorio', ['Laboratorio', 'Lab']],
  ['hackatones', ['Hackatones', 'Hackathons']],
  ['sobre', ['Sobre mí', 'About me']],
  ['formacion', ['Formación', 'Studies']],
  ['contacto', ['Contacto', 'Contact']],
];

export const UI = {
  saltar: ['Saltar al contenido', 'Skip to content'],
  cv: ['Descargar CV', 'Download CV'],
  cvCorto: ['CV', 'CV'],
  menu: ['Menú', 'Menu'],
  cerrar: ['Cerrar', 'Close'],
  idioma: ['English', 'Español'],
  escribeme: ['Escríbeme', 'Email me'],
  copiar: ['Copiar email', 'Copy email'],
  copiado: ['Copiado', 'Copied'],
  copiarResumen: ['Copiar resumen para RR. HH.', 'Copy a summary for HR'],
  resumenCopiado: ['Resumen copiado', 'Summary copied'],
  pausar: ['Pausar', 'Pause'],
  reanudar: ['Reanudar', 'Play'],
  otraCara: ['Ver otra cara', 'See another facet'],
  ampliar: ['Ampliar', 'Enlarge'],
  acercar: ['Acercar', 'Zoom in'],
  alejar: ['Alejar', 'Zoom out'],
  anterior: ['Anterior', 'Previous'],
  siguiente: ['Siguiente', 'Next'],
  codigo: ['Ver el código', 'See the code'],
  asunto: ['Prácticas en nuestro SOC', 'An internship in our SOC'],
};

export const PORTADA = {
  nombre: ['Rafa', 'Gálvez'],
  frase: [
    'Estudio ciberseguridad en Málaga y busco prácticas de FCT en un SOC.',
    'I study cybersecurity in Málaga, Spain, and I am looking for an internship in a SOC.',
  ],
  texto: [
    'Primero aprendí a atacar sistemas en mi laboratorio. Ahora estoy en el Blue Team: escribo las alarmas que avisan cuando alguien lo hace de verdad.',
    'First I learned to attack systems in my own lab. Now I am on the Blue Team: I write the alarms that warn when someone does it for real.',
  ],
  /** Lo que RR. HH. busca en los primeros segundos. */
  hechos: [
    [['2.º curso de SMR', '2nd year of IT vocational training'], ['en DigitechFP, Málaga', 'at DigitechFP, Málaga']],
    [['eJPTv2', 'eJPTv2'], ['con examen práctico, de INE', 'by INE, with a hands-on exam']],
    [['2.º puesto y Best AI Agent', '2nd place and Best AI Agent'], ['en el Global AI Builder’s Challenge', 'at the Global AI Builder’s Challenge']],
  ],
};

/** La etiqueta negra mientras la piedra se talla: el número sube con cada cara. */
export const TALLADO = { cara: ['Cada cara de esta piedra es una alarma que he escrito.', 'Every facet of this stone is an alarm I wrote.'], van: ['Van {n} de 132.', '{n} of 132 so far.'], son: ['Son {n}. Toca una.', '{n} in all. Touch one.'] };

export const ETIQUETA = { si: ['Si', 'If'], salta: ['salta la regla', 'the rule'], fin: ['.', 'fires.'], abre: ['«', '“'], cierra: ['»', '”'] };

export const PIEDRA = {
  titulo: ['Rubí y zafiro son la misma piedra.', 'Ruby and sapphire are one stone.'],
  frase: [
    'Los dos son corindón. Una pizca de cromo lo pone rojo; una de hierro y titanio, azul.',
    'Both are corundum. A trace of chromium turns it red; a trace of iron and titanium, blue.',
  ],
  texto: [
    'A mí me pasó lo mismo. Empecé en el lado que ataca, el Red Team, y hoy estoy en el que defiende, el Blue Team. Lo que sé no ha cambiado: para escribir una alarma hay que entender antes el ataque.',
    'The same thing happened to me. I started on the attacking side, the Red Team, and today I am on the defending side, the Blue Team. What I know has not changed: to write an alarm you must first understand the attack.',
  ],
  firma: [
    'Firmo como Ruby570bocadito. El color es otro; la piedra, la misma.',
    'I sign as Ruby570bocadito. The colour is different; the stone is the same.',
  ],
};

/** La página contada en 30 segundos: se recorre sola. [sección, segundos, lo que se lee]. */
export const RECORRIDO = {
  boton: ['Verlo en 30 segundos', 'See it in 30 seconds'],
  nombre: ['La página en 30 segundos', 'This page in 30 seconds'],
  parar: ['Parar', 'Stop'],
  paradas: [
    ['inicio', 3.6, ['Soy Rafa. Busco prácticas en un SOC, el equipo que vigila los ataques.', 'I’m Rafa. I am looking for an internship in a SOC, the team that watches for attacks.']],
    ['piedra', 3.8, ['Empecé atacando sistemas en mi laboratorio. Ahora los defiendo.', 'I started by attacking systems in my own lab. Now I defend them.']],
    ['reglas', 7.6, ['He escrito 132 alarmas. Esto pasa si alguien prepara un ransomware.', 'I wrote 132 alarms. This happens when someone prepares ransomware.']],
    ['herramientas', 4, ['Hice cuatro herramientas: detectar, analizar, investigar y reforzar.', 'I built four tools: detect, analyse, investigate and harden.']],
    ['laboratorio', 3.4, ['Trabajan juntas en un laboratorio que he montado yo.', 'They work together in a lab I set up myself.']],
    ['hackatones', 3.6, ['Siete hackatones en siete semanas. Dos acabaron en premio.', 'Seven hackathons in seven weeks. Two ended in awards.']],
    ['contacto', 4, ['¿Hablamos? Aquí tienes mi email y mi CV.', 'Shall we talk? Here are my email and my CV.']],
  ],
};

/** Los pasos de un ataque, en el orden de MITRE ATT&CK: [id, cómo lo cuento, nombre oficial, táctica]. */
export const PASOS = [
  ['mirar', ['Observar', 'Scout'], ['Reconocimiento', 'Reconnaissance'], 'TA0043'],
  ['entrar', ['Entrar', 'Get in'], ['Acceso inicial', 'Initial access'], 'TA0001'],
  ['ejecutar', ['Ejecutar', 'Run code'], ['Ejecución', 'Execution'], 'TA0002'],
  ['quedarse', ['Quedarse', 'Stay'], ['Persistencia', 'Persistence'], 'TA0003'],
  ['subir', ['Ganar permisos', 'Gain rights'], ['Escalada de privilegios', 'Privilege escalation'], 'TA0004'],
  ['esconderse', ['Ocultarse', 'Hide'], ['Evasión de defensas', 'Defense evasion'], 'TA0005'],
  ['claves', ['Robar claves', 'Steal logins'], ['Acceso a credenciales', 'Credential access'], 'TA0006'],
  ['explorar', ['Explorar', 'Explore'], ['Descubrimiento', 'Discovery'], 'TA0007'],
  ['saltar', ['Saltar de equipo', 'Jump across'], ['Movimiento lateral', 'Lateral movement'], 'TA0008'],
  ['recoger', ['Recoger datos', 'Collect data'], ['Recolección', 'Collection'], 'TA0009'],
  ['mando', ['Recibir órdenes', 'Take orders'], ['Mando y control', 'Command and control'], 'TA0011'],
  ['sacar', ['Sacar los datos', 'Send data out'], ['Exfiltración', 'Exfiltration'], 'TA0010'],
  ['romper', ['Romper', 'Break'], ['Impacto', 'Impact'], 'TA0040'],
  ['red', ['Otros avisos', 'Other alerts'], ['Avisos de red sin técnica asignada', 'Network alerts with no technique assigned'], ''],
];
/** Lo que se lee de la imagen que sale al compartir el enlace. */
export const COMPARTE = ['El nombre, Rafa Gálvez, en letras enormes, sobre un rubí tallado con algunas caras de zafiro.', 'The name, Rafa Gálvez, in huge letters, above a cut ruby with a few sapphire facets.'];

export const GRAVEDAD = { critical: ['crítica', 'critical'], high: ['alta', 'high'], medium: ['media', 'medium'], low: ['baja', 'low'], info: ['informativa', 'informational'] };

export const REGLAS = {
  titulo: ['Cada cara es una alarma.', 'Every facet is an alarm.'],
  porGravedad: ['Por gravedad: {critical} críticas, {high} altas, {medium} medias, {low} bajas y {info} informativas.', 'By severity: {critical} critical, {high} high, {medium} medium, {low} low and {info} informational.'],
  texto: [
    'La piedra tiene 132 caras porque mi detector de ataques, bluetardigrade, tiene **132 reglas escritas por mí**. Cada una reconoce un truco concreto. Aquí están en el orden de un ataque.',
    'The stone has 132 facets because my attack detector, bluetardigrade, has **132 rules that I wrote**. Each one recognises one specific trick. Here they are in the order of an attack.',
  ],
  cubre: [
    'Cubren **81 técnicas** y **13 de las 14 tácticas de MITRE ATT&CK**, el catálogo de ataques que usa todo el sector.',
    'They cover **81 techniques** and **13 of the 14 tactics of MITRE ATT&CK**, the attack catalogue the whole industry uses.',
  ],
  falta: [
    'La táctica que falta, desarrollo de recursos (TA0042), ocurre fuera de la red que vigilo.',
    'The missing tactic, resource development (TA0042), happens outside the network I watch.',
  ],
  ordenar: ['Ordenar las reglas', 'Sort the rules'],
  orden: [['pasos', ['Por pasos del ataque', 'By step of the attack']], ['gravedad', ['Por gravedad', 'By severity']]],
  grafico: ['Las 132 reglas, por pasos de un ataque', 'The 132 rules, by step of an attack'],
  reglas: ['reglas', 'rules'],
  saltaSi: ['Salta si', 'Fires if'],
  regla: ['Regla', 'Rule'],
  gravedad: ['gravedad', 'severity'],
  tecnica: ['Técnica', 'Technique'],
  mitre: ['de MITRE ATT&CK', 'of MITRE ATT&CK'],
  sinTecnica: ['Aviso de red sin técnica asignada', 'Network alert with no technique assigned'],
  tabla: ['Ver las 132 reglas en una tabla', 'See the 132 rules in a table'],
  cabeza: [['Paso del ataque', 'Salta si…', 'Regla', 'Gravedad', 'Técnica', 'Táctica'], ['Step of the attack', 'Fires if…', 'Rule', 'Severity', 'Technique', 'Tactic']],
  enlace: ['Las reglas en GitHub', 'The rules on GitHub'],
};

/** Quien mira elige un ataque y ve qué alarmas saltan. Los pasos y las alarmas, en datos/ataques.json (tools/ataques.py). */
export const ATAQUES = {
  titulo: ['Prueba a atacarme.', 'Try to attack me.'],
  // 155 en total: 146 con alerta obligatoria y 9 en scenarios/benign (contadas el 22-12-2026)
  texto: [
    'Cada cambio pasa **155 pruebas**: 146 ataques simulados que tienen que saltar y 9 situaciones normales que no. Elige uno de los 13 más completos.',
    'Every change goes through **155 tests**: 146 simulated attacks that must fire and 9 normal situations that must not. Pick one of the 13 most complete.',
  ],
  nota: [
    'Es lo que responde el motor real a actividad simulada: no se ejecuta nada.',
    'This is what the real engine answers to simulated activity: nothing is executed.',
  ],
  salta: ['Salta', 'Fires:'],
  visto: [{ 2: 'Te he visto dos veces.', 3: 'Te he visto tres veces.' }, { 2: 'I saw you twice.', 3: 'I saw you three times.' }],
  aviso: ['Las alarmas sueltas se juntan en un solo aviso:', 'The loose alarms join into a single alert:'],
  otra: ['Repetir', 'Play again'],
  volver: ['Probar otro', 'Try another'],
  tabla: ['Ver los 13 ataques en una tabla', 'See the 13 attacks in a table'],
  cabeza: [['Ataque', 'Lo que hace quien ataca', 'Alarmas que saltan', 'Aviso final'], ['Attack', 'What the attacker does', 'Alarms that fire', 'Final alert']],
};

export const HERRAMIENTAS = {
  titulo: ['Hice cuatro herramientas.', 'I built four tools.'],
  texto: [
    'Un SOC detecta, analiza, investiga y refuerza. Tengo una para cada parte. Las uso en mi laboratorio y su código está en GitHub.',
    'A SOC detects, analyses, investigates and hardens. I have one for each part. I use them in my lab, and their code is on GitHub.',
  ],
  pie: ['Pantallas reales, con datos de demostración', 'Real screens in Spanish, with demo data'],
  codigo: ['Ver el código de', 'See the code of'],
  ficha: ['Ficha técnica', 'Technical sheet'],
  enMarcha: ['En marcha', 'Running'],
  pantallas: ['Pantallas de', 'Screens of'],
  lista: [
    {
      id: 'bluetardigrade', nombre: 'bluetardigrade', repo: 'bluetardigrade', w: 1280, h: 800,
      verbo: ['Detecta', 'Detect'],
      llano: [
        'bluetardigrade vigila los equipos de una empresa y avisa si los atacan.',
        'bluetardigrade watches a company’s computers and warns of attacks.',
      ],
      tecnico: [
        'Un sensor en Rust, un motor en Go y una consola en Next.js. Lleva **mis 132 reglas**, admite **Sigma y YARA**, y tiene 13 cadenas que juntan alertas sueltas en un solo ataque.',
        'A sensor in Rust, an engine in Go and a console in Next.js. It carries **my 132 rules**, takes **Sigma and YARA**, and has 13 chains that join loose alerts into a single attack.',
      ],
      alt: ['Consola de bluetardigrade: cola de alertas, grafo de investigación y flujo de eventos', 'bluetardigrade console: alert queue, investigation graph and event stream'],
      fotos: [
        ['bluetardigrade-1', 1600, 1000, ['Las alertas', 'The alerts'], ['Cola de alertas de bluetardigrade, con el detalle de un volcado de contraseñas', 'bluetardigrade alert queue, with the detail of a password dump']],
        ['bluetardigrade-2', 1600, 1000, ['Un incidente', 'An incident'], ['Un incidente abierto en bluetardigrade: robo de credenciales en un equipo, con su cronología', 'An open incident in bluetardigrade: credential theft on one machine, with its timeline']],
      ],
      ficha: [
        [['Vigila', 'Watches'], ['Procesos, memoria, registro, archivos y red de cada Windows, con mi sensor ETW en Rust o con Sysmon', 'Processes, memory, registry, files and network of each Windows machine, with my ETW sensor in Rust or with Sysmon']],
        [['Detecta', 'Detects'], ['Mis reglas, Sigma y YARA, también en memoria, y lo que se sale de lo normal en cada equipo', 'My rules, Sigma and YARA, in memory too, and whatever is unusual for each machine']],
        [['Ordena', 'Ranks'], ['Los equipos por riesgo, para saber por cuál empezar', 'Machines by risk, to know where to start']],
        [['Recibe', 'Takes in'], ['Suricata, Zeek, osquery, Cowrie, el firewall de Windows y correos EML', 'Suricata, Zeek, osquery, Cowrie, the Windows firewall and EML mail']],
        [['Envía', 'Sends to'], ['Elasticsearch, Splunk, Slack, Telegram, correo, webhook y el móvil', 'Elasticsearch, Splunk, Slack, Telegram, email, webhook and the phone']],
        [['Responde', 'Responds'], ['Puede cerrar un proceso a distancia; viene apagado y deja constancia de quién lo pide', 'It can end a process remotely; off by default, and it records who asks for it']],
      ],
    },
    {
      id: 'shark', nombre: 'SOC Shark', repo: 'soc-shark', w: 1280, h: 764,
      verbo: ['Analiza', 'Analyse'],
      llano: [
        'SOC Shark convierte el tráfico de red en conversaciones y marca lo raro.',
        'SOC Shark turns network traffic into conversations and flags the odd ones.',
      ],
      tecnico: [
        '**Una alternativa a Wireshark escrita en Rust**, para Windows, Linux y macOS. Reconoce túneles DNS, conexiones que se repiten como un latido y archivos disfrazados.',
        '**A Wireshark alternative written in Rust**, for Windows, Linux and macOS. It recognises DNS tunnels, connections that repeat like a heartbeat and disguised files.',
      ],
      alt: ['SOC Shark: conversaciones de red explicadas, estadísticas y mapa de la red', 'SOC Shark: explained network conversations, statistics and network map'],
      fotos: [
        ['shark-1', 1440, 860, ['Una conversación', 'A conversation'], ['SOC Shark explica una posible fuga de datos por DNS y dice qué hacer', 'SOC Shark explains a possible data leak over DNS and says what to do']],
        ['shark-2', 1440, 800, ['El mapa', 'The map'], ['Mapa de la red en SOC Shark, con la conexión peligrosa en rojo', 'Network map in SOC Shark, with the dangerous connection in red']],
      ],
      ficha: [
        [['Explica', 'Explains'], ['Conversaciones en vez de paquetes: junta las alertas en historias, dice qué hacer y qué técnica de ATT&CK es', 'Conversations instead of packets: it groups alerts into stories, says what to do and which ATT&CK technique it is']],
        [['Reconoce', 'Recognises'], ['Beaconing, túneles DNS, escaneos, huellas JA4 y archivos disfrazados', 'Beaconing, DNS tunnels, scans, JA4 fingerprints and disguised files']],
        [['Captura', 'Captures'], ['En vivo o desde un archivo pcap', 'Live or from a pcap file']],
        [['Exporta', 'Exports to'], ['Elastic y Wazuh', 'Elastic and Wazuh']],
      ],
    },
    {
      id: 'sabueso', nombre: 'Sabueso', repo: 'Sabueso-Framework', w: 960, h: 600,
      verbo: ['Investiga', 'Investigate'],
      llano: [
        'Sabueso reconstruye un ataque a Windows y escribe el informe pericial.',
        'Sabueso reconstructs an attack on Windows and writes the expert report.',
      ],
      tecnico: [
        '**25 módulos en Python** para disco y memoria, sin tocar la prueba original. Con 261 registros de ataques reales detecta **el 24 % con mis 15 reglas y el 74 % con las de la comunidad**: publico las dos cifras.',
        '**25 Python modules** for disk and memory, without touching the original evidence. On 261 logs of real attacks it detects **24% with my 15 rules and 74% with the community ones**: I publish both figures.',
      ],
      alt: ['Sabueso: caso abierto, hallazgos, matriz de técnicas, línea temporal e informes', 'Sabueso: open case, findings, technique matrix, timeline and reports'],
      fotos: [
        ['sabueso-1', 1400, 900, ['Los hallazgos', 'The findings'], ['Lista de hallazgos de Sabueso, cada uno con su revisión', 'List of findings in Sabueso, each with its review']],
        ['sabueso-2', 1400, 900, ['Las técnicas', 'The techniques'], ['Técnicas de MITRE ATT&CK observadas en un caso de Sabueso', 'MITRE ATT&CK techniques seen in a Sabueso case']],
      ],
      ficha: [
        [['Abre', 'Opens'], ['Imágenes de disco E01, VHDX, VMDK o QCOW2 sin modificarlas, y la memoria RAM', 'E01, VHDX, VMDK or QCOW2 disk images without changing them, and RAM']],
        [['Marca', 'Flags'], ['Cada indicio con la regla Sigma o YARA que saltó; el perito decide si lo confirma', 'Every indicator with the Sigma or YARA rule that fired; the expert decides whether to confirm it']],
        [['Custodia', 'Keeps custody'], ['Cada paso queda en un registro encadenado con SHA-256, que se puede comprobar', 'Every step goes into a log chained with SHA-256, which can be verified']],
        [['Entrega', 'Delivers'], ['Un informe pericial firmado, en español o en inglés', 'A signed expert report, in Spanish or English']],
      ],
    },
    {
      id: 'adarve', nombre: 'Adarve', repo: 'adarve', w: 900, h: 538,
      verbo: ['Refuerza', 'Harden'],
      llano: [
        'Adarve pone nota a la seguridad de un equipo y arregla lo que falla.',
        'Adarve grades the security of a computer and fixes what is weak.',
      ],
      tecnico: [
        '**161 comprobaciones** para Windows y Linux escritas en Go, **121 con arreglo automático**. Revisar nunca cambia nada; arreglar guarda antes una copia.',
        '**161 checks** for Windows and Linux written in Go, **121 with an automatic fix**. Checking never changes anything; fixing saves a copy first.',
      ],
      alt: ['Adarve: una muralla que sube de 74 a 89 % al simular los arreglos', 'Adarve: a wall that rises from 74 to 89% when the fixes are simulated'],
      fotos: [
        ['adarve-1', 1280, 1000, ['La muralla', 'The wall'], ['Consola de Adarve: cada tramo de la muralla es un grupo de comprobaciones', 'Adarve console: each stretch of the wall is a group of checks']],
        ['adarve-2', 1280, 1150, ['El informe', 'The report'], ['Informe de Adarve con la nota, lo que falla y por dónde empezar', 'Adarve report with the grade, what fails and where to start']],
      ],
      ficha: [
        [['Revisa', 'Checks'], ['Windows, Windows Server, también controladores de dominio, y Linux', 'Windows, Windows Server, domain controllers included, and Linux']],
        [['Puntúa', 'Scores'], ['De 0 a 100, y enseña qué técnicas de ATT&CK quedan abiertas', 'From 0 to 100, and shows which ATT&CK techniques remain open']],
        [['Ordena', 'Orders'], ['Dice qué arreglar primero', 'Says what to fix first']],
        [['Deshace', 'Undoes'], ['Si un arreglo da problemas, vuelve atrás solo', 'If a fix causes trouble, it rolls back by itself']],
        [['Encaja', 'Fits in'], ['Sirve en CI/CD: para una entrega si la nota no llega', 'Works in CI/CD: it stops a release if the grade falls short']],
        [['Nombre', 'Name'], ['Antes se llamaba Bastion', 'Formerly called Bastion']],
      ],
    },
  ],
};

/** El laboratorio: qué entra, qué lo analiza y dónde se ve. En la página, la piedra es el motor. */
export const LABORATORIO = {
  titulo: ['Así funciona mi laboratorio.', 'This is how my lab works.'],
  texto: [
    'Pruebo cada regla con telemetría real de mis máquinas y con 155 pruebas sintéticas que se repiten solas en cada cambio.',
    'I test every rule with real telemetry from my machines and with 155 synthetic tests that replay on every change.',
  ],
  leyenda: [
    'Cada cuadrado blanco es actividad normal de un equipo. Los de color rubí son alarmas.',
    'Each white square is a computer’s normal activity. The ruby ones are alarms.',
  ],
  entra: ['Lo que entra', 'What comes in'],
  fuentes: [
    [['Equipos Windows', 'Windows computers'], ['Procesos, memoria, registro, archivos y red, con Sysmon o con mi sensor ETW en Rust.', 'Processes, memory, registry, files and network, with Sysmon or my own ETW sensor in Rust.']],
    [['Red y señuelos', 'Network and decoys'], ['Los registros de Suricata, Zeek, osquery, Cowrie y el firewall de Windows.', 'Logs from Suricata, Zeek, osquery, Cowrie and the Windows firewall.']],
    [['Correo', 'Mail'], ['Mensajes EML en busca de phishing, sin abrir nunca sus enlaces.', 'EML messages checked for phishing, without ever opening their links.']],
  ],
  motor: ['bluetardigrade', ['132 reglas, 13 correlaciones y, para cada equipo, una línea base y un nivel de riesgo.', '132 rules, 13 correlations and, for each computer, a baseline and a risk score.']],
  sale: ['Dónde lo veo', 'Where I see it'],
  salidas: [
    [['Consola SOC', 'SOC console'], ['La cola de alertas, los incidentes y la respuesta activa.', 'The alert queue, the incidents and the active response.']],
    [['Elastic', 'Elastic'], ['Búsquedas y paneles con Elasticsearch y Kibana.', 'Searches and dashboards with Elasticsearch and Kibana.']],
    [['Avisos', 'Notifications'], ['Un webhook, Slack o el móvil.', 'A webhook, Slack or the phone.']],
  ],
  pruebasTitulo: ['Qué ataques pruebo.', 'Which attacks I test.'],
  pruebas: [
    ['Volcado de contraseñas (LSASS) con comsvcs.dll y procdump', 'Password dumps (LSASS) with comsvcs.dll and procdump'],
    ['Kerberoasting y DCSync en Active Directory', 'Kerberoasting and DCSync in Active Directory'],
    ['Password spraying desde un equipo', 'Password spraying from one computer'],
    ['Phishing con enlaces engañosos, punycode y macros', 'Phishing with misleading links, punycode and macros'],
    ['Escaneos que ve el IDS y accesos al señuelo', 'Scans seen by the IDS and logins to the decoy'],
    ['13 cadenas de intrusión completas', '13 complete intrusion chains'],
  ],
  usoTitulo: ['Con qué trabajo.', 'What I work with.'],
  uso: [
    [['Sysmon y ETW', 'Sysmon and ETW'], ['La telemetría de los equipos. El sensor ETW lo escribí en Rust.', 'Telemetry from the computers. I wrote the ETW sensor in Rust.']],
    [['Suricata y Zeek', 'Suricata and Zeek'], ['Los registros de red, que importo a bluetardigrade.', 'Network logs, which I import into bluetardigrade.']],
    [['Elastic y Kibana', 'Elastic and Kibana'], ['Mi SIEM de laboratorio: ahí busco y dibujo los eventos.', 'My lab SIEM: where I search and chart the events.']],
    [['Wazuh y Splunk', 'Wazuh and Splunk'], ['Mis herramientas les envían datos. Los he integrado, no operado.', 'My tools send data to them. I have integrated them, not operated them.']],
    [['Sigma y YARA', 'Sigma and YARA'], ['Las uso en bluetardigrade y en Sabueso.', 'I use both in bluetardigrade and Sabueso.']],
    ['MITRE ATT&CK', ['126 de mis 132 reglas llevan el paso del ataque que vigilan.', '126 of my 132 rules carry the step of the attack they watch.']],
  ],
  estudio: [
    'Mientras tanto, estudio la ruta SOC Analyst de HTB Academy: gestión de incidentes, triaje de alertas y SIEM con Kibana.',
    'Meanwhile, I am studying the HTB Academy SOC Analyst path: incident handling, alert triage and SIEM with Kibana.',
  ],
};

export const HACKATONES = {
  titulo: ['Siete semanas, siete hackatones.', 'Seven weeks, seven hackathons.'],
  texto: [
    'Del 26 de octubre al 13 de diciembre de 2026. Siempre igual: un problema real, pocos días y una demo que funciona. Dos acabaron en premio.',
    'From October 26 to December 13, 2026. Always the same: a real problem, a few days and a demo that works. Two ended in awards.',
  ],
  septimo: [
    'El séptimo fue en equipo y en un solo día: el Megahackatón Generación FP, de Diverxia. No tiene repositorio público.',
    'The seventh was a team event in a single day: the Megahackatón Generación FP, by Diverxia. It has no public repository.',
  ],
  hecho: ['Hecho con', 'Made with'],
  premio: ['Premio', 'Award'],
  lista: [
    {
      id: 'ghostrun', corto: ['2.º puesto', '2nd place'], cortoMas: [' y Best AI Agent', ' and Best AI Agent'], nombre: 'Ghostrun', foco: [0.829, 0.56, 1.15],
      evento: ['Global AI Builder’s Challenge, del 21 al 28 de noviembre', 'Global AI Builder’s Challenge, November 21 to 28'],
      premio: ['2.º puesto general y premio Best AI Agent', '2nd place overall and the Best AI Agent award'],
      texto: [
        'Cuatro jugadores con inteligencia artificial prueban tu videojuego antes que nadie y te enseñan dónde se va a atascar la gente.',
        'Four AI players try your video game before anyone else and show you where people are going to get stuck.',
      ],
      dato: ['Encontró **27 de los 30 fallos** que escondí a propósito. Lo hice yo solo, en una semana; los diplomas, del 5 de diciembre, van a nombre del proyecto.', 'It found **27 of the 30 flaws** I had planted on purpose. I built it alone, in one week; the certificates, dated December 5, are issued to the project.'],
      con: ['JavaScript, agentes de IA y la Meta Model API', 'JavaScript, AI agents and the Meta Model API'],
      enlaces: [[['Vídeo', 'Video'], 'https://youtu.be/ibNYpprsoWI'], ['Devpost', 'https://devpost.com/software/ghostrun'], [['Código', 'Code'], 'https://github.com/Ruby570bocadito/ghostrun']],
      diplomas: [['globalai-2nd-place', 950, 722, ['Diploma del 2.º puesto general', '2nd place overall certificate']], ['globalai-best-ai-agent', 955, 730, ['Diploma de Best AI Agent', 'Best AI Agent certificate']]],
      alt: ['Ghostrun: un jugador con IA abandona un nivel y, tras el arreglo, lo completa', 'Ghostrun: an AI player quits a level and, after the fix, completes it'],
    },
    {
      id: 'tinta', corto: ['Mención de Honor', 'Honorable Mention'], nombre: 'Tinta', foco: [0.31, 0.5, 1.08],
      evento: ['Veritas AI High School Hackathon, 14 y 15 de noviembre', 'Veritas AI High School Hackathon, November 14 and 15'],
      premio: ['Mención de Honor y beca de 1.500 $', 'Honorable Mention and a $1,500 scholarship'],
      texto: [
        'Una prueba de dos minutos, escribiendo con el dedo en el móvil, que orienta sobre señales de Alzheimer. Cuando no puede saberlo, lo dice.',
        'A two-minute check, writing with a finger on the phone, that screens for signs of Alzheimer’s. When it cannot tell, it says so.',
      ],
      dato: ['La presenté yo solo en la categoría de IA y salud. El premio, del 21 de noviembre, se eligió entre **más de 1.000 proyectos de más de 75 países**.', 'I entered it alone, in the AI and health track. The award, on November 21, was chosen among **more than 1,000 projects from more than 75 countries**.'],
      con: ['Python, scikit-learn, React y Android', 'Python, scikit-learn, React and Android'],
      enlaces: [[['Vídeo', 'Video'], 'https://youtu.be/wcvMvbPzyQg'], [['Probar', 'Try it'], 'https://ruby570bocadito.github.io/Tinta-Veritas-AI-Hackaton/'], [['Código', 'Code'], 'https://github.com/Ruby570bocadito/Tinta-Veritas-AI-Hackaton']],
      diplomas: [['veritas-honorable-mention', 1280, 868, ['Diploma de la Mención de Honor', 'Honorable Mention certificate']]],
      alt: ['Tinta: una nieta le pasa el móvil a su abuela para hacer la prueba', 'Tinta: a granddaughter hands her grandmother the phone to take the test'],
    },
    {
      id: 'friendlypear', nombre: 'FriendlyPear', foco: [0.668, 0.56, 1.3],
      evento: ['Meta Global AI Developer Hackathon, del 26 de octubre al 4 de noviembre', 'Meta Global AI Developer Hackathon, October 26 to November 4'],
      texto: [
        'Una pera de arcilla que vive en el móvil y frena las estafas antes de que se mueva el dinero. Está pensada para personas mayores y pregunta a la familia antes de cualquier paso arriesgado.',
        'A clay pear that lives in the phone and stops scams before any money moves. It is made for older people, and it asks the family before any risky step.',
      ],
      dato: ['Reconoce **el 91 % de 200 estafas** que no había visto nunca, con un 4 % de falsas alarmas.', 'It recognises **91% of 200 scams** it had never seen, with 4% false alarms.'],
      con: ['Kotlin, Android e IA en el propio dispositivo', 'Kotlin, Android and on-device AI'],
      enlaces: [[['Vídeo', 'Video'], 'https://youtu.be/RylxfEh_EoI'], ['Web', 'https://ruby570bocadito.github.io/FriendlyPear/'], [['Código', 'Code'], 'https://github.com/Ruby570bocadito/FriendlyPear']],
      alt: ['FriendlyPear: un estafador al teléfono y la pera Peri con una lupa', 'FriendlyPear: a scammer on the phone and Peri the pear with a magnifying glass'],
    },
    {
      id: 'lapsed', nombre: 'Lapsed', foco: [0.09, 0.5, 1],
      evento: ['Blind Spot Hackathon, 12 y 13 de diciembre', 'Blind Spot Hackathon, December 12 and 13'],
      texto: [
        'Cuando se cierra un programa de ayuda, nadie vigila los dominios a los que enlazaban sus páginas. Lapsed los encuentra, los comprueba y redacta avisos para los que siguen en riesgo: hay enlaces de usaid.gov que hoy llevan a apuestas.',
        'When an aid programme closes, nobody watches the domains its pages linked to. Lapsed finds them, checks them and drafts warnings for the ones still at risk: there are usaid.gov links that now lead to gambling.',
      ],
      dato: ['**820 dominios comprobados**: 50 habían caducado (6,1 %) y 9 servían apuestas. Como control, otros 498 del Banco Mundial. Es el más cercano a un SOC: inteligencia de amenazas.', '**820 domains checked**: 50 had lapsed (6.1%) and 9 were serving gambling. As a control, another 498 from the World Bank. It is the closest to SOC work: threat intelligence.'],
      con: ['Python, OSINT y RDAP', 'Python, OSINT and RDAP'],
      enlaces: [[['Vídeo', 'Video'], 'https://youtu.be/Ad6YvAR3mbo'], [['Web y comprobador', 'Site and checker'], 'https://ruby570bocadito.github.io/lapsed/'], [['Código', 'Code'], 'https://github.com/Ruby570bocadito/lapsed']],
      alt: ['Lapsed: el mismo enlace de usaid.gov en 2024 y en 2026, ahora con lotería', 'Lapsed: the same usaid.gov link in 2024 and in 2026, now selling lottery'],
    },
    {
      id: 'errata', nombre: 'Errata', foco: [0.567, 0.62, 1.2],
      evento: ['Ryze Hacks, diciembre', 'Ryze Hacks, December'],
      texto: [
        'Una app que sabe qué respuesta equivocada vas a dar, porque encuentra la regla que se esconde detrás de tus errores.',
        'An app that knows which wrong answer you are about to give, because it finds the rule hiding behind your mistakes.',
      ],
      dato: ['**140 errores típicos** escritos como reglas, para edades de 8 a 18 años, sin conexión.', '**140 typical mistakes** written as rules, for ages 8 to 18, offline.'],
      con: ['TypeScript, inferencia bayesiana y síntesis de programas', 'TypeScript, Bayesian inference and program synthesis'],
      enlaces: [[['Vídeo', 'Video'], 'https://youtu.be/lGfQpL4aVEo'], [['Probar', 'Try it'], 'https://errata-two.vercel.app'], [['Código', 'Code'], 'https://github.com/Ruby570bocadito/errata']],
      alt: ['Errata: un sobre con la respuesta equivocada ya escrita dentro', 'Errata: an envelope with the wrong answer already written inside'],
    },
    {
      id: 'throwaway', nombre: 'Throwaway', foco: [0.625, 0.36, 1.36],
      evento: ['Firebase Hybrid AI Hackathon, de Google, del 15 al 24 de noviembre', 'Firebase Hybrid AI Hackathon, by Google, November 15 to 24'],
      texto: [
        'Antes de que publiques algo anónimo, una inteligencia artificial intenta adivinar quién eres por tu forma de escribir y por tus fotos.',
        'Before you post something anonymous, an AI tries to work out who you are from your writing style and your photos.',
      ],
      dato: ['El borrador original nunca sale de tu dispositivo.', 'The original draft never leaves your device.'],
      con: ['TypeScript, Firebase AI Logic, Gemini Nano y MediaPipe', 'TypeScript, Firebase AI Logic, Gemini Nano and MediaPipe'],
      enlaces: [[['Vídeo', 'Video'], 'https://youtu.be/g9BGaIio3pU'], ['Web', 'https://throwaway-hybrid.web.app'], [['Código', 'Code'], 'https://github.com/Ruby570bocadito/throwaway']],
      alt: ['Throwaway: una bola de papel señalada por una diana entre otras iguales', 'Throwaway: one paper ball picked out by a target among others'],
    },
  ],
};

/** Siete momentos y la misma piedra en cada uno: [etapa, cuándo, qué, detalle]. La etapa la dibuja historia.js. */
export const CAMINO = {
  titulo: ['De piedra en bruto a zafiro.', 'From rough stone to sapphire.'],
  texto: ['Mi camino hasta aquí, de 2025 a 2027.', 'My path so far, from 2025 to 2027.'],
  hitos: [
    ['bruto', ['Octubre de 2025', 'October 2025'], ['Empiezo SMR', 'I start my IT studies'], ['En DigitechFP. Capitaneo el equipo de robótica: primeros de Málaga y finalistas nacionales del ASTI Challenge.', 'At DigitechFP. I captain the robotics team: first in Málaga and national finalists at the ASTI Challenge.']],
    ['tallando', ['Julio de 2026', 'July 2026'], ['Apruebo el eJPTv2', 'I pass the eJPTv2'], ['El examen práctico de pentesting de INE: reconocimiento, explotación y pivoting.', 'INE’s hands-on pentesting exam: recon, exploitation and pivoting.']],
    ['rubi', ['2026', '2026'], ['Etapa Red Team', 'Red Team stage'], ['Mando y control (C2), Active Directory y malware en laboratorios aislados.', 'Command and control (C2), Active Directory and malware in isolated labs.']],
    ['mitad', ['Septiembre y octubre de 2026', 'September and October 2026'], ['Paso al Blue Team', 'I join the Blue Team'], ['Construyo mis cuatro herramientas: detección, red, forense y refuerzo.', 'I build my four tools: detection, network, forensics and hardening.']],
    ['casi', ['Octubre de 2026', 'October 2026'], ['Ruta SOC Analyst', 'SOC Analyst path'], ['En HTB Academy: gestión de incidentes, triaje de alertas y SIEM. En curso.', 'At HTB Academy: incident handling, alert triage and SIEM. In progress.']],
    ['zafiro', ['26 oct – 13 dic de 2026', 'Oct 26 – Dec 13, 2026'], ['Siete hackatones', 'Seven hackathons'], ['Meta, Diverxia, Veritas AI, Firebase, Global AI, Ryze Hacks y Blind Spot. Tres reconocimientos.', 'Meta, Diverxia, Veritas AI, Firebase, Global AI, Ryze Hacks and Blind Spot. Three awards.']],
    ['hueco', ['2027', '2027'], ['Prácticas en un SOC', 'An internship in a SOC'], ['Aplicar todo esto en un equipo real. Este sitio está libre.', 'Putting all of this to work in a real team. This spot is free.']],
  ],
  enlace: ['¿Es el vuestro?', 'Is it yours?'],
};

export const FORMACION = {
  titulo: ['Formación y certificados.', 'Studies and certificates.'],
  estudios: [
    [['Sistemas Microinformáticos y Redes', 'Computer Systems and Networks'], ['2.º curso en DigitechFP, Málaga, desde octubre de 2025', '2nd year at DigitechFP, Málaga, since October 2025']],
    [['Programación de videojuegos', 'Game programming'], ['C# y Unity en EVAD, de 2019 a 2024: cuatro cursos y un bootcamp', 'C# and Unity at EVAD, 2019 to 2024: four courses and a bootcamp']],
    [['Idiomas', 'Languages'], ['Español, e inglés B1', 'Spanish, and English at B1 level']],
  ],
  certificados: [
    ['ejpt', 1304, 1002, 'eJPTv2', ['Junior Penetration Tester, de INE. Con examen práctico: me ayuda a saber qué buscar al defender. Julio de 2026', 'Junior Penetration Tester, by INE. With a hands-on exam: it helps me know what to look for when defending. July 2026'], ['Certificado eJPT de INE a nombre de Rafael Gálvez', 'INE eJPT certificate issued to Rafael Gálvez']],
    ['cisco-ethical-hacker', 1400, 1082, 'Ethical Hacker', ['Cisco Networking Academy', 'Cisco Networking Academy'], ['Certificado Ethical Hacker de Cisco', 'Cisco Ethical Hacker certificate']],
    ['hackerrank-go', 1400, 1067, 'Go (Basic)', ['HackerRank. Noviembre de 2026', 'HackerRank. November 2026'], ['Certificado de Go de HackerRank', 'HackerRank Go certificate']],
  ],
  otrosTitulo: ['Y estos también.', 'And these too.'],
  /** Los demás, con su diploma: [fichero, ancho, alto, título, quién lo da] */
  otros: [
    ['cisco-intro-cyber', 1400, 1082, ['Introducción a la Ciberseguridad', 'Introduction to Cybersecurity'], 'Cisco'],
    ['cisco-networking', 1400, 1082, ['Conceptos básicos de redes', 'Networking Basics'], 'Cisco'],
    ['cisco-linux', 1400, 1082, 'Linux Unhatched', 'Cisco'],
    ['cisco-python', 1400, 1082, 'Python Essentials 1', 'Cisco'],
    ['bigschool-hacking', 932, 658, ['Ciberseguridad y Hacking Ético', 'Cybersecurity and Ethical Hacking'], 'BIG school'],
    ['bigschool-ia', 883, 696, ['Iniciación al Desarrollo con IA', 'Introduction to AI Development'], 'BIG school'],
    ['evad-inicial', 1400, 996, ['Programación, curso inicial', 'Programming, beginner course'], 'EVAD'],
    ['evad-medio', 1400, 996, ['Programación, curso medio', 'Programming, intermediate course'], 'EVAD'],
    ['evad-avanzado', 1400, 996, ['Programación, curso avanzado', 'Programming, advanced course'], 'EVAD'],
    ['evad-avanzado-2', 1400, 1002, ['Programación, avanzado II', 'Programming, advanced II'], 'EVAD'],
    ['evad-bootcamp', 1400, 1002, ['Bootcamp de programación con Unity', 'Unity programming bootcamp'], 'EVAD'],
  ],
  diploma: ['Diploma', 'Certificate'],
  mas: [
    'Sin foto, pero completados: Cybersecurity Fundamentals, de Palo Alto Networks, e Introducción al Hacking, de Hack4u.',
    'No picture, but completed: Cybersecurity Fundamentals, by Palo Alto Networks, and Introduction to Hacking, by Hack4u.',
  ],
  saberTitulo: ['Qué sé hacer y dónde lo he hecho.', 'What I can do and where I did it.'],
  saber: [
    [['Escribir reglas de detección, también en Sigma y YARA', 'Write detection rules, also in Sigma and YARA'], ['bluetardigrade y Sabueso', 'bluetardigrade and Sabueso']],
    [['Buscar y ver eventos en un SIEM, con Elastic y Kibana', 'Search and view events in a SIEM, with Elastic and Kibana'], ['Mi laboratorio', 'My lab']],
    [['Leer el tráfico de una red, con Wireshark, Suricata y Zeek', 'Read network traffic, with Wireshark, Suricata and Zeek'], ['SOC Shark y mi laboratorio', 'SOC Shark and my lab']],
    [['Investigar un Windows: disco, memoria y registros', 'Investigate a Windows machine: disk, memory and logs'], ['Sabueso', 'Sabueso']],
    [['Reforzar equipos con Windows y con Linux', 'Harden Windows and Linux computers'], ['Adarve', 'Adarve']],
    [['Montar redes, máquinas virtuales y Active Directory', 'Set up networks, virtual machines and Active Directory'], ['Mis estudios y mi laboratorio', 'My studies and my lab']],
    [['Programar en Python, Go, Rust, TypeScript y PowerShell', 'Program in Python, Go, Rust, TypeScript and PowerShell'], ['Las cuatro herramientas y los hackatones', 'The four tools and the hackathons']],
  ],
  listaTitulo: ['La lista completa', 'The full list'],
  /** [grupo, por qué, lista] */
  lista: [
    [['Blue Team y SOC', 'Blue Team and SOC'], ['Mi enfoque principal', 'My main focus'], [['Triaje de alertas', 'Alert triage'], ['Ingeniería de detección con Sigma, YARA y reglas propias', 'Detection engineering with Sigma, YARA and my own rules'], 'MITRE ATT&CK', ['Respuesta a incidentes', 'Incident response'], ['Forense de Windows, disco y RAM', 'Windows forensics, disk and RAM'], ['Análisis de tráfico', 'Traffic analysis'], 'Threat hunting', 'Hardening']],
    [['SIEM, EDR y red', 'SIEM, EDR and network'], ['En mi laboratorio', 'In my lab'], [['Elastic y Kibana (SIEM)', 'Elastic and Kibana (SIEM)'], ['bluetardigrade (mi EDR)', 'bluetardigrade (my EDR)'], ['Sysmon y ETW', 'Sysmon and ETW'], ['Suricata y Zeek', 'Suricata and Zeek'], ['Wazuh y Splunk (integración)', 'Wazuh and Splunk (integration)'], 'Wireshark']],
    ['Red Team', ['Para entender a quien ataca', 'To understand attackers'], [['Pentesting web y de redes', 'Web and network pentesting'], ['Ataques a Active Directory', 'Active Directory attacks'], ['Escalada de privilegios', 'Privilege escalation'], 'Metasploit', 'OSINT']],
    [['Sistemas y redes', 'Systems and networks'], ['Lo que estudio en SMR', 'What I study'], [['Windows y Windows Server', 'Windows and Windows Server'], 'Linux', 'Active Directory', ['Redes TCP/IP', 'TCP/IP networking'], ['Docker y máquinas virtuales', 'Docker and virtual machines']]],
    [['Lenguajes', 'Programming'], ['Primero, los del SOC', 'SOC ones first'], ['Python', 'PowerShell', 'Bash', 'Go', 'Rust', 'TypeScript', 'C#', 'Kotlin']],
  ],
};

export const SOBRE = {
  titulo: ['Quiero saber cómo funciona.', 'I want to know how it works.'],
  texto: [
    'Empecé a programar con unos 10 años, haciendo videojuegos con C# y Unity. Con el tiempo me interesó más lo que hay debajo, y eso me llevó a la ciberseguridad.',
    'I started programming at about 10, making video games with C# and Unity. Over time I became more interested in what lies underneath, and that led me to cybersecurity.',
  ],
  texto4: [
    'Mis primeros años fueron en el lado que ataca. Saber cómo funcionan los ataques me pasó al otro: hoy construyo herramientas que los detectan, los investigan y responden. Mi objetivo es ser analista en un SOC.',
    'My first years were on the attacking side. Knowing how attacks work pulled me to the other one: today I build tools that detect them, investigate them and respond. My goal is to be a SOC analyst.',
  ],
  texto2: [
    'No me basta con saber usar una herramienta: quiero entender por qué funciona y cómo podría construirla yo. Por eso las hago.',
    'Using a tool is not enough for me: I want to know why it works and how I would build it. So I build my own.',
  ],
  texto3: [
    'También sé trabajar en equipo. Fui capitán del grupo de robótica que quedó primero en Málaga y llegó a la final nacional del ASTI Challenge.',
    'I can also work in a team. I was captain of the robotics group that came first in Málaga and reached the national final of the ASTI Challenge.',
  ],
  alt: ['Rafa en versión de arcilla, con gafas y sudadera azul, sosteniendo un cartel que dice Blue Team', 'A clay version of Rafa, with glasses and a blue hoodie, holding a sign that says Blue Team'],
  rojo: ['Mi etapa Red Team: nueve proyectos de laboratorio', 'My Red Team stage: nine lab projects'],
  rojoTexto: ['Todo en laboratorios aislados y autorizados, para entender cómo piensa quien ataca: mando y control (C2), Active Directory e investigación de malware.', 'All in isolated, authorised labs, to understand how attackers think: command and control (C2), Active Directory and malware research.'],
  estrellas: ['estrellas', 'stars'],
  /** [nombre, repositorio, qué es, con qué, estrellas el 22-12-2026 si pasan de 5]. Cifras de cada README ese mismo día. */
  rojos: [
    ['OrquestaRT', 'orquesta-rt', ['Ejercicios Red Team asistidos por IA, con límites, auditoría y 587 pruebas', 'AI-assisted Red Team exercises, with limits, an audit trail and 587 tests'], 'Python'],
    ['WorldC2', 'WorldC2', ['Mando y control para laboratorio: cinco transportes y claves nuevas en cada sesión', 'Command and control for the lab: five transports and new keys in every session'], ['Go y Vue 3', 'Go and Vue 3']],
    ['HiveMind', 'HiveMind', ['Un enjambre de agentes que deciden por consenso y se comunican sin bloqueos', 'A swarm of agents that decide by consensus and talk without locks'], 'Rust'],
    ['Wormy', 'Wormy-Network-ML', ['Cómo se propaga un gusano, con Deep Q-Learning, botón de apagado y laboratorio en Docker', 'How a worm spreads, with Deep Q-Learning, a kill switch and a Docker lab'], 'Python', 13],
    ['charon', 'charon', ['Un banco de trabajo para Kerberos: kerberoast, AS-REP roast y códec DER propio', 'A workbench for Kerberos: kerberoast, AS-REP roast and my own DER codec'], 'Rust'],
    ['Auto-Privilege', 'Auto-Privilege', ['Escaladas de privilegios en Linux y Windows: 28 escáneres de solo lectura y 75 técnicas de GTFOBins', 'Privilege escalation on Linux and Windows: 28 read-only scanners and 75 GTFOBins techniques'], 'Go', 6],
    ['OSINT-EYE', 'OSINT-EYE', ['Qué se ve de una empresa desde fuera, con IA local y sin claves de API', 'What can be seen of a company from outside, with local AI and no API keys'], 'Python'],
    ['bluesky', 'bluesky', ['Auditoría de seguridad de Bluetooth: 22 módulos, 100 % sin conexión', 'A Bluetooth security audit: 22 modules, 100% offline'], 'Python', 6],
    ['REDHAVOC', 'REDHAVOC', ['Un framework en Python puro: 79 módulos e informes en PDF', 'A framework in pure Python: 79 modules and PDF reports'], 'Python'],
  ],
};

export const CONTACTO = {
  titulo: ['¿Hay sitio en vuestro SOC?', 'Is there room in your SOC?'],
  texto: [
    'Todavía no he trabajado en ninguno: para eso busco prácticas o un primer puesto junior. Si quieres ver algo de esto funcionando, escríbeme: suelo responder en menos de 24 horas.',
    'I have not worked in one yet: that is why I am looking for an internship or a first junior job. If you want to see any of this running, write to me: I usually answer within 24 hours.',
  ],
  youtube: ['YouTube, con vídeos de mis proyectos', 'YouTube, with videos of my projects'],
  antes: ['Mi portfolio anterior', 'My previous portfolio'],
  arriba: ['Volver arriba', 'Back to top'],
  pie: ['La piedra se calcula en tu pantalla, cara a cara: 132, una por regla.', 'The stone is computed on your screen, facet by facet: 132, one per rule.'],
};

/** Lo que copia el botón «Copiar resumen para RR. HH.»: texto plano, listo para pegar en un correo o en una ficha. */
export const RESUMEN = [
  `Rafael Gálvez Silipo
Busca prácticas de FCT en un SOC (Blue Team). Málaga.

Estudios: 2.º de Sistemas Microinformáticos y Redes, DigitechFP (Málaga).
Certificados: eJPTv2 (INE, julio de 2026), Ethical Hacker (Cisco), Go (HackerRank), Cybersecurity Fundamentals (Palo Alto Networks).
Idiomas: español; inglés B1.

Proyectos propios:
- bluetardigrade: detector de ataques para Windows, con 132 reglas y 155 pruebas automáticas.
- SOC Shark: análisis de tráfico de red.
- Sabueso: análisis forense de Windows con informe pericial.
- Adarve: revisión y refuerzo de Windows y Linux, 161 comprobaciones.

Premios de 2026: 2.º puesto general y Best AI Agent (Global AI Builder’s Challenge); Mención de Honor y beca de 1.500 $ (Veritas AI High School Hackathon).

Contacto: rafagasi09@gmail.com
LinkedIn: https://www.linkedin.com/in/rafael-g%C3%A1lvez-silipo-07445a409/
GitHub: https://github.com/Ruby570bocadito`,
  `Rafael Gálvez Silipo
Looking for an internship in a SOC (Blue Team). Málaga, Spain.

Studies: 2nd year of Computer Systems and Networks (vocational training), DigitechFP, Málaga.
Certificates: eJPTv2 (INE, July 2026), Ethical Hacker (Cisco), Go (HackerRank), Cybersecurity Fundamentals (Palo Alto Networks).
Languages: Spanish; English B1.

Own projects:
- bluetardigrade: attack detector for Windows, with 132 rules and 155 automatic tests.
- SOC Shark: network traffic analysis.
- Sabueso: Windows forensics with an expert report.
- Adarve: checks and hardens Windows and Linux, 161 checks.

2026 awards: 2nd place overall and Best AI Agent (Global AI Builder’s Challenge); Honorable Mention and a $1,500 scholarship (Veritas AI High School Hackathon).

Contact: rafagasi09@gmail.com
LinkedIn: https://www.linkedin.com/in/rafael-g%C3%A1lvez-silipo-07445a409/
GitHub: https://github.com/Ruby570bocadito`,
];
