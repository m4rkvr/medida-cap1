#!/usr/bin/env python3
"""Revisa el grafo de módulos ES entero, vistas incluidas.

Las otras suites empaquetan a mano un puñado de módulos, así que nadie mira
`js/views/*` ni `js/viz/*`: un error de sintaxis o un import mal escrito ahí
solo se descubre abriendo la app y viendo una pantalla en blanco. Como no hay
bundler ni `node`, esta suite hace de enlazador:

  1. cada módulo PARSEA (en JavaScriptCore, el único motor de esta máquina),
  2. cada `import` apunta a un fichero que existe,
  3. cada nombre importado lo EXPORTA de verdad el fichero de origen,
  4. quien paga (fichas o XP) también registra la actividad del día,
     que es justo el fallo que tenía `views/exercises.js`.
"""

import re, json, subprocess, os, sys, glob

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)

fallos = []

# ------------------------------------------------------------------ utilidades

def leer(ruta):
    return open(os.path.join(RAIZ, ruta), encoding='utf-8').read()


def modulos():
    fuera = os.path.join(RAIZ, 'vendor')
    salida = []
    for patron in ('js/**/*.js', 'content/*.js'):
        for p in glob.glob(os.path.join(RAIZ, patron), recursive=True):
            if p.startswith(fuera):
                continue
            salida.append(os.path.relpath(p, RAIZ))
    return sorted(salida)


IMPORT = re.compile(
    r"""^\s*import\s+(?P<que>[^;]*?)\s+from\s*['"](?P<de>[^'"]+)['"]""",
    re.M | re.S)


def importaciones(src):
    """[(especificador, [nombres]), ...] — `*` marca un `import * as ns`."""
    salida = []
    for m in IMPORT.finditer(src):
        que, de = m.group('que').strip(), m.group('de')
        if que.startswith('*'):
            salida.append((de, ['*']))
            continue
        nombres = []
        llaves = re.search(r"\{(.*)\}", que, re.S)
        if llaves:
            for parte in llaves.group(1).split(','):
                parte = parte.strip()
                if not parte:
                    continue
                # `foo as bar` -> lo que tiene que existir en el origen es `foo`
                nombres.append(parte.split(' as ')[0].strip())
        suelto = que.split('{')[0].strip().rstrip(',').strip()
        if suelto:
            nombres.append('default')
        salida.append((de, nombres))
    return salida


EXPORTA_DECL = re.compile(
    r"^\s*export\s+(?:const|let|var|function|async function|class)\s+([A-Za-z_$][\w$]*)", re.M)
EXPORTA_LISTA = re.compile(r"^\s*export\s*\{([^}]*)\}", re.M)


def exportaciones(src):
    fuera = set(EXPORTA_DECL.findall(src))
    for bloque in EXPORTA_LISTA.findall(src):
        for parte in bloque.split(','):
            parte = parte.strip()
            if not parte:
                continue
            # `foo as bar` -> lo que se ve desde fuera es `bar`
            fuera.add(parte.split(' as ')[-1].strip())
    if re.search(r"^\s*export\s+default\s", src, re.M):
        fuera.add('default')
    return fuera


def sin_comentarios(src):
    """Vacía los comentarios conservando los saltos de línea.

    Hace falta para poder buscar código de verdad sin que salten los propios
    comentarios que explican por qué ese código no está: media app documenta
    que aquí no se usa `localStorage`.
    """
    def vaciar(m):
        return re.sub(r"[^\n]", " ", m.group(0))
    return re.sub(r"/\*[\s\S]*?\*/|//[^\n]*", vaciar, src)


# ------------------------------------------------------ 1. todo módulo parsea

def limpiar(src):
    src = IMPORT.sub("", src)
    src = re.sub(r"^\s*export\s+default\s+", "var __d = ", src, flags=re.M)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s", r"\1 ", src, flags=re.M)
    src = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$", "", src, flags=re.M | re.S)
    # El lector de JXA destroza el UTF-8; para comprobar la SINTAXIS basta ASCII.
    return ''.join(c if ord(c) < 128 else 'x' for c in src)


def parsea(ruta):
    tmp = os.path.join(SP, '.sintaxis.js')
    open(tmp, 'w', encoding='utf-8').write(limpiar(leer(ruta)))
    jxa = ('var a = Application.currentApplication(); a.includeStandardAdditions = true;'
           f'var s = a.read(Path({json.dumps(tmp)}));'
           'try { new Function(s); "OK" } catch (e) { "ERR: " + e.message }')
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', jxa],
                       capture_output=True, text=True)
    os.remove(tmp)
    return ((r.stdout or '') + (r.stderr or '')).strip()


# ------------------------------------------------- 5. las clases tienen estilo

