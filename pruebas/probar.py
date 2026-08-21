#!/usr/bin/env python3
"""Prueba de humo del contenido: empaqueta los módulos ES y los ejecuta en
JavaScriptCore (vía osascript -l JavaScript), que es el único motor de JS
disponible en esta máquina."""

import re, json, subprocess, os, sys

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)   # la carpeta de la app, un nivel por encima


def limpiar(src, defname=None):
    src = re.sub(r"^\s*import\s+[^;]*?from\s*['\"][^'\"]+['\"]\s*;?\s*$", "", src, flags=re.M | re.S)
    src = re.sub(r"^\s*export\s+default\s+", f"var {defname} = " if defname else "var __d = ", src, flags=re.M)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s", r"\1 ", src, flags=re.M)
    src = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$", "", src, flags=re.M | re.S)
    # al concatenar módulos hay que evitar redeclaraciones de ámbito
    src = src.replace("const r = String.raw;", "var r = String.raw;")
    return src


def leer(p):
    return open(os.path.join(RAIZ, p), encoding='utf-8').read()


MODULOS = [
    ('content/s1-preliminares.js', 's1'),
    ('content/s2-medida-exterior.js', 's2'),
    ('content/s3-medibles.js', 's3'),
    ('content/s4-funciones-medibles.js', 's4'),
    ('content/s5-brunn-minkowski.js', 's5'),
    ('content/index.js', None),
    ('js/math.js', None),
    ('content/ejercicios.js', None),
    ('content/cards.js', None),
    ('content/examen.js', None),
    ('content/i1.js', None),
]


def main():
    partes = [limpiar(leer(p), d) for p, d in MODULOS]
    prueba = open(os.path.join(SP, 'prueba.js'), encoding='utf-8').read()
    bundle = "\n;\n".join(partes) + "\n;\n" + prueba
    tmp = os.path.join(SP, 'bundle.js')
    open(tmp, 'w', encoding='utf-8').write(bundle)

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
