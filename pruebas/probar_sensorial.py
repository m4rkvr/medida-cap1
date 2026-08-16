#!/usr/bin/env python3
"""Ejecuta de verdad TODOS los sonidos y efectos nuevos contra un Web Audio y
un DOM de mentira. No comprueba cómo suenan (imposible desde aquí), sino que
ninguno peta, que todos tocan el grafo de audio y que los efectos crean sus
nodos y los limpian."""
import re, json, subprocess, os, sys

SP = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(SP)   # la carpeta de la app, un nivel por encima
leer = lambda p: open(os.path.join(RAIZ, p), encoding='utf-8').read()


def limpiar(src):
    src = re.sub(r"^\s*import\s+[^;]*?from\s*['\"][^'\"]+['\"]\s*;?\s*$", "", src, flags=re.M | re.S)
    src = re.sub(r"^\s*export\s+(const|let|var|function|async function|class)\s", r"\1 ", src, flags=re.M)
    src = re.sub(r"^\s*export\s*\{[^}]*\}\s*;?\s*$", "", src, flags=re.M)
    return src


ENTORNO = r"""
/* ---------------- Web Audio de mentira: cuenta lo que se crea ---------------- */
var cuenta = { osc: 0, buf: 0, gain: 0, filtro: 0, arranques: 0, paradas: 0 };

function Param(v) { this.value = v; }
Param.prototype.setValueAtTime = function () { return this; };
Param.prototype.exponentialRampToValueAtTime = function (v) {
  if (!(v > 0)) throw new Error('rampa exponencial a ' + v + ' (tiene que ser > 0)');
  return this;
};
Param.prototype.linearRampToValueAtTime = function () { return this; };
Param.prototype.setTargetAtTime = function () { return this; };
Param.prototype.cancelScheduledValues = function () { return this; };

function Nodo() { this.gain = new Param(1); this.frequency = new Param(440);
                  this.Q = new Param(1); this.detune = new Param(0);
                  this.delayTime = new Param(0); }
Nodo.prototype.connect = function () {};
Nodo.prototype.start = function (t) { if (!(t >= 0)) throw new Error('start(' + t + ')'); cuenta.arranques++; };
Nodo.prototype.stop  = function (t) { if (!(t >= 0)) throw new Error('stop(' + t + ')');  cuenta.paradas++; };

function Ctx() { this.currentTime = 0; this.sampleRate = 44100; this.state = 'running';
                 this.destination = new Nodo(); }
Ctx.prototype.createOscillator = function () { cuenta.osc++; return new Nodo(); };
Ctx.prototype.createGain = function () { cuenta.gain++; return new Nodo(); };
Ctx.prototype.createBiquadFilter = function () { cuenta.filtro++; return new Nodo(); };
Ctx.prototype.createDynamicsCompressor = function () {
  var n = new Nodo();
  n.threshold = new Param(0); n.knee = new Param(0); n.ratio = new Param(1);
  n.attack = new Param(0); n.release = new Param(0);
  return n;
};
Ctx.prototype.createBufferSource = function () { cuenta.buf++; return new Nodo(); };
Ctx.prototype.createDelay = function () { return new Nodo(); };
Ctx.prototype.createBuffer = function (c, n) {
  var d = new Float32Array(n);
  return { getChannelData: function () { return d; } };
};
Ctx.prototype.resume = function () {};

/* ---------------- DOM de mentira que SÍ guarda a sus hijos ---------------- */
var vivos = 0;
function El(tag) {
  this.tagName = (tag || 'div').toUpperCase();
  this.innerHTML = ''; this.textContent = ''; this.hidden = false;
  this.hijos = [];
  this.clases = {};
  this.style = { setProperty: function () {}, removeProperty: function () {} };
  this.dataset = {}; this.disabled = false;
  var self = this;
  this.classList = {
    add: function (c) { self.clases[c] = 1; },
    remove: function (c) { delete self.clases[c]; },
    toggle: function (c, v) { if (v) self.clases[c] = 1; else delete self.clases[c]; },
    contains: function (c) { return !!self.clases[c]; }
  };
}
El.prototype.appendChild = function (c) { this.hijos.push(c); c.padre = this; vivos++; return c; };
El.prototype.remove = function () {
  if (!this.padre) return;
  var i = this.padre.hijos.indexOf(this);
  if (i >= 0) { this.padre.hijos.splice(i, 1); vivos--; }
};
El.prototype.setAttribute = function () {};
El.prototype.getAttribute = function () { return null; };
El.prototype.addEventListener = function () {};
El.prototype.querySelector = function () { return null; };
El.prototype.querySelectorAll = function (sel) {
  // El stub no parsea innerHTML; devolvemos piezas plausibles para que el
  // codigo que recorre lo que acaba de pintar (p.ej. panelPremio) no muera.
  var n = /premio-paso/.test(sel || '') ? 5 : 0;
  var r = [];
  for (var i = 0; i < n; i++) r.push(new El('span'));
  return r;
};
El.prototype.getBoundingClientRect = function () {
  return { top: 100, left: 200, width: 120, height: 40, right: 320, bottom: 140 };
};

var capaFX = new El('div');
var contToasts = new El('div');
var __store = {};
var localStorage = {
  getItem: function (k) { return Object.prototype.hasOwnProperty.call(__store, k) ? __store[k] : null; },
  setItem: function (k, v) { __store[k] = String(v); },
  removeItem: function (k) { delete __store[k]; }
};
var __timers = [];
function setTimeout(fn, ms) { __timers.push(fn); return __timers.length; }
function clearTimeout() {}
function vaciarTimers() {
  // ejecuta lo aplazado (las limpiezas de los efectos viven ahí)
  var t = __timers; __timers = [];
  for (var i = 0; i < t.length; i++) { if (typeof t[i] === 'function') t[i](); }
}
var document = {
  body: new El('body'),
  documentElement: new El('html'),
  readyState: 'complete',
  createElement: function (t) { return new El(t); },
  getElementById: function (id) {
    if (id === 'fxlayer') return capaFX;
    if (id === 'toasts') return contToasts;
    return new El('div');
  },
  querySelector: function () { return new El('div'); },
  querySelectorAll: function () { return []; },
  addEventListener: function () {}
};
function getComputedStyle() { return { position: 'static' }; }
var window = {
  AudioContext: Ctx,
  matchMedia: function () { return { matches: false, addEventListener: function () {} }; },
  addEventListener: function () {}, removeEventListener: function () {},
  innerWidth: 1200, innerHeight: 800,
  location: { hash: '#/' }
};
var AudioContext = Ctx;
var location = window.location;
var performance = { now: function () { return 0; } };
var __raf = [];
function requestAnimationFrame(fn) { __raf.push(fn); return __raf.length; }
function vaciarRaf() { var t = __raf; __raf = []; t.forEach(function (f) { try { f(); } catch (e) {} }); }
var navigator = { userAgent: 'jsc' };
"""

