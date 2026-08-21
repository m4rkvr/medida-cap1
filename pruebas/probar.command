#!/bin/bash
# Lanza las siete suites de prueba. Doble clic, o ./pruebas/probar.command
cd "$(dirname "$0")" || exit 1

fallo=0

echo ""
echo "  🧪  Medida — pruebas"
echo "  ─────────────────────────────────────────"
echo ""
echo "  ▸ Contenido (referencias, numeración, tarjetas, markdown)"
python3 probar.py || fallo=1
echo ""
echo "  ▸ Motor de la ruleta (materiales, filtros, codigo de la URL, pesos)"
python3 probar_bombo.py || fallo=1
echo ""
echo "  ▸ Vistas (se pintan TODAS de verdad, sin navegador)"
python3 probar_vistas.py || fallo=1
echo ""
echo "  ▸ Repaso por cajas (que la sesion TERMINE)"
python3 probar_leitner.py || fallo=1
echo ""
echo "  ▸ Motor de escenas (la animacion, fotograma a fotograma)"
python3 probar_escenas.py || fallo=1
echo ""
echo "  ▸ Capa sensorial (todos los sonidos y efectos, sin navegador)"
python3 probar_sensorial.py || fallo=1
echo ""
echo "  ▸ Módulos (sintaxis, imports/exports, y que nadie guarde nada)"
python3 probar_modulos.py || fallo=1
echo ""

if [ "$fallo" -eq 0 ]; then
  echo "  ✅ Todo en verde."
else
  echo "  ❌ Hay fallos — mira la lista FALLOS de arriba."
fi
echo ""
exit "$fallo"
