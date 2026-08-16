/* ============================================================
   viz/distancia.js — Observación 4: por qué hace falta distancia, no disjuntos

   $m_*$ no es aditiva en general, pero sí lo es cuando los dos trozos están
   separados por una franja: $d(E_1,E_2) > 0 \Rightarrow m_*(E_1\cup E_2) =
   m_*(E_1) + m_*(E_2)$.

   El motor de la demostración es puramente visual y aquí se ve entero: si los
   cubos se hacen más pequeños que la franja, **ninguno puede tocar a los dos a
   la vez**, y entonces el recubrimiento se parte solo en dos recubrimientos,
   uno de cada conjunto. Los cubos rojos son los que lo impiden.

   El final es el que importa: se acercan los conjuntos hasta pegarlos —siguen
   siendo disjuntos, porque son abiertos y solo se tocan en un punto— y los
   rojos vuelven y ya no se van por pequeños que se hagan los cubos. Con
   distancia cero esta demostración no existe.

   Dónde se pone la franja NO es cosmético, y cuesta un párrafo explicarlo.
   Un cubo de la rejilla toca a los dos conjuntos exactamente cuando contiene
   la franja entera; y como los cortes de la rejilla de nivel k están a 2⁻ᵏ,
   eso pasa si y solo si **la franja no contiene ningún punto diádico de ese
   nivel**. O sea: la posición de la franja decide en qué nivel desaparecen los
   rojos, y una franja mal puesta hace que no aparezcan nunca.

   Con la franja centrada en 0,43 y de anchura 0,1 — es decir (0,38 · 0,48) —
   sale justo la historia que hay que contar:
     · nivel 2 y 3 → los cortes (0,25 · 0,5 y 0,375) caen fuera: hay rojos,
     · nivel 4    → 0,4375 cae dentro: se acaban los rojos, y encaja con que
                    ahí la diagonal 0,088 ya es menor que d = 0,1,
     · d = 0      → el contacto queda en 0,43, que no es diádico y por tanto no
                    es un corte de ninguna rejilla: siempre hay un cubo encima.
   Con la franja en 0,47 (el primer intento) el 0,5 caía dentro desde el nivel
   2 y no salía un solo cubo rojo en toda la escena.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 322;
const X0 = 50, Y0 = 24, ESC = 520;    // una unidad de x = 520 px; se dibuja y ∈ [0, 0.5]
const ALTO_U = 0.5;

const px = v => X0 + v * ESC;
const py = v => Y0 + v * ESC;

const MED = 0.43, CY = 0.25;
const R1 = 0.115;                     // disco
const A2 = 0.105, B2 = 0.095;         // "cuadrado redondo" (superelipse de exponente 4)

const cx1 = d => MED - d / 2 - R1;
const cx2 = d => MED + d / 2 + A2;

/* Los dos son ABIERTOS (desigualdad estricta): cuando d = 0 se tocan en un
   punto que no pertenece a ninguno, así que siguen siendo disjuntos. */
function enE1(x, y, d) {
  const a = x - cx1(d), b = y - CY;
  return a * a + b * b < R1 * R1;
}
function enE2(x, y, d) {
  return Math.pow(Math.abs(x - cx2(d)) / A2, 4) + Math.pow(Math.abs(y - CY) / B2, 4) < 1;
}

/** ¿La celda toca a ese conjunto? Nueve muestras; a estas escalas basta. */
function toca(x, y, s, d, fn) {
  for (let a = 0; a <= 2; a++) {
    for (let b = 0; b <= 2; b++) {
      if (fn(x + (a / 2) * s, y + (b / 2) * s, d)) return true;
    }
  }
  return false;
}

const memoria = new Map();

