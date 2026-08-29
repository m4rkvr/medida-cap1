#!/bin/bash
# Lanza las tres suites de la app de la I1. Doble clic, o ./pruebas/probar.command
cd "$(dirname "$0")" || exit 1

fallo=0

echo ""
echo "  🎯  Interrogación 1 — pruebas"
echo "  ─────────────────────────────────────────"
echo ""
echo "  ▸ Contenido (la evidencia, el modelo, el plan y las plantillas)"
python3 probar.py || fallo=1
echo ""
echo "  ▸ Vistas (se pintan TODAS de verdad, sin navegador)"
python3 probar_vistas.py || fallo=1
echo ""
echo "  ▸ Módulos (sintaxis, imports/exports, y que lo retirado siga fuera)"
python3 probar_modulos.py || fallo=1
echo ""

if [ "$fallo" -eq 0 ]; then
  echo "  ✅ Todo en verde."
else
  echo "  ❌ Hay fallos — mira la lista de arriba."
fi
echo ""
exit "$fallo"
