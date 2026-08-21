#!/usr/bin/env python3
"""Monta y ejecuta TODAS las vistas contra un DOM de mentira.

Las otras suites comprueban que los módulos parsean y que los imports existen,
pero eso no ejecuta ni una línea de las vistas: un `${c.titulo}` sobre un objeto
que no tiene `titulo`, o una variable que se quedó sin declarar dentro de una
plantilla, solo se descubren al pintar. Aquí se pinta.

Dos cosas se comprueban de cada vista:
  1. que no revienta y escribe HTML de verdad,
  2. que en ese HTML no aparece la palabra `undefined` — que es exactamente lo
     que deja un campo que se creía que existía y no existe.

El empaquetador envuelve cada módulo en una función y solo saca al ámbito
global lo que EXPORTA. Sin eso, dos vistas con una función auxiliar del mismo
nombre (`rutaRuleta` vive en dos) se pisarían al concatenarlas, que es un
problema del empaquetador y no del código.
"""

import re, json, subprocess, os, sys, glob

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)

IMPORT = re.compile(
    r"""^\s*import\s+(?P<que>[^;]*?)\s+from\s*['"](?P<de>[^'"]+)['"]\s*;?""", re.M | re.S)
EXPORTA_DECL = re.compile(
    r"^\s*export\s+(?:const|let|var|function|async function|class)\s+([A-Za-z_$][\w$]*)", re.M)
EXPORTA_LISTA = re.compile(r"^\s*export\s*\{([^}]*)\}", re.M)


def leer(p):
    return open(os.path.join(RAIZ, p), encoding='utf-8').read()


def exportaciones(src):
    fuera = set(EXPORTA_DECL.findall(src))
    for bloque in EXPORTA_LISTA.findall(src):
        for parte in bloque.split(','):
            parte = parte.strip()
            if parte:
                fuera.add(parte.split(' as ')[-1].strip())
    return fuera


def clave_de(ruta):
    return '__mod_' + re.sub(r'[^a-zA-Z0-9]', '_', ruta)


ES_FUNCION = re.compile(
    r"^\s*export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)", re.M)


def funciones_exportadas(ruta):
    return set(ES_FUNCION.findall(leer(ruta)))


def enlaces(ruta, src):
    """Los `import` de un módulo, resueltos contra el módulo que toca.

    Es lo que hace que esto sea un enlazador y no una concatenación: cada
    módulo ve EXACTAMENTE lo que importa, con el nombre que le puso. Sin esto,
    `navegar` de router.js y `navegar` de audio.js —dos cosas distintas con el
    mismo nombre— se pisarían, y las vistas llamarían a la que no es.

    Las funciones se enlazan a través de un puente que resuelve en la llamada,
    no en la carga. Eso es lo que hacen los módulos ES de verdad —enlaces vivos
    sobre declaraciones izadas— y es lo único que deja funcionar el ciclo entre
    `viz/index.js` y las visualizaciones, que se importan mutuamente.
    """
    base = os.path.dirname(os.path.join(RAIZ, ruta))
    salida = []

    def enlazar(mod, destino, origen, local):
        if origen in funciones_exportadas(destino):
            salida.append(f'function {local}() {{ '
                          f'return {mod}.{origen}.apply(this, arguments); }}')
        else:
            salida.append(f'var {local} = {mod}.{origen};')

    for m in IMPORT.finditer(src):
        que, de = m.group('que').strip(), m.group('de')
        destino = os.path.relpath(os.path.normpath(os.path.join(base, de)), RAIZ)
        mod = clave_de(destino)

        # import * as audio from './audio.js'
        estrella = re.match(r"\*\s+as\s+([A-Za-z_$][\w$]*)", que)
        if estrella:
            salida.append(f'var {estrella.group(1)} = {mod};')
            continue

        # la parte de antes de las llaves es el import por defecto
        suelto = que.split('{')[0].strip().rstrip(',').strip()
        if suelto:
            salida.append(f'var {suelto} = {mod}.{DEFAULTS.get(destino, "default")};')

        llaves = re.search(r"\{(.*)\}", que, re.S)
        if llaves:
            for parte in llaves.group(1).split(','):
                parte = parte.strip()
                if not parte:
                    continue
                if ' as ' in parte:
                    origen, local = [x.strip() for x in parte.split(' as ')]
                else:
                    origen = local = parte
                enlazar(mod, destino, origen, local)
    return salida


