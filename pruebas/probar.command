#!/bin/bash
# Lanza las cuatro suites de prueba. Doble clic, o ./pruebas/probar.command
cd "$(dirname "$0")" || exit 1

fallo=0

echo ""
echo "  🧪  Medida — pruebas"
echo "  ─────────────────────────────────────────"
echo ""
echo "  ▸ Contenido (referencias, numeración, tarjetas, markdown)"
python3 probar.py || fallo=1
echo ""
echo "  ▸ Bucle de juego (SRS, fichas, XP, racha, logros, persistencia)"
python3 probar_bucle.py || fallo=1
echo ""
echo "  ▸ Capa sensorial (todos los sonidos y efectos, sin navegador)"
python3 probar_sensorial.py || fallo=1
echo ""
echo "  ▸ Módulos (sintaxis, imports y exports de TODO, vistas incluidas)"
python3 probar_modulos.py || fallo=1
echo ""

if [ "$fallo" -eq 0 ]; then
  echo "  ✅ Todo en verde."
else
  echo "  ❌ Hay fallos — mira la lista FALLOS de arriba."
fi
echo ""
exit "$fallo"
