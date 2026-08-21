#!/usr/bin/env python3
"""Juega sesiones enteras de repaso en JavaScriptCore.

`js/leitner.js` es lógica pura y su única propiedad importante no se ve
leyéndolo: que la cola TERMINE. Una regla mal puesta —una espera que crece
más rápido de lo que sube la caja, un salto que nunca pasa de la última—
deja al usuario dando vueltas para siempre sin que nada reviente ni se vea
raro en pantalla. Aquí se juegan sesiones completas y se comprueba que
llegan a cero, y en cuántas calificaciones.
"""

import re, json, subprocess, os, sys

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)


def limpiar(src):
    src = re.sub(r"^\s*import\s+[^;]*?from\s*['\"][^'\"]+['\"]\s*;?\s*$", "", src, flags=re.M | re.S)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s", r"\1 ", src, flags=re.M)
    return src


def main():
    src = limpiar(open(os.path.join(RAIZ, 'js/leitner.js'), encoding='utf-8').read())
    prueba = open(os.path.join(SP, 'prueba_leitner.js'), encoding='utf-8').read()
    tmp = os.path.join(SP, 'bundle_leitner.js')
    open(tmp, 'w', encoding='utf-8').write(src + "\n;\n" + prueba)

    jxa = f'''
    var app = Application.currentApplication(); app.includeStandardAdditions = true;
    var src = app.read(Path({json.dumps(tmp)}));
    try {{ String((new Function(src))()); }} catch (e) {{ "EXCEPCION: " + e.message; }}
    '''
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', jxa], capture_output=True, text=True)
    salida = ((r.stdout or '') + (r.stderr or '')).strip()
    print(salida)
    try:
        return 1 if json.loads(salida).get('FALLOS') else 0
    except Exception:
        return 1


if __name__ == '__main__':
    sys.exit(main())
