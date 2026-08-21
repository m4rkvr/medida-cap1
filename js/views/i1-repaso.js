/* ============================================================
   views/i1-repaso.js — las dos pantallas de practicar la I1

     #/i1/vf      el banco de Cierto o Falso, con el formato del profesor
     #/i1/repaso  el repaso por cajas de Leitner sobre el mazo de la I1

   Las dos son de una sentada: aquí no se guarda nada, igual que en el
   resto de la app. Al recargar se empieza de cero, y las dos lo dicen
   en voz alta para que nadie cuente con un progreso que no existe.
   ============================================================ */

import { md, mdInline, tipografiar, esc } from '../math.js';
import { VF, vfDeBloque, TEMARIO } from '../../content/i1.js';
import { REFS, etiquetaCorta, etiquetaRef } from '../../content/index.js';
import { GRADOS, filtrar, selTodo } from '../bombo.js';
import { nuevaSesion, siguiente, calificar, progreso, terminada, CAJAS } from '../leitner.js';
import * as audio from '../audio.js';
import { confeti, sacudir, aro, chispas, destello, lluviaMonedas } from '../fx.js';

const SECS_I1 = ['s1', 's2', 's3', 's4'];

function barajar(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function chipsDeRefs(refs) {
  const ids = (refs || []).filter(id => REFS.has(id));
  if (!ids.length) return '';
  return `<div class="i1-refs"><span class="muted">Se apoya en</span>${ids.map(id =>
    `<a class="chip-ref" href="#/ref/${id}" title="${esc(etiquetaRef(id))}">${etiquetaCorta(id)}</a>`
  ).join('')}</div>`;
}

/* ============================================================
   #/i1/vf — Cierto o Falso
   ============================================================ */

export function vistaI1VF(host) {
  let bloque = 'todos';
  let mazo = barajar(VF);
  let i = 0;
  let revelada = false;
  const marcador = { aciertos: 0, fallos: 0, racha: 0, mejor: 0, falladas: [] };

  host.innerHTML = `
  <div class="pagina i1-vf">
    <a class="volver" href="#/i1">← Temario de la I1</a>

    <header class="pg-hero">
      <div class="pg-hero-ico">⚖️</div>
      <div>
        <div class="pg-kicker">La pregunta 1 de la I1 · 15 puntos en 2021</div>
        <h1 class="pg-titulo">Cierto o falso</h1>
        <p class="pg-resumen">El enunciado del profesor, literal: <em>«Determine si el enunciado es Cierto o Falso. Si es cierto, demuéstrelo; si es falso, dé un contraejemplo.»</em> Decide primero, y detrás tienes la demostración o el contraejemplo — y, cuando la hay, la hipótesis que faltaba.</p>
      </div>
    </header>

    <div class="vf-barra">
      <div class="vf-filtros" data-filtros>
        <span class="filtro-etq">Bloque</span>
        <button class="filtro activo" data-bloque="todos">Todos <b>${VF.length}</b></button>
        ${TEMARIO.map(t => `<button class="filtro" data-bloque="${t.n}" title="${esc(t.titulo)}">(${t.n}) <b>${vfDeBloque(t.n).length}</b></button>`).join('')}
      </div>
      <div class="vf-marcador" data-marcador></div>
    </div>

    <div class="vf-zona" data-zona></div>

    <p class="muted vf-aviso">Nada de esto se guarda: al recargar la página el mazo vuelve a estar entero. Si quieres una sesión que <b>termine</b>, con cajas y todo el mazo hasta dominarlo, está en <a href="#/i1/repaso">el repaso por cajas</a>.</p>
  </div>`;

  const $ = s => host.querySelector(s);
  const zona = $('[data-zona]');

  function pintarMarcador() {
    $('[data-marcador]').innerHTML = marcador.aciertos + marcador.fallos
      ? `<span class="vf-punt bien">${marcador.aciertos} ✓</span>
         <span class="vf-punt mal">${marcador.fallos} ✗</span>
         <span class="vf-punt">racha ${marcador.racha}</span>`
      : `<span class="vf-punt">${mazo.length} fichas en el mazo</span>`;
  }

  function pintar() {
    if (i >= mazo.length) return pintarFin();
    const v = mazo[i];
    revelada = false;

    zona.innerHTML = `
      <article class="vf-ficha" data-ficha>
        <div class="vf-cab">
          <span class="vf-n">${i + 1} / ${mazo.length}</span>
          <span class="vf-bloque">Bloque (${v.bloque})</span>
          <span class="vf-dif">${'★'.repeat(v.dif)}${'☆'.repeat(5 - v.dif)}</span>
        </div>

        <div class="vf-afirmacion">${md(v.afirmacion)}</div>

        <div class="vf-botones" data-botones>
          <button class="btn big vf-cierto" data-elige="true">Cierto</button>
          <button class="btn big vf-falso" data-elige="false">Falso</button>
        </div>

        <div class="vf-revelado" data-revelado hidden>
          <div class="vf-veredicto ${v.veredicto.toLowerCase()}" data-veredicto>${v.veredicto}</div>
          <div class="vf-razon">
            <div class="vf-razon-etq">${v.veredicto === 'Cierto' ? 'Demostración' : 'Contraejemplo'}</div>
            <ol class="demo-pasos">${(v.razon || []).map(p => `<li>${md(p)}</li>`).join('')}</ol>
          </div>
          ${v.hipotesisQueFalta ? `<div class="vf-falta">
            <div class="vf-falta-etq">🔑 La hipótesis que falta</div>
            ${md(v.hipotesisQueFalta)}
          </div>` : ''}
          ${chipsDeRefs(v.refs)}
          <div class="vf-siguiente">
            <button class="btn gold big" data-siguiente>Siguiente ficha →</button>
          </div>
        </div>
      </article>`;

    zona.querySelectorAll('[data-elige]').forEach(b =>
      b.addEventListener('click', () => responder(b.dataset.elige === 'true', b)));
    const sig = zona.querySelector('[data-siguiente]');
    if (sig) sig.addEventListener('click', () => { audio.click(); i++; pintar(); });

    pintarMarcador();
    tipografiar([zona]);
  }

  function responder(eligeCierto, boton) {
    if (revelada) return;
    revelada = true;
    const v = mazo[i];
    const bien = eligeCierto === (v.veredicto === 'Cierto');

    if (bien) {
      marcador.aciertos++;
      marcador.racha++;
      marcador.mejor = Math.max(marcador.mejor, marcador.racha);
      boton.classList.add('correcta');
      audio.acierto();
      chispas(boton, 10, 'var(--mint)');
    } else {
      marcador.fallos++;
      marcador.racha = 0;
      marcador.falladas.push(v);
      boton.classList.add('incorrecta');
      const otro = zona.querySelector(`[data-elige="${!eligeCierto}"]`);
      if (otro) otro.classList.add('correcta');
      audio.fallo();
      sacudir(zona.querySelector('[data-ficha]'));
    }

    zona.querySelectorAll('[data-elige]').forEach(b => { b.disabled = true; });
    const rev = zona.querySelector('[data-revelado]');
    rev.hidden = false;
    rev.classList.add('aparece');
    aro(zona.querySelector('[data-veredicto]'), bien ? 'var(--mint)' : 'var(--red)');
    tipografiar([rev]);
    pintarMarcador();
  }

  function pintarFin() {
    const total = marcador.aciertos + marcador.fallos;
    const pct = total ? Math.round(100 * marcador.aciertos / total) : 0;
    zona.innerHTML = `
      <div class="vf-fin">
        <div class="vf-fin-ico">${pct >= 90 ? '🏆' : pct >= 70 ? '👏' : '📚'}</div>
        <h2>${marcador.aciertos} de ${total}</h2>
        <p class="muted">${pct}% acertadas · mejor racha ${marcador.mejor}</p>
        ${marcador.falladas.length ? `
          <div class="vf-repasar">
            <h3>Las que fallaste</h3>
            <ul class="vf-fallidas">${marcador.falladas.map(v =>
              `<li><span class="vf-fallida-v ${v.veredicto.toLowerCase()}">${v.veredicto}</span> ${mdInline(v.afirmacion)}</li>`
            ).join('')}</ul>
            <button class="btn gold big" data-solo-fallos>Repasar solo esas ${marcador.falladas.length}</button>
          </div>` : '<p class="muted">Ni una fallada. </p>'}
        <div class="vf-fin-acciones">
          <button class="btn" data-otra-vez>Otra vuelta con el mazo entero</button>
          <a class="btn ghost" href="#/i1/repaso">🗂️ Repaso por cajas</a>
          <a class="btn ghost" href="#/i1/chuleta">📋 Chuleta</a>
        </div>
      </div>`;

    if (pct >= 90 && total >= 5) { confeti(); lluviaMonedas(); }

    const solo = zona.querySelector('[data-solo-fallos]');
    if (solo) solo.addEventListener('click', () => {
      audio.click();
      mazo = barajar(marcador.falladas);
      reiniciarMarcador();
      pintar();
    });
    zona.querySelector('[data-otra-vez]').addEventListener('click', () => {
      audio.click();
      mazo = barajar(bloque === 'todos' ? VF : vfDeBloque(bloque));
      reiniciarMarcador();
      pintar();
    });
    pintarMarcador();
    tipografiar([zona]);
  }

  function reiniciarMarcador() {
    i = 0;
    marcador.aciertos = 0; marcador.fallos = 0;
    marcador.racha = 0; marcador.mejor = 0; marcador.falladas = [];
  }

  host.querySelectorAll('[data-bloque]').forEach(b => {
    b.addEventListener('click', () => {
      host.querySelectorAll('[data-bloque]').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      bloque = b.dataset.bloque;
      mazo = barajar(bloque === 'todos' ? VF : vfDeBloque(bloque));
      reiniciarMarcador();
      audio.tick();
      pintar();
    });
  });

  pintar();
  tipografiar([host]);
}

/* ============================================================
   #/i1/repaso — las cajas de Leitner
   ============================================================ */

/** Los mazos que se pueden echar a la sesión. Todos, solo de §1 a §4. */
const MAZOS_I1 = [
  { id: 'cf',  ico: '⚖️', nombre: 'Cierto o falso',
    que: 'Las fichas con el formato de la pregunta 1', m: ['cf'] },
  { id: 'tar', ico: '🃏', nombre: 'Tarjetas de teoría',
    que: 'Definiciones, teoremas e ideas de demostración', m: ['tar'] },
  { id: 'tru', ico: '🧰', nombre: 'Trucos',
    que: 'Los movimientos que se repiten en los ejercicios', m: ['tru'] },
  { id: 'esc', ico: '🪜', nombre: 'Escalones',
    que: 'Trozos pequeños de los ejercicios grandes', m: ['esc'] },
  { id: 'todo', ico: '🎯', nombre: 'Todo lo que entra',
    que: 'Los cuatro mazos juntos, de §1 a §4', m: null }
];

function cartasDe(mazo) {
  return filtrar({ ...selTodo(), m: mazo.m, s: SECS_I1 });
}

export function vistaI1Leitner(host) {
  let est = null;
  let revelada = false;

  host.innerHTML = `
  <div class="pagina i1-repaso">
    <a class="volver" href="#/i1">← Temario de la I1</a>

    <header class="pg-hero">
      <div class="pg-hero-ico">🗂️</div>
      <div>
        <div class="pg-kicker">Repaso por cajas · una sesión que termina</div>
        <h1 class="pg-titulo">Repaso de la I1</h1>
        <p class="pg-resumen">Cada carta empieza en la caja 1 y sube cuando la aciertas; al pasar de la ${CAJAS}ª sale del mazo. La sesión acaba cuando no queda ninguna — a diferencia de la ruleta, que no termina nunca. Elige qué echas al mazo y ponte.</p>
      </div>
    </header>

    <div class="lt-zona" data-zona></div>
  </div>`;

  const zona = host.querySelector('[data-zona]');

  /* ---------------- elegir mazo ---------------- */

  function pintarEleccion() {
    zona.innerHTML = `
      <div class="lt-eleccion">
        ${MAZOS_I1.map(m => {
          const n = cartasDe(m).length;
          return `<button class="lt-mazo" data-mazo="${m.id}" ${n ? '' : 'disabled'}>
            <span class="lt-mazo-ico">${m.ico}</span>
            <span class="lt-mazo-txt">
              <b>${m.nombre}</b>
              <span>${m.que}</span>
            </span>
            <span class="lt-mazo-n">${n}</span>
          </button>`;
        }).join('')}
      </div>
      <div class="lt-nota">
        <p class="muted"><b>Los intervalos se miden en cartas, no en días.</b> Esto es un repaso de una sentada: la página no guarda nada y al recargar el mazo vuelve a estar entero. Si quieres una agenda de verdad entre días, el sitio para eso es la app de Anki.</p>
        <p class="muted">Una carta necesita <b>${CAJAS} aciertos</b> para salir del mazo (dos si la calificas <i>Fácil</i>), y vuelve a la caja 1 en cuanto la fallas.</p>
      </div>`;

    zona.querySelectorAll('[data-mazo]').forEach(b => {
      b.addEventListener('click', () => {
        const m = MAZOS_I1.find(x => x.id === b.dataset.mazo);
        const cartas = cartasDe(m);
        if (!cartas.length) return;
        audio.botonGrande();
        est = nuevaSesion(cartas);
        pintarCarta();
      });
    });
  }

  /* ---------------- la sesión ---------------- */

  function cabecera() {
    const p = progreso(est);
    return `
      <div class="lt-cab">
        <div class="lt-progreso">
          <div class="lt-barra"><span style="width:${p.porcentaje}%"></span></div>
          <div class="lt-cifras">
            <b>${p.pendientes}</b> por dominar · ${p.dominadas} de ${p.total} listas
          </div>
        </div>
        <div class="lt-cajas" title="Cuántas cartas hay en cada caja">
          ${p.cajas.map((n, k) => `<span class="lt-caja ${n ? '' : 'vacia'}">
            <b>${n}</b><span>caja ${k + 1}</span></span>`).join('')}
        </div>
      </div>`;
  }

  function pintarCarta() {
    if (terminada(est)) return pintarFin();
    const c = siguiente(est);
    if (!c) return pintarFin();
    revelada = false;

    const cerrada = c.tipo === 'vf' || c.tipo === 'opcion';

    zona.innerHTML = `
      ${cabecera()}
      <article class="lt-carta" style="--cc:${c.color}" data-carta>
        <header class="lt-carta-cab">
          <span class="lt-etiqueta">${esc(c.etiqueta)}</span>
          ${c.ruta ? `<a class="lt-donde" href="${c.ruta}">ver en su sitio →</a>` : ''}
        </header>
        ${c.sub ? `<div class="lt-sub">${mdInline(c.sub)}</div>` : ''}
        ${c.montaje ? `<div class="lt-montaje">${md(c.montaje)}</div>` : ''}
        <div class="lt-pregunta">${md(c.pregunta)}</div>

        ${cerrada ? `<div class="lt-opciones" data-opciones>
          ${c.tipo === 'vf'
            ? `<button class="btn big" data-vf="true">Cierto</button>
               <button class="btn big" data-vf="false">Falso</button>`
            : (c.opciones || []).map((o, k) =>
                `<button class="opcion" data-op="${k}">${md(o)}</button>`).join('')}
        </div>` : `<button class="btn gold big lt-mostrar" data-mostrar>Mostrar la respuesta</button>`}

        <div class="lt-respuesta" data-respuesta hidden>
          ${(c.respuesta || []).map(b => {
            const pasos = (b.pasos || []).filter(p => p && String(p).trim());
            if (!pasos.length) return '';
            return `<div class="lt-bloque">
              ${b.etq ? `<div class="lt-resp-etq">${esc(b.etq)}</div>` : ''}
              ${pasos.length > 1
                ? `<ol class="demo-pasos">${pasos.map(p => `<li>${md(p)}</li>`).join('')}</ol>`
                : `<div class="lt-resp-cuerpo">${md(pasos[0])}</div>`}
            </div>`;
          }).join('')}
          <div class="lt-grados">
            <span class="lt-grados-etq">¿Qué tal ha ido?</span>
            <div class="lt-grados-botones">
              ${GRADOS.map(g => `<button class="grado" data-grado="${g.g}"
                 style="--gc:${g.color}"><b>${g.txt}</b><span>${g.tecla}</span></button>`).join('')}
            </div>
          </div>
        </div>
      </article>`;

    const mostrar = zona.querySelector('[data-mostrar]');
    if (mostrar) mostrar.addEventListener('click', () => revelar(c));

    zona.querySelectorAll('[data-vf]').forEach(b =>
      b.addEventListener('click', () => responderCerrada(c, b.dataset.vf === 'true', b)));
    zona.querySelectorAll('[data-op]').forEach(b =>
      b.addEventListener('click', () => responderCerrada(c, Number(b.dataset.op), b)));

    zona.querySelectorAll('[data-grado]').forEach(b =>
      b.addEventListener('click', () => graduar(c, Number(b.dataset.grado), b)));

    tipografiar([zona]);
  }

  function revelar(c) {
    if (revelada) return;
    revelada = true;
    audio.voltear();
    const btn = zona.querySelector('[data-mostrar]');
    if (btn) btn.hidden = true;
    const r = zona.querySelector('[data-respuesta]');
    r.hidden = false;
    r.classList.add('aparece');
    tipografiar([r]);
  }

  function responderCerrada(c, elegida, boton) {
    if (revelada) return;
    const bien = elegida === c.correcta;
    zona.querySelectorAll('[data-vf], [data-op]').forEach(b => {
      b.disabled = true;
      const v = b.dataset.vf !== undefined ? b.dataset.vf === 'true' : Number(b.dataset.op);
      if (v === c.correcta) b.classList.add('correcta');
      else if (b === boton) b.classList.add('incorrecta');
    });
    if (bien) { audio.acierto(); chispas(boton, 8, 'var(--mint)'); }
    else { audio.fallo(); sacudir(zona.querySelector('[data-carta]')); }
    revelar(c);
    /* La respuesta ya decide sola cómo de bien ha ido, pero la calificación
       sigue siendo del usuario: acertar de casualidad no es saberlo. */
    const sugerido = zona.querySelector(`[data-grado="${bien ? 2 : 0}"]`);
    if (sugerido) sugerido.classList.add('sugerido');
  }

  function graduar(c, grado, boton) {
    if (!revelada) revelar(c);
    const res = calificar(est, c.id, grado);
    audio.click();
    if (res.dominada) { destello(boton); chispas(boton, 12, 'var(--gold)'); }
    pintarCarta();
  }

  function pintarFin() {
    const p = progreso(est);
    const limpio = p.fallos === 0;
    zona.innerHTML = `
      <div class="lt-fin">
        <div class="lt-fin-ico">${limpio ? '🏆' : '🗂️'}</div>
        <h2>Mazo dominado</h2>
        <p class="muted">${p.total} carta${p.total === 1 ? '' : 's'} · ${p.vistas} calificaciones · ${p.fallos} falladas por el camino</p>
        <div class="lt-fin-acciones">
          <button class="btn gold big" data-otro>Otro mazo</button>
          <a class="btn ghost" href="#/i1/vf">⚖️ Cierto o falso</a>
          <a class="btn ghost" href="#/i1">← Temario</a>
        </div>
      </div>`;
    confeti();
    if (limpio) lluviaMonedas();
    zona.querySelector('[data-otro]').addEventListener('click', () => {
      audio.click();
      est = null;
      pintarEleccion();
    });
  }

  /* Las teclas de siempre: 1-4 califican, espacio revela. */
  function teclas(ev) {
    if (!est || terminada(est)) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
    if (!document.body.contains(zona)) { window.removeEventListener('keydown', teclas); return; }

    if (ev.key === ' ' || ev.key === 'Enter') {
      const b = zona.querySelector('[data-mostrar]');
      if (b && !b.hidden) { ev.preventDefault(); b.click(); }
      return;
    }
    if (['1', '2', '3', '4'].includes(ev.key) && revelada) {
      const b = zona.querySelector(`[data-grado="${Number(ev.key) - 1}"]`);
      if (b) { ev.preventDefault(); b.click(); }
    }
  }
  window.addEventListener('keydown', teclas);

  pintarEleccion();
  tipografiar([host]);
}
