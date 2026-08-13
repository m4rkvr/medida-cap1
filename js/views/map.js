/* ============================================================
   views/map.js — mapa de dependencias del capítulo
   Grafo por capas: cada nodo se coloca en la capa
   (1 + máxima profundidad de sus dependencias).
   ============================================================ */

import { grafo, REFS, etiquetaCorta, etiquetaRef, SECCIONES } from '../../content/index.js';
import { tipografiar, mdInline } from '../math.js';
import * as audio from '../audio.js';
import { navegar } from '../router.js';

const ANCHO_NODO = 132;
const ALTO_NODO = 46;
const SEP_X = 34;
const SEP_Y = 78;

function calcularCapas(nodos, aristas) {
  const entrantes = new Map(nodos.map(n => [n.id, []]));
  for (const a of aristas) if (entrantes.has(a.a)) entrantes.get(a.a).push(a.de);

  const capa = new Map();
  const visitando = new Set();

  function prof(id) {
    if (capa.has(id)) return capa.get(id);
    if (visitando.has(id)) return 0;      // corta ciclos accidentales
    visitando.add(id);
    const deps = entrantes.get(id) || [];
    const d = deps.length ? Math.max(...deps.map(prof)) + 1 : 0;
    visitando.delete(id);
    capa.set(id, d);
    return d;
  }
  nodos.forEach(n => prof(n.id));
  return capa;
}

export function vistaMapa(host) {
  const { nodos, aristas } = grafo();
  const capa = calcularCapas(nodos, aristas);

  // Agrupar por capa y ordenar dentro de cada capa por sección
  const porCapa = new Map();
  for (const n of nodos) {
    const c = capa.get(n.id) || 0;
    if (!porCapa.has(c)) porCapa.set(c, []);
    porCapa.get(c).push(n);
  }
  const capas = [...porCapa.keys()].sort((a, b) => a - b);
  capas.forEach(c => porCapa.get(c).sort((a, b) => a.seccion.localeCompare(b.seccion)));

  const anchoMax = Math.max(...capas.map(c => porCapa.get(c).length));
  const W = Math.max(760, anchoMax * (ANCHO_NODO + SEP_X) + SEP_X);
  const H = capas.length * (ALTO_NODO + SEP_Y) + SEP_Y;

  // Posiciones
  const pos = new Map();
  capas.forEach((c, fila) => {
    const lista = porCapa.get(c);
    const anchoFila = lista.length * (ANCHO_NODO + SEP_X) - SEP_X;
    const x0 = (W - anchoFila) / 2;
    lista.forEach((n, i) => {
      pos.set(n.id, {
        x: x0 + i * (ANCHO_NODO + SEP_X),
        y: SEP_Y / 2 + fila * (ALTO_NODO + SEP_Y),
        n
      });
    });
  });

  const curvas = aristas.map(a => {
    const p = pos.get(a.de), q = pos.get(a.a);
    if (!p || !q) return '';
    const x1 = p.x + ANCHO_NODO / 2, y1 = p.y + ALTO_NODO;
    const x2 = q.x + ANCHO_NODO / 2, y2 = q.y;
    const dy = Math.max(24, (y2 - y1) / 2);
    return `<path class="arista" data-de="${a.de}" data-a="${a.a}"
      d="M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}"
      marker-end="url(#flecha)"/>`;
  }).join('');

  const cajas = [...pos.values()].map(({ x, y, n }) => `
    <g class="nodo" data-id="${n.id}" transform="translate(${x},${y})" tabindex="0">
      <rect width="${ANCHO_NODO}" height="${ALTO_NODO}" rx="9"
            fill="var(--surface-2)" stroke="${n.color}" stroke-width="1.5"/>
      <rect width="4" height="${ALTO_NODO}" rx="2" fill="${n.color}"/>
      <text x="13" y="19" class="nodo-tag" fill="${n.color}">${etiquetaCorta(n.id)}</text>
      <text x="13" y="34" class="nodo-nombre">${(n.nombre || '').slice(0, 21)}${(n.nombre || '').length > 21 ? '…' : ''}</text>
    </g>`).join('');

  host.innerHTML = `
  <div class="pagina">
    <header class="pg-hero">
      <div class="pg-hero-ico">🗺️</div>
      <div>
        <div class="pg-kicker">Capítulo 1</div>
        <h1 class="pg-titulo">Mapa del capítulo</h1>
        <p class="pg-resumen">Quién se apoya en quién. Las flechas van <b>de la herramienta al resultado</b>; cuanto más abajo, más profundo en la cadena de demostraciones.</p>
      </div>
    </header>

    <div class="mapa-leyenda">
      ${SECCIONES.map(s => `<span class="leg"><i style="background:${s.color}"></i>§${s.num} ${s.titulo}</span>`).join('')}
      <span class="muted">· Pasa el ratón sobre un nodo para aislar su cadena · Clic para abrirlo</span>
    </div>

    <div class="mapa-scroll">
      <svg class="mapa" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
        <defs>
          <marker id="flecha" viewBox="0 0 10 10" refX="9" refY="5"
                  markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--line)"/>
          </marker>
        </defs>
        <g class="aristas">${curvas}</g>
        <g class="nodos">${cajas}</g>
      </svg>
    </div>

    <div class="mapa-detalle" data-detalle>
      <p class="muted">Selecciona un nodo para ver su enunciado aquí.</p>
    </div>
  </div>`;

  const svg = host.querySelector('.mapa');
  const detalle = host.querySelector('[data-detalle]');

  function aislar(id) {
    if (!id) {
      svg.classList.remove('aislando');
      svg.querySelectorAll('.nodo, .arista').forEach(e => e.classList.remove('on'));
      return;
    }
    svg.classList.add('aislando');
    svg.querySelectorAll('.nodo, .arista').forEach(e => e.classList.remove('on'));
    svg.querySelector(`.nodo[data-id="${CSS.escape(id)}"]`)?.classList.add('on');
    svg.querySelectorAll('.arista').forEach(a => {
      if (a.dataset.de === id || a.dataset.a === id) {
        a.classList.add('on');
        const otro = a.dataset.de === id ? a.dataset.a : a.dataset.de;
        svg.querySelector(`.nodo[data-id="${CSS.escape(otro)}"]`)?.classList.add('on');
      }
    });
  }

  function mostrar(id) {
    const e = REFS.get(id);
    if (!e) return;
    const b = e.bloque;
    detalle.innerHTML = `
      <div class="det-cab">
        <span class="chip-ref" style="border-color:${e.seccion.color};color:${e.seccion.color}">${etiquetaCorta(id)}</span>
        <b>${mdInline(b.nombre || '')}</b>
        <a class="btn ghost" href="#/ref/${id}">Abrir en §${e.seccion.num} →</a>
      </div>
      <div class="det-cuerpo">${b.enunciado ? mdInline(b.enunciado) : mdInline(b.md || '')}</div>
      ${b.idea ? `<div class="det-idea"><b>Idea.</b> ${mdInline(b.idea)}</div>` : ''}`;
    tipografiar([detalle]);
  }

  svg.querySelectorAll('.nodo').forEach(g => {
    g.addEventListener('mouseenter', () => aislar(g.dataset.id));
    g.addEventListener('mouseleave', () => aislar(null));
    g.addEventListener('focus', () => { aislar(g.dataset.id); mostrar(g.dataset.id); });
    g.addEventListener('click', () => { audio.click(); mostrar(g.dataset.id); });
    g.addEventListener('dblclick', () => navegar(`/ref/${g.dataset.id}`));
  });
}
