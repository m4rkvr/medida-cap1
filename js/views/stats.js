/* ============================================================
   views/stats.js — progreso, historial y logros
   ============================================================ */

import { S, rangoDe, RANGOS, hoyISO } from '../store.js';
import { MAZOS } from '../../content/cards.js';
import { contadores, progreso } from '../srs.js';
import { LOGROS } from '../logros.js';
import { EJERCICIOS, PROBLEMAS } from '../../content/ejercicios.js';
import { SECCIONES } from '../../content/index.js';

function heatmap() {
  // Últimas 12 semanas
  const dias = 84;
  const mapa = new Map(S.historial.map(h => [h.fecha, h.repasos]));
  if (S.hoy.fecha) mapa.set(S.hoy.fecha, S.hoy.repasos);

  const hoy = new Date();
  const celdas = [];
  for (let i = dias - 1; i >= 0; i--) {
    const d = new Date(hoy);
    d.setDate(d.getDate() - i);
    const iso = hoyISO(d);
    const n = mapa.get(iso) || 0;
    const nivel = n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4;
    celdas.push(`<i class="hm n${nivel}" title="${iso}: ${n} tarjetas"></i>`);
  }
  return `<div class="heatmap">${celdas.join('')}</div>`;
}

export function vistaStats(host) {
  const r = rangoDe(S.xp);
  const c = contadores('todos');
  const precision = S.stats.totalRepasos
    ? Math.round(S.stats.totalAciertos / S.stats.totalRepasos * 100) : 0;
  const totalEj = EJERCICIOS.length + PROBLEMAS.length;
  const hechos = Object.values(S.ejercicios).filter(v => v === 'resuelto').length;

  host.innerHTML = `
  <div class="pagina">
    <header class="pg-hero">
      <div class="pg-hero-ico">📊</div>
      <div>
        <div class="pg-kicker">Tu partida</div>
        <h1 class="pg-titulo">Progreso y logros</h1>
        <p class="pg-resumen">Todo se guarda en este navegador. Puedes exportarlo desde <a href="#/ajustes">Ajustes</a>.</p>
      </div>
    </header>

    <section class="stat-rango">
      <div class="rango-ico">${r.ico}</div>
      <div class="rango-cuerpo">
        <div class="rango-nombre">Nivel ${r.nivel} · ${r.nombre}</div>
        <div class="panel-barra grande"><i style="width:${r.pct}%"></i></div>
        <div class="muted">${S.xp} XP${r.siguiente ? ` · faltan ${r.faltan} para <b>${r.siguiente.nombre}</b>` : ' · rango máximo alcanzado'}</div>
      </div>
      <div class="rango-escalera">
        ${RANGOS.map((x, i) => `<span class="esc ${S.xp >= x.xp ? 'ok' : ''}" title="${x.nombre} (${x.xp} XP)">${x.ico}</span>`).join('')}
      </div>
    </section>

    <section class="stat-grid">
      <div class="stat"><b>${S.fichas.toLocaleString('es')}</b><span>fichas 🪙</span></div>
      <div class="stat"><b>${S.racha.dias}</b><span>racha 🔥 (récord ${S.racha.record})</span></div>
      <div class="stat"><b>${S.stats.totalRepasos}</b><span>tarjetas calificadas</span></div>
      <div class="stat"><b>${precision}%</b><span>precisión global</span></div>
      <div class="stat"><b>${c.maduras}/${c.total}</b><span>tarjetas maduras 🌳</span></div>
      <div class="stat"><b>${S.stats.sesiones}</b><span>sesiones</span></div>
      <div class="stat"><b>${S.stats.jackpots}</b><span>jackpots 🎰</span></div>
      <div class="stat"><b>${hechos}/${totalEj}</b><span>ejercicios resueltos</span></div>
    </section>

    <section>
      <h2 class="pg-h2">Actividad</h2>
      <p class="muted">Últimas 12 semanas. Cada cuadro es un día; cuanto más claro, más tarjetas.</p>
      ${heatmap()}
    </section>

    <section>
      <h2 class="pg-h2">Dominio por mazo</h2>
      <div class="mazo-lista">
        ${Object.entries(MAZOS).map(([k, m]) => {
          const cc = contadores(k);
          const p = progreso(k);
          return `<a class="mazo-fila" href="#/repaso?mazo=${k}">
            <span class="mazo-ico">${m.ico}</span>
            <span class="mazo-nombre">${m.nombre}</span>
            <span class="panel-barra"><i style="width:${(p * 100).toFixed(1)}%;background:${m.color}"></i></span>
            <span class="mazo-n">${cc.maduras}/${cc.total}</span>
            <span class="side-badge ${cc.vencidas + cc.nuevas ? '' : 'zero'}">${cc.vencidas + cc.nuevas}</span>
          </a>`;
        }).join('')}
      </div>
    </section>

    <section>
      <h2 class="pg-h2">Lectura</h2>
      <div class="lectura-lista">
        ${SECCIONES.map(s => `<span class="lectura ${S.leidas[s.id] ? 'ok' : ''}">${s.ico} §${s.num} ${s.titulo} ${S.leidas[s.id] ? '✅' : ''}</span>`).join('')}
      </div>
    </section>

    <section>
      <h2 class="pg-h2">Logros <span class="muted">${LOGROS.filter(l => S.logros[l.id]).length}/${LOGROS.length}</span></h2>
      <div class="logros-grid">
        ${LOGROS.map(l => {
          const ok = !!S.logros[l.id];
          return `<div class="logro ${ok ? 'ok' : ''}">
            <div class="logro-ico">${ok ? l.ico : '🔒'}</div>
            <div class="logro-cuerpo">
              <b>${l.nombre}</b>
              <span>${l.desc}</span>
              <em>${ok ? new Date(S.logros[l.id]).toLocaleDateString('es') : `+${l.premio} 🪙`}</em>
            </div>
          </div>`;
        }).join('')}
      </div>
    </section>
  </div>`;
}