def envolver(ruta, src):
    """Módulo → IIFE con sus imports enlazados, que publica solo sus exports."""
    nombres = sorted(exportaciones(src))
    cuerpo = IMPORT.sub("", src)
    cuerpo = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s",
                    r"\1 ", cuerpo, flags=re.M)
    cuerpo = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$",
                    "", cuerpo, flags=re.M | re.S)

    entrada = '\n'.join(enlaces(ruta, src))
    devuelve = ', '.join(f'{n}: typeof {n} === "undefined" ? undefined : {n}' for n in nombres)
    k = clave_de(ruta)
    return (f'var {k} = {{}};\n{k} = (function () {{\n{entrada}\n{cuerpo}\n'
            f'return {{ {devuelve} }};\n}})();\n')


# El orden importa: un módulo solo ve lo que ya se ha definido antes que él.
ORDEN = [
    'content/s1-preliminares.js', 'content/s2-medida-exterior.js',
    'content/s3-medibles.js', 'content/s4-funciones-medibles.js',
    'content/s5-brunn-minkowski.js', 'content/index.js',
    'content/ejercicios.js', 'content/cards.js', 'content/miniejercicios.js',
    'content/trucos.js', 'content/pruebas.js', 'content/examen.js',
    'content/i1.js',
    'js/estado.js', 'js/math.js', 'js/audio.js', 'js/fx.js', 'js/router.js',
    'js/temas.js', 'js/bombo.js', 'js/leitner.js',
    'js/viz/lienzo.js',
    'js/viz/cantor.js', 'js/viz/continuidad.js', 'js/viz/cubos.js',
    'js/viz/cubrir.js', 'js/viz/distancia.js', 'js/viz/egorov.js',
    'js/viz/epsilon.js', 'js/viz/hiperbola.js', 'js/viz/invariancia.js',
    'js/viz/limites.js', 'js/viz/littlewood.js', 'js/viz/minkowski.js',
    'js/viz/niveles.js', 'js/viz/rejilla.js', 'js/viz/simples.js',
    'js/viz/vitali.js', 'js/viz/index.js',
    'js/views/comun.js', 'js/views/portada.js', 'js/views/page.js', 'js/views/exercises.js',
    'js/views/ruleta.js', 'js/views/bombo.js', 'js/views/map.js',
    'js/views/viz.js',
    'js/views/temas.js', 'js/views/trucos.js', 'js/views/quiz.js',
    'js/views/pruebas.js', 'js/views/settings.js',
    'js/views/i1.js', 'js/views/i1-repaso.js',
]

# `export default` se usa solo en las secciones de contenido.
DEFAULTS = {
    'content/s1-preliminares.js': 's1', 'content/s2-medida-exterior.js': 's2',
    'content/s3-medibles.js': 's3', 'content/s4-funciones-medibles.js': 's4',
    'content/s5-brunn-minkowski.js': 's5',
}

