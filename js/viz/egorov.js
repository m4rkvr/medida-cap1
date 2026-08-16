/* ============================================================
   viz/egorov.js — convergencia puntual vs. uniforme
   Dos escenarios: dominio de medida finita (Egorov funciona)
   y dominio de medida infinita (la joroba se escapa).
   ============================================================ */

import { ctrl, svgEl } from './lienzo.js';
import * as audio from '../audio.js';

const W = 600, H = 300;
const M = { l: 46, r: 20, t: 22, b: 38 };
const PW = W - M.l - M.r, PH = H - M.t - M.b;

export function egorov(host) {
  const svg = svgEl(W, H);
  host.appendChild(svg);

  const info = document.createElement('div');
  info.className = 'viz-info';
  host.appendChild(info);

  const tabs = document.createElement('div');
  tabs.className = 'viz-tabs';
  tabs.innerHTML = `
    <button class="viz-tab activa" data-modo="finito">m(E) &lt; ∞ · joroba que se estrecha</button>
    <button class="viz-tab" data-modo="infinito">m(E) = ∞ · joroba que viaja</button>`;
  host.appendChild(tabs);

  let modo = 'finito';
  let k = 3;

  ctrl(host, {
    min: 1, max: 14, valor: k, etiqueta: 'índice k de f_k',
    alCambiar: v => { k = v; audio.click(); dibujar(); }
  });

  tabs.querySelectorAll('.viz-tab').forEach(b => {
    b.addEventListener('click', () => {
      tabs.querySelectorAll('.viz-tab').forEach(x => x.classList.remove('activa'));
      b.classList.add('activa');
      modo = b.dataset.modo;
      audio.click();
      dibujar();
    });
  });

  /* f_k en el caso finito: joroba triangular de base 1/k anclada en 0,
     de altura 1. Converge puntualmente a 0 en (0,1], nunca uniformemente
     en ningún entorno del 0. */
  function fFinito(x, k) {
    const b = 1 / k;
    if (x >= b) return 0;
    return Math.max(0, 1 - Math.abs(2 * x / b - 1));
  }

  /* f_k en el caso infinito: joroba de anchura fija que se va a la derecha. */
  function fInfinito(x, k) {
    const c = 0.08 + (k - 1) * 0.07;
    const b = 0.09;
    return Math.max(0, 1 - Math.abs(x - c) / b);
  }

  function dibujar() {
    const f = modo === 'finito' ? fFinito : fInfinito;
    const xMax = 1;
    const px = x => M.l + (x / xMax) * PW;
    const py = y => M.t + PH - y * PH;

    // Curva
    const N = 420;
    let d = '';
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * xMax;
      d += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(f(x, k)).toFixed(1);
    }

    // Curvas fantasma de índices anteriores
    const fantasmas = [];
    for (let j = Math.max(1, k - 3); j < k; j++) {
      let dd = '';
      for (let i = 0; i <= N; i++) {
        const x = (i / N) * xMax;
        dd += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(f(x, j)).toFixed(1);
      }
      fantasmas.push(`<path d="${dd}" fill="none" stroke="#8b6cff" stroke-width="1"
        opacity="${0.10 + 0.06 * (j - k + 4)}"/>`);
    }

    // Zona que hay que quitar para tener convergencia uniforme
    const corte = modo === 'finito' ? 1 / k : 0;
    const zona = modo === 'finito'
      ? `<rect x="${px(0)}" y="${M.t}" width="${px(corte) - px(0)}" height="${PH}"
           fill="rgba(255,77,109,.14)" stroke="#ff4d6d" stroke-dasharray="3 3" stroke-width="1"/>
         <text x="${px(corte) + 6}" y="${M.t + 14}" class="viz-etq" fill="#ff4d6d">quita [0, 1/k] → uniforme en el resto</text>`
      : `<text x="${M.l + 10}" y="${M.t + 14}" class="viz-etq" fill="#ff4d6d">ningún conjunto pequeño detiene a la joroba</text>`;

    svg.innerHTML = `
      <!-- ejes -->
      <line x1="${M.l}" y1="${py(0)}" x2="${M.l + PW}" y2="${py(0)}" stroke="var(--line)" stroke-width="1.5"/>
      <line x1="${M.l}" y1="${M.t}" x2="${M.l}" y2="${py(0)}" stroke="var(--line)" stroke-width="1.5"/>
      <text x="${M.l - 8}" y="${py(1) + 4}" class="viz-etq" text-anchor="end">1</text>
      <text x="${M.l - 8}" y="${py(0) + 4}" class="viz-etq" text-anchor="end">0</text>
      <text x="${M.l + PW}" y="${py(0) + 20}" class="viz-etq" text-anchor="end">${modo === 'finito' ? 'x ∈ [0,1]' : 'x ∈ [0,∞)'}</text>

      ${zona}
      ${fantasmas.join('')}
      <path d="${d}" fill="none" stroke="#8b6cff" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M ${px(0)} ${py(0)} L ${px(xMax)} ${py(0)}" stroke="#3ee0a5" stroke-width="2" stroke-dasharray="5 4" opacity=".8"/>
      <text x="${M.l + PW - 4}" y="${py(0) - 8}" class="viz-etq" text-anchor="end" fill="#3ee0a5">límite puntual f ≡ 0</text>
      <text x="${M.l + 6}" y="${M.t + 32}" class="viz-etq" fill="#8b6cff">f_${k}</text>`;

    info.innerHTML = modo === 'finito'
      ? `<span>sup|f_k − 0| = <b>1</b> para todo k → <b>nunca uniforme</b> en [0,1]</span>
         <span>pero fuera de [0, 1/k] sí: <b>m([0,1/k]) = 1/k → 0</b></span>
         <span>eso es <b>Egorov</b></span>`
      : `<span>sup|f_k − 0| = <b>1</b> para todo k</span>
         <span>la joroba tiene <b>anchura fija</b> y se va a infinito</span>
         <span>ningún conjunto de medida ≤ ε la atrapa → <b>Egorov falla</b></span>`;
  }

  dibujar();
}
