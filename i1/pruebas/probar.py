#!/usr/bin/env python3
"""Prueba de humo del contenido de la app de la I1.

Empaqueta los módulos ES de las dos apps y ejecuta `prueba.js` en
JavaScriptCore. Sale con código 1 si hay algún fallo.

    python3 pruebas/probar.py
"""

import json, sys, os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import motor


def main():
    extra = open(os.path.join(motor.SP, 'prueba.js'), encoding='utf-8').read()
    salida = motor.correr(extra, 'bundle.js')

    try:
        datos = json.loads(salida)
    except Exception:
        print('No se pudo leer la salida del motor:\n' + salida[:2000])
        return 1

    fallos = datos.get('FALLOS', [])
    if fallos:
        print(f'✗ {len(fallos)} fallo(s):\n')
        for f in fallos:
            print('  ·', f)
        return 1

    print('✓ contenido: sin fallos')
    return 0


if __name__ == '__main__':
    sys.exit(main())
