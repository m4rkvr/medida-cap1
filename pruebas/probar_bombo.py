#!/usr/bin/env python3
"""Ejecuta js/bombo.js contra el contenido real, en JavaScriptCore.

Es la suite que cubre el corazón de la app: la normalización de los cinco
materiales a una misma carta, los filtros, el códec de la URL (que es lo único
que sobrevive a una recarga) y los pesos de la sesión.
"""

import re, json, subprocess, os, sys

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)   # la carpeta de la app, un nivel por encima

STUBS = r"""
// Entorno mínimo. Ojo: aquí NO se define localStorage a propósito — si algún
// módulo lo tocara, la suite reventaría, que es exactamente lo que queremos.
var console = { log: function () {}, warn: function () {}, error: function () {} };
var window = { matchMedia: function () { return { matches: false }; } };
"""

# Nombres que colisionan al concatenar módulos que en ES tienen ámbito propio.
RENOMBRES = {'content/pruebas.js': [('POR_ID', 'POR_ID_PRUEBAS')]}


def limpiar(src, defname=None, ruta=None):
    src = re.sub(r"^\s*import\s+[^;]*?from\s*['\"][^'\"]+['\"]\s*;?\s*$", "", src, flags=re.M | re.S)
    src = re.sub(r"^\s*export\s+default\s+", f"var {defname} = " if defname else "var __d = ", src, flags=re.M)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s", r"\1 ", src, flags=re.M)
    src = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$", "", src, flags=re.M | re.S)
    # al concatenar módulos hay que evitar redeclaraciones de ámbito
    src = src.replace("const r = String.raw;", "var r = String.raw;")
    for viejo, nuevo in RENOMBRES.get(ruta, []):
        src = re.sub(r"\b" + viejo + r"\b", nuevo, src)
    return src


def leer(p):
    return open(os.path.join(RAIZ, p), encoding='utf-8').read()


MODULOS = [
    ('content/s1-preliminares.js', 's1'), ('content/s2-medida-exterior.js', 's2'),
    ('content/s3-medibles.js', 's3'), ('content/s4-funciones-medibles.js', 's4'),
    ('content/s5-brunn-minkowski.js', 's5'),
    ('content/index.js', None), ('content/ejercicios.js', None),
    ('content/cards.js', None), ('content/miniejercicios.js', None),
    ('content/trucos.js', None), ('content/pruebas.js', None),
    ('content/i1.js', None),
    ('js/bombo.js', None),
]


def main():
    partes = [STUBS] + [limpiar(leer(p), d, p) for p, d in MODULOS]
    prueba = open(os.path.join(SP, 'prueba_bombo.js'), encoding='utf-8').read()
    bundle = "\n;\n".join(partes) + "\n;\n" + prueba
    tmp = os.path.join(SP, 'bundle_bombo.js')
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