SONDA = r"""
var out = { fallos: [], sonidos: {}, efectos: {}, cuenta: null };

despertar();

/* ------------ 1. todos los sonidos, uno a uno ------------ */
var LISTA = {
  moneda: [], ficha: [], pilaFichas: [3], racha: [4], acierto: [], fallo: [],
  voltear: [], click: [], caja: [], girarRodillos: [0.5],
  pararRodillo: [1], jackpot: [], fanfarriaCorta: [], logro: [], repartir: [],
  botonGrande: [], tick: [1], alternar: [true], desplegar: [true],
  navegar: [], marcar: [], desmarcar: [], bloqueado: [],
  deslizador: [0.5], tambor: [0.6], sirena: [], campanaGorda: [],
  aplauso: [0.6], contando: [8, 400],
  paso: [2, 7, true], transicion: [850, true]
};
for (var nombre in LISTA) {
  var antes = cuenta.osc + cuenta.buf;
  try {
    sonidos_todos[nombre].apply(null, LISTA[nombre]);
  } catch (e) {
    out.fallos.push('sonido ' + nombre + ': ' + (e && e.message));
    continue;
  }
  vaciarTimers();
  var nuevos = cuenta.osc + cuenta.buf - antes;
  out.sonidos[nombre] = nuevos;
  if (nuevos === 0) out.fallos.push('sonido ' + nombre + ' no emitio nada');
}

/* `roce` se limita a 1 cada 90 ms a proposito: se prueba aparte */
var a0 = cuenta.buf;
roce(); roce(); roce();
out.sonidos.roce = cuenta.buf - a0;
if (out.sonidos.roce !== 1) out.fallos.push('roce deberia sonar 1 de 3 veces, sono ' + out.sonidos.roce);

/* con el sonido de interfaz apagado, el chrome calla pero el premio no */
AJUSTES.sonidoUI = false;
var b0 = cuenta.osc + cuenta.buf;
click(); botonGrande(); tick(); navegar(); desplegar(true); deslizador(0.5); bloqueado();
paso(1, 5, true); transicion(600, true);
out.efectos.uiApagadaEmite = cuenta.osc + cuenta.buf - b0;
if (out.efectos.uiApagadaEmite !== 0) out.fallos.push('con sonidoUI=false la interfaz sigue sonando');
var c0 = cuenta.osc + cuenta.buf;
marcar(); jackpot(); vaciarTimers();
out.efectos.premioSigue = cuenta.osc + cuenta.buf - c0;
if (out.efectos.premioSigue === 0) out.fallos.push('sonidoUI=false ha silenciado tambien las recompensas');
AJUSTES.sonidoUI = true;

/* con el sonido general apagado, silencio total */
AJUSTES.sonido = false;
var d0 = cuenta.osc + cuenta.buf;
click(); marcar(); jackpot(); campanaGorda(); vaciarTimers();
if (cuenta.osc + cuenta.buf !== d0) out.fallos.push('con sonido=false algo sigue sonando');
AJUSTES.sonido = true;

/* ------------ 2. los efectos visuales ------------ */
var boton = new El('button');
function efecto(nombre, fn) {
  var antes = capaFX.hijos.length;
  try { fn(); } catch (e) { out.fallos.push('efecto ' + nombre + ': ' + (e && e.message)); return; }
  out.efectos[nombre] = capaFX.hijos.length - antes;
}
efecto('chispas', function () { chispas(boton, 10); });
efecto('aro', function () { aro(boton); });
efecto('anuncio', function () { anuncio('PREMIO GORDO', 'x10'); });
efecto('marcoDorado', function () { marcoDorado(2000); });
efecto('confeti', function () { confeti(20, 0.3); });
efecto('lluviaMonedas', function () { lluviaMonedas(15); });
efecto('flotante', function () { flotante('+40', boton); });
efecto('destello', function () { destello(); });

/* contarHasta no crea nodos: escribe dentro de uno que ya existe */
var cel = new El('b');
cel.textContent = 'x';
contarHasta(cel, 0, 137, { ms: 400 });
vaciarRaf();
out.efectos.contarHastaEscribe = cel.textContent !== 'x' ? 1 : 0;
if (!out.efectos.contarHastaEscribe) out.fallos.push('contarHasta no escribio en el elemento');

/* la onda vive DENTRO del boton, no en la capa */
var ondasAntes = boton.hijos.length;
try { onda(boton, { clientX: 240, clientY: 118 }); } catch (e) { out.fallos.push('efecto onda: ' + e.message); }
out.efectos.onda = boton.hijos.length - ondasAntes;
if (out.efectos.onda !== 1) out.fallos.push('onda no se inserto en el boton');
if (!boton.classList.contains('con-onda')) out.fallos.push('onda no marco el boton con .con-onda');

for (var k in out.efectos) {
  if (k.indexOf('ui') === 0 || k === 'premioSigue') continue;
  if (out.efectos[k] === 0) out.fallos.push('efecto ' + k + ' no creo ningun nodo');
}

/* ------------ 3. nada se queda colgado ------------ */
vaciarTimers(); vaciarTimers();
out.efectos.vivosTrasLimpiar = capaFX.hijos.length;
if (capaFX.hijos.length !== 0) out.fallos.push('quedan ' + capaFX.hijos.length + ' nodos sin limpiar en #fxlayer');
if (boton.hijos.length !== 0) out.fallos.push('la onda no se limpio del boton');

out.cuenta = cuenta;
JSON.stringify(out);
"""