/** Celdas de lado 2⁻ᵏ, clasificadas por a quién tocan. */
function malla(k, d) {
  const clave = k.toFixed(2) + '|' + d.toFixed(4);
  if (memoria.has(clave)) return memoria.get(clave);

  const s = Math.pow(2, -k);
  const solo1 = [], solo2 = [], ambos = [];
  for (let i = 0; i * s < 1; i++) {
    for (let j = 0; j * s < ALTO_U; j++) {
      const x = i * s, y = j * s;
      const a = toca(x, y, s, d, enE1);
      const b = toca(x, y, s, d, enE2);
      if (a && b) ambos.push([x, y]);
      else if (a) solo1.push([x, y]);
      else if (b) solo2.push([x, y]);
    }
  }
  const r = { s, solo1, solo2, ambos };
  if (memoria.size > 300) memoria.clear();
  memoria.set(clave, r);
  return r;
}

/* ------------------------------------------------------------ dibujo */

function rejas(celdas, s, color, relleno, op) {
  if (op <= 0.01) return '';
  const l = (s * ESC).toFixed(1);
  return celdas.map(([x, y]) =>
    `<rect x="${px(x).toFixed(1)}" y="${py(y).toFixed(1)}" width="${l}" height="${l}"` +
    ` fill="${relleno}" stroke="${color}" stroke-width="0.7" opacity="${op.toFixed(2)}"/>`
  ).join('');
}

function siluetas(d) {
  const c1 = cx1(d), c2 = cx2(d);
  let sup = '';
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * Math.PI * 2;
    // Superelipse de exponente 4, parametrizada con signo
    const ct = Math.cos(t), st = Math.sin(t);
    const x = c2 + A2 * Math.sign(ct) * Math.pow(Math.abs(ct), 0.5);
    const y = CY + B2 * Math.sign(st) * Math.pow(Math.abs(st), 0.5);
    sup += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(y).toFixed(1);
  }
  return `
    <circle cx="${px(c1).toFixed(1)}" cy="${py(CY).toFixed(1)}" r="${(R1 * ESC).toFixed(1)}"
            fill="rgba(62,224,165,.16)" stroke="${TINTA.conjunto}" stroke-width="2"/>
    <path d="${sup} Z" fill="rgba(139,108,255,.16)" stroke="${TINTA.aprox}" stroke-width="2"/>
    ${texto(px(c1), py(CY) + 6, 'E₁', { color: TINTA.conjunto, anclaje: 'middle', tam: 16, peso: 700 })}
    ${texto(px(c2), py(CY) + 6, 'E₂', { color: TINTA.aprox, anclaje: 'middle', tam: 16, peso: 700 })}`;
}

function franja(d, op) {
  if (op <= 0.01) return '';
  const a = px(MED - d / 2), b = px(MED + d / 2);
  const y1 = py(CY - 0.16), y2 = py(CY + 0.16);
  return `
    ${caja(a, y1, Math.max(1, b - a), y2 - y1, { relleno: 'rgba(242,193,78,.16)', op })}
    ${linea(a, y1, a, y2, { color: TINTA.foco, ancho: 1, guion: '3 3', op })}
    ${linea(b, y1, b, y2, { color: TINTA.foco, ancho: 1, guion: '3 3', op })}
    ${linea(a, py(CY), b, py(CY), { color: TINTA.foco, ancho: 1.5, op })}
    ${texto((a + b) / 2, y1 - 7, `d = ${num(d, 3)}`, { color: TINTA.foco, anclaje: 'middle', op })}`;
}

function dibujar(e) {
  const { k, d, tapa, banda, reparto } = e;
  const { s, solo1, solo2, ambos } = malla(k, d);

  return `
    ${caja(X0, Y0, ESC, ALTO_U * ESC, { color: TINTA.guia, guion: '3 4' })}
    ${franja(d, banda)}
    ${rejas(solo1, s, TINTA.conjunto, 'rgba(62,224,165,.20)', tapa)}
    ${rejas(solo2, s, TINTA.aprox, 'rgba(139,108,255,.20)', tapa)}
    ${rejas(ambos, s, TINTA.falla, 'rgba(255,77,109,.45)', tapa)}
    ${siluetas(d)}
    ${texto(px(0.06), py(ALTO_U) + 18, 'J₁ · cubos que tocan a E₁', { color: TINTA.conjunto, op: reparto })}
    ${texto(px(0.44), py(ALTO_U) + 18, 'J₂ · cubos que tocan a E₂', { color: TINTA.aprox, op: reparto })}
    ${texto(px(0.86), py(ALTO_U) + 18, 'J₁ ∩ J₂ = ∅', { color: TINTA.foco, op: reparto, peso: 700 })}`;
}

