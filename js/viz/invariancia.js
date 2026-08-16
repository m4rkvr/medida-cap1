/* ============================================================
   viz/invariancia.js — traslación, dilatación y reflexión

   Las tres invariancias de §3 salen todas del mismo sitio y por eso van
   juntas: estas transformaciones **llevan cubos en cubos**, así que llevan
   recubrimientos en recubrimientos y la definición de $m_*$ no se entera. Lo
   único que cambia es cuánto mide el cubo de llegada:

     traslación  $E+h$    → el cubo conserva el lado      → $m(E+h) = m(E)$
     dilatación  $\delta E$ → el lado pasa de ℓ a δℓ       → $m(\delta E) = \delta^d m(E)$
     reflexión   $-E$      → el lado no cambia            → $m(-E) = m(E)$

   Por eso además del polígono se dibuja **un cubo unidad** que sufre la misma
   transformación: es el que enseña de dónde sale el exponente $d$.

   La reflexión se anima pasando el factor de $+1$ a $-1$, que es recorrer la
   familia $tE$: la figura se encoge hasta el origen y vuelve a salir del otro
   lado. Es literalmente lo que hace $-E$, y verlo pasar por cero explica por
   qué el área va con el cuadrado del factor.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 342;
const ESC = 96, OX = 310, OY = 168;

const px = x => OX + x * ESC;
const py = y => OY - y * ESC;

const BASE = [
  [0.60, -0.55], [1.60, -0.75], [2.25, -0.05],
  [2.00, 0.70], [1.15, 0.90], [0.50, 0.35]
];
const CUBO = [[0, 0], [1, 0], [1, 1], [0, 1]];

/** q = t · (esc · p + h). Identidad con esc = 1, h = 0, t = 1. */
function mover(pts, e) {
  return pts.map(([x, y]) => [
    e.t * (e.esc * x + e.tx),
    e.t * (e.esc * y + e.ty)
  ]);
}

function area(pts) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

const AREA = area(BASE);

const camino = pts =>
  pts.map(([x, y], i) => (i ? 'L ' : 'M ') + px(x).toFixed(1) + ' ' + py(y).toFixed(1)).join(' ') + ' Z';

/* ------------------------------------------------------------ dibujo */

function dibujar(e) {
  const rejilla =
    [-3, -2, -1, 0, 1, 2, 3].map(v =>
      linea(px(v), py(1.75), px(v), py(-1.8), { color: TINTA.guia, ancho: v === 0 ? 1.6 : 0.7 })).join('') +
    [-1, 0, 1].map(v =>
      linea(px(-3.2), py(v), px(3.2), py(v), { color: TINTA.guia, ancho: v === 0 ? 1.6 : 0.7 })).join('');

  const imagen = mover(BASE, e);
  const cuboImg = mover(CUBO, e);
  const lado = Math.abs(e.esc * e.t);

  return `
    ${rejilla}
    ${texto(px(0) - 6, py(0) + 16, '0', { anclaje: 'end' })}

    <path d="${camino(BASE)}" fill="none" stroke="${TINTA.tenue}"
          stroke-width="1.4" stroke-dasharray="4 4" opacity="${e.fantasma.toFixed(2)}"/>
    <path d="${camino(CUBO)}" fill="none" stroke="${TINTA.tenue}"
          stroke-width="1" stroke-dasharray="3 3" opacity="${(e.fantasma * 0.7).toFixed(2)}"/>

    <path d="${camino(cuboImg)}" fill="rgba(242,193,78,.22)" stroke="${TINTA.foco}" stroke-width="1.8"/>
    <path d="${camino(imagen)}" fill="rgba(62,224,165,.20)" stroke="${TINTA.conjunto}" stroke-width="2.4"/>

    ${texto(px(0.5 * e.t * e.esc + e.t * e.tx), py(0.5 * e.t * e.esc + e.t * e.ty) + 5,
      lado < 0.35 ? '' : 'cubo', { color: TINTA.foco, anclaje: 'middle', tam: 12, peso: 700 })}
    ${texto(px(-3.05), py(1.62), 'trazo discontinuo: E de partida', { color: TINTA.tenue, op: e.fantasma })}
    ${texto(px(-3.05), py(-1.62), `lado del cubo: ${num(lado, 3)}`, { color: TINTA.foco })}`;
}

function datos(e) {
  const razon = Math.pow(Math.abs(e.esc * e.t), 2);
  const d = Math.abs(e.esc * e.t);
  return [
    { et: 'm(E)', val: num(AREA, 3) },
    { et: 'm(imagen)', val: num(AREA * razon, 3) },
    { et: 'razón', val: num(razon, 3) },
    { et: 'δ¹ · δ² · δ³', val: `${num(d, 2)} · ${num(d * d, 2)} · ${num(d * d * d, 2)}` }
  ];
}

/* ------------------------------------------------------------ el guion */

const ID = { esc: 1, tx: 0, ty: 0, t: 1, fantasma: 0 };

export function invariancia(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    ms: 900,
    pasos: [
      { txt: 'Una figura $E$ y, al lado, **un cubo unidad**. El cubo es el testigo: la medida de Lebesgue solo sabe medir cubos, así que lo que le pase a él es lo que le pasa a todo.',
        estado: ID, v: 3 },

      { txt: '**Traslación.** $E + h$. El cubo se mueve pero conserva el lado, luego todo recubrimiento de $E$ se traslada a un recubrimiento de $E+h$ que cuesta lo mismo: $m(E+h) = m(E)$.',
        estado: { esc: 1, tx: -2.35, ty: 0.42, t: 1, fantasma: 1 }, v: 3 },

      { txt: '**Dilatación.** $\\delta E$ con $\\delta = 1{,}55$. Ahora el cubo unidad pasa a tener lado $\\delta$, así que su volumen se multiplica por $\\delta^2$ — y con él, la factura entera.',
        estado: { esc: 1.55, tx: 0, ty: 0, t: 1, fantasma: 1 }, v: 5 },

      { txt: 'Con $\\delta < 1$ pasa lo mismo al revés. Mira el panel: la razón es siempre **el cuadrado** del lado, nunca el lado.',
        estado: { esc: 0.62, tx: 0, ty: 0, t: 1, fantasma: 1 }, v: 2 },

      { txt: '**Reflexión.** $-E$. La animación recorre la familia $tE$ de $t=1$ a $t=-1$: la figura se encoge hasta el origen y sale por el otro lado. El lado del cubo es $|t|$, así que al final vale 1 otra vez.',
        estado: { esc: 1, tx: 0, ty: 0, t: -1, fantasma: 1 }, v: 3 },

      { txt: 'En $\\mathbb{R}^d$ el cubo tiene $d$ lados y el factor es $\\delta^d$. De ahí que $m^{1/d}$ sea **homogénea de grado 1** — se comporta como una longitud — que es la razón del exponente en [[thm-5.1|Brunn–Minkowski]].',
        estado: { esc: 1, tx: 0, ty: 0, t: 1, fantasma: 0 }, v: 3 }
    ],
    explorar: {
      min: 1, max: 6, valor: 3, etiqueta: 'δ · en tercios',
      estado: v => ({ esc: v / 3, tx: 0, ty: 0, t: 1, fantasma: 1 })
    }
  });
}
