#!/usr/bin/env python3
"""Monta y ejecuta TODAS las vistas de la app de la I1 contra un DOM de mentira.

`probar_modulos.py` comprueba que los módulos parsean y que los imports
existen, pero eso no ejecuta ni una línea de una vista: un `${f.titulo}` sobre
un objeto que no tiene `titulo`, o una variable que se quedó sin declarar
dentro de una plantilla de texto, solo se descubren al pintar. Aquí se pinta.

De cada vista se comprueba:
  1. que no revienta y escribe HTML de verdad,
  2. que en ese HTML no aparece `undefined` ni `NaN` — que es exactamente lo
     que deja un campo que se creía que existía, o una división que se salió
     de madre en el modelo de la predicción,
  3. que las vistas de detalle sobreviven a un id que no existe, porque a esas
     se llega por URL escrita a mano.

El DOM de mentira NO se reescribe: se importa de la suite de la app grande
(`../pruebas/probar_vistas.py`). Mantener dos copias de un
simulador de navegador sería la peor decisión posible de este repositorio.

El empaquetador envuelve cada módulo en una función y solo saca al ámbito
global lo que EXPORTA. Sin eso, dos vistas con una función auxiliar del mismo
nombre (`barra` y `reloj` viven en varias) se pisarían al concatenarlas.

    python3 pruebas/probar_vistas.py
"""

import re, json, subprocess, os, sys

SP = os.path.dirname(os.path.abspath(__file__))
I1 = os.path.dirname(SP)
CASI = os.path.dirname(I1)       # la app grande contiene a esta
RAIZ = CASI                      # y es la raíz contra la que se nombran módulos

sys.path.insert(0, os.path.join(CASI, 'pruebas'))
import probar_vistas as grande          # el DOM de mentira y el envoltorio

IMPORT = grande.IMPORT
exportaciones = grande.exportaciones


def clave_de(absoluto):
    """Un nombre de variable JS por fichero, único entre las dos apps."""
    return '__mod_' + re.sub(r'[^a-zA-Z0-9]', '_', os.path.relpath(absoluto, RAIZ))


ES_FUNCION = re.compile(
    r"^\s*export\s+(?:async\s+)?function\s+([A-Za-z_$][\w$]*)", re.M)


def funciones_exportadas(absoluto):
    return set(ES_FUNCION.findall(open(absoluto, encoding='utf-8').read()))


def enlaces(absoluto, src):
    """Las líneas que traen al ámbito del módulo lo que importa.

    Es lo que hace que esto sea un enlazador y no una concatenación: cada
    módulo ve EXACTAMENTE lo que importa, con el nombre que le puso.

    Las funciones se enlazan por un puente que resuelve en la llamada, no en
    la carga — igual que en la suite de la app grande, y por el mismo motivo:
    es lo que hacen los módulos ES de verdad, y es lo único que deja pasar el
    orden en que `portada.js` importa `reloj` de `temario.js`.
    """
    base = os.path.dirname(absoluto)
    salida = []

    def enlazar(mod, destino, origen, local):
        if origen in funciones_exportadas(destino):
            salida.append(f'function {local}() {{ '
                          f'return {mod}.{origen}.apply(this, arguments); }}')
        else:
            salida.append(f'var {local} = {mod}.{origen};')

    for m in IMPORT.finditer(src):
        que, de = m.group('que').strip(), m.group('de')
        destino = os.path.normpath(os.path.join(base, de))
        mod = clave_de(destino)

        estrella = re.match(r"\*\s+as\s+([A-Za-z_$][\w$]*)", que)
        if estrella:
            salida.append(f'var {estrella.group(1)} = {mod};')
            continue

        # la parte de antes de las llaves es el import por defecto
        suelto = que.split('{')[0].strip().rstrip(',').strip()
        if suelto:
            nombre = DEFAULTS.get(os.path.basename(destino), 'default')
            salida.append(f'var {suelto} = {mod}.{nombre};')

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


def envolver(absoluto, src):
    nombres = sorted(exportaciones(src))
    cuerpo = IMPORT.sub("", src)
    cuerpo = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s",
                    r"\1 ", cuerpo, flags=re.M)
    cuerpo = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$",
                    "", cuerpo, flags=re.M | re.S)
    entrada = '\n'.join(enlaces(absoluto, src))
    devuelve = ', '.join(f'{n}: typeof {n} === "undefined" ? undefined : {n}'
                         for n in nombres)
    k = clave_de(absoluto)
    return (f'var {k} = {{}};\n{k} = (function () {{\n{entrada}\n{cuerpo}\n'
            f'return {{ {devuelve} }};\n}})();\n')


