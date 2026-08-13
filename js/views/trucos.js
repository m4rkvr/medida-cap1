/* ============================================================
   views/trucos.js — el recetario

   Dos modos sobre el mismo material:
     · Lista    — para hojear y buscar, agrupado por familia.
     · Practicar— tipo Anki: sale el disparador ("cuándo se usa"),
                  tú recitas el procedimiento y lo calificas. Va al
                  mismo SM-2 que el resto, con claves 'truco:<id>'.
   ============================================================ */

import { S, guardar, sumarXP, emitir, marcarActividad } from '../store.js';
import { md, mdInline, tipografiar } from '../math.js';
import { TRUCOS, FAMILIAS, TOTAL_TRUCOS } from '../../content/trucos.js';
import { ejercicio, problema } from '../../content/ejercicios.js';
import { GRADOS, calificar } from '../srs.js';
import * as audio from '../audio.js';
import { toast, flotante, confeti, sacudir } from '../fx.js';

const clave = id => 'truco:' + id;

/** Enlace al ejercicio donde aparece el truco. */
function chipDonde(k) {
  const esP = k.startsWith('p');
  const n = Number(esP ? k.slice(1) : k);
  const e = esP ? problema(n) : ejercicio(n);
  if (!e) return '';
  return `<a class="truco-donde" href="#/${esP ? 'pr' : 'ej'}/${n}"
    title="${e.titulo.replace(/"/g, '')}">${esP ? 'P' : 'E'}${n}</a>`;
}

function estadoDe(id) {
  const e = S.srs[clave(id)];
  if (!e) return { txt: 'sin ver', cls: 'nueva' };
  if (e.int >= 21) return { txt: 'dominado', cls: 'madura' };
  if (e.due <= Date.now()) return { txt: 'toca', cls: 'vencida' };
  return { txt: `${e.int < 1 ? '<1' : Math.round(e.int)} d`, cls: '' };
}

/* ------------------------------------------------------------ vista */

