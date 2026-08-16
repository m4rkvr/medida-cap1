#!/usr/bin/env python3
"""Ejecuta el motor de escenas FOTOGRAMA A FOTOGRAMA.

`probar_vistas.py` monta las visualizaciones y comprueba que el primer
fotograma se pinta entero. Pero el primer fotograma es lo único que ve, porque
el DOM de mentira tiene un `requestAnimationFrame` que devuelve 0 y no llama
nunca. O sea: lo que hace que estas visualizaciones sean lo que son —el
movimiento entre dos estados— no lo probaba nadie.

Aquí se le pone al motor un reloj que se puede adelantar a mano y una cola de
rAF que se vacía cuando queremos, y se mira lo que dibuja en cada paso:

  1. que haya fotogramas INTERMEDIOS, y no un salto de un estado al otro,
  2. que los números interpolen dentro de objetos y arrays anidados,
  3. que el último fotograma sea EXACTAMENTE el estado de destino
     (un easing que no cierra en 1 deja la figura a medio milímetro),
  4. que lo que no es número salte por la mitad y no se quede a medias,
  5. que el bucle se PARE cuando la vista se desmonta — si no, cada visita a
     una sección deja un rAF girando para siempre,
  6. que con `prefers-reduced-motion` no anime nada y aun así llegue al final.
"""

import re, json, subprocess, os, sys

SP = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, SP)
import probar_vistas as V


RELOJ = r"""
/* ---------- reloj y rAF gobernables ---------- */
var __t = 1000;
Date.now = function () { return __t; };

var __cola = [];
requestAnimationFrame = function (f) { __cola.push(f); return __cola.length; };

/** Avanza `ms` en `n` tirones, vaciando la cola de rAF en cada uno. */
function correr(ms, n) {
  for (var i = 0; i < n; i++) {
    __t += ms / n;
    var c = __cola; __cola = [];
    for (var j = 0; j < c.length; j++) c[j]();
  }
}

var __quieto = false;
window.matchMedia = function () { return { matches: __quieto }; };
"""

