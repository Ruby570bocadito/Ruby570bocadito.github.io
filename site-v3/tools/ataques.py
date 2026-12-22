# Une lo que respondió el motor de bluetardigrade a sus 13 ataques completos (tools/ataques-motor.json, ver volcado.go)
# con cómo se cuentan en la página.   Uso: python -I tools/ataques.py   ->  src/datos/ataques.json
# Las frases hablan a quien mira («paras las copias»): en la página, el ataque lo elige esa persona.
import json, os, sys
sys.stdout.reconfigure(encoding='utf-8')
aqui = os.path.dirname(os.path.abspath(sys.argv[0]))
lee = lambda f: json.load(open(os.path.join(aqui, f), encoding='utf-8'))
motor = {a['id'][:4]: a for a in lee('ataques-motor.json')}
reglas = {r['id']: k + 1 for k, r in enumerate(lee('../src/datos/reglas.json'))}

BAJA = ('Descargas un programa con una utilidad de Windows.', 'You download a program with a Windows utility.')
COMPRIME = ('Comprimes los documentos con contraseña.', 'You pack the documents into a password-protected archive.')
SOMBRAS = ('Borras las copias automáticas de Windows.', 'You delete the automatic Windows copies.')
MEMORIA = ('Copias la memoria en la que Windows guarda las contraseñas.', 'You copy the memory where Windows keeps the passwords.')

# id corto: nombre del botón, pasos que ve quien mira, nombre de la cadena, qué significa
ATAQUES = {
  '7a2e': (('Ransomware', 'Ransomware'),
    [('Paras las copias de seguridad.', 'You stop the backups.'), SOMBRAS, ('Dejas una nota de rescate en el disco.', 'You leave a ransom note on the disk.')],
    ('Preparación de ransomware', 'Ransomware preparation'),
    ('Esto es un ransomware a punto de cifrar: hay que aislar el equipo ya.', 'This is ransomware about to encrypt: the machine must be isolated now.')),
  'c0a5': (('Robo de contraseñas', 'Password theft'),
    [MEMORIA, ('Por si acaso, la copias otra vez con otra herramienta.', 'Just in case, you copy it again with another tool.'), ('Te llevas el almacén de contraseñas del equipo.', 'You take the computer’s password store.')],
    ('Campaña de robo de credenciales', 'Credential theft campaign'),
    ('Vas a por todas las contraseñas del equipo: hay que cambiarlas cuanto antes.', 'You are after every password on the machine: they must be changed at once.')),
  'be62': (('Documento con trampa', 'Booby-trapped document'),
    [('Alguien abre tu factura y Word lanza una consola.', 'Someone opens your invoice and Word launches a console.'), ('Desde ahí descargas un programa.', 'From there you download a program.')],
    ('Documento malicioso con descarga', 'Malicious document with a download'),
    ('El documento abría la puerta a lo que venía después.', 'The document was opening the door to what came next.')),
  '5e0c': (('Robo de datos', 'Data theft'),
    [COMPRIME, ('Subes el archivo a tu servidor.', 'You upload the file to your server.')],
    ('Robo de datos: compresión y subida', 'Data theft: archive and upload'),
    ('No es una copia de seguridad: son datos saliendo de la empresa.', 'This is no backup: data is leaving the company.')),
  '6f1d': (('Fuga a la nube', 'Leak to the cloud'),
    [COMPRIME, ('Los mandas a una nube que es tuya.', 'You send them to a cloud of your own.')],
    ('Robo de datos hacia la nube', 'Data theft to the cloud'),
    ('Es el patrón de la doble extorsión: robar antes de cifrar.', 'It is the double extortion pattern: steal first, encrypt later.')),
  'd1b6': (('Intrusión completa', 'Full intrusion'),
    [BAJA, ('Lo programas para que se lance solo.', 'You schedule it to launch by itself.'), SOMBRAS],
    ('Campaña de intrusión completa', 'Full intrusion campaign'),
    ('Es una operación en marcha, no tres avisos sin relación.', 'It is an operation under way, not three unrelated alerts.')),
  '8b3f': (('Web tomada', 'Hijacked website'),
    [('Das una orden a través de la web de la empresa.', 'You run a command through the company’s website.'), ('Preguntas quién administra la red.', 'You ask who administers the network.')],
    ('Webshell con reconocimiento interno', 'Webshell with internal discovery'),
    ('Ya operas desde la web y buscas a dónde moverte.', 'You already operate from the website and are looking for where to move.')),
  'e2c7': (('Apagar las defensas', 'Defences switched off'),
    [('Desactivas el antivirus.', 'You disable the antivirus.'), ('Apagas el cortafuegos.', 'You turn off the firewall.'), ('Borras el historial de lo que has hecho.', 'You erase the history of what you did.')],
    ('Apagón defensivo', 'Defence blackout'),
    ('Dejas el equipo a ciegas: suele ser el paso previo a un ransomware.', 'You are blinding the machine: ransomware usually comes next.')),
  'f3d8': (('Quedarse dentro', 'Staying inside'),
    [BAJA, ('Lo apuntas en el arranque de Windows.', 'You add it to the Windows start-up.')],
    ('Instalación de persistencia', 'Persistence installed'),
    ('El programa ya había llegado y pensaba volver en cada arranque.', 'The program had arrived and meant to come back on every start.')),
  'ad51': (('Hacerse administrador', 'Becoming admin'),
    [('Te haces administrador sin que Windows pregunte.', 'You become administrator without Windows asking.'), MEMORIA],
    ('Escalada y volcado de credenciales', 'Privilege escalation and credential dump'),
    ('Has subido de permisos para poder leer las contraseñas.', 'You raised your rights so you could read the passwords.')),
  '9c40': (('Robar claves y saltar', 'Steal keys and jump'),
    [('Robas contraseñas con Mimikatz.', 'You steal passwords with Mimikatz.'), ('Las usas para lanzar un programa en otro equipo.', 'You use them to launch a program on another machine.')],
    ('Credenciales robadas y movimiento lateral', 'Stolen credentials and lateral movement'),
    ('Estás usando lo robado para saltar a otras máquinas.', 'You are using what you stole to jump to other machines.')),
  'f670': (('De equipo en equipo', 'Machine to machine'),
    [('Robas contraseñas con Mimikatz en un equipo.', 'You steal passwords with Mimikatz on one machine.'), ('Con la misma cuenta das órdenes en otro.', 'With the same account you give orders on another.')],
    ('Credenciales y ejecución remota en varios equipos', 'Credentials and remote execution across machines'),
    ('Toca aislar los dos equipos y restablecer la cuenta.', 'Both machines must be isolated and the account reset.')),
  '448e': (('Una cuenta que salta', 'An account that jumps'),
    [('Entras en un equipo con PsExec.', 'You enter one machine with PsExec.'), ('Con la misma cuenta entras en otro, por WMI.', 'With the same account you enter another, over WMI.'), ('Y en un tercero, por WinRM.', 'And a third, over WinRM.')],
    ('Cuenta saltando entre equipos', 'Account jumping between machines'),
    ('Podría ser un administrador: toca confirmarlo con el dueño de la cuenta.', 'It could be an administrator: time to check with the owner of the account.')),
}
assert set(ATAQUES) == set(motor), set(motor) ^ set(ATAQUES)

