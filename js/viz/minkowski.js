/* ============================================================
   viz/minkowski.js — la suma de conjuntos y Brunn–Minkowski

   $A + B = \{a + b\}$ se entiende de golpe en cuanto se ve: **pon una copia
   de $B$ en cada punto de $A$**. Por eso si $B$ es una bola de radio r,
   $A+B$ es el r-entorno de $A$, y por eso Brunn–Minkowski está tan cerca de
   la desigualdad isoperimétrica.

   Y luego el teorema: $m(A+B)^{1/d} \ge m(A)^{1/d} + m(B)^{1/d}$, con
   igualdad si y solo si $A$ y $B$ son **homotéticos**. Las dos barras de la
   derecha son la desigualdad: una sola barra contra dos apiladas.

   Los dos conjuntos son pentágonos regulares CONVEXOS, y eso no es pereza:
   para convexos $A+B$ es exactamente la envolvente convexa de las sumas de
   vértices, así que el dibujo y los números son exactos, no muestreados. El
   caso de igualdad se consigue girando $B$ hasta alinearlo con $A$ — mismo
   tamaño, misma forma, homotético — y ahí las dos barras se igualan solas.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 350;
const OX = 40, OY = 316, ESC = 88;

const px = x => OX + x * ESC;
const py = y => OY - y * ESC;

const CA = [1.35, 1.75], RA = 0.8, GA = 0.35;
const CB = [0.55, 0.42], RB = 0.38, GB = 1.25;
const LADOS = 5;
const RAZON = RB / RA;                 // el factor de la homotecia del caso de igualdad

function poligono(c, r, giro) {
  const p = [];
  for (let i = 0; i < LADOS; i++) {
    const t = giro + (i / LADOS) * Math.PI * 2;
    p.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]);
  }
  return p;
}

const A = poligono(CA, RA, GA);
const B0 = poligono(CB, RB, GB);
/* B homotético a A: la misma forma de A, encogida y puesta donde está B. */
const B1 = A.map(([x, y]) => [CB[0] + RAZON * (x - CA[0]), CB[1] + RAZON * (y - CA[1])]);

function area(p) {
  let s = 0;
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

/** Envolvente convexa (cadena monótona de Andrew). */
function envolvente(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const giro = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const baja = [], alta = [];
  for (const q of p) {
    while (baja.length >= 2 && giro(baja[baja.length - 2], baja[baja.length - 1], q) <= 0) baja.pop();
    baja.push(q);
  }
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (alta.length >= 2 && giro(alta[alta.length - 2], alta[alta.length - 1], q) <= 0) alta.pop();
    alta.push(q);
  }
  baja.pop(); alta.pop();
  return baja.concat(alta);
}

/** A + B para convexos: envolvente de las sumas de vértices. Exacto. */
function suma(a, b) {
  const pts = [];
  for (const p of a) for (const q of b) pts.push([p[0] + q[0], p[1] + q[1]]);
  return envolvente(pts);
}

/** N puntos repartidos por el borde de A, para pasear la copia de B. */
function borde(p, n) {
  const fuera = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * p.length;
    const k = Math.floor(t), u = t - k;
    const [x1, y1] = p[k], [x2, y2] = p[(k + 1) % p.length];
    fuera.push([x1 + (x2 - x1) * u, y1 + (y2 - y1) * u]);
  }
  return fuera;
}

const PASEO = 16;
const CAMINO = borde(A, PASEO);

const camino = p =>
  p.map(([x, y], i) => (i ? 'L ' : 'M ') + px(x).toFixed(1) + ' ' + py(y).toFixed(1)).join(' ') + ' Z';

/* ------------------------------------------------------------ las barras */

const BX1 = 402, BX2 = 486, BW = 62, BASE = 300, BESC = 78;

function barras(mA, mB, mS, op) {
  if (op <= 0.01) return '';
  const rS = Math.sqrt(mS), rA = Math.sqrt(mA), rB = Math.sqrt(mB);
  const h = v => v * BESC;
  const iguala = Math.abs(rS - (rA + rB)) < 0.005;
  return `
    ${caja(BX1, BASE - h(rS), BW, h(rS), { relleno: 'rgba(242,193,78,.34)', color: TINTA.foco, ancho: 1.5, op })}
    ${caja(BX2, BASE - h(rA), BW, h(rA), { relleno: 'rgba(62,224,165,.30)', color: TINTA.conjunto, ancho: 1.4, op })}
    ${caja(BX2, BASE - h(rA) - h(rB), BW, h(rB), { relleno: 'rgba(76,201,240,.30)', color: TINTA.cubo, ancho: 1.4, op })}
    ${linea(BX1 - 8, BASE - h(rS), BX2 + BW + 8, BASE - h(rS), { color: TINTA.foco, ancho: 1, guion: '4 3', op })}
    ${texto(BX1 + BW / 2, BASE + 15, '√m(A+B)', { color: TINTA.foco, anclaje: 'middle', op })}
    ${texto(BX2 + BW / 2, BASE + 15, '√m(A) + √m(B)', { color: TINTA.tenue, anclaje: 'middle', op })}
    ${texto(BX1 + BW / 2, BASE - h(rS) - 8, num(rS, 3), { color: TINTA.foco, anclaje: 'middle', peso: 700, op })}
    ${texto(BX2 + BW / 2, BASE - h(rA) - h(rB) - 8, num(rA + rB, 3), { color: TINTA.tenue, anclaje: 'middle', peso: 700, op })}
    ${texto((BX1 + BX2 + BW) / 2, BASE - h(rS) - 30, iguala ? '=' : '≥',
      { color: iguala ? TINTA.conjunto : TINTA.foco, anclaje: 'middle', tam: 26, peso: 700, op })}`;
}

