import sys
sys.stdout.reconfigure(encoding='utf-8')
def cambia(ruta, pares):
    s = open(ruta, encoding='utf-8', newline='').read()
    nl = '\r\n' if '\r\n' in s else '\n'
    s = s.replace('\r\n', '\n')
    for k, (a, b) in enumerate(pares):
        n = s.count(a)
        assert n == 1, (ruta, k, n, a[:90])
        s = s.replace(a, b)
    open(ruta, 'w', encoding='utf-8', newline='').write(s.replace('\n', nl))
    print(ruta, len(pares), 'cambios')