export function vistaTrucos(host) {
  let fam = S.ajustes.trucoFam || 'todas';
  if (fam !== 'todas' && !FAMILIAS[fam]) fam = 'todas';

  const lista = () => fam === 'todas' ? TRUCOS : TRUCOS.filter(t => t.fam === fam);

  const cuenta = {
    vistos: TRUCOS.filter(t => S.srs[clave(t.id)]).length,
    dominados: TRUCOS.filter(t => (S.srs[clave(t.id)] || {}).int >= 21).length
  };

  const ficha = t => {
    const f = FAMILIAS[t.fam];
    const est = estadoDe(t.id);
    return `
    <article class="truco" data-truco="${t.id}" style="--tc:${f.color}">
      <header class="truco-cab">
        <span class="truco-fam">${f.ico}</span>
        <h3>${mdInline(t.nombre)}</h3>
        <span class="truco-estado ${est.cls}">${est.txt}</span>
      </header>

      <div class="truco-cuando">
        <span class="truco-etq">Cuándo</span>
        ${md(t.cuando)}
      </div>

      <button class="btn ghost peq" data-abrir="${t.id}">Ver el procedimiento</button>

      <div class="truco-cuerpo" data-cuerpo="${t.id}" hidden>
        <ol class="truco-pasos">${t.pasos.map(p => `<li>${md(p)}</li>`).join('')}</ol>
        ${t.ojo ? `<div class="truco-ojo"><span>Ojo</span>${md(t.ojo)}</div>` : ''}
        ${(t.donde || []).length ? `<div class="truco-dondes">
          <span class="muted">Aparece en</span>${t.donde.map(chipDonde).join('')}
        </div>` : ''}
      </div>
    </article>`;
  };

  host.innerHTML = `
  <div class="pagina trucos">
    <header class="pg-hero">
      <div class="pg-hero-ico">🧰</div>
      <div>
        <div class="pg-kicker">Recetario · ${TOTAL_TRUCOS} movimientos</div>
        <h1 class="pg-titulo">Trucos y herramientas</h1>
        <p class="pg-resumen">No son teoremas: son los movimientos que se repiten en los ejercicios. Delante, cuándo se usa cada uno; detrás, el procedimiento y la trampa clásica.</p>
      </div>
    </header>

    <div class="tr-barra">
      <div class="tr-cuenta">
        <b>${cuenta.dominados}</b> dominados · <b>${cuenta.vistos}</b> vistos de ${TOTAL_TRUCOS}
      </div>
      <button class="btn gold" data-practicar>🎴 Practicar en modo tarjeta</button>
    </div>

    <div class="ej-filtros">
      <button class="filtro ${fam === 'todas' ? 'activo' : ''}" data-fam="todas">Todas</button>
      ${Object.entries(FAMILIAS).map(([k, f]) =>
        `<button class="filtro ${fam === k ? 'activo' : ''}" data-fam="${k}">${f.ico} ${f.nombre}</button>`
      ).join('')}
    </div>

    <div class="truco-lista" data-lista>${lista().map(ficha).join('')}</div>
  </div>`;

  function enlazar() {
    host.querySelectorAll('[data-abrir]').forEach(b => {
      b.addEventListener('click', () => {
        const cuerpo = host.querySelector(`[data-cuerpo="${b.dataset.abrir}"]`);
        const abierto = !cuerpo.hidden;
        cuerpo.hidden = abierto;
        b.textContent = abierto ? 'Ver el procedimiento' : 'Ocultar';
        audio.desplegar(!abierto);
        if (!abierto) { cuerpo.classList.add('aparece'); tipografiar([cuerpo]); }
      });
    });
  }

  host.querySelectorAll('[data-fam]').forEach(b => {
    b.addEventListener('click', () => {
      host.querySelectorAll('[data-fam]').forEach(x => x.classList.remove('activo'));
      b.classList.add('activo');
      fam = b.dataset.fam;
      S.ajustes.trucoFam = fam;
      guardar();
      audio.click();
      host.querySelector('[data-lista]').innerHTML = lista().map(ficha).join('');
      enlazar();
      tipografiar([host.querySelector('[data-lista]')]);
    });
  });

  host.querySelector('[data-practicar]').addEventListener('click', () => {
    practicar(host, lista());
  });

  enlazar();
  tipografiar([host]);
}

/* ------------------------------------------------------------ modo tarjeta */