/* ------------------------------------------------------------ dibujo */

function conB(e) {
  return B0.map(([x, y], i) => [x + (B1[i][0] - x) * e.hom, y + (B1[i][1] - y) * e.hom]);
}

function dibujar(e) {
  const B = conB(e);
  const S = suma(A, B);

  let copias = '';
  for (let i = 0; i < PASEO; i++) {
    const op = Math.max(0, Math.min(1, e.traza * PASEO - i));
    if (op <= 0.01) continue;
    const [ax, ay] = CAMINO[i];
    const q = B.map(([x, y]) => [x + ax - CB[0], y + ay - CB[1]]);
    copias += `<path d="${camino(q)}" fill="rgba(76,201,240,.12)" stroke="${TINTA.cubo}"
                stroke-width="0.9" opacity="${(op * 0.75).toFixed(2)}"/>`;
  }

  return `
    <path d="${camino(S)}" fill="rgba(242,193,78,.16)" stroke="${TINTA.foco}"
          stroke-width="2.2" opacity="${e.suma.toFixed(2)}"/>
    ${texto(px(1.9), py(3.2), 'A + B', { color: TINTA.foco, anclaje: 'middle', tam: 15, peso: 700, op: e.suma })}
    ${copias}
    <path d="${camino(A)}" fill="rgba(62,224,165,.22)" stroke="${TINTA.conjunto}" stroke-width="2.4"/>
    <path d="${camino(B)}" fill="rgba(76,201,240,.28)" stroke="${TINTA.cubo}" stroke-width="2.2"/>
    ${texto(px(CA[0]), py(CA[1]) + 5, 'A', { color: TINTA.conjunto, anclaje: 'middle', tam: 16, peso: 700 })}
    ${texto(px(CB[0]), py(CB[1]) + 5, 'B', { color: TINTA.cubo, anclaje: 'middle', tam: 15, peso: 700 })}
    ${barras(area(A), area(B), area(S), e.barras)}`;
}

function datos(e) {
  const B = conB(e);
  const mA = area(A), mB = area(B), mS = area(suma(A, B));
  const izq = Math.sqrt(mS), der = Math.sqrt(mA) + Math.sqrt(mB);
  return [
    { et: 'm(A)', val: num(mA, 3) },
    { et: 'm(B)', val: num(mB, 3) },
    { et: 'm(A+B)', val: num(mS, 3) },
    { et: '√m(A+B) − (√m(A)+√m(B))', val: num(izq - der, 4) }
  ];
}

/* ------------------------------------------------------------ el guion */

export function minkowski(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    ms: 950,
    pasos: [
      { txt: 'Dos conjuntos, $A$ y $B$. La **suma de Minkowski** es $A + B = \\{a + b : a\\in A,\\ b\\in B\\}$, y suena más abstracto de lo que es.',
        estado: { traza: 0, suma: 0, barras: 0, hom: 0 }, v: 0 },

      { txt: 'Basta con leerlo así: **pon una copia de $B$ en cada punto de $A$**. Aquí la copia va paseando por el borde.',
        estado: { traza: 1, suma: 0, barras: 0, hom: 0 }, v: 0 },

      { txt: 'La unión de todas esas copias es $A+B$: «$A$ engordado por $B$». Si $B$ fuese una bola de radio $r$, esto sería exactamente el $r$-entorno de $A$ — de ahí que el teorema esté tan cerca de la isoperimétrica.',
        estado: { traza: 1, suma: 1, barras: 0, hom: 0 }, v: 0 },

      { txt: 'Y ahora [[thm-5.1|Brunn–Minkowski]]: $m(A+B)^{1/2} \\ge m(A)^{1/2} + m(B)^{1/2}$ en el plano. La barra dorada contra las dos apiladas.',
        estado: { traza: 0.35, suma: 1, barras: 1, hom: 0 }, v: 0 },

      { txt: 'Se pasa, y por bastante. La desigualdad es **estricta** porque $A$ y $B$ tienen la misma forma pero están **girados** uno respecto del otro.',
        estado: { traza: 0.35, suma: 1, barras: 1, hom: 0 }, v: 0 },

      { txt: 'Gira $B$ hasta alinearlo con $A$. Ahora $B = \\lambda A + h$: mismo tamaño que antes, misma área, pero **homotético** a $A$.',
        estado: { traza: 0.35, suma: 1, barras: 1, hom: 1 }, v: 4 },

      { txt: 'Y las barras se igualan solas. Ese es el caso de igualdad: $A$ y $B$ homotéticos, ni uno más. Mira el panel — la diferencia es cero exacta.',
        estado: { traza: 1, suma: 1, barras: 1, hom: 1 }, v: 4 },

      { txt: 'El exponente $1/d$ sale de que $m(\\delta E) = \\delta^d m(E)$: eso hace a $m^{1/d}$ homogénea de grado 1, o sea **una longitud**. Brunn–Minkowski dice que esa longitud es superaditiva, igual que una norma.',
        estado: { traza: 0, suma: 1, barras: 1, hom: 1 }, v: 4 }
    ],
    explorar: {
      min: 0, max: 4, valor: 4, etiqueta: 'girar B hacia la homotecia',
      estado: v => ({ traza: 0.35, suma: 1, barras: 1, hom: v / 4 })
    }
  });
}
