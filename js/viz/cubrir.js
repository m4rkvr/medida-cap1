/* ============================================================
   viz/cubrir.js — la medida exterior: tapar y pagar

   La definición de $m_*$ es una subasta: cualquiera puede proponer un
   recubrimiento de E por cubos, y el precio de su propuesta es $\sum |Q_j|$.
   $m_*(E)$ es lo mínimo que se puede llegar a pagar — el ínfimo, que aquí se
   ve por qué no es un mínimo: la factura baja y baja sin tocar nunca el área.

   La rejilla diádica es UNA familia de recubrimientos, no todos; sirve porque
   se puede dibujar y porque su factura ya converge a lo que debe.

   El estado que se interpola es un único número, `k`, el nivel de la rejilla,
   y sale bien con valores fraccionarios: la malla se afina de forma continua
   en vez de saltar de 4 a 8 celdas. Eso es justo lo que hay que ver.
   ============================================================ */

import { escena, TINTA, texto, linea, caja, num } from './lienzo.js';

const W = 620, H = 362;
const LADO = 286, X0 = 167, Y0 = 14;

const px = v => X0 + v * LADO;
const py = v => Y0 + v * LADO;

/* ------------------------------------------------------------ el conjunto E

   Una mancha con forma de nada: ni un disco ni un rectángulo, para que no
   parezca que la receta necesita que E sea bonito. Se define en polares
   alrededor del centro, y así "¿está dentro?" cuesta una raíz y un coseno. */

const CX = 0.5, CY = 0.5;

function radio(th) {
  return 0.245 * (1 + 0.30 * Math.cos(3 * th + 0.6) + 0.12 * Math.sin(5 * th - 1.1));
}

function dentro(x, y) {
  const dx = x - CX, dy = y - CY;
  return Math.hypot(dx, dy) < radio(Math.atan2(dy, dx));
}

const CONTORNO = (() => {
  let d = '';
  for (let i = 0; i <= 220; i++) {
    const th = (i / 220) * Math.PI * 2;
    const r = radio(th);
    d += (i ? ' L ' : 'M ') +
      px(CX + r * Math.cos(th)).toFixed(1) + ' ' + py(CY + r * Math.sin(th)).toFixed(1);
  }
  return d + ' Z';
})();

/** Área exacta de la mancha: ½∫r(θ)² dθ. Es el número al que baja la factura. */
const AREA = (() => {
  let s = 0;
  const N = 4000;
  for (let i = 0; i < N; i++) s += Math.pow(radio((i / N) * Math.PI * 2), 2);
  return 0.5 * s * (2 * Math.PI / N);
})();

/* ------------------------------------------------------------ el recubrimiento */

/** ¿La celda [x,x+s]×[y,y+s] toca a E? Nueve muestras bastan a estas escalas. */
function toca(x, y, s) {
  for (let a = 0; a <= 2; a++) {
    for (let b = 0; b <= 2; b++) {
      if (dentro(x + (a / 2) * s, y + (b / 2) * s)) return true;
    }
  }
  return false;
}

const memoria = new Map();

/** Celdas de lado 2^-k que tocan a E, y lo que cuesta esa propuesta. */
function malla(k) {
  const clave = k.toFixed(2);
  if (memoria.has(clave)) return memoria.get(clave);

  const s = Math.pow(2, -k);
  const cols = Math.ceil(1 / s);
  const celdas = [];
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < cols; j++) {
      if (toca(i * s, j * s, s)) celdas.push([i * s, j * s]);
    }
  }
  const r = { s, celdas, coste: celdas.length * s * s };
  if (memoria.size > 400) memoria.clear();
  memoria.set(clave, r);
  return r;
}

/* ------------------------------------------------------------ la barra de la factura */

const BX = 62, BW = 496, BY = 330, BH = 15;

