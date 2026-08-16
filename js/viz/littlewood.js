/* ============================================================
   viz/littlewood.js — Teorema 3.4(iv): el primer principio de Littlewood

   «Todo conjunto medible de medida finita es CASI una unión finita de
   intervalos.» La palabra que hace el trabajo es *casi*, y aquí se ve
   exactamente cuánto vale ese casi.

   La cadena es corta y toda ella está dibujada: se mete E en un abierto O que
   se le pega (apartado (i)), se parte O en cubos casi disjuntos ([[thm-1.4]]),
   y como la serie $\sum_j |Q_j| = m(O)$ converge, con N cubos ya se tiene casi
   todo. Lo que sobra, $E \triangle \bigcup_{j\le N} Q_j$, es la mancha roja.

   Detalle que merece la pena: el rojo NO se va a cero. Se queda en el collar
   $O \smallsetminus E$, y ese collar es el ε que eliges tú al elegir O. Eso es
   literalmente lo que dice el teorema — $\le \varepsilon$, no $= 0$.

   La diferencia simétrica se dibuja EXACTA, sin muestrear: un solo `path` con
   el contorno de E y un subcamino por cubo, y `fill-rule="evenodd"`. Como los
   cubos son casi disjuntos, la regla par-impar hace justo el XOR.
   ============================================================ */

import { escena, TINTA, texto, caja, linea, num } from './lienzo.js';

const W = 620, H = 366;
const LADO = 300, X0 = 160, Y0 = 14;

const px = v => X0 + v * LADO;
const py = v => Y0 + v * LADO;

const CX = 0.5, CY = 0.5;
/* Estos tres números están elegidos, no puestos a ojo. Con NIVEL = 6 el
   algoritmo produce 118 cubos y la diferencia simétrica baja MONÓTONA hasta el
   último: 100% → 59% → 30% → 13,2% → 12,3% de m(E).

   Subiendo a NIVEL = 7 pasa algo que confundiría: la mancha baja hasta un 7% y
   luego VUELVE A SUBIR. No es un error, es real — los cubos diminutos del final
   viven en el collar O∖E, o sea fuera de E, así que cada uno que se añade suma
   a ⋃Q∖E cuando E ya estaba cubierto. Cierto pero pésimo de contar, porque
   parece que la aproximación empeora. Con NIVEL = 6 la lista se acaba antes de
   llegar a eso. */
const COLLAR = 0.022;              // cuánto se hincha E para obtener el abierto O
const NIVEL = 6;                   // hasta cubos de lado 2⁻⁶
const TOPE = 400;                  // tope de seguridad; el algoritmo se queda en 118

/* Una estrella redondeada: tiene entrantes y salientes, así que ningún número
   finito de cubos grandes la va a seguir. */
function radio(th) {
  return 0.215 * (1 + 0.22 * Math.cos(5 * th + 0.4) + 0.10 * Math.sin(2 * th + 1.1));
}

function enE(x, y) {
  const dx = x - CX, dy = y - CY;
  return Math.hypot(dx, dy) < radio(Math.atan2(dy, dx));
}
function enO(x, y) {
  const dx = x - CX, dy = y - CY;
  return Math.hypot(dx, dy) < radio(Math.atan2(dy, dx)) + COLLAR;
}

function contorno(f) {
  let d = '';
  for (let i = 0; i <= 240; i++) {
    const th = (i / 240) * Math.PI * 2;
    const r = f(th);
    d += (i ? ' L ' : 'M ') +
      px(CX + r * Math.cos(th)).toFixed(1) + ' ' + py(CY + r * Math.sin(th)).toFixed(1);
  }
  return d + ' Z';
}

const BORDE_E = contorno(radio);
const BORDE_O = contorno(th => radio(th) + COLLAR);

/* ------------------------------------------------------------ los cubos

   El algoritmo del Teorema 1.4 sobre O, en anchura: así la lista sale ya
   ordenada de mayor a menor, que es el orden en que conviene ir cogiendo. */