"""La interfaz no vuelve a sonar a metal.

`ruido()` manda ruido blanco por un bandpass estrecho, y un bandpass con Q alto
alrededor de 3 kHz es literalmente lo que suena al golpear una chapa. Era lo
que usaban `click`, `tick` y `roce`, y a los cien clicks cansaba.

La interfaz se hace ahora con `nota()` y `aire()` —madera y aire filtrado por
un lowpass—, y el casino se queda con `tono()`/`ruido()`, que tienen que raspar
porque una tragaperras suena así. Esta comprobación guarda la frontera: es muy
fácil arreglar un sonido "rápido" copiando una línea de `ruido()` y devolver
media interfaz al metal sin que nada se queje.
"""
INTERFAZ = ('click', 'botonGrande', 'tick', 'roce', 'alternar', 'desplegar',
            'navegar', 'marcar', 'desmarcar', 'bloqueado', 'deslizador',
            'paso', 'transicion', 'voltear', 'repartir')

def sonidos_de_interfaz_sin_metal():
    src = leer('js/audio.js')
    fuera = []
    for nombre in INTERFAZ:
        m = re.search(r"^export function " + nombre + r"\b[\s\S]*?\n}", src, re.M)
        if not m:
            fuera.append(f'{nombre}: no existe en audio.js')
            continue
        for prohibido in ('ruido(', 'tono('):
            if prohibido in m.group(0):
                fuera.append(f'{nombre} usa {prohibido[:-1]}() — la interfaz va con '
                             f'nota() y aire(), que es lo que la saco del metal')
    return fuera