function practicar(host, mazo) {
  if (!mazo.length) return;

  // Primero lo vencido y lo nuevo; el resto, barajado
  const ahora = Date.now();
  const orden = mazo.slice().sort((a, b) => {
    const ea = S.srs[clave(a.id)], eb = S.srs[clave(b.id)];
    const pa = !ea ? 1 : ea.due <= ahora ? 0 : 2;
    const pb = !eb ? 1 : eb.due <= ahora ? 0 : 2;
    return pa - pb || Math.random() - 0.5;
  });

  let i = 0, revelada = false;
  const ses = { vistas: 0, aciertos: 0 };

  host.innerHTML = `
  <div class="pagina trucos-practica">
    <div class="tp-barra">
      <button class="tp-salir" data-salir title="Salir">✕</button>
      <div class="tp-progreso"><i data-barra style="width:0%"></i></div>
      <div class="tp-contador"><b data-i>1</b>/${orden.length}</div>
    </div>
    <div class="tp-mesa" data-mesa></div>
  </div>`;

  const mesa = host.querySelector('[data-mesa]');

  function pintar() {
    if (i >= orden.length) return terminar();
    const t = orden[i];
    const f = FAMILIAS[t.fam];
    revelada = false;

    host.querySelector('[data-i]').textContent = i + 1;
    host.querySelector('[data-barra]').style.width = (i / orden.length * 100) + '%';

    mesa.innerHTML = `
      <div class="tp-carta entra" style="--tc:${f.color}">
        <div class="tp-fam">${f.ico} ${f.nombre}</div>
        <div class="tp-cuando">${md(t.cuando)}</div>
        <p class="tp-instruccion">¿Qué haces? Recita el procedimiento antes de darle la vuelta.</p>

        <button class="btn mint big" data-revelar>Revelar <kbd>espacio</kbd></button>

        <div class="tp-detras" data-detras hidden>
          <h3>${mdInline(t.nombre)}</h3>
          <ol class="truco-pasos">${t.pasos.map(p => `<li>${md(p)}</li>`).join('')}</ol>
          ${t.ojo ? `<div class="truco-ojo"><span>Ojo</span>${md(t.ojo)}</div>` : ''}
        </div>

        <div class="gb-grados" data-grados hidden>
          ${GRADOS.map(g => `
            <button class="grado" data-g="${g.g}" style="--gc:${g.color}">
              <span class="grado-txt">${g.txt}</span>
              <span class="grado-meta">${g.xp ? '+' + g.xp + ' XP' : '—'}<kbd>${g.tecla}</kbd></span>
            </button>`).join('')}
        </div>
      </div>`;

    audio.repartir();
    mesa.querySelector('[data-revelar]').addEventListener('click', revelar);
    mesa.querySelectorAll('[data-g]').forEach(b =>
      b.addEventListener('click', () => calificarTruco(Number(b.dataset.g))));
    tipografiar([mesa]);
  }

  function revelar() {
    if (revelada) return;
    revelada = true;
    mesa.querySelector('[data-revelar]').hidden = true;
    const d = mesa.querySelector('[data-detras]');
    d.hidden = false;
    d.classList.add('aparece');
    mesa.querySelector('[data-grados]').hidden = false;
    audio.voltear();
    tipografiar([d]);
  }

  function calificarTruco(g) {
    if (!revelada) return;
    const t = orden[i];
    calificar(clave(t.id), g);
    ses.vistas++;
    if (g === 0) { audio.fallo(); sacudir(mesa.querySelector('.tp-carta')); }
    else { ses.aciertos++; audio.acierto(); }

    const grado = GRADOS[g];
    if (grado.xp) {
      flotante(`+${grado.xp} XP`, mesa.querySelector(`[data-g="${g}"]`),
        { tam: 18, color: 'var(--mint)' });
      sumarXP(grado.xp);
    }
    marcarActividad();
    guardar();
    emitir('progreso');
    i++;
    setTimeout(pintar, 200);
  }

  function terminar() {
    const pct = ses.vistas ? Math.round(ses.aciertos / ses.vistas * 100) : 0;
    if (pct >= 80) confeti(50, 0.32);
    mesa.innerHTML = `
      <div class="tp-final">
        <div class="final-ico">${pct >= 80 ? '🎉' : '💪'}</div>
        <h2>${ses.aciertos} de ${ses.vistas}</h2>
        <p class="muted">${pct} % de acierto. Lo que fallaste vuelve pronto; lo que dominas se aleja.</p>
        <div class="tp-final-btns">
          <button class="btn gold" data-otra>Otra ronda</button>
          <a class="btn ghost" href="#/trucos">Volver al recetario</a>
        </div>
      </div>`;
    const otra = mesa.querySelector('[data-otra]');
    if (otra) otra.addEventListener('click', () => vistaTrucos(host));
  }

  function teclas(ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (!host.querySelector('.trucos-practica')) {
      window.removeEventListener('keydown', teclas);
      return;
    }
    if (ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault();
      revelada ? calificarTruco(2) : revelar();
    } else if (['1', '2', '3', '4'].includes(ev.key) && revelada) {
      ev.preventDefault();
      calificarTruco(Number(ev.key) - 1);
    } else if (ev.key === 'Escape') {
      vistaTrucos(host);
    }
  }
  window.addEventListener('keydown', teclas);

  host.querySelector('[data-salir]').addEventListener('click', () => vistaTrucos(host));
  pintar();
}