# El orden importa: un módulo solo ve lo que ya se definió antes que él.
ORDEN = [
    (CASI, 'content/s1-preliminares.js'), (CASI, 'content/s2-medida-exterior.js'),
    (CASI, 'content/s3-medibles.js'), (CASI, 'content/s4-funciones-medibles.js'),
    (CASI, 'content/s5-brunn-minkowski.js'), (CASI, 'content/index.js'),
    (CASI, 'content/ejercicios.js'), (CASI, 'content/miniejercicios.js'),
    (CASI, 'content/pruebas.js'), (CASI, 'content/examen.js'), (CASI, 'content/i1.js'),
    (CASI, 'js/estado.js'), (CASI, 'js/math.js'), (CASI, 'js/audio.js'),
    (CASI, 'js/fx.js'), (CASI, 'js/router.js'), (CASI, 'js/temas.js'),
    (CASI, 'js/views/comun.js'),

    (I1, 'content/prediccion.js'), (I1, 'content/plantillas.js'), (I1, 'content/plan.js'),
    (I1, 'js/views/temario.js'), (I1, 'js/views/portada.js'), (I1, 'js/views/plan.js'),
    (I1, 'js/views/plantillas.js'), (I1, 'js/views/pruebas.js'),
]

DEFAULTS = {
    's1-preliminares.js': 's1', 's2-medida-exterior.js': 's2',
    's3-medibles.js': 's3', 's4-funciones-medibles.js': 's4',
    's5-brunn-minkowski.js': 's5',
}

# Lo que la sonda necesita ver como global.
GLOBALES = {
    (I1, 'js/views/temario.js'):    ['vistaTemario', 'vistaItem'],
    (I1, 'js/views/portada.js'):    ['vistaPortada'],
    (I1, 'js/views/plan.js'):       ['vistaPlan'],
    (I1, 'js/views/plantillas.js'): ['vistaPlantillas', 'vistaPlantilla'],
    (I1, 'js/views/pruebas.js'):    ['vistaPruebasI1', 'vistaPruebaI1'],
    (I1, 'content/prediccion.js'):  ['FICHAS'],
    (I1, 'content/plantillas.js'):  ['PLANTILLAS'],
    (CASI, 'content/pruebas.js'):   ['PRUEBAS'],
    (CASI, 'content/i1.js'):        ['RUTA'],
}