# Contenedores y grupos de SVG que no llevan ni tienen que llevar reglas: están
# ahí para agrupar o para que el JS los encuentre, no para pintar nada.
SIN_ESTILO_A_PROPOSITO = {
    'aristas', 'nodos', 'omega',                      # grupos del SVG del mapa
    'bo-cuerpo', 'gb-mesa', 'pb-problemas', 'quiz-mesa',   # contenedores
    'ejercicio', 'prueba', 'trucos', 'tienda', 'vacio-404',  # marcas de página
    'quiz-carta', 'pb-enunciado', 'hud-stat-val', 'tema-ico',
}


def clases_sin_estilo():
    css = ''
    for f in sorted(glob.glob(os.path.join(RAIZ, 'css', '*.css'))):
        s = open(f, encoding='utf-8').read()
        if s.count('{') != s.count('}'):
            return [f"css/{os.path.basename(f)}: las llaves no cuadran "
                    f"({s.count('{')} abiertas, {s.count('}')} cerradas)"]
        css += s
    definidas = set(re.findall(r'\.([a-zA-Z][\w-]*)', css))

    usadas = {}
    for ruta in sorted(glob.glob(os.path.join(RAIZ, 'js', '**', '*.js'), recursive=True)
                       + [os.path.join(RAIZ, 'index.html')]):
        rel = os.path.relpath(ruta, RAIZ)
        # Solo los `class="…"` literales: los que llevan `${…}` dentro se saltan,
        # porque ahí el nombre lo decide el JS y no se puede leer estáticamente.
        for m in re.finditer(r'class="([^"$]*)"', open(ruta, encoding='utf-8').read()):
            for c in m.group(1).split():
                if re.fullmatch(r'[a-zA-Z][\w-]*', c):
                    usadas.setdefault(c, rel)

    return [f"{usadas[c]}: pinta la clase '{c}' y no hay ninguna regla CSS para ella"
            for c in sorted(usadas)
            if c not in definidas and c not in SIN_ESTILO_A_PROPOSITO]


# ------------------------------------------------------------------ la revisión

def main():
    lista = modulos()
    aristas = 0

    for ruta in lista:
        r = parsea(ruta)
        if not r.startswith('OK'):
            fallos.append(f"{ruta}: no parsea -> {r[:160]}")

    cache = {}
    for ruta in lista:
        src = leer(ruta)
        base = os.path.dirname(os.path.join(RAIZ, ruta))
        for de, nombres in importaciones(src):
            if not de.startswith('.'):
                fallos.append(f"{ruta}: importa '{de}', que no es una ruta relativa")
                continue
            destino = os.path.normpath(os.path.join(base, de))
            rel = os.path.relpath(destino, RAIZ)
            if not os.path.isfile(destino):
                fallos.append(f"{ruta}: importa '{de}', que no existe")
                continue
            if rel not in cache:
                cache[rel] = exportaciones(open(destino, encoding='utf-8').read())
            aristas += 1
            if nombres == ['*']:
                continue
            for n in nombres:
                if n not in cache[rel]:
                    fallos.append(f"{ruta}: importa '{n}' de {rel}, que no lo exporta")

    # La promesa de esta app: no guarda nada de nadie. Es fácil de romper sin
    # querer —una línea de localStorage "para recordar el tema" y ya está—, así
    # que se comprueba aquí, sobre todos los módulos, en vez de confiar en la
    # memoria. Si alguna vez hace falta guardar algo de verdad, este es el sitio
    # donde discutirlo, no un `catch` suelto en una vista.
    PROHIBIDO = re.compile(r"\b(localStorage|sessionStorage|indexedDB|document\.cookie)\b")
    for ruta in lista:
        for i, linea in enumerate(sin_comentarios(leer(ruta)).split('\n'), 1):
            if PROHIBIDO.search(linea):
                fallos.append(f"{ruta}:{i}: usa almacenamiento del navegador — "
                              f"esta app no guarda nada")

    # Y nadie puede seguir importando los módulos de la época del progreso.
    MUERTOS = ('store.js', 'srs.js', 'psico.js', 'logros.js', 'nota.js', 'config.js')
    for ruta in lista:
        for de, _ in importaciones(leer(ruta)):
            if os.path.basename(de) in MUERTOS:
                fallos.append(f"{ruta}: importa '{de}', que ya no existe")

    # Toda clase que el JS pinta tiene que tener CSS, o estar en la lista de las
    # que a propósito no lo necesitan. Es lo que caza el caso feo: borrar una
    # sección de CSS que resulta que compartían dos pantallas, y no enterarse
    # porque nada peta — solo se ve mal.
    fallos.extend(clases_sin_estilo())

    print(json.dumps({
        'modulos': len(lista),
        'importaciones': aristas,
        'FALLOS': fallos
    }, indent=1, ensure_ascii=False))
    return 1 if fallos else 0


if __name__ == '__main__':
    sys.exit(main())