function datos(e) {
  const { s, solo1, solo2, ambos } = malla(e.k, e.d);
  return [
    { et: 'lado del cubo', val: e.tapa < 0.2 ? '—' : num(s, 4) },
    { et: 'diagonal', val: e.tapa < 0.2 ? '—' : num(s * Math.SQRT2, 4) },
    { et: 'franja d', val: num(e.d, 4) },
    { et: 'tocan a los dos', val: e.tapa < 0.2 ? '—' : String(ambos.length) },
    { et: 'del recubrimiento', val: e.tapa < 0.2 ? '—' : String(solo1.length + solo2.length + ambos.length) }
  ];
}

/* ------------------------------------------------------------ el guion */

const D = 0.1;

export function distancia(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    ms: 950,
    pasos: [
      { txt: 'Dos conjuntos disjuntos con una **franja** entre ellos: $d(E_1,E_2) = d > 0$. Ninguno de los dos toca al otro, y además sobra sitio.',
        estado: { k: 2, d: D, tapa: 0, banda: 1, reparto: 0 }, v: 2 },

      { txt: 'Los tapamos con cubos, como manda la definición de $m_*$. Los **rojos** tocan a los dos a la vez: mientras existan, la factura no se puede repartir entre $E_1$ y $E_2$.',
        estado: { k: 2, d: D, tapa: 1, banda: 1, reparto: 0 }, v: 2 },

      { txt: 'Subdividimos. Esto sale gratis: por el [[lema-1.1|Lema 1.1]], partir un cubo en cubitos no cambia la suma de volúmenes, así que el recubrimiento no se encarece.',
        estado: { k: 3, d: D, tapa: 1, banda: 1, reparto: 0 }, v: 3 },

      { txt: 'Aquí está el momento. En cuanto $\\operatorname{diam}(Q) < d$ —mira la diagonal en el panel— **ya no queda ni un cubo rojo**. Ninguno llega de un conjunto al otro.',
        estado: { k: 4.4, d: D, tapa: 1, banda: 1, reparto: 0 }, v: 4 },

      { txt: 'Y entonces el recubrimiento **se parte solo** en $J_1$ y $J_2$, disjuntos. De ahí sale $m_*(E_1) + m_*(E_2) \\le \\sum_j |Q_j| \\le m_*(E_1\\cup E_2) + \\varepsilon$, que es la mitad que faltaba.',
        estado: { k: 4.4, d: D, tapa: 1, banda: 0.35, reparto: 1 }, v: 4 },

      { txt: '¿Y si solo son **disjuntos**? Acercamos $E_2$ hasta pegarlo. Se tocan en un punto que no está en ninguno de los dos —son abiertos—, así que siguen siendo disjuntos: $d = 0$.',
        estado: { k: 4.4, d: 0, tapa: 1, banda: 0, reparto: 0 }, v: 4 },

      { txt: 'Los rojos han vuelto, y ahora **no se van**: por pequeño que hagas el cubo, siempre hay uno montado sobre el punto de contacto. La demostración no tiene por dónde cerrarse.',
        estado: { k: 5.4, d: 0, tapa: 1, banda: 0, reparto: 0 }, v: 5 }
    ],
    explorar: {
      min: 1, max: 6, valor: 4, etiqueta: 'nivel · vuelve d = 0,1',
      estado: v => ({ k: v, d: D, tapa: 1, banda: 1, reparto: 0 })
    }
  });
}
