/* ============================================================
   viz/epsilon.js — el truco del ε2⁻ʲ

   El mismo movimiento aparece en la Observación 2, en la 3, en la Propiedad 3,
   en el Teorema 3.2, en Egorov y en Lusin: cuando hay que repartir un
   presupuesto ε entre infinitas cosas, se le da $\varepsilon 2^{-j}$ a la
   j-ésima y la suma sigue siendo ε. Aprenderlo una vez es aprender media
   docena de demostraciones.

   Aquí se ve aplicado a su caso más famoso: $\mathbb{Q}\cap[0,1]$, que es
   denso —su recubrimiento toca todo el segmento— y mide cero.

   La barra de arriba y los intervalos de abajo están DIBUJADOS A LA MISMA
   ESCALA a propósito: el trozo j-ésimo de la barra mide exactamente lo que el
   intervalo que se lleva. Por eso se ve que todos juntos caben en ε.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 262;
const OX = 160, ESC = 300;          // x = 0 en OX; una unidad = ESC píxeles

const px = v => OX + v * ESC;

const BY = 52, BH = 22;             // la barra del presupuesto
const IY = 182, IH = 26;            // los intervalos
const EJE = 216;

const N = 24;                       // cuántos racionales se enumeran

/* ------------------------------------------------------------ los racionales

   Enumeración de Farey: por denominador creciente, y dentro de cada uno los
   numeradores primos con él. Es una enumeración de verdad de ℚ∩[0,1], no una
   lista escogida a mano, y además queda bien repartida en el segmento.      */

function mcd(a, b) { return b ? mcd(b, a % b) : a; }

const RACIONALES = (() => {
  const fuera = [];
  for (let q = 1; fuera.length < N; q++) {
    for (let p = 0; p <= q && fuera.length < N; p++) {
      if (mcd(p, q) === 1) fuera.push({ v: p / q, txt: q === 1 ? String(p) : `${p}/${q}` });
    }
  }
  return fuera;
})();

/** El intervalo j-ésimo (j = 1, 2, …): centrado en q_j y de longitud ε2⁻ʲ. */
function intervalo(j, eps) {
  const largo = eps * Math.pow(2, -j);
  const c = RACIONALES[j - 1].v;
  return [c - largo / 2, c + largo / 2];
}

const vis = (n, j) => Math.max(0, Math.min(1, n - j + 1));

/* ------------------------------------------------------------ dibujo */

function dibujar(e) {
  const { eps, parte, puntos, n } = e;

  /* --- la barra del presupuesto, entera y luego partida --- */
  const entera = caja(px(0), BY, eps * ESC, BH, {
    relleno: 'rgba(242,193,78,.30)', color: TINTA.foco, ancho: 1.5, r: 3,
    op: Math.max(0, 1 - parte)
  });

  let trozos = '', enlaces = '';
  for (let j = 1; j <= N; j++) {
    const op = vis(parte, j);
    if (op <= 0.01) continue;
    const x = px(eps * (1 - Math.pow(2, -(j - 1))));
    const w = eps * Math.pow(2, -j) * ESC;
    trozos += caja(x, BY, Math.max(0.4, w), BH, {
      relleno: 'rgba(242,193,78,.36)', color: TINTA.foco, ancho: 0.8, op
    });
    // Solo los cuatro primeros llevan hilo hasta su racional: con los 24 esto
    // sería una maraña que taparía justo lo que hay que mirar.
    if (j <= 4) {
      const opH = Math.min(op, vis(n, j));
      if (opH > 0.01) {
        const x1 = x + w / 2, x2 = px(RACIONALES[j - 1].v);
        enlaces += `<path d="M ${x1.toFixed(1)} ${BY + BH} C ${x1.toFixed(1)} ${BY + BH + 60},` +
          ` ${x2.toFixed(1)} ${IY - 60}, ${x2.toFixed(1)} ${IY}" fill="none"` +
          ` stroke="${TINTA.foco}" stroke-width="1" opacity="${(opH * 0.4).toFixed(2)}"/>`;
      }
    }
  }

  /* --- los intervalos sobre el eje --- */
  let ivs = '', bolas = '', etqs = '';
  for (let j = 1; j <= N; j++) {
    const q = RACIONALES[j - 1];
    const opP = Math.min(puntos, 1);
    if (opP > 0.01) {
      bolas += `<circle cx="${px(q.v).toFixed(1)}" cy="${EJE}" r="2.6"` +
        ` fill="${TINTA.conjunto}" opacity="${opP.toFixed(2)}"/>`;
      if (j <= 6) etqs += texto(px(q.v), EJE + 17, q.txt,
        { color: TINTA.conjunto, anclaje: 'middle', op: opP });
    }
    const op = vis(n, j);
    if (op <= 0.01) continue;
    const [a, b] = intervalo(j, eps);
    ivs += caja(px(a), IY, Math.max(0.5, (b - a) * ESC), IH, {
      relleno: 'rgba(76,201,240,.34)', color: TINTA.cubo, ancho: 0.8, op
    });
  }

  return `
    ${texto(px(0), BY - 9, 'presupuesto ε', { color: TINTA.foco })}
    ${entera}${trozos}${enlaces}

    ${caja(px(0), IY - 6, ESC, IH + 12, {
      relleno: 'rgba(62,224,165,.05)', color: TINTA.conjunto, ancho: 1, guion: '4 3',
      op: Math.min(1, puntos)
    })}
    ${texto(px(0.5), IY - 12, '[0, 1]', { color: TINTA.conjunto, anclaje: 'middle', op: Math.min(1, puntos) })}

    ${ivs}${bolas}
    ${linea(px(-0.28), EJE, px(1.28), EJE, { color: TINTA.linea, ancho: 1.5 })}
    ${[0, 1].map(v => linea(px(v), EJE - 5, px(v), EJE + 5, { color: TINTA.linea, ancho: 1.5 })).join('')}
    ${etqs}`;
}