ENTORNO = r"""
/* ---------- DOM de mentira, suficiente para pintar y enganchar ---------- */
var HTML = [];          // todo lo que se ha escrito con innerHTML

function Lista(a) { this.a = a || []; }
Lista.prototype.forEach = function (f) { for (var i = 0; i < this.a.length; i++) f(this.a[i], i); };
Lista.prototype.length = 0;

function Clases() { this.s = {}; }
Clases.prototype.add = function () { for (var i = 0; i < arguments.length; i++) this.s[arguments[i]] = 1; };
Clases.prototype.remove = function () { for (var i = 0; i < arguments.length; i++) delete this.s[arguments[i]]; };
Clases.prototype.toggle = function (c, v) { if (v === undefined) v = !this.s[c]; if (v) this.s[c] = 1; else delete this.s[c]; return !!v; };
Clases.prototype.contains = function (c) { return !!this.s[c]; };

function Nodo(tag) {
  this.tagName = (tag || 'div').toUpperCase();
  this.style = {};
  this.dataset = {};
  this.classList = new Clases();
  this.files = [];
  this.value = '';
  this.textContent = '';
  this.hidden = false;
  this.disabled = false;
  this.checked = false;
  this.title = '';
  this.hijos = [];
  this.isConnected = true;
  this._html = '';
}
Object.defineProperty(Nodo.prototype, 'innerHTML', {
  get: function () { return this._html; },
  set: function (v) { this._html = String(v); HTML.push(this._html); }
});
Nodo.prototype.querySelector = function () { return new Nodo(); };
Nodo.prototype.querySelectorAll = function () { return new Lista([]); };
Nodo.prototype.closest = function () { return new Nodo(); };
Nodo.prototype.appendChild = function (n) { this.hijos.push(n); return n; };
Nodo.prototype.removeChild = function () {};
Nodo.prototype.remove = function () {};
Nodo.prototype.insertBefore = function (n) { this.hijos.push(n); return n; };
Nodo.prototype.addEventListener = function () {};
Nodo.prototype.removeEventListener = function () {};
Nodo.prototype.setAttribute = function () {};
Nodo.prototype.getAttribute = function () { return null; };
Nodo.prototype.insertAdjacentHTML = function (_, h) { HTML.push(String(h)); };
Nodo.prototype.getBoundingClientRect = function () { return { left: 0, top: 0, width: 100, height: 40, right: 100, bottom: 40 }; };
Nodo.prototype.scrollIntoView = function () {};
Nodo.prototype.focus = function () {};
Nodo.prototype.contains = function () { return true; };
Object.defineProperty(Nodo.prototype, 'offsetWidth', { get: function () { return 100; } });
Object.defineProperty(Nodo.prototype, 'children', { get: function () { return this.hijos; } });
Object.defineProperty(Nodo.prototype, 'parentElement', { get: function () { return null; } });

var document = {
  getElementById: function () { return new Nodo(); },
  querySelector: function () { return new Nodo(); },
  querySelectorAll: function () { return new Lista([]); },
  createElement: function (t) { return new Nodo(t); },
  createElementNS: function (_, t) { return new Nodo(t); },
  createTextNode: function () { return new Nodo('#text'); },
  addEventListener: function () {},
  removeEventListener: function () {},
  body: new Nodo('body'),
  documentElement: new Nodo('html'),
  readyState: 'complete'
};
document.documentElement.dataset = {};

var __timers = [];
function setTimeout(fn) { __timers.push(fn); return __timers.length; }
function clearTimeout() {}
function setInterval() { return 0; }
function clearInterval() {}
function requestAnimationFrame() { return 0; }
function vaciarTimers() {
  for (var v = 0; v < 4 && __timers.length; v++) {
    var t = __timers; __timers = [];
    t.forEach(function (f) { try { f(); } catch (e) {} });
  }
}

var location = { hash: '#/', origin: 'https://ejemplo.test', pathname: '/', href: '' };
var history = { replaceState: function () {}, pushState: function () {} };
var navigator = { clipboard: null };
var MutationObserver = function () {
  return { observe: function () {}, disconnect: function () {} };
};
var window = {
  addEventListener: function () {}, removeEventListener: function () {},
  matchMedia: function () { return { matches: false }; },
  AudioContext: null, webkitAudioContext: null,
  innerWidth: 1280, innerHeight: 800,
  MathJax: null,
  getComputedStyle: function () { return { getPropertyValue: function () { return ''; } }; }
};
var console = { log: function () {}, warn: function () {}, error: function () {} };
var CSS = { escape: function (s) { return String(s); } };
var innerWidth = 1280, innerHeight = 800;
"""

