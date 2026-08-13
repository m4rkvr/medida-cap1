/* ============================================================
   views/settings.js — ajustes, exportar/importar, reinicio
   ============================================================ */

import { S, guardar, exportar, importar, reiniciar, emitir } from '../store.js';
import { TECNICAS, activo as psicoActivo } from '../psico.js';
import * as audio from '../audio.js';
import { toast } from '../fx.js';
import { contadores } from '../srs.js';

export function vistaAjustes(host) {
  const c = contadores('todos');

  host.innerHTML = `
  <div class="pagina estrecha">
    <header class="pg-hero">
      <div class="pg-hero-ico">⚙️</div>
      <div>
        <div class="pg-kicker">Medida</div>
        <h1 class="pg-titulo">Ajustes</h1>
      </div>
    </header>

    <section class="ajuste">
      <label class="aj-fila">
        <span>
          <b>Capa de enganche</b>
          <em>Recompensas al azar, bono diario, misiones y avisos de lo que dejaste a medias.
              Son técnicas de casino apuntadas a que estudies; abajo están todas, con su nombre.
              Si la apagas, cada acción paga siempre lo mismo y desaparece el panel "Hoy".</em>
        </span>
        <input type="checkbox" data-psico ${psicoActivo() ? 'checked' : ''}>
      </label>
    </section>

    <section class="psico-plan">
      <h2 class="pg-h2">Cómo te engancha esto</h2>
      <p class="muted">El plan completo, sin letra pequeña. Cada ficha dice qué hace el casino y en qué se ha convertido aquí.</p>
      ${TECNICAS.map(t => `
        <details class="tecnica">
          <summary><b>${t.nombre}</b></summary>
          <p class="tecnica-casino"><span>En el casino</span>${t.casino}</p>
          <p class="tecnica-aqui"><span>Aquí</span>${t.aqui}</p>
        </details>`).join('')}
      <p class="muted psico-nota">Lo que <b>no</b> se ha copiado, a propósito: no se pierde dinero al fallar,
        no hay cuentas atrás agresivas y no hay cajas que se paguen con dinero real. Castigar el error
        haría que estudiaras menos, no más.</p>
    </section>

    <section class="ajuste">
      <label class="aj-fila">
        <span>
          <b>Sonido</b>
          <em>Todos los sonidos están sintetizados con Web Audio: no hay archivos que cargar.</em>
        </span>
        <input type="checkbox" data-sonido ${S.ajustes.sonido ? 'checked' : ''}>
      </label>

      <label class="aj-fila">
        <span>
          <b>Sonido de la interfaz</b>
          <em>El "tock" de los botones, el roce al pasar por encima, los barridos al cambiar
              de página y el tono de los deslizadores. Apágalo si te distrae: los sonidos de
              recompensa (monedas, campanas, premios) siguen sonando.</em>
        </span>
        <input type="checkbox" data-sonido-ui ${S.ajustes.sonidoUI !== false ? 'checked' : ''}>
      </label>

      <label class="aj-fila">
        <span>
          <b>Volumen</b>
          <em data-vol-txt>${Math.round(S.ajustes.volumen * 100)}%</em>
        </span>
        <input type="range" min="0" max="100" value="${Math.round(S.ajustes.volumen * 100)}" data-volumen>
      </label>

      <label class="aj-fila">
        <span>
          <b>Tarjetas nuevas por día</b>
          <em>Ahora mismo quedan ${c.nuevas} tarjetas sin estrenar de ${c.total}.</em>
        </span>
        <input type="number" min="1" max="60" value="${S.ajustes.nuevasPorDia}" data-nuevas>
      </label>
    </section>

    <section class="ajuste">
      <h2 class="pg-h2">Tu progreso</h2>
      <p class="muted">Se guarda en el <code>localStorage</code> de este navegador. Si borras los datos del sitio, se pierde: exporta de vez en cuando.</p>
      <div class="aj-acciones">
        <button class="btn" data-exportar>⬇️ Exportar JSON</button>
        <button class="btn" data-importar>⬆️ Importar JSON</button>
        <input type="file" accept="application/json,.json" hidden data-archivo>
      </div>
      <textarea class="aj-json" data-json readonly placeholder="Pulsa «Exportar» para volcar aquí tu progreso"></textarea>
    </section>

    <section class="ajuste peligro">
      <h2 class="pg-h2">Zona roja</h2>
      <p class="muted">Borra fichas, XP, logros, agenda de repaso y ejercicios resueltos. No se puede deshacer.</p>
      <button class="btn" data-reiniciar>🗑️ Empezar de cero</button>
    </section>
  </div>`;

  host.querySelector('[data-psico]').addEventListener('change', e => {
    S.ajustes.psico = e.target.checked;
    guardar();
    emitir('progreso');
  });

  host.querySelector('[data-sonido]').addEventListener('change', ev => {
    S.ajustes.sonido = ev.target.checked;
    guardar();
    if (S.ajustes.sonido) { audio.despertar(); audio.moneda(); }
    document.getElementById('muteBtn').textContent = S.ajustes.sonido ? '🔊' : '🔇';
  });

  host.querySelector('[data-sonido-ui]').addEventListener('change', ev => {
    S.ajustes.sonidoUI = ev.target.checked;
    guardar();
    if (ev.target.checked) { audio.despertar(); audio.alternar(true); }
  });

  const vol = host.querySelector('[data-volumen]');
  vol.addEventListener('input', ev => {
    const v = Number(ev.target.value) / 100;
    audio.ponerVolumen(v);
    host.querySelector('[data-vol-txt]').textContent = Math.round(v * 100) + '%';
  });
  vol.addEventListener('change', () => { audio.despertar(); audio.ficha(); });
  // Mientras arrastras el volumen, cada paso suena a su propio nivel
  let ultimoVol = -1;
  vol.addEventListener('input', ev => {
    const paso = Math.round(Number(ev.target.value) / 5);
    if (paso !== ultimoVol) { ultimoVol = paso; audio.tick(); }
  });

  host.querySelector('[data-nuevas]').addEventListener('change', ev => {
    const n = Math.max(1, Math.min(60, Number(ev.target.value) || 12));
    S.ajustes.nuevasPorDia = n;
    ev.target.value = n;
    guardar();
    emitir('progreso');
    audio.click();
  });

  host.querySelector('[data-exportar]').addEventListener('click', () => {
    const json = exportar();
    host.querySelector('[data-json]').value = json;
    const blob = new Blob([json], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `casino-medida-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    audio.caja();
    toast('Progreso exportado', { icono: '⬇️' });
  });

  const archivo = host.querySelector('[data-archivo]');
  host.querySelector('[data-importar]').addEventListener('click', () => archivo.click());
  archivo.addEventListener('change', async () => {
    const f = archivo.files[0];
    if (!f) return;
    try {
      importar(await f.text());
      audio.subidaNivel();
      toast('Progreso importado', { icono: '⬆️', tono: 'gold' });
    } catch (e) {
      audio.fallo();
      toast('Ese archivo no vale: ' + e.message, { icono: '⚠️', ms: 4000 });
    }
  });

  host.querySelector('[data-reiniciar]').addEventListener('click', ev => {
    const b = ev.currentTarget;
    if (b.dataset.confirmado) {
      reiniciar();
      audio.fallo();
      toast('Todo borrado. Mesa nueva.', { icono: '🗑️' });
      return;
    }
    b.dataset.confirmado = '1';
    b.textContent = '⚠️ Pulsa otra vez para confirmar';
    b.classList.add('confirmar');
    setTimeout(() => {
      delete b.dataset.confirmado;
      b.textContent = '🗑️ Empezar de cero';
      b.classList.remove('confirmar');
    }, 4000);
  });
}
