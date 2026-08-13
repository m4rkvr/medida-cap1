/* ============================================================
   viz/index.js — registro de visualizaciones
   ============================================================ */

import { cubos } from './cubos.js';
import { cantor } from './cantor.js';
import { vitali } from './vitali.js';
import { egorov } from './egorov.js';
import { simples } from './simples.js';

const REGISTRO = { cubos, cantor, vitali, egorov, simples };

export function montarViz(nombre, host) {
  const fn = REGISTRO[nombre];
  if (!fn || !host) return;
  try { fn(host); }
  catch (e) {
    console.error('viz', nombre, e);
    host.innerHTML = `<p class="muted">No se pudo dibujar esta visualización.</p>`;
  }
}

/* --------------------------------------------------- utilidades comunes */

export function ctrl(host, { min, max, valor, etiqueta, alCambiar, sufijo = '' }) {
  const barra = document.createElement('div');
  barra.className = 'viz-ctrl';
  barra.innerHTML = `
    <button class="viz-btn" data-menos>−</button>
    <div class="viz-ctrl-txt"><b data-val>${valor}</b><span>${etiqueta}</span></div>
    <button class="viz-btn" data-mas>+</button>
    <input type="range" min="${min}" max="${max}" value="${valor}" data-rango>`;
  host.appendChild(barra);

  const rango = barra.querySelector('[data-rango]');
  const val = barra.querySelector('[data-val]');
  let v = valor;

  function set(nuevo) {
    v = Math.max(min, Math.min(max, nuevo));
    rango.value = v;
    val.textContent = v + sufijo;
    alCambiar(v);
  }
  barra.querySelector('[data-menos]').addEventListener('click', () => set(v - 1));
  barra.querySelector('[data-mas]').addEventListener('click', () => set(v + 1));
  rango.addEventListener('input', () => set(Number(rango.value)));

  return { set, get: () => v };
}

export function svgEl(w, h, clase = '') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', `0 0 ${w} ${h}`);
  s.setAttribute('class', 'viz-svg ' + clase);
  s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  return s;
}
