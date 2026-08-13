#!/usr/bin/env python3
"""Ejecuta store.js + srs.js + logros.js contra un DOM/localStorage falsos,
para probar el bucle de juego sin navegador."""

import re, json, subprocess, os, sys

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)   # la carpeta de la app, un nivel por encima

STUBS = r"""
// ---- entorno mínimo: localStorage, temporizadores, DOM inerte, audio mudo
var localStorage = (function () {
  var d = {};
  return {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(d, k) ? d[k] : null; },
    setItem: function (k, v) { d[k] = String(v); },
    removeItem: function (k) { delete d[k]; }
  };
})();
var __timers = [];
function setTimeout(fn, ms) { __timers.push(fn); return __timers.length; }
function clearTimeout() {}
// Ejecuta los temporizadores pendientes: `guardar()` está debounced a 120 ms.
function __flush() {
  for (var v = 0; v < 5 && __timers.length; v++) {
    var t = __timers; __timers = [];
    t.forEach(function (f) { try { f(); } catch (e) {} });
  }
}
function nodoFalso() {
  var n = {
    style: {}, dataset: {}, files: [], value: '', textContent: '', innerHTML: '',
    hidden: false, disabled: false, checked: false,
    classList: { add: function () {}, remove: function () {}, toggle: function () {}, contains: function () { return false; } },
    appendChild: function () {}, removeChild: function () {}, remove: function () {},
    addEventListener: function () {}, removeEventListener: function () {},
    getBoundingClientRect: function () { return { left: 0, top: 0, width: 10, height: 10 }; },
    querySelector: function () { return nodoFalso(); },
    querySelectorAll: function () { return []; },
    closest: function () { return nodoFalso(); },
    setAttribute: function () {}, insertAdjacentHTML: function () {}
  };
  n.parentElement = null;
  return n;
}
var document = {
  getElementById: function () { return nodoFalso(); },
  querySelector: function () { return nodoFalso(); },
  querySelectorAll: function () { return []; },
  createElement: function () { return nodoFalso(); },
  createElementNS: function () { return nodoFalso(); },
  addEventListener: function () {},
  body: { contains: function () { return true; }, classList: nodoFalso().classList },
  documentElement: { dataset: {} },
  readyState: 'complete'
};
var window = {
  addEventListener: function () {},
  removeEventListener: function () {},
  matchMedia: function () { return { matches: false }; },
  AudioContext: null, webkitAudioContext: null,
  innerWidth: 1200, innerHeight: 800
};
var navigator = { clipboard: null };
var location = { hash: '#/', origin: '', pathname: '/' };
var innerWidth = 1200, innerHeight = 800;
var console = { log: function () {}, warn: function () {}, error: function () {} };
"""


# Nombres que colisionan al concatenar módulos que en ES tienen ámbito propio.
RENOMBRES = {'js/logros.js': [('POR_ID', 'POR_ID_LOGROS')]}


def limpiar(src, defname=None, ruta=None):
    src = re.sub(r"^\s*import\s+[^;]*?from\s*['\"][^'\"]+['\"]\s*;?\s*$", "", src, flags=re.M | re.S)
    src = re.sub(r"^\s*export\s+default\s+", f"var {defname} = " if defname else "var __d = ", src, flags=re.M)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s", r"\1 ", src, flags=re.M)
    src = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$", "", src, flags=re.M | re.S)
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
    ('content/index.js', None), ('content/ejercicios.js', None), ('content/cards.js', None),
    ('js/store.js', None), ('js/srs.js', None), ('js/psico.js', None),
    ('js/fx.js', None), ('js/audio.js', None), ('js/logros.js', None),
    ('content/miniejercicios.js', None), ('js/nota.js', None),
]


def main():
    partes = [STUBS] + [limpiar(leer(p), d, p) for p, d in MODULOS]
    prueba = open(os.path.join(SP, 'prueba_bucle.js'), encoding='utf-8').read()
    bundle = "\n;\n".join(partes) + "\n;\n" + prueba
    tmp = os.path.join(SP, 'bundle_bucle.js')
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
