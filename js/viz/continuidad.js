/* ============================================================
   viz/continuidad.js — Corolario 3.3, y por qué (ii) pide medida finita

   (i) Creciente: $E_k \nearrow E \Rightarrow m(E_k) \to m(E)$, sin condiciones.
       El truco es convertir la sucesión creciente en una unión DISJUNTA con
       los anillos $G_k = E_k \smallsetminus E_{k-1}$; entonces $m(E_N)$ no es
       más que una suma parcial de la serie que da $m(E)$, y «el límite existe»
       se convierte en «la serie converge». Aquí los $G_k$ son los trozos de
       colores, que embaldosan $[0,1)$ sin solaparse.

   (ii) Decreciente: hace falta que ALGÚN $E_k$ tenga medida finita, y el
       contraejemplo cabe en una línea: $E_k = (k,\infty)$. Cada uno mide
       infinito, encajan uno dentro de otro, y su intersección es vacía. El
       límite de las medidas es ∞ y la medida del límite es 0.

   Las dos historias comparten eje: la ventana pasa de $[0,1]$ a $[0,9]$ y los
   trozos de la primera se encogen y se apagan mientras entra la segunda.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 214;
const X0 = 54, PW = 512;
const BY = 52, BH = 44;          // los trozos de la parte (i)
const EJE = 126;

const NG = 12;                   // anillos G_k dibujados
const NE = 6;                    // conjuntos encajados de la parte (ii)

const COLOR = [TINTA.cubo, TINTA.conjunto, TINTA.foco, TINTA.aprox];

/* G_k = [1 − 1/k, 1 − 1/(k+1)]: longitudes 1/2, 1/6, 1/12, … que suman 1. */
const g0 = k => 1 - 1 / k;
const vis = (k, j) => Math.max(0, Math.min(1, k - j + 1));

function dibujar(e) {
  const { xmax, k, modo } = e;
  const px = v => X0 + (v / xmax) * PW;
  const opI = Math.max(0, 1 - modo * 1.6);
  const opD = Math.max(0, modo * 1.6 - 0.6);

  /* ---- (i) los anillos G_j embaldosando [0,1) ---- */
  let anillos = '', etqG = '';
  if (opI > 0.01) {
    for (let j = 1; j <= NG; j++) {
      const op = vis(k, j) * opI;
      if (op <= 0.01) continue;
      const a = g0(j), b = g0(j + 1);
      anillos += caja(px(a), BY, Math.max(0.6, (b - a) * PW / xmax), BH, {
        relleno: COLOR[(j - 1) % 4], color: 'rgba(0,0,0,.4)', ancho: 1, op: op * 0.55
      });
      if (j <= 3) etqG += texto(px((a + b) / 2), BY + BH / 2 + 5, 'G' + '₁₂₃'[j - 1],
        { color: '#0b1a14', anclaje: 'middle', tam: 13, peso: 700, op });
    }
  }

  /* ---- (ii) los encajados (j, ∞) ---- */
  let encajados = '';
  if (opD > 0.01) {
    for (let j = 1; j <= NE; j++) {
      const op = vis(k, j) * opD;
      if (op <= 0.01) continue;
      const y = BY + (j - 1) * 7;
      const alto = BH - (j - 1) * 7;
      if (alto < 6) continue;
      encajados += caja(px(j), y, X0 + PW - px(j), alto, {
        relleno: 'rgba(255,77,109,.18)', color: TINTA.falla, ancho: 1.4, op
      });
      encajados += texto(px(j) + 5, y + 12, `E${'₁₂₃₄₅₆'[j - 1]} = (${j}, ∞)`,
        { color: TINTA.falla, op });
    }
    encajados += texto(X0 + PW - 4, BY - 8, 'sigue hasta ∞ →',
      { color: TINTA.falla, anclaje: 'end', op: opD });
  }

  const marcas = (opI > 0.5 ? [0, 0.5, 1] : [0, 1, 2, 3, 4, 5, 6, 7, 8])
    .filter(v => v <= xmax * 0.99)
    .map(v => linea(px(v), EJE, px(v), EJE + 5, { color: TINTA.linea, ancho: 1 }) +
      texto(px(v), EJE + 17, String(v), { anclaje: 'middle' })).join('');

  return `
    ${caja(px(0), BY - 6, PW / xmax, BH + 12, {
      relleno: 'none', color: TINTA.conjunto, ancho: 1.2, guion: '4 3', op: opI * 0.9
    })}
    ${texto(px(0.5), BY - 12, 'E = [0, 1)', { color: TINTA.conjunto, anclaje: 'middle', op: opI * 0.9 })}
    ${anillos}${etqG}${encajados}
    ${linea(X0, EJE, X0 + PW, EJE, { color: TINTA.linea, ancho: 1.5 })}
    ${marcas}
    ${texto(X0, EJE + 42, opD > 0.4
      ? 'todos miden ∞ · y ⋂ₖ Eₖ = ∅ mide 0'
      : 'los Gₖ son disjuntos: m(E_N) = ∑ₖ≤N m(Gₖ) es una suma parcial',
      { color: opD > 0.4 ? TINTA.falla : TINTA.conjunto })}`;
}