metal = sonidos_de_interfaz_sin_metal()

partes = [ENTORNO, limpiar(leer('js/estado.js')), limpiar(leer('js/audio.js')),
          limpiar(leer('js/fx.js'))]
# el registro `sonidos` de audio.js ya los lleva todos
partes.append("""
var sonidos_todos = {};
for (var __k in sonidos) sonidos_todos[__k] = sonidos[__k];
""")

pr = subprocess.run(['osascript', '-l', 'JavaScript', '-e', '\n'.join(partes) + SONDA],
                    capture_output=True, text=True)
if pr.returncode != 0:
    print('ERROR ejecutando:'); print(pr.stderr.strip()); sys.exit(1)

d = json.loads(pr.stdout.strip())
d['fallos'].extend(metal)
print(f"sonidos probados: {len(d['sonidos'])}   nodos de audio creados: "
      f"{d['cuenta']['osc']} osciladores + {d['cuenta']['buf']} ruidos")
print(f"  interfaz sin ruido de banda estrecha: {len(INTERFAZ)} sonidos revisados"
      f"{'' if not metal else ' — ' + str(len(metal)) + ' FALLAN'}")
print('  arranques/paradas emparejados:',
      d['cuenta']['arranques'] == d['cuenta']['paradas'],
      f"({d['cuenta']['arranques']}/{d['cuenta']['paradas']})")
print('  efectos:', json.dumps(d['efectos'], ensure_ascii=False))
for f in d['fallos']:
    print('  FALLO', f)
if d['cuenta']['arranques'] != d['cuenta']['paradas']:
    d['fallos'].append('hay nodos de audio que arrancan y no paran (fuga)')
print('OK' if not d['fallos'] else f"{len(d['fallos'])} FALLOS")
sys.exit(0 if not d['fallos'] else 2)
