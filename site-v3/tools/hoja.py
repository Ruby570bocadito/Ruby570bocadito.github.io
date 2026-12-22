# Junta varias fotos en una hoja: python tools/hoja.py salida.jpg columnas ancho foto1 foto2 ...
import sys
from PIL import Image
sal, col, an = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
ims = []
for f in sys.argv[4:]:
    i = Image.open(f).convert('RGB'); ims.append(i.resize((an, round(i.height * an / i.width))))
al = max(i.height for i in ims); fil = -(-len(ims) // col)
c = Image.new('RGB', (col * (an + 12) - 12, fil * (al + 12) - 12), (255, 0, 255))
for k, i in enumerate(ims): c.paste(i, ((k % col) * (an + 12), (k // col) * (al + 12)))
c.save(sal, quality=88)