function datos(e) {
  const N = Math.max(1, Math.round(e.k));
  if (e.modo > 0.5) {
    return [
      { et: 'caso', val: '(ii) decreciente' },
      { et: 'm(Eₖ)', val: '∞ para todo k' },
      { et: 'lím m(Eₖ)', val: '∞' },
      { et: 'm(⋂ Eₖ) = m(∅)', val: '0' }
    ];
  }
  return [
    { et: 'caso', val: '(i) creciente' },
    { et: 'N', val: String(N) },
    { et: 'm(E_N) = ∑ₖ≤N m(Gₖ)', val: num(N / (N + 1), 4) },
    { et: 'm(E)', val: '1' }
  ];
}

/* ------------------------------------------------------------ el guion */

export function continuidad(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    pasos: [
      { txt: '**(i)** Una sucesión creciente $E_1 \\subset E_2 \\subset \\cdots$ con unión $E = [0,1)$. La pregunta es si $m(E_N)$ tiende a $m(E)$.',
        estado: { xmax: 1.15, k: 1, modo: 0 }, v: 1 },

      { txt: 'El truco: mira lo que **añade** cada paso. $G_k = E_k \\smallsetminus E_{k-1}$, y así una sucesión creciente se convierte en una unión disjunta.',
        estado: { xmax: 1.15, k: 3, modo: 0 }, v: 3 },

      { txt: 'Los $G_k$ son disjuntos, así que el [[thm-3.2|Teorema 3.2]] se aplica: $m(E_N) = \\sum_{k\\le N} m(G_k)$. Eso ya **es** una suma parcial de la serie que da $m(E)$.',
        estado: { xmax: 1.15, k: 7, modo: 0 }, v: 7 },

      { txt: 'Y una serie converge a su suma por definición: $m(E_N) \\to m(E) = 1$. No ha hecho falta ninguna hipótesis extra.',
        estado: { xmax: 1.15, k: 12, modo: 0 }, v: 12 },

      { txt: '**(ii)** Ahora al revés, decreciente. $E_k = (k, \\infty)$: cada uno contiene al siguiente, encajados como muñecas rusas.',
        estado: { xmax: 9, k: 2, modo: 1 }, v: 2 },

      { txt: 'Todos miden **infinito**, así que $\\lim_k m(E_k) = \\infty$. Pero ningún número está en todos: dado $x$, en cuanto $k > x$ ya se ha quedado fuera.',
        estado: { xmax: 9, k: 6, modo: 1 }, v: 6 },

      { txt: 'Luego $\\bigcap_k E_k = \\emptyset$, que mide $0 \\ne \\infty$. Por eso (ii) exige que **algún $E_k$ tenga medida finita**: el último paso de la demostración cancela $m(E_1)$, y $\\infty - \\infty$ no se cancela.',
        estado: { xmax: 9, k: 6, modo: 1 }, v: 6 }
    ],
    explorar: {
      min: 1, max: 12, valor: 6, etiqueta: 'índice · caso (i)',
      estado: v => ({ xmax: 1.15, k: v, modo: 0 })
    }
  });
}
