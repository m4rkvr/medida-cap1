#!/usr/bin/env python3
"""Revisa el grafo de módulos ES de la app de la I1, vistas incluidas.

`probar.py` comprueba el CONTENIDO, pero no abriría un solo archivo de
`js/views/`: un import mal escrito ahí no rompe ninguna aserción, rompe la
pantalla — y solo se descubre abriendo el navegador. Como no hay bundler ni
`node`, esta suite hace de enlazador:

  1. cada módulo PARSEA (en JavaScriptCore, el único motor de esta máquina),
  2. cada `import` apunta a un fichero que existe —incluidos los que suben a
     la app grande que contiene a esta, que son la mitad—,
  3. cada nombre importado lo EXPORTA de verdad el fichero de origen,
  4. no queda ningún import de las pantallas retiradas, que es la forma en
     que este recorte se desharía solo,
  5. no hay imports sin usar, que aquí no son cosmética: un nombre que se
     dejó de usar suele ser el rastro de media refactorización.

    python3 pruebas/probar_modulos.py
"""

import re, json, subprocess, os, sys, glob

SP = os.path.dirname(os.path.abspath(__file__))
I1 = os.path.dirname(SP)
RAIZ = os.path.dirname(I1)

fallos = []

# ------------------------------------------------------------------ utilidades

IMPORT = re.compile(
    r"""^\s*import\s+(?P<que>[^;]*?)\s+from\s*['"](?P<de>[^'"]+)['"]""",
    re.M | re.S)

EXPORTA_DECL = re.compile(
    r"^\s*export\s+(?:const|let|var|function|async function|class)\s+([A-Za-z_$][\w$]*)", re.M)
EXPORTA_LISTA = re.compile(r"^\s*export\s*\{([^}]*)\}", re.M)


def modulos():
    """Los módulos de ESTA app: los de la grande ya los revisa su propia suite."""
    salida = []
    for patron in ('js/**/*.js', 'content/*.js'):
        for p in glob.glob(os.path.join(I1, patron), recursive=True):
            salida.append(os.path.relpath(p, I1))
    return sorted(salida)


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
                if parte:
                    # `foo as bar` -> en el origen tiene que existir `foo`
                    nombres.append(parte.split(' as ')[0].strip())
        suelto = que.split('{')[0].strip().rstrip(',').strip()
        if suelto:
            nombres.append('default')
        salida.append((de, nombres))
    return salida


def exportaciones(src):
    fuera = set(EXPORTA_DECL.findall(src))
    for bloque in EXPORTA_LISTA.findall(src):
        for parte in bloque.split(','):
            parte = parte.strip()
            if parte:
                fuera.add(parte.split(' as ')[-1].strip())
    if re.search(r"^\s*export\s+default\s", src, re.M):
        fuera.add('default')
    return fuera


def sin_comentarios(src):
    """Vacía los comentarios conservando los saltos de línea.

    Hace falta para buscar código de verdad sin que salten los propios
    comentarios que explican por qué ese código no está: este recorte
    documenta a conciencia las pantallas que quitó, por su nombre.
    """
    return re.sub(r"/\*[\s\S]*?\*/|//[^\n]*",
                  lambda m: re.sub(r"[^\n]", " ", m.group(0)), src)


# ------------------------------------------------------ 1. todo módulo parsea

def limpiar(src):
    src = IMPORT.sub("", src)
    src = re.sub(r"^\s*export\s+default\s+", "var __d = ", src, flags=re.M)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s",
                 r"\1 ", src, flags=re.M)
    src = re.sub(r"^\s*export\s*\{[^}]*\}\s*(from\s*['\"][^'\"]+['\"])?\s*;?\s*$",
                 "", src, flags=re.M | re.S)
    # El lector de JXA destroza el UTF-8; para la SINTAXIS basta con ASCII.
    return ''.join(c if ord(c) < 128 else 'x' for c in src)


