/* ============================================================
   views/review.js — sesión de repaso SRS con capa de casino
   ============================================================ */

import { S, guardar, sumarFichas, sumarXP, marcarActividad, emitir } from '../store.js';
import { md, mdInline, tipografiar } from '../math.js';
import { GRADOS, calificar, construirCola, colaLibre, contadores } from '../srs.js';
import { MAZOS } from '../../content/cards.js';
import { etiquetaCorta, etiquetaRef, REFS } from '../../content/index.js';
import * as audio from '../audio.js';
import { confeti, lluviaMonedas, monedasVolando, flotante, sacudir, destello, toast } from '../fx.js';
import { revisar as revisarLogros } from '../logros.js';
import { navegar } from '../router.js';

/* Escalones del multiplicador: [aciertos seguidos, multiplicador] */
const ESCALONES = [[0, 1], [3, 1.5], [6, 2], [10, 3], [15, 5]];

function multiplicadorDe(racha) {
  let m = 1;
  for (const [n, x] of ESCALONES) if (racha >= n) m = x;
  return m;
}

function siguienteEscalon(racha) {
  for (const [n, x] of ESCALONES) if (racha < n) return { faltan: n - racha, x };
  return null;
}

export function vistaRepaso(host, mazo = 'todos', modo = '') {
  const info = MAZOS[mazo];
  const libre = modo === 'libre';
  let cola = libre ? colaLibre(mazo) : construirCola(mazo);

  if (!cola.length) {
    const c = contadores(mazo);
    host.innerHTML = `
      <div class="pagina estrecha center">
        <div class="vacio-ico">🧊</div>
        <h1>Nada vencido${info ? ' en ' + info.nombre : ''}</h1>
        <p class="muted">Has repasado todo lo que tocaba hoy. ${c.total - c.maduras > 0
          ? `Quedan <b>${c.total - c.maduras}</b> tarjetas por madurar, pero el algoritmo prefiere que vuelvas más tarde: repasar antes de tiempo no fija mejor.`
          : 'Todo el mazo está maduro.'}</p>
        <div class="vacio-acciones">
          <a class="btn gold big" href="#/repaso?mazo=${mazo}&modo=libre">🎲 Repaso libre (no cuenta para la agenda)</a>
          <a class="btn ghost" href="#/">Volver a la mesa</a>
        </div>
      </div>`;
    return;
  }

  /* ---------------- estado de la sesión ---------------- */
  const ses = {
    i: 0,
    total: cola.length,
    aciertos: 0,
    fallos: 0,
    racha: 0,
    mejorRacha: 0,
    fichas: 0,
    revelada: false,
    respondida: null,
    terminada: false,
    bonus: S.slot.multiplicadorSesion || 1,
    t0: Date.now()
  };

  host.innerHTML = `
  <div class="repaso">
    <div class="rp-barra">
      <a class="rp-salir" href="#/" title="Salir">✕</a>
      <div class="rp-progreso"><i style="width:0%"></i></div>
      <div class="rp-contador"><b>1</b>/${ses.total}</div>
    </div>

    <div class="rp-hud">
      <div class="rp-mult" data-mult>
        <span class="mult-x">×1</span>
        <span class="mult-sub">sin racha</span>
      </div>
      <div class="rp-mazo">${info ? info.ico + ' ' + info.nombre : '🃏 Todos los mazos'}${
        ses.bonus > 1 ? ` <span class="rp-bonus">JACKPOT ×${ses.bonus}</span>` : ''}</div>
      <div class="rp-ganancia" data-ganancia>+0 🪙</div>
    </div>

    <div class="rp-mesa" data-mesa></div>
  </div>`;

  const mesa = host.querySelector('[data-mesa]');
  const barra = host.querySelector('.rp-progreso i');
  const contador = host.querySelector('.rp-contador b');
  const multEl = host.querySelector('[data-mult]');
  const gananciaEl = host.querySelector('[data-ganancia]');

  /* ---------------- pintar una carta ---------------- */

  function pintar() {
    const carta = cola[ses.i];
    ses.revelada = false;
    ses.respondida = null;

    contador.textContent = ses.i + 1;
    barra.style.width = ((ses.i) / ses.total * 100) + '%';

    const m = MAZOS[carta.mazo];
    const nueva = !S.srs[carta.id];

    let cuerpo = '';
    if (carta.tipo === 'vf') {
      cuerpo = `
        <div class="carta-pregunta">${md(carta.q)}</div>
        <div class="carta-opciones vf">
          <button class="opcion" data-vf="true">✔️ Verdadero</button>
          <button class="opcion" data-vf="false">✖️ Falso</button>
        </div>`;
    } else if (carta.tipo === 'opcion') {
      cuerpo = `
        <div class="carta-pregunta">${md(carta.q)}</div>
        <div class="carta-opciones">
          ${carta.opciones.map((o, i) =>
            `<button class="opcion" data-op="${i}"><span class="op-letra">${'ABCD'[i]}</span><span>${mdInline(o)}</span></button>`
          ).join('')}
        </div>`;
    } else {
      cuerpo = `
        <div class="carta-pregunta">${md(carta.q)}</div>
        <button class="btn mint big carta-revelar" data-revelar>Revelar <kbd>espacio</kbd></button>`;
    }

    mesa.innerHTML = `
      <div class="carta" data-carta>
        <div class="carta-cab">
          <span class="carta-mazo" style="--m:${m ? m.color : '#888'}">${m ? m.ico + ' ' + m.nombre : ''}</span>
          ${nueva ? '<span class="carta-nueva">NUEVA</span>' : ''}
          <span class="carta-dif" title="Dificultad">${'●'.repeat(carta.dif || 1)}</span>
        </div>
        ${cuerpo}
        <div class="carta-respuesta" data-respuesta hidden>
          <div class="resp-titulo">Respuesta</div>
          <div class="resp-cuerpo">${md(carta.a)}</div>
          ${carta.why ? `<div class="resp-why"><b>Por qué.</b> ${mdInline(carta.why)}</div>` : ''}
          ${(carta.refs || []).filter(r => REFS.has(r)).length ? `
            <div class="resp-refs">
              ${(carta.refs || []).filter(r => REFS.has(r)).map(r =>
                `<a class="chip-ref" href="#/ref/${r}" title="${etiquetaRef(r)}">${etiquetaCorta(r)}</a>`).join('')}
            </div>` : ''}
        </div>
        <div class="carta-grados" data-grados hidden>
          ${GRADOS.map(g => `
            <button class="grado" data-g="${g.g}" style="--gc:${g.color}">
              <span class="grado-txt">${g.txt}</span>
              <span class="grado-meta">${g.fichas ? '+' + g.fichas + ' 🪙' : '—'}<kbd>${g.tecla}</kbd></span>
            </button>`).join('')}
        </div>
      </div>`;

    const el = mesa.querySelector('[data-carta]');
    el.classList.add('entra');
    audio.repartir();

    // Interacción
    const btnRev = mesa.querySelector('[data-revelar]');
    if (btnRev) btnRev.addEventListener('click', revelar);

    mesa.querySelectorAll('[data-vf]').forEach(b =>
      b.addEventListener('click', () => responderCerrada(b.dataset.vf === 'true', carta.correcta, b)));

    mesa.querySelectorAll('[data-op]').forEach(b =>
      b.addEventListener('click', () => responderCerrada(Number(b.dataset.op), carta.correcta, b)));

    mesa.querySelectorAll('[data-g]').forEach(b =>
      b.addEventListener('click', () => aplicar(Number(b.dataset.g))));

    tipografiar([mesa]);
  }

  /* ---------------- revelar / responder ---------------- */

  function revelar() {
    if (ses.revelada) return;
    ses.revelada = true;
    audio.voltear();
    const resp = mesa.querySelector('[data-respuesta]');
    const grados = mesa.querySelector('[data-grados]');
    const btn = mesa.querySelector('[data-revelar]');
    if (btn) btn.remove();
    resp.hidden = false;
    resp.classList.add('aparece');
    grados.hidden = false;
    tipografiar([resp]);
  }

  /** Para tarjetas cerradas (V/F y opción múltiple). */
  function responderCerrada(elegida, correcta, boton) {
    if (ses.respondida !== null) return;
    const bien = elegida === correcta;
    ses.respondida = bien;

    mesa.querySelectorAll('.opcion').forEach(b => {
      b.disabled = true;
      const v = b.dataset.vf !== undefined ? (b.dataset.vf === 'true') : Number(b.dataset.op);
      if (v === correcta) b.classList.add('correcta');
      else if (b === boton) b.classList.add('incorrecta');
    });

    if (bien) audio.acierto();
    else { audio.fallo(); sacudir(mesa.querySelector('[data-carta]')); }

    revelar();

    // En las cerradas el fallo fuerza "Otra vez": no tiene sentido
    // dejar que el usuario se autoevalúe cuando ya sabemos el resultado.
    if (!bien) {
      const grados = mesa.querySelector('[data-grados]');
      grados.querySelectorAll('.grado').forEach(b => {
        if (Number(b.dataset.g) !== 0) b.disabled = true;
      });
    }
  }

  /* ---------------- calificar y avanzar ---------------- */

  function aplicar(grado) {
    if (!ses.revelada) return;
    const carta = cola[ses.i];
    const g = GRADOS[grado];
    calificar(carta.id, grado);

    if (!S.srs[carta.id] || S.srs[carta.id].vistas === 1) S.hoy.nuevas += 1;
    S.hoy.repasos += 1;
    S.stats.totalRepasos += 1;

    if (grado === 0) {
      ses.fallos += 1;
      ses.racha = 0;
      audio.fallo();
      actualizarMult();
      // La tarjeta vuelve al final de la cola de esta sesión
      cola.push(carta);
      ses.total = cola.length;
    } else {
      ses.aciertos += 1;
      ses.racha += 1;
      S.stats.totalAciertos += 1;
      if (ses.racha > ses.mejorRacha) ses.mejorRacha = ses.racha;

      const multAntes = multiplicadorDe(ses.racha - 1);
      const mult = multiplicadorDe(ses.racha);
      const ganancia = Math.round(g.fichas * mult * ses.bonus);
      ses.fichas += ganancia;

      const cartaEl = mesa.querySelector('[data-carta]');
      const xp = Math.round(g.xp * (mult >= 2 ? 1.5 : 1));
      sumarXP(xp);   // repasar no paga dinero
      flotante(`+${xp} XP`, cartaEl, { tam: 20, color: 'var(--mint)' });

      if (mult > multAntes) {
        audio.racha(ESCALONES.findIndex(e => e[1] === mult));
        destello('rgba(242,193,78,.20)');
        toast(`Multiplicador <b>×${mult}</b>`, { icono: '🔥', tono: 'gold', ms: 1800 });
        if (mult > (S.stats.mejorMultiplicador || 0)) S.stats.mejorMultiplicador = mult;
      } else {
        audio.moneda(Math.min(12, ses.racha));
      }
      actualizarMult();
    }

    guardar();
    emitir('progreso');
    gananciaEl.textContent = `+${ses.fichas} 🪙`;

    setTimeout(avanzar, grado === 0 ? 420 : 320);
  }

  function actualizarMult() {
    const m = multiplicadorDe(ses.racha);
    const sig = siguienteEscalon(ses.racha);
    multEl.querySelector('.mult-x').textContent = '×' + m;
    multEl.querySelector('.mult-sub').textContent =
      sig ? `${sig.faltan} más → ×${sig.x}` : '¡máximo!';
    multEl.dataset.nivel = String(ESCALONES.findIndex(e => e[1] === m));
    multEl.classList.toggle('activo', m > 1);
  }

  function avanzar() {
    ses.i += 1;
    if (ses.i >= cola.length) return terminar();
    pintar();
  }

  /* ---------------- final de sesión ---------------- */

  function terminar() {
    if (ses.terminada) return;
    ses.terminada = true;
    const dur = Math.round((Date.now() - ses.t0) / 1000);
    S.hoy.tiempo += dur;
    S.stats.sesiones += 1;
    const perfecta = ses.fallos === 0 && ses.aciertos >= 10;
    if (perfecta) S.stats.jackpots += 1;
    S.slot.multiplicadorSesion = 1;
    const nuevaRacha = marcarActividad();
    guardar();

    const precision = ses.aciertos + ses.fallos > 0
      ? Math.round(ses.aciertos / (ses.aciertos + ses.fallos) * 100) : 100;

    let bonoFinal = 0;
    if (perfecta) bonoFinal = 150;
    else if (precision >= 90) bonoFinal = 60;
    else if (precision >= 75) bonoFinal = 25;

    sumarXP(20 + Math.round(bonoFinal / 5));

    host.querySelector('.repaso').innerHTML = `
      <div class="rp-final ${perfecta ? 'jackpot' : ''}">
        <div class="final-ico">${perfecta ? '🎰' : precision >= 75 ? '🎉' : '💪'}</div>
        <h1>${perfecta ? '¡JACKPOT!' : precision >= 75 ? '¡Buena mano!' : 'Sesión terminada'}</h1>
        <p class="muted">${perfecta
          ? `${ses.aciertos} tarjetas sin un solo fallo. La casa paga.`
          : `${ses.aciertos} aciertos y ${ses.fallos} fallos en ${Math.floor(dur / 60)}m ${dur % 60}s.`}</p>

        <div class="final-stats">
          <div class="fs"><span class="fs-n">${precision}%</span><span class="fs-l">precisión</span></div>
          <div class="fs"><span class="fs-n">×${multiplicadorDe(ses.mejorRacha)}</span><span class="fs-l">mejor multiplicador</span></div>
          <div class="fs"><span class="fs-n">${ses.fichas + bonoFinal}</span><span class="fs-l">fichas 🪙</span></div>
          <div class="fs"><span class="fs-n">${S.racha.dias}</span><span class="fs-l">días de racha 🔥</span></div>
        </div>

        ${bonoFinal ? `<div class="final-bono">Bono de sesión: <b>+${bonoFinal} 🪙</b></div>` : ''}
        ${nuevaRacha ? `<div class="final-bono">🔥 Racha extendida a <b>${S.racha.dias} días</b></div>` : ''}

        <div class="final-acciones">
          <a class="btn gold big" href="#/repaso?mazo=${mazo}">🃏 Otra ronda</a>
          <a class="btn ghost" href="#/">Volver a la mesa</a>
        </div>
      </div>`;

    if (perfecta) {
      audio.jackpot();
      lluviaMonedas(70);
      confeti(120, 0.28);
    } else if (precision >= 75) {
      audio.fanfarriaCorta();
      confeti(60, 0.3);
    } else {
      audio.fanfarriaCorta();
    }

    emitir('progreso');
    revisarLogros();
  }

  /* ---------------- teclado ---------------- */

  function teclas(ev) {
    // `host` es el contenedor de vistas y siempre está en el DOM: lo que hay que
    // vigilar es si esta sesión concreta sigue montada.
    if (ses.terminada || !host.querySelector('.rp-mesa')) {
      window.removeEventListener('keydown', teclas);
      return;
    }
    if (ev.metaKey || ev.ctrlKey) return;
    if (ev.key === ' ' || ev.key === 'Enter') {
      ev.preventDefault();
      if (!ses.revelada) revelar();
      else if (ses.respondida !== false) aplicar(2);
      return;
    }
    if (['1', '2', '3', '4'].includes(ev.key)) {
      ev.preventDefault();
      const g = Number(ev.key) - 1;
      if (!ses.revelada) return;
      if (ses.respondida === false && g !== 0) return;
      aplicar(g);
      return;
    }
    if (ev.key === 'Escape') navegar('/');
  }
  window.addEventListener('keydown', teclas);

  pintar();
  actualizarMult();
}
