#!/bin/bash
# ============================================================
#  build.sh — prepara dist/ con lo que se publica, y nada más
#
#  No compila nada: aquí no hay Node, ni npm, ni dependencias. Los
#  archivos que se sirven son exactamente los que hay en el repo.
#  Lo único que hace es COPIAR, y existe por una razón concreta:
#
#  el repositorio es privado, pero el sitio publicado es público. Sin
#  este filtro, el arnés de pruebas y el arranque local acabarían
#  servidos en URLs adivinables (/pruebas/prueba_bombo.js), que es
#  justo lo que no quieres teniendo el repo cerrado.
#
#  Lo usa Cloudflare Pages:
#     Build command:           bash build.sh
#     Build output directory:  dist
#
#  En local, `./build.sh` deja el resultado en dist/ para que puedas
#  mirar qué se va a publicar antes de subirlo.
# ============================================================

set -euo pipefail
cd "$(dirname "$0")"

# Lo que necesita el sitio para funcionar. Si añades una carpeta nueva
# (otra de contenido, otra de código), acuérdate de meterla aquí — si no,
# el sitio publicado se quedará sin ella y en local no lo notarás.
#
# `i1/` es la app corta de la Interrogación 1. Es un sitio DENTRO de este:
# tiene su propio index.html y se sirve en /i1/, pero importa la mitad de sus
# módulos de aquí arriba (../js, ../content, ../vendor), así que no puede
# publicarse por separado ni moverse de sitio.
PARTES=(index.html css js content vendor _headers .nojekyll i1)

rm -rf dist
mkdir -p dist

for parte in "${PARTES[@]}"; do
  if [ ! -e "$parte" ]; then
    echo "  ✗ falta '$parte' — el sitio no funcionaría sin ello" >&2
    exit 1
  fi
  cp -R "$parte" dist/
done

# `i1/` se copia entera y luego se poda: tiene su propio arnés de pruebas y su
# propio arranque local, y valen lo mismo que los de aquí — nada en un sitio
# público. Se hace después de copiar, y no con un `cp` selectivo, para que una
# carpeta nueva dentro de i1/ entre sola en el sitio en vez de olvidarse.
rm -rf dist/i1/pruebas dist/i1/start.command dist/i1/README.md

# Que no se cuele un arnés de pruebas por ningún camino, ni ahora ni luego.
# Ojo con el patrón: `content/pruebas.js` —las interrogaciones pasadas— es
# contenido y SÍ se publica. Lo que no puede salir es la carpeta `pruebas/`,
# los `probar*.py` y los empaquetados que generan al vuelo.
COLADOS=$(find dist \( -type d -name pruebas -o -name 'probar*' -o -name 'bundle*.js' \
                     -o -name 'prueba.js' -o -name 'prueba_*.js' \) -print)
if [ -n "$COLADOS" ]; then
  echo "  ✗ dist/ contiene el arnés de pruebas — revisa la poda" >&2
  echo "$COLADOS" >&2
  exit 1
fi

echo "  ✅ dist/ listo — $(du -sh dist | cut -f1), $(find dist -type f | wc -l | tr -d ' ') archivos"
echo "     incluye /i1/ (la app de la Interrogación 1)"
echo "     (fuera: pruebas/, start.command, README.md, DESPLIEGUE.md, build.sh)"