/* La "cola" es lo que suman TODOS los intervalos que faltan, que son infinitos.
   Es el número que hace ver que la lista no se acaba nunca y aun así no cuesta
   nada seguir: con 24 intervalos puestos, lo que queda por poner pesa 3·10⁻⁸. */
function datos(e) {
  const cuantos = Math.max(0, Math.round(e.n));
  const suma = e.eps * (1 - Math.pow(2, -cuantos));
  const cola = e.eps * Math.pow(2, -cuantos);
  return [
    { et: 'ε', val: num(e.eps, 3) },
    { et: 'intervalos puestos', val: String(cuantos) },
    { et: 'suman', val: cuantos ? num(suma, 5) : '—' },
    { et: 'cola ∑ⱼ>ₙ', val: cuantos ? cola.toExponential(1).replace('.', ',') : num(e.eps, 3) }
  ];
}

/* ------------------------------------------------------------ el guion */

const E0 = 0.5;

export function epsilon(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    pasos: [
      { txt: 'Elige un presupuesto $\\varepsilon > 0$, tan pequeño como quieras. Esta barra dorada **es** ese ε, dibujado a la misma escala que el segmento de abajo.',
        estado: { eps: E0, parte: 0, puntos: 0, n: 0 } },

      { txt: 'Pártelo por la mitad, y la mitad por la mitad, y así sin parar: $\\varepsilon/2 + \\varepsilon/4 + \\varepsilon/8 + \\cdots = \\varepsilon$. **Infinitos trozos que siguen sumando lo mismo.** Ese es todo el truco.',
        estado: { eps: E0, parte: N, puntos: 0, n: 0 } },

      { txt: 'Ahora numera los racionales de $[0,1]$: $q_1, q_2, q_3, \\dots$ Hay infinitos, pero son **numerables**, y eso es justo lo que hace falta para repartir.',
        estado: { eps: E0, parte: N, puntos: 1, n: 0 } },

      { txt: 'A $q_j$ le toca su trozo: un intervalo de longitud $\\varepsilon 2^{-j}$ centrado en él. Los primeros son anchos, los siguientes se hacen invisibles enseguida.',
        estado: { eps: E0, parte: N, puntos: 1, n: N } },

      { txt: 'Aquí se ven 24, pero la lista **no se acaba**: cada uno de los infinitos racionales tiene el suyo. Mira la cola en el panel — todo lo que falta por dibujar suma $3\\cdot 10^{-8}$. La lista es infinita y aun así el total nunca pasa de ε.',
        estado: { eps: E0, parte: N, puntos: 1, n: N } },

      { txt: 'Y ε era cualquiera. Si lo encoges, todo encoge con él: $m_*(\\mathbb{Q}\\cap[0,1]) \\le \\varepsilon$ para **todo** ε, luego vale cero. Un conjunto denso en $[0,1]$ y de medida nula.',
        estado: { eps: 0.08, parte: N, puntos: 1, n: N } }
    ],
    explorar: {
      min: 1, max: N, valor: N, etiqueta: 'racionales tapados',
      estado: v => ({ eps: E0, parte: N, puntos: 1, n: v })
    }
  });
}