out = []
for corto, (nombre, frases, cadena, significa) in ATAQUES.items():
    a = motor[corto]
    assert a['cumple'], a['nombre']
    pasos, k, antes = [], 0, None
    for p in a['pasos']:
        orden = p.get('orden') or p.get('fichero') or f"{p['clave']}\\{p['valor']}"
        suyas = [x for x in p['alertas'] if x['id'] in reglas]
        if not suyas:           # Word o el servidor web arrancando: todavía no hay nada raro
            antes = orden
            continue
        assert len(suyas) == 1, suyas
        pasos.append({'f': frases[k], 'o': orden, 'r': reglas[suyas[0]['id']], **({'de': antes} if antes else {})})
        k, antes = k + 1, None
    assert k == len(frases), (a['nombre'], k, len(frases))
    final = [x for x in a['pasos'][-1]['alertas'] if x['id'] not in reglas]
    assert len(final) == 1 and final[0]['id'] == a['id'], final
    out.append({'id': corto, 'n': nombre, 'pasos': pasos, 'c': cadena, 's': final[0]['gravedad'], 'q': significa})
f = os.path.join(aqui, '../src/datos/ataques.json')
json.dump(out, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'ataques,', sum(len(a['pasos']) for a in out), 'pasos,', os.path.getsize(f), 'bytes')
for a in out: print('  ', a['n'][0].ljust(24), a['s'], [p['r'] for p in a['pasos']])
