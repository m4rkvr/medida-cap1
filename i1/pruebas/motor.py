#!/usr/bin/env python3
"""Enlazador mínimo: empaqueta los módulos ES de las dos apps y los corre en
JavaScriptCore (vía `osascript -l JavaScript`), que es el único motor de JS
de esta máquina. Lo usan `probar.py` y las exploraciones de un solo uso.

No hay bundler ni `node`, así que el orden de `MODULOS` ES el grafo de
dependencias, escrito a mano. Si un módulo nuevo importa de otro, va después.
"""

import re, json, subprocess, os

SP    = os.path.dirname(os.path.abspath(__file__))
I1    = os.path.dirname(SP)          # la app de la I1
CASI  = os.path.dirname(I1)          # la app grande, que la contiene


def limpiar(src, defname=None):
    src = re.sub(r"^\s*import\s+[^;]*?from\s*['\"][^'\"]+['\"]\s*;?\s*$", "", src, flags=re.M | re.S)
    src = re.sub(r"^\s*export\s+default\s+", f"var {defname} = " if defname else "var __d = ", src, flags=re.M)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s", r"\1 ", src, flags=re.M)
    src = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$", "", src, flags=re.M | re.S)
    # al concatenar módulos hay que evitar redeclaraciones de ámbito
    src = src.replace("const r = String.raw;", "var r = String.raw;")
    return src


# (ruta, base, nombre para el `export default`)
MODULOS = [
    ('content/s1-preliminares.js',    CASI, 's1'),
    ('content/s2-medida-exterior.js', CASI, 's2'),
    ('content/s3-medibles.js',        CASI, 's3'),
    ('content/s4-funciones-medibles.js', CASI, 's4'),
    ('content/s5-brunn-minkowski.js', CASI, 's5'),
    ('content/index.js',              CASI, None),
    ('js/math.js',                    CASI, None),
    ('content/ejercicios.js',         CASI, None),
    ('content/miniejercicios.js',     CASI, None),
    ('content/pruebas.js',            CASI, None),
    ('content/examen.js',             CASI, None),
    ('content/i1.js',                 CASI, None),
    ('content/prediccion.js',         I1,   None),
    ('content/plantillas.js',         I1,   None),
    ('content/plan.js',               I1,   None),
]


def bundle(extra):
    partes = [limpiar(open(os.path.join(b, p), encoding='utf-8').read(), d)
              for p, b, d in MODULOS]
    return "\n;\n".join(partes) + "\n;\n" + extra


def correr(extra, nombre='bundle.js'):
    """Evalúa `extra` con todos los módulos delante. `extra` debe hacer `return`."""
    tmp = os.path.join(SP, nombre)
    open(tmp, 'w', encoding='utf-8').write(bundle(extra))
    jxa = f'''var app = Application.currentApplication(); app.includeStandardAdditions = true;
    var src = app.read(Path({json.dumps(tmp)}));
    try {{ String((new Function(src))()); }} catch (e) {{ "EXCEPCION: " + e.message; }}'''
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', jxa],
                       capture_output=True, text=True)
    return ((r.stdout or '') + (r.stderr or '')).strip()