SONDA = r"""
var fallos = [];
var pintadas = {};

function pintar(nombre, fn) {
  HTML = [];
  var host = new Nodo('main');
  try {
    fn(host);
    vaciarTimers();
  } catch (e) {
    fallos.push(nombre + ': REVIENTA -> ' + (e && e.message));
    return;
  }
  var todo = HTML.join('\n');
  pintadas[nombre] = todo.length;

  if (todo.length < 200) {
    fallos.push(nombre + ': apenas pinto nada (' + todo.length + ' caracteres)');
    return;
  }
  // Un `${x.campo}` sobre un campo que no existe deja esto escrito en la pagina
  var i = todo.indexOf('undefined');
  if (i !== -1) {
    fallos.push(nombre + ': escribe "undefined" en el HTML -> …' +
                todo.slice(Math.max(0, i - 70), i + 40).replace(/\s+/g, ' ') + '…');
  }
  if (todo.indexOf('[object Object]') !== -1) {
    fallos.push(nombre + ': escribe "[object Object]" en el HTML');
  }
  if (todo.indexOf('NaN') !== -1) {
    fallos.push(nombre + ': escribe "NaN" en el HTML');
  }
}

pintar('portada',        function (h) { vistaPortada(h); });
pintar('ejercicios',     function (h) { vistaEjercicios(h); });
pintar('ruleta',         function (h) { vistaRuleta(h, ''); });
pintar('ruleta+bombo',   function (h) { vistaRuleta(h, 'm:esc;s:1,2;d:3'); });
pintar('ruleta vacia',   function (h) { vistaRuleta(h, 'm:'); });
pintar('bombo',          function (h) { vistaBombo(h, ''); });
pintar('bombo+filtros',  function (h) { vistaBombo(h, 'm:esc,tru;e:1-9,p1'); });
pintar('trucos',         function (h) { vistaTrucos(h); });
pintar('pruebas',        function (h) { vistaPruebas(h); });
pintar('quiz',           function (h) { vistaQuiz(h); });
pintar('mapa',           function (h) { vistaMapa(h); });
pintar('galeria',        function (h) { vistaGaleria(h); });
pintar('temas',          function (h) { vistaTemas(h); });
pintar('ajustes',        function (h) { vistaAjustes(h); });

/* La seccion de la I1 */
pintar('i1',             function (h) { vistaI1(h); });
pintar('i1 cierto/falso',function (h) { vistaI1VF(h); });
pintar('i1 chuleta',     function (h) { vistaI1Chuleta(h); });
pintar('i1 repaso',      function (h) { vistaI1Leitner(h); });

/* Los 14 ejercicios del temario, uno a uno: aqui es donde mas contenido
   escrito a mano hay, y un campo que no exista deja "undefined" en la pagina. */
for (var ti = 0; ti < RUTA.length; ti++) {
  (function (x) {
    pintar('temario I1 ' + x.i, function (h) { vistaI1Item(h, x.i); });
  })(RUTA[ti]);
}

/* Las cinco secciones de teoria, una por una */
for (var si = 0; si < SECCIONES.length; si++) {
  (function (s) {
    pintar('seccion ' + s.id, function (h) { vistaSeccion(h, s.id, null); });
  })(SECCIONES[si]);
}

/* Los 46 ejercicios y problemas: es donde mas contenido a mano hay */
for (var ei = 0; ei < EJERCICIOS.length; ei++) {
  (function (e) {
    pintar('ejercicio ' + e.n, function (h) { vistaEjercicio(h, e.n, false); });
  })(EJERCICIOS[ei]);
}
for (var pi = 0; pi < PROBLEMAS.length; pi++) {
  (function (e) {
    pintar('problema ' + e.n, function (h) { vistaEjercicio(h, e.n, true); });
  })(PROBLEMAS[pi]);
}

/* Cada prueba pasada */
for (var qi = 0; qi < PRUEBAS.length; qi++) {
  (function (pr) {
    pintar('prueba ' + pr.id, function (h) { vistaPrueba(h, pr.id); });
  })(PRUEBAS[qi]);
}

/* Un bombo de UN SOLO material, cinco veces: comprueba que los cinco
   normalizadores producen cartas que la ruleta sabe pintar. */
for (var mk in MATERIALES) {
  (function (mat) {
    pintar('ruleta solo ' + mat, function (h) { vistaRuleta(h, 'm:' + mat); });
  })(mk);
}

/* Los bloques {t:'viz', name} del contenido tienen que apuntar a algo que
   existe. Una errata ahi no revienta: `montarViz` no encuentra el nombre y se
   va sin decir nada, y en la pagina queda un hueco con su titulo y su pie
   pero sin dibujo. Es el fallo mas silencioso que puede tener esta parte. */
(function () {
  var registradas = {}, usadas = {};
  for (var i = 0; i < VIZ.length; i++) registradas[VIZ[i].id] = true;
  for (var s = 0; s < SECCIONES.length; s++) {
    var bs = SECCIONES[s].bloques;
    for (var b = 0; b < bs.length; b++) {
      if (bs[b].t !== 'viz') continue;
      usadas[bs[b].name] = SECCIONES[s].id;
      if (!registradas[bs[b].name]) {
        fallos.push('contenido: ' + SECCIONES[s].id + ' pide la visualizacion "' +
                    bs[b].name + '", que no esta en el registro');
      }
    }
  }
  for (var k = 0; k < VIZ.length; k++) {
    if (!usadas[VIZ[k].id]) {
      fallos.push('viz "' + VIZ[k].id + '": registrada pero ninguna seccion la enlaza');
    }
    if (VIZ[k].ref && !REFS.has(VIZ[k].ref)) {
      fallos.push('viz "' + VIZ[k].id + '": dice ilustrar "' + VIZ[k].ref + '", que no existe');
    }
  }
})();

/* TODAS las visualizaciones, una por una.

   Hasta ahora ninguna se ejecutaba nunca aqui: `vistaSeccion` las monta con
   `host.querySelectorAll('.pg-viz')`, y el DOM de mentira devuelve una lista
   vacia, asi que la parte mas matematica de la app era la unica sin probar.
   Se llama a `v.fn` DIRECTAMENTE y no a `montarViz`, porque montarViz se traga
   la excepcion y escribe "No se pudo dibujar": el fallo pasaria de largo. */
for (var vi = 0; vi < VIZ.length; vi++) {
  (function (v) {
    pintar('viz ' + v.id, function (h) { v.fn(h); });
  })(VIZ[vi]);
}

/* Rutas que no existen: no pueden dejar la pagina en blanco, y tienen que
   ofrecer una salida en vez de un callejon. */
function pintarNoEncontrado(nombre, fn) {
  HTML = [];
  var host = new Nodo('main');
  try { fn(host); vaciarTimers(); }
  catch (e) { fallos.push(nombre + ': REVIENTA -> ' + (e && e.message)); return; }
  var todo = HTML.join('\n');
  pintadas[nombre] = todo.length;
  if (todo.indexOf('href=') === -1) {
    fallos.push(nombre + ': deja al visitante sin ningun enlace por donde salir');
  }
}
pintarNoEncontrado('ejercicio inexistente', function (h) { vistaEjercicio(h, 999, false); });
pintarNoEncontrado('seccion inexistente',   function (h) { vistaSeccion(h, 'no-existe', null); });
pintarNoEncontrado('prueba inexistente',    function (h) { vistaPrueba(h, 'no-existe'); });
pintarNoEncontrado('item I1 inexistente',  function (h) { vistaI1Item(h, 99); });

return JSON.stringify({ FALLOS: fallos, vistas: Object.keys(pintadas).length });
"""


