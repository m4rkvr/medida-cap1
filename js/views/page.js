/* ============================================================
   views/page.js — lector de secciones, estilo Notion
   ============================================================ */

import { S, guardar, sumarXP, emitir, marcarActividad } from '../store.js';
import { md, mdInline, tipografiar } from '../math.js';
import { seccion, SECCIONES, etiquetaCorta, etiquetaRef, REFS } from '../../content/index.js';
import { ejercicio, DIFICULTAD } from '../../content/ejercicios.js';
import * as audio from '../audio.js';
import { toast, flotante, monedasVolando } from '../fx.js';
import { revisar as revisarLogros } from '../logros.js';
import { montarViz } from '../viz/index.js';

const KIND_META = {
  teorema:     { et: 'Teorema',     ico: '🏛️', clase: 'k-teorema' },
  lema:        { et: 'Lema',        ico: '🔧', clase: 'k-lema' },
  corolario:   { et: 'Corolario',   ico: '↳',  clase: 'k-corolario' },
  propiedad:   { et: 'Propiedad',   ico: '🧱', clase: 'k-propiedad' },
  observacion: { et: 'Observación', ico: '👁️', clase: 'k-observacion' }
};

const TONO_META = {
  idea:   { ico: '💡', et: 'Idea clave' },
  trampa: { ico: '⚠️', et: 'Trampa' },
  ojo:    { ico: '🔍', et: 'Ojo al detalle' }
};

/* ------------------------------------------------------------ renderizado de bloques */

