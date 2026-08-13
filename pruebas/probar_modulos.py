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

    # Quien paga, cuenta como actividad del día: si no, la racha no sube nunca
    # aunque te pases la tarde resolviendo (era el caso de views/exercises.js).
    # La tienda está exenta a propósito: gastar en un tema no es estudiar.
    EXENTAS = {'js/views/shop.js'}
    for ruta in lista:
        if not ruta.startswith('js/views/') or ruta in EXENTAS:
            continue
        src = leer(ruta)
        paga = re.search(r"\b(sumarFichas|sumarXP)\s*\(", src)
        if paga and 'marcarActividad(' not in src:
            fallos.append(f"{ruta}: reparte premios pero nunca llama a marcarActividad()")

    print(json.dumps({
        'modulos': len(lista),
        'importaciones': aristas,
        'FALLOS': fallos
    }, indent=1, ensure_ascii=False))
    return 1 if fallos else 0


if __name__ == '__main__':
    sys.exit(main())