SONDA = r"""
var fallos = [];
function chk(ok, msg) { if (!ok) fallos.push(msg); }

function guion(caza) {
  return {
    ancho: 100, alto: 100,
    ms: 800,
    pasos: [
      { txt: 'uno', estado: { x: 0,   par: [0, 10],  hondo: { k: 4 }, etq: 'A' } },
      { txt: 'dos', estado: { x: 100, par: [50, 30], hondo: { k: 9 }, etq: 'Z' } }
    ],
    dibujar: function (s) { caza.push(s); return '<rect x="' + s.x + '"/>'; }
  };
}

/* ---------- 1..4: la transicion ---------- */
var vistos = [];
var host = new Nodo('main');
var esc = escena(host, guion(vistos));

chk(vistos.length === 1, 'el montaje tiene que pintar UN fotograma, pinto ' + vistos.length);
chk(vistos[0].x === 0, 'el primer fotograma no es el paso 0');

vistos.length = 0;
esc.ir(1);
correr(800, 20);

chk(vistos.length >= 8, 'apenas hay fotogramas intermedios: ' + vistos.length + ' (¿salta en vez de animar?)');

var medios = vistos.filter(function (s) { return s.x > 0.5 && s.x < 99.5; });
chk(medios.length >= 5, 'la x no pasa por valores intermedios: ' + medios.length);

var fin = vistos[vistos.length - 1];
chk(fin.x === 100, 'el ultimo fotograma no cierra en el destino: x = ' + fin.x);
chk(fin.par[0] === 50 && fin.par[1] === 30, 'el array anidado no cierra: ' + JSON.stringify(fin.par));
chk(fin.hondo.k === 9, 'el objeto anidado no cierra: ' + fin.hondo.k);
chk(fin.etq === 'Z', 'lo que no es numero no llego al destino: ' + fin.etq);

/* Monotonia: si retrocede, el easing esta mal */
var baja = 0;
for (var i = 1; i < vistos.length; i++) if (vistos[i].x < vistos[i - 1].x - 1e-9) baja++;
chk(baja === 0, 'la interpolacion retrocede en ' + baja + ' fotogramas');

/* Los arrays y los objetos anidados tienen que MOVERSE, no solo llegar */
var parMedio = vistos.filter(function (s) { return s.par[0] > 1 && s.par[0] < 49; });
chk(parMedio.length >= 5, 'el array anidado no interpola, salta');
var hondoMedio = vistos.filter(function (s) { return s.hondo.k > 4.1 && s.hondo.k < 8.9; });
chk(hondoMedio.length >= 5, 'el objeto anidado no interpola, salta');

/* Lo que no es numero salta por la mitad, ni antes ni despues */
var conA = vistos.filter(function (s) { return s.etq === 'A'; }).length;
var conZ = vistos.filter(function (s) { return s.etq === 'Z'; }).length;
chk(conA > 0 && conZ > 0, 'la etiqueta no salta a mitad de camino: A=' + conA + ' Z=' + conZ);

/* ---------- 5: el bucle se para al desmontar ---------- */
var v2 = [];
var h2 = new Nodo('main');
var e2 = escena(h2, guion(v2));
v2.length = 0;
e2.ir(1);
correr(200, 5);
var antes = v2.length;
chk(antes > 0, 'no arranco la animacion de la prueba de desmontaje');

h2.hijos[0].isConnected = false;      // el router vacio #view: el marco queda suelto
correr(600, 15);
chk(v2.length === antes,
    'el bucle SIGUE pintando tras desmontar la vista: ' + antes + ' -> ' + v2.length);
chk(__cola.length === 0, 'quedan ' + __cola.length + ' rAF encolados tras desmontar');

/* ---------- 5b: parar() corta ---------- */
var v3 = [];
var h3 = new Nodo('main');
var e3 = escena(h3, guion(v3));
v3.length = 0;
e3.ir(1);
correr(200, 5);
var antes3 = v3.length;
e3.parar();
correr(600, 15);
chk(v3.length === antes3, 'parar() no corta la animacion: ' + antes3 + ' -> ' + v3.length);

/* ---------- 6: con movimiento reducido no anima, pero llega ---------- */
__quieto = true;
var v4 = [];
var h4 = new Nodo('main');
var e4 = escena(h4, guion(v4));
v4.length = 0;
e4.ir(1);
correr(800, 20);
chk(v4.length === 1, 'con movimiento reducido deberia pintar UN fotograma, pinto ' + v4.length);
chk(v4[0].x === 100, 'con movimiento reducido no llega al destino: ' + v4[0].x);
__quieto = false;

return JSON.stringify({
  fotogramas: vistos.length,
  FALLOS: fallos
});
"""


def main():
    partes = [V.ENTORNO, RELOJ]
    for ruta in V.ORDEN:
        src = V.leer(ruta)
        if ruta in V.DEFAULTS:
            src = re.sub(r"^\s*export\s+default\s+", f"export const {V.DEFAULTS[ruta]} = ",
                         src, flags=re.M)
        partes.append(V.envolver(ruta, src))
    partes.append(f'var escena = {V.clave_de("js/viz/lienzo.js")}.escena;')
    partes.append(f'var interp = {V.clave_de("js/viz/lienzo.js")}.interp;')

    tmp = os.path.join(SP, 'bundle_escenas.js')
    open(tmp, 'w', encoding='utf-8').write('\n'.join(partes) + SONDA)

    jxa = f'''
    var app = Application.currentApplication(); app.includeStandardAdditions = true;
    var src = app.read(Path({json.dumps(tmp)}));
    try {{ String((new Function(src))()); }} catch (e) {{ "EXCEPCION: " + e.message; }}
    '''
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', jxa],
                       capture_output=True, text=True)
    salida = ((r.stdout or '') + (r.stderr or '')).strip()

    try:
        d = json.loads(salida)
    except Exception:
        print(salida[:2000])
        return 1

    print(f"fotogramas de una transicion: {d['fotogramas']}")
    for f in d['FALLOS']:
        print('  FALLO', f)
    print('OK' if not d['FALLOS'] else f"{len(d['FALLOS'])} FALLOS")
    return 0 if not d['FALLOS'] else 1


if __name__ == '__main__':
    sys.exit(main())
