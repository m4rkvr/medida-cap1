/* ============================================================
   viz/simples.js — Teorema 4.1: la escalera φ_k ↗ f
   Truncar en el valor k y rebanar el eje de valores en 2^{-k},
   redondeando SIEMPRE hacia abajo.
   ============================================================ */

import { ctrl, svgEl } from './lienzo.js';
import * as audio from '../audio.js';

const W = 600, H = 320;
const M = { l: 44, r: 18, t: 20, b: 36 };
const PW = W - M.l - M.r, PH = H - M.t - M.b;

const X_MAX = 4;
const Y_MAX = 3.2;

/* Una f ≥ 0 con un poco de todo: subida suave, pico y meseta. */
function f(x) {
  return 0.55 + 1.5 * Math.exp(-Math.pow((x - 1.15) * 1.7, 2))
       + 0.9 * Math.exp(-Math.pow((x - 2.9) * 2.6, 2))
       + 0.16 * x;
}

export function simples(host) {
  const svg = svgEl(W, H);
  host.appendChild(svg);

  const info = document.createElement('div');
  info.className = 'viz-info';
  host.appendChild(info);

  let k = 2;

  ctrl(host, {
    min: 1, max: 6, valor: k, etiqueta: 'índice k',
    alCambiar: v => { k = v; audio.click(); dibujar(); }
  });

  function dibujar() {
    const px = x => M.l + (x / X_MAX) * PW;
    const py = y => M.t + PH - (y / Y_MAX) * PH;

    const paso = Math.pow(2, -k);      // altura de cada escalón
    const truncado = k;                 // se trunca el valor en k
    const anchoCubo = Math.min(X_MAX, k);   // "cubo" Q_k = [0,k]

    // φ_k por muestreo fino: se dibuja como escalera real
    const N = 700;
    let d = '';
    let prevY = null;
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * X_MAX;
      let v;
      if (x > anchoCubo) v = 0;
      else v = Math.min(f(x), truncado);
      const phi = Math.floor(v / paso) * paso;
      const X = px(x), Y = py(phi);
      if (i === 0) d += `M ${X.toFixed(1)} ${Y.toFixed(1)}`;
      else {
        if (prevY !== null && Math.abs(Y - prevY) > 0.5) d += ` L ${X.toFixed(1)} ${prevY.toFixed(1)}`;
        d += ` L ${X.toFixed(1)} ${Y.toFixed(1)}`;
      }
      prevY = Y;
    }

    // f suave
    let df = '';
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * X_MAX;
      df += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(f(x)).toFixed(1);
    }

    // Rejilla de valores
    const lineas = [];
    for (let v = 0; v <= Math.min(Y_MAX, truncado) + 1e-9; v += paso) {
      if (paso < 0.12 && Math.round(v / paso) % 2) continue;   // no saturar
      lineas.push(`<line x1="${M.l}" y1="${py(v)}" x2="${M.l + PW}" y2="${py(v)}"
        stroke="var(--line-soft)" stroke-width=".6"/>`);
    }

    svg.innerHTML = `
      ${lineas.join('')}
      ${anchoCubo < X_MAX ? `<rect x="${px(anchoCubo)}" y="${M.t}" width="${px(X_MAX) - px(anchoCubo)}"
        height="${PH}" fill="rgba(255,77,109,.08)"/>
        <text x="${px(anchoCubo) + 6}" y="${M.t + 14}" class="viz-etq" fill="#ff4d6d">fuera de Q_k</text>` : ''}

      ${truncado < Y_MAX ? `<line x1="${M.l}" y1="${py(truncado)}" x2="${M.l + PW}" y2="${py(truncado)}"
        stroke="#ff9a3c" stroke-dasharray="5 4" stroke-width="1.2"/>
        <text x="${M.l + PW - 4}" y="${py(truncado) - 6}" class="viz-etq" text-anchor="end" fill="#ff9a3c">truncamiento en k = ${k}</text>` : ''}

      <path d="${df}" fill="none" stroke="#3ee0a5" stroke-width="2.2"/>
      <path d="${d}" fill="none" stroke="#8b6cff" stroke-width="2.4" stroke-linejoin="miter"/>

      <line x1="${M.l}" y1="${py(0)}" x2="${M.l + PW}" y2="${py(0)}" stroke="var(--line)" stroke-width="1.5"/>
      <line x1="${M.l}" y1="${M.t}" x2="${M.l}" y2="${py(0)}" stroke="var(--line)" stroke-width="1.5"/>
      <text x="${M.l - 8}" y="${py(0) + 4}" class="viz-etq" text-anchor="end">0</text>
      <text x="${M.l - 8}" y="${M.t + 10}" class="viz-etq" text-anchor="end">${Y_MAX}</text>

      <text x="${M.l + 10}" y="${M.t + 14}" class="viz-etq" fill="#3ee0a5">f</text>
      <text x="${M.l + 30}" y="${M.t + 14}" class="viz-etq" fill="#8b6cff">φ_${k}</text>`;

    info.innerHTML = `
      <span>escalón de altura <b>2<sup>−${k}</sup> = ${paso.toFixed(4)}</b></span>
      <span>redondeo <b>hacia abajo</b> → φ_k ≤ f siempre</span>
      <span>al pasar de k a k+1 la malla se parte por la mitad: <b>φ_k ≤ φ_{k+1}</b></span>`;
  }

  dibujar();
}