function bloqueHTML(b, sec) {
  switch (b.t) {

    case 'h':
      return `<h2 class="pg-h2">${mdInline(b.txt)}</h2>`;

    case 'p':
      return `<div class="pg-p">${md(b.md)}</div>`;

    case 'quote':
      return `<blockquote class="pg-quote">
        ${md(b.md)}
        ${b.autor ? `<cite>— ${mdInline(b.autor)}</cite>` : ''}
      </blockquote>`;

    case 'callout': {
      const t = TONO_META[b.tono] || TONO_META.idea;
      return `<aside class="pg-callout tono-${b.tono}">
        <div class="cal-ico">${t.ico}</div>
        <div class="cal-cuerpo">
          <div class="cal-tit">${mdInline(b.titulo || t.et)}</div>
          ${md(b.md)}
        </div>
      </aside>`;
    }

    case 'def':
      return `<article class="pg-card k-def" id="${b.id}">
        <header class="card-cab">
          <span class="card-tag">Definición</span>
          <h3>${mdInline(b.nombre)}</h3>
          <a class="card-ancla" href="#/s/${sec.id}" data-copiar="${b.id}" title="Copiar enlace">🔗</a>
        </header>
        <div class="card-cuerpo">${md(b.md)}</div>
        ${b.intuicion ? `<div class="card-intuicion"><b>Intuición.</b> ${mdInline(b.intuicion)}</div>` : ''}
      </article>`;

    case 'thm': {
      const k = KIND_META[b.kind] || KIND_META.teorema;
      const usa = (b.usa || []).filter(id => REFS.has(id));
      return `<article class="pg-card ${k.clase}" id="${b.id}">
        <header class="card-cab">
          <span class="card-tag">${k.ico} ${k.et} ${b.num || ''}</span>
          <h3>${mdInline(b.nombre || '')}</h3>
          <a class="card-ancla" href="#/s/${sec.id}" data-copiar="${b.id}" title="Copiar enlace">🔗</a>
        </header>

        <div class="card-cuerpo enunciado">${md(b.enunciado)}</div>

        ${b.idea ? `<div class="card-idea"><b>💡 La idea en una frase.</b> ${mdInline(b.idea)}</div>` : ''}

        ${b.demo && b.demo.length ? `
        <details class="card-demo">
          <summary><span class="det-flecha">▸</span> Demostración <span class="muted">(${b.demo.length} pasos)</span></summary>
          <ol class="demo-pasos">
            ${b.demo.map(p => `<li>${md(p)}</li>`).join('')}
          </ol>
        </details>` : ''}

        ${b.trampa ? `<div class="card-trampa"><b>⚠️ Dónde se falla.</b> ${mdInline(b.trampa)}</div>` : ''}

        ${usa.length ? `<footer class="card-usa">
          <span class="muted">Se apoya en</span>
          ${usa.map(id => `<a class="chip-ref" href="#/ref/${id}" title="${etiquetaRef(id)}">${etiquetaCorta(id)}</a>`).join('')}
        </footer>` : ''}
      </article>`;
    }

    case 'tabla':
      return `<div class="pg-tabla-wrap">
        <table class="pg-tabla">
          <thead><tr>${b.cols.map(c => `<th>${mdInline(c)}</th>`).join('')}</tr></thead>
          <tbody>
            ${b.filas.map(f => `<tr>${f.map(c => `<td>${mdInline(c)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    case 'viz':
      return `<figure class="pg-viz" data-viz="${b.name}">
        ${b.titulo ? `<figcaption class="viz-tit">${mdInline(b.titulo)}</figcaption>` : ''}
        <div class="viz-host"></div>
        ${b.pie ? `<figcaption class="viz-pie">${mdInline(b.pie)}</figcaption>` : ''}
      </figure>`;

    case 'ex': {
      const items = (b.ids || []).map(n => {
        const e = ejercicio(n);
        if (!e) return '';
        const d = DIFICULTAD[e.dif];
        const estado = S.ejercicios[n] || 'pendiente';
        return `<a class="ex-mini estado-${estado}" href="#/ej/${n}">
          <span class="ex-mini-n">${n}</span>
          <span class="ex-mini-t">${mdInline(e.titulo)}</span>
          <span class="ex-mini-d" style="color:${d.color}" title="${d.txt}">${d.estrellas}</span>
        </a>`;
      }).join('');
      return `<section class="pg-ejercicios">
        <h3 class="pg-h3">✍️ ${mdInline(b.titulo || 'Ejercicios')}</h3>
        <div class="ex-lista">${items}</div>
      </section>`;
    }

    default:
      return '';
  }
}

/* ------------------------------------------------------------ vista */

export function vistaSeccion(host, id, ancla) {
  const sec = seccion(id);
  if (!sec) {
    host.innerHTML = `<div class="pagina"><h1>Sección no encontrada</h1></div>`;
    return;
  }

  const idx = SECCIONES.findIndex(s => s.id === id);
  const prev = SECCIONES[idx - 1];
  const sig = SECCIONES[idx + 1];
  const yaLeida = !!S.leidas[sec.id];

  host.innerHTML = `
  <div class="pagina" style="--sec-color:${sec.color}">
    <div class="pg-hero">
      <div class="pg-hero-ico">${sec.ico}</div>
      <div>
        <div class="pg-kicker">Capítulo 1 · Sección ${sec.num}</div>
        <h1 class="pg-titulo">${sec.titulo}</h1>
        <p class="pg-resumen">${mdInline(sec.resumen)}</p>
      </div>
    </div>

    <div class="pg-toc">
      <span class="toc-label">En esta sección</span>
      <div class="toc-chips">
        ${sec.bloques.filter(b => (b.t === 'thm' || b.t === 'def') && b.id)
          .map(b => `<a class="chip-ref" href="#${b.id}" data-scroll="${b.id}">${
            b.t === 'def' ? '📘 ' + mdInline(b.nombre) : etiquetaCorta(b.id)
          }</a>`).join('')}
      </div>
    </div>

    <div class="pg-cuerpo">
      ${sec.bloques.map(b => bloqueHTML(b, sec)).join('')}
    </div>

    <div class="pg-fin">
      <button class="btn ${yaLeida ? '' : 'mint'} big" id="btnLeida" ${yaLeida ? 'disabled' : ''}>
        ${yaLeida ? '✅ Sección completada' : '✅ Marcar §' + sec.num + ' como leída  ·  +40 🪙'}
      </button>
      <div class="pg-nav">
        ${prev ? `<a class="btn ghost" href="#/s/${prev.id}">← §${prev.num} ${prev.titulo}</a>` : '<span></span>'}
        <a class="btn gold" href="#/repaso?mazo=todos">🃏 Repasar lo leído</a>
        ${sig ? `<a class="btn ghost" href="#/s/${sig.id}">§${sig.num} ${sig.titulo} →</a>` : '<span></span>'}
      </div>
    </div>
  </div>`;

  // Visualizaciones
  host.querySelectorAll('.pg-viz').forEach(fig => {
    montarViz(fig.dataset.viz, fig.querySelector('.viz-host'));
  });

  // Sonido al abrir demostraciones
  host.querySelectorAll('.card-demo').forEach(d => {
    d.addEventListener('toggle', () => { if (d.open) audio.voltear(); });
  });

  // Chips del índice: scroll suave
  host.querySelectorAll('[data-scroll]').forEach(a => {
    a.addEventListener('click', ev => {
      ev.preventDefault();
      audio.click();
      resaltar(host, a.dataset.scroll);
    });
  });

  // Copiar enlace a un teorema
  host.querySelectorAll('[data-copiar]').forEach(a => {
    a.addEventListener('click', ev => {
      ev.preventDefault();
      const url = location.origin + location.pathname + `#/ref/${a.dataset.copiar}`;
      if (navigator.clipboard) navigator.clipboard.writeText(url);
      audio.click();
      toast('Enlace copiado', { icono: '🔗', ms: 1600 });
    });
  });

  // Marcar como leída
  const btn = host.querySelector('#btnLeida');
  btn.addEventListener('click', () => {
    if (S.leidas[sec.id]) return;
    S.leidas[sec.id] = Date.now();
    guardar();
    audio.caja();
    // Leer no paga: el dinero solo entra resolviendo. Sí da experiencia.
    flotante('+30 XP', btn, { color: 'var(--mint)' });
    sumarXP(30);
    marcarActividad();
    btn.disabled = true;
    btn.classList.remove('mint');
    btn.textContent = '✅ Sección completada';
    emitir('progreso');
    revisarLogros();
  });

  tipografiar([host]).then(() => {
    if (ancla) resaltar(host, ancla);
  });
}

function resaltar(host, id) {
  const el = host.querySelector('#' + CSS.escape(id));
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('destacado');
  void el.offsetWidth;
  el.classList.add('destacado');
  setTimeout(() => el.classList.remove('destacado'), 2200);
}