def parsea(rel, src):
    tmp = os.path.join(SP, '_sintaxis.js')
    open(tmp, 'w', encoding='utf-8').write(limpiar(src))
    jxa = f'''var app = Application.currentApplication(); app.includeStandardAdditions = true;
    var src = app.read(Path({json.dumps(tmp)}));
    try {{ new Function(src); "OK"; }} catch (e) {{ "ERROR: " + e.message; }}'''
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', jxa],
                       capture_output=True, text=True)
    salida = ((r.stdout or '') + (r.stderr or '')).strip()
    if not salida.startswith('OK'):
        fallos.append(f'{rel} no parsea — {salida}')


# ------------------------------------------------------------------ el barrido

FUENTES = {}     # rel -> src
for rel in modulos():
    FUENTES[rel] = open(os.path.join(I1, rel), encoding='utf-8').read()

for rel, src in FUENTES.items():
    parsea(rel, src)

for rel, src in FUENTES.items():
    base = os.path.dirname(os.path.join(I1, rel))
    for de, nombres in importaciones(src):
        if not de.startswith('.'):
            fallos.append(f'{rel} importa de "{de}", que no es una ruta relativa')
            continue

        destino = os.path.normpath(os.path.join(base, de))
        if not os.path.isfile(destino):
            fallos.append(f'{rel} importa "{de}" y ese fichero no existe')
            continue

        # 2 + 3: el origen exporta de verdad lo que se le pide
        try:
            fuente = open(destino, encoding='utf-8').read()
        except Exception as e:                       # pragma: no cover
            fallos.append(f'{rel}: no se puede leer {de} ({e})')
            continue

        if nombres == ['*']:
            continue
        fuera = exportaciones(fuente)
        for n in nombres:
            if n not in fuera:
                corto = os.path.relpath(destino, RAIZ)
                fallos.append(f'{rel} importa "{n}" de {corto}, que no lo exporta')

        # 5: lo importado se usa
        cuerpo = sin_comentarios(IMPORT.sub('', src))
        for n in nombres:
            if n == 'default':
                continue
            if not re.search(r'\b' + re.escape(n) + r'\b', cuerpo):
                fallos.append(f'{rel} importa "{n}" y no lo usa')


# ------------------------------------------------ 4. lo retirado sigue retirado

RETIRADAS = {
    'i1-repaso.js': 'el cierto o falso y el repaso por cajas',
    'leitner.js':   'el repaso por cajas',
    'bombo.js':     'el bombo',
    'ruleta.js':    'la ruleta',
    'trucos.js':    'los trucos',
    'quiz.js':      'la ronda relámpago',
    'map.js':       'el mapa del capítulo',
}

for rel, src in FUENTES.items():
    for de, _ in importaciones(src):
        archivo = os.path.basename(de)
        if archivo in RETIRADAS:
            fallos.append(
                f'{rel} volvió a importar {archivo}: {RETIRADAS[archivo]} está retirado')

# La vista `i1.js` de la app grande enlaza a pantallas que aquí no existen,
# así que esta app tiene la suya. Si alguien la reimporta, vuelven los
# enlaces muertos.
for rel, src in FUENTES.items():
    if re.search(r"\.\./js/views/i1\.js", sin_comentarios(src)):
        fallos.append(f'{rel} importa la vista i1.js de la app grande: '
                      'enlaza a chuleta, cierto/falso y repaso, que aquí no existen')


# ------------------------------------------------ 6. el index.html carga lo suyo

html = open(os.path.join(I1, 'index.html'), encoding='utf-8').read()
for m in re.finditer(r'(?:src|href)="([^"]+\.(?:js|css))"', html):
    ruta = m.group(1)
    if ruta.startswith('http'):
        continue
    if not os.path.isfile(os.path.normpath(os.path.join(I1, ruta))):
        fallos.append(f'index.html carga "{ruta}" y ese fichero no existe')


# ------------------------------------------------------------------ resultado

if fallos:
    print(f'✗ {len(fallos)} fallo(s):\n')
    for f in fallos:
        print('  ·', f)
    sys.exit(1)

print(f'✓ módulos: {len(FUENTES)} archivos, imports y exports cuadran')