function muestrea(x, y, l, f) {
  let dentro = 0, total = 0;
  for (let a = 0; a <= 5; a++) {
    for (let b = 0; b <= 5; b++) {
      total++;
      if (f(x + (a / 5) * l, y + (b / 5) * l)) dentro++;
    }
  }
  return dentro / total;
}

let CUBOS = null;

function cubos() {
  if (CUBOS) return CUBOS;
  const lista = [];
  const cola = [[0, 0, 1, 0]];
  for (let i = 0; i < cola.length; i++) {
    const [x, y, l, k] = cola[i];
    const p = muestrea(x, y, l, enO);
    if (p === 1) { lista.push({ x, y, l, dentroE: muestrea(x, y, l, enE) * l * l }); continue; }
    if (p === 0) continue;
    if (k >= NIVEL) continue;
    const m = l / 2;
    cola.push([x, y, m, k + 1], [x + m, y, m, k + 1], [x, y + m, m, k + 1], [x + m, y + m, m, k + 1]);
  }
  CUBOS = lista.slice(0, TOPE);
  return CUBOS;
}

/** m(E), por muestreo fino. Se calcula una vez. */
let AREA_E = null;
function areaE() {
  if (AREA_E !== null) return AREA_E;
  let s = 0;
  const N = 4000;
  for (let i = 0; i < N; i++) s += Math.pow(radio((i / N) * Math.PI * 2), 2);
  AREA_E = 0.5 * s * (2 * Math.PI / N);
  return AREA_E;
}

/** m(E △ ⋃_{j≤n} Qⱼ), sin dibujar nada: los cubos son casi disjuntos. */
function simetrica(n) {
  const cs = cubos();
  let vol = 0, comun = 0;
  for (let j = 0; j < n && j < cs.length; j++) { vol += cs[j].l * cs[j].l; comun += cs[j].dentroE; }
  return (vol - comun) + (areaE() - comun);
}

const vis = (n, j) => Math.max(0, Math.min(1, n - j));

/* ------------------------------------------------------------ la barra */

const BX = 60, BW = 500, BY = 336, BH = 16;

function barra(sim) {
  const largo = Math.min(1, sim / areaE()) * BW;
  return `
    ${caja(BX, BY, BW, BH, { relleno: 'rgba(255,255,255,.04)', color: TINTA.guia, r: 3 })}
    ${caja(BX, BY, largo, BH, { relleno: 'rgba(255,77,109,.5)', color: TINTA.falla, r: 3 })}
    ${texto(BX - 6, BY + BH - 4, 'm(E △ ⋃Q)', { anclaje: 'end' })}
    ${texto(BX + BW + 6, BY + BH - 4, 'm(E)', { color: TINTA.tenue })}`;
}

/* ------------------------------------------------------------ dibujo */

function dibujar(e) {
  const cs = cubos();
  const n = e.n;

  let rects = '', xor = '';
  for (let j = 0; j < cs.length; j++) {
    const op = vis(n, j);
    if (op <= 0.01) continue;
    const q = cs[j];
    const x = px(q.x), y = py(q.y), l = q.l * LADO;
    rects += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${l.toFixed(1)}"` +
      ` height="${l.toFixed(1)}" fill="rgba(76,201,240,.20)" stroke="${TINTA.cubo}"` +
      ` stroke-width="0.6" opacity="${op.toFixed(2)}"/>`;
    // El XOR no admite medias tintas: un cubo entra o no entra.
    if (op > 0.5) {
      xor += ` M ${x.toFixed(1)} ${y.toFixed(1)} L ${(x + l).toFixed(1)} ${y.toFixed(1)}` +
        ` L ${(x + l).toFixed(1)} ${(y + l).toFixed(1)} L ${x.toFixed(1)} ${(y + l).toFixed(1)} Z`;
    }
  }

  const mancha = e.dif <= 0.01 ? '' :
    `<path d="${BORDE_E}${xor}" fill-rule="evenodd" fill="rgba(255,77,109,.55)"
           opacity="${e.dif.toFixed(2)}"/>`;

  return `
    ${caja(X0, Y0, LADO, LADO, { color: TINTA.guia, guion: '3 4' })}
    <path d="${BORDE_O}" fill="rgba(242,193,78,.07)" stroke="${TINTA.foco}"
          stroke-width="1.4" stroke-dasharray="5 4" opacity="${e.abierto.toFixed(2)}"/>
    ${rects}
    ${mancha}
    <path d="${BORDE_E}" fill="none" stroke="${TINTA.conjunto}" stroke-width="2.2"/>
    ${texto(px(CX), py(CY) + 5, 'E', { color: TINTA.conjunto, anclaje: 'middle', tam: 16, peso: 700 })}
    ${texto(px(CX) + 78, py(0.06), 'O', { color: TINTA.foco, tam: 14, peso: 700, op: e.abierto })}
    ${barra(simetrica(Math.round(n)))}`;
}