def main():
    partes = [ENTORNO]
    for ruta in ORDEN:
        src = leer(ruta)
        # `export default {…}` no tiene nombre: se lo ponemos, y así el
        # empaquetador lo trata como cualquier otro export con nombre.
        if ruta in DEFAULTS:
            src = re.sub(r"^\s*export\s+default\s+", f"export const {DEFAULTS[ruta]} = ",
                         src, flags=re.M)
        partes.append(envolver(ruta, src))

    # Solo la sonda necesita nombres globales, y solo los que va a llamar.
    GLOBALES = {
        'content/index.js': ['SECCIONES', 'REFS'],
        'content/ejercicios.js': ['EJERCICIOS', 'PROBLEMAS'],
        'content/pruebas.js': ['PRUEBAS'],
        'js/bombo.js': ['BARAJA', 'MATERIALES'],
        'js/viz/index.js': ['VIZ'],
        'js/views/portada.js': ['vistaPortada'],
        'js/views/page.js': ['vistaSeccion'],
        'js/views/exercises.js': ['vistaEjercicios', 'vistaEjercicio'],
        'js/views/ruleta.js': ['vistaRuleta'],
        'js/views/bombo.js': ['vistaBombo'],
        'js/views/map.js': ['vistaMapa'],
        'js/views/viz.js': ['vistaGaleria'],
        'js/views/temas.js': ['vistaTemas'],
        'js/views/trucos.js': ['vistaTrucos'],
        'js/views/quiz.js': ['vistaQuiz'],
        'js/views/pruebas.js': ['vistaPruebas', 'vistaPrueba'],
        'js/views/settings.js': ['vistaAjustes'],
        'content/i1.js': ['RUTA'],
        'js/views/i1.js': ['vistaI1', 'vistaI1Item', 'vistaI1Chuleta'],
        'js/views/i1-repaso.js': ['vistaI1VF', 'vistaI1Leitner'],
    }
    for ruta, nombres in GLOBALES.items():
        for n in nombres:
            partes.append(f'var {n} = {clave_de(ruta)}.{n};')

    bundle = '\n'.join(partes) + '\n' + SONDA
    tmp = os.path.join(SP, 'bundle_vistas.js')
    open(tmp, 'w', encoding='utf-8').write(bundle)

    jxa = f'''
    var app = Application.currentApplication(); app.includeStandardAdditions = true;
    var src = app.read(Path({json.dumps(tmp)}));
    try {{ String((new Function(src))()); }} catch (e) {{ "EXCEPCION: " + e.message; }}
    '''
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', jxa],
                       capture_output=True, text=True)
    salida = ((r.stdout or '') + (r.stderr or '')).strip()

    try:
        d = json.loads(salida)
    except Exception:
        print(salida[:2000])
        return 1

    print(f"vistas pintadas: {d['vistas']}")
    for f in d['FALLOS']:
        print('  FALLO', f)
    print('OK' if not d['FALLOS'] else f"{len(d['FALLOS'])} FALLOS")
    return 0 if not d['FALLOS'] else 1


if __name__ == '__main__':
    sys.exit(main())