function barra(coste) {
  const largo = Math.min(1, coste) * BW;
  const xArea = BX + AREA * BW;
  return `
    ${caja(BX, BY, BW, BH, { relleno: 'rgba(255,255,255,.04)', color: TINTA.guia, ancho: 1, r: 3 })}
    ${caja(BX, BY, largo, BH, { relleno: 'rgba(76,201,240,.5)', color: TINTA.cubo, ancho: 1, r: 3 })}
    ${linea(xArea, BY - 7, xArea, BY + BH + 7, { color: TINTA.foco, ancho: 2 })}
    ${texto(xArea, BY - 11, 'área de E', { color: TINTA.foco, anclaje: 'middle' })}
    ${texto(BX - 6, BY + BH - 3, 'factura', { anclaje: 'end' })}`;
}

/* ------------------------------------------------------------ dibujo */

function dibujar(e) {
  const { s, celdas, coste } = malla(e.k);
  const lado = s * LADO;

  const cubos = e.tapa <= 0.01 ? '' : celdas.map(([x, y]) =>
    `<rect x="${px(x).toFixed(1)}" y="${py(y).toFixed(1)}" width="${lado.toFixed(1)}"` +
    ` height="${lado.toFixed(1)}" fill="rgba(76,201,240,.22)" stroke="${TINTA.cubo}"` +
    ` stroke-width="0.7" opacity="${e.tapa.toFixed(2)}"/>`).join('');

  return `
    ${caja(X0, Y0, LADO, LADO, { color: TINTA.guia, guion: '3 4' })}
    ${cubos}
    <path d="${CONTORNO}" fill="rgba(62,224,165,.14)" stroke="${TINTA.conjunto}"
          stroke-width="2" opacity="${e.conj.toFixed(2)}"/>
    ${texto(px(CX), py(CY) + 5, 'E', { color: TINTA.conjunto, anclaje: 'middle', tam: 16, peso: 700, op: e.conj })}
    ${barra(coste)}`;
}

function datos(e) {
  const { s, celdas, coste } = malla(e.k);
  return [
    { et: 'cubos', val: e.tapa < 0.2 ? '—' : String(celdas.length) },
    { et: 'lado', val: e.tapa < 0.2 ? '—' : num(s, 3) },
    { et: 'factura ∑|Qⱼ|', val: e.tapa < 0.2 ? '—' : num(coste, 3) },
    { et: 'área de E', val: num(AREA, 3) }
  ];
}

/* ------------------------------------------------------------ el guion */

export function cubrir(host) {
  escena(host, {
    ancho: W, alto: H,
    dibujar, datos,
    pasos: [
      { txt: 'Un conjunto $E$ del plano. Ni es un rectángulo ni es un disco: es un conjunto y ya está. La pregunta es **cuánto mide**.',
        estado: { k: 0, tapa: 0, conj: 1 }, v: 0 },

      { txt: 'La receta: **taparlo con cubos y pagar** $\\sum_j |Q_j|$. Con un solo cubo grande la propuesta vale, pero es carísima.',
        estado: { k: 0, tapa: 1, conj: 1 }, v: 0 },

      { txt: 'Con cubos más pequeños se paga menos: los que quedaban a medias sobre el vacío se caen del recubrimiento.',
        estado: { k: 2, tapa: 1, conj: 1 }, v: 2 },

      { txt: 'Y menos. Lo que sobra es siempre **el borde**, y el borde adelgaza más deprisa de lo que crece el número de cubos.',
        estado: { k: 3, tapa: 1, conj: 1 }, v: 3 },

      { txt: '$m_*(E)$ es el **ínfimo** de todas las facturas posibles, sobre todos los recubrimientos numerables. Fíjate en que la barra azul se acerca a la marca dorada sin llegar: ínfimo, no mínimo.',
        estado: { k: 4, tapa: 1, conj: 1 }, v: 4 },

      { txt: 'La rejilla es solo **una familia** de recubrimientos entre todas las que valen. El ínfimo se toma sobre todas, así que $m_*(E)$ está por debajo de cualquier factura que sepas escribir.',
        estado: { k: 4, tapa: 0.45, conj: 1 }, v: 4 }
    ],
    explorar: {
      min: 0, max: 6, valor: 4, etiqueta: 'nivel de la rejilla',
      estado: v => ({ k: v, tapa: 1, conj: 1 })
    }
  });
}