function datos(e) {
  const n = Math.min(cubos().length, Math.max(0, Math.round(e.n)));
  const sim = simetrica(n);
  return [
    { et: 'cubos N', val: String(n) },
    { et: 'm(E)', val: num(areaE(), 4) },
    { et: 'm(E △ ⋃Q)', val: n ? num(sim, 4) : num(areaE(), 4) },
    { et: 'sobre m(E)', val: (100 * sim / areaE()).toFixed(1).replace('.', ',') + ' %' }
  ];
}

/* ------------------------------------------------------------ el guion */

export function littlewood(host) {
  const N = cubos().length;        // los que salgan, no un número escrito a mano
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    pasos: [
      { txt: 'Un conjunto medible $E$ de medida finita, con el borde tan retorcido como quieras. Nadie va a dibujarlo con rectángulos… ¿o sí?',
        estado: { n: 0, abierto: 0, dif: 0 }, v: 0 },

      { txt: 'Primer paso, que es la definición misma de medible: métetelo en un **abierto** $O \\supset E$ que se le pegue, con $m(O \\smallsetminus E) \\le \\varepsilon/2$. Ese collar dorado **es** ε.',
        estado: { n: 0, abierto: 1, dif: 0 }, v: 0 },

      { txt: 'Segundo paso: el [[thm-1.4|Teorema 1.4]] parte $O$ en cubos casi disjuntos, y la [[obs-5|Observación 5]] dice que $\\sum_j |Q_j| = m(O) < \\infty$. **Una serie convergente**: por eso se va a poder cortar por algún sitio.',
        estado: { n: 4, abierto: 1, dif: 1 }, v: 1 },

      { txt: 'Con cuatro cubos falla casi todo $E$ — el 59% en rojo. Pero los cubos vienen ordenados de mayor a menor, así que los siguientes rinden mucho.',
        estado: { n: 4, abierto: 1, dif: 1 }, v: 1 },

      { txt: 'Dieciséis: el 30%. El rojo se retira del interior y se recoge hacia el borde, que es donde está lo difícil.',
        estado: { n: 16, abierto: 1, dif: 1 }, v: 2 },

      { txt: 'Cincuenta: el 13%. Y a partir de aquí ya casi no baja — la **cola de la serie no pesa**, que es justo la razón de que un $N$ finito baste.',
        estado: { n: 50, abierto: 1, dif: 1 }, v: 3 },

      { txt: `Los ${N} cubos enteros. Lo que queda de rojo no se puede quitar con más cubos: vive en el collar $O \\smallsetminus E$, porque los cubos rellenan $O$ y no $E$.`,
        estado: { n: N, abierto: 1, dif: 1 }, v: 4 },

      { txt: 'Y eso es exactamente lo que dice el teorema: $m(E \\,\\triangle\\, \\bigcup_{j\\le N} Q_j) \\le \\varepsilon$, **no $= 0$**. Para bajar más hay que apretar $O$ contra $E$ — o sea, elegir un ε menor **antes** de empezar.',
        estado: { n: N, abierto: 1, dif: 1 }, v: 4 }
    ],
    explorar: {
      min: 0, max: 4, valor: 4, etiqueta: 'cuántos cubos',
      estado: v => ({ n: [0, 4, 16, 50, N][v], abierto: 1, dif: 1 })
    }
  });
}
