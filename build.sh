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
PARTES=(index.html css js content vendor _headers .nojekyll)

rm -rf dist
mkdir -p dist

for parte in "${PARTES[@]}"; do
  if [ ! -e "$parte" ]; then
    echo "  ✗ falta '$parte' — el sitio no funcionaría sin ello" >&2
    exit 1
  fi
  cp -R "$parte" dist/
done

echo "  ✅ dist/ listo — $(du -sh dist | cut -f1), $(find dist -type f | wc -l | tr -d ' ') archivos"
echo "     (fuera: pruebas/, start.command, README.md, DESPLIEGUE.md, build.sh)"