# El DOM de mentira de la app grande no cubre dos cosas que esta app sí usa,
# simplemente porque allí no hacían falta. Se añaden aquí en vez de tocar el
# fichero de al lado: son de esta suite, no suyas.
#
#   · `[...lista]` sobre el resultado de querySelectorAll — el temario
#     reordena sus filas moviendo nodos, y para eso las copia a un array;
#   · `nodo.after(otro)` — la lista aplanada se inserta detrás de los tramos.
#
# Sin esto la vista del temario "reventaba" en la prueba y no en el navegador,
# que es el peor de los falsos positivos: enseña un fallo que no existe y
# esconde los que sí.
EXTRA_DOM = r"""
Lista.prototype[Symbol.iterator] = function () {
  var i = 0, a = this.a;
  return { next: function () {
    return i < a.length ? { value: a[i++], done: false } : { value: undefined, done: true };
  } };
};
Object.defineProperty(Lista.prototype, 'length', {
  get: function () { return this.a.length; }
});
Nodo.prototype.after = function (n) { return n; };
Nodo.prototype.before = function (n) { return n; };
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
    fallos.push(nombre + ' revienta: ' + e.message);
    return '';
  }
  var todo = HTML.join('\n');
  if (todo.length < 200) fallos.push(nombre + ' apenas pinta nada (' + todo.length + ' chars)');
  if (/\bundefined\b/.test(todo)) {
    var m = todo.match(/.{0,90}\bundefined\b.{0,60}/);
    fallos.push(nombre + ' pinta "undefined": …' + (m ? m[0] : '') + '…');
  }
  if (/\bNaN\b/.test(todo)) {
    var n = todo.match(/.{0,90}\bNaN\b.{0,60}/);
    fallos.push(nombre + ' pinta "NaN": …' + (n ? n[0] : '') + '…');
  }

  /* Buscar la palabra "undefined" NO basta, y esto costó descubrirlo: `md()`
     y `mdInline()` devuelven cadena vacía cuando les llega `undefined`, así
     que un campo mal escrito no deja rastro — deja un hueco. Lo que se busca
     entonces son los huecos: un título o una etiqueta que salieron vacíos. */
  var vacio = todo.match(/<(h1|h2|h3)\b[^>]*>\s*<\/\1>/);
  if (vacio) fallos.push(nombre + ' pinta un titular vacío: ' + vacio[0]);

  ['pd-etq', 'pd-item-n', 'pt-cuando', 'po-item-cuerpo', 'pl-item-etq',
   'pb-mapa-tit', 'pd-ev-tit'].forEach(function (c) {
    var re = new RegExp('class="' + c + '"[^>]*>\\s*<\\/');
    if (re.test(todo)) fallos.push(nombre + ' deja vacío un .' + c);
  });

  pintadas[nombre] = todo.length;
  return todo;
}

/* Las pantallas de "esto no existe" SÍ pueden ser cortas: se comprueba solo
   que no revienten y que digan que no existe. */
function pintarNoEncontrado(nombre, fn) {
  HTML = [];
  var host = new Nodo('main');
  try { fn(host); vaciarTimers(); }
  catch (e) { fallos.push(nombre + ' revienta: ' + e.message); return; }
  var todo = HTML.join('\n');
  if (todo.indexOf('no existe') < 0) {
    fallos.push(nombre + ' deberia decir que no existe');
  }
  pintadas[nombre] = todo.length;
}

/* ---------------- las pantallas ---------------- */

pintar('portada',    vistaPortada);
pintar('plan',       vistaPlan);
pintar('temario',    vistaTemario);
pintar('plantillas', vistaPlantillas);
pintar('pruebas',    vistaPruebasI1);

/* Los 14 items, uno por uno: es donde más campos del contenido se tocan. */
RUTA.forEach(function (x) {
  pintar('item ' + x.i, function (h) { vistaItem(h, x.i); });
});

/* Las 12 plantillas. */
PLANTILLAS.forEach(function (p) {
  pintar('plantilla ' + p.id, function (h) { vistaPlantilla(h, p.id); });
});

/* Las 2 pruebas pasadas. */
PRUEBAS.forEach(function (pr) {
  pintar('prueba ' + pr.id, function (h) { vistaPruebaI1(h, pr.id); });
});

/* Y los ids inventados, a los que se llega escribiendo la URL a mano. */
pintarNoEncontrado('item inexistente',      function (h) { vistaItem(h, 99); });
pintarNoEncontrado('plantilla inexistente', function (h) { vistaPlantilla(h, 'no-existe'); });
pintarNoEncontrado('prueba inexistente',    function (h) { vistaPruebaI1(h, 'i1-1999-9'); });

/* El item que no es ni un número. */
pintarNoEncontrado('item con texto', function (h) { vistaItem(h, 'hola'); });

return JSON.stringify({ FALLOS: fallos, vistas: Object.keys(pintadas).length });
"""


def main():
    partes = [grande.ENTORNO, EXTRA_DOM]
    for base, rel in ORDEN:
        absoluto = os.path.join(base, rel)
        src = open(absoluto, encoding='utf-8').read()
        base_nombre = os.path.basename(rel)
        if base_nombre in DEFAULTS:
            src = re.sub(r"^\s*export\s+default\s+",
                         f"export const {DEFAULTS[base_nombre]} = ", src, flags=re.M)
        partes.append(envolver(absoluto, src))

    for (base, rel), nombres in GLOBALES.items():
        k = clave_de(os.path.join(base, rel))
        for n in nombres:
            partes.append(f'var {n} = {k}.{n};')

    bundle = '\n'.join(partes) + '\n' + SONDA
    tmp = os.path.join(SP, 'bundle_vistas.js')
    open(tmp, 'w', encoding='utf-8').write(bundle)

    jxa = f'''var app = Application.currentApplication(); app.includeStandardAdditions = true;
    var src = app.read(Path({json.dumps(tmp)}));
    try {{ String((new Function(src))()); }} catch (e) {{ "EXCEPCION: " + e.message; }}'''
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', jxa],
                       capture_output=True, text=True)
    salida = ((r.stdout or '') + (r.stderr or '')).strip()

    try:
        d = json.loads(salida)
    except Exception:
        print('No se pudo leer la salida:\n' + salida[:2000])
        return 1

    if d['FALLOS']:
        print(f"✗ {len(d['FALLOS'])} fallo(s) en {d['vistas']} pantallas:\n")
        for f in d['FALLOS']:
            print('  ·', f)
        return 1

    print(f"✓ vistas: {d['vistas']} pantallas pintadas, sin undefined ni NaN")
    return 0


if __name__ == '__main__':
    sys.exit(main())
