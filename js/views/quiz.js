/* ============================================================
   views/quiz.js — "Ronda relámpago"
   Contrarreloj con las tarjetas cerradas (V/F y opción múltiple).
   No toca la agenda del SRS: es puro casino.
   ============================================================ */

import { S, guardar, sumarXP, emitir, marcarActividad } from '../store.js';
import { md, mdInline, tipografiar } from '../math.js';
import { TODAS, MAZOS } from '../../content/cards.js';
import { REFS, etiquetaCorta, etiquetaRef } from '../../content/index.js';
import * as audio from '../audio.js';
import { confeti, lluviaMonedas, flotante, sacudir, destello, toast, monedasVolando } from '../fx.js';
import { revisar as revisarLogros } from '../logros.js';

const DURACION = 90;          // segundos
const CERRADAS = () => TODAS.filter(c => c.tipo === 'vf' || c.tipo === 'opcion');

function barajar(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function vistaQuiz(host) {
  const banco = CERRADAS();

  host.innerHTML = `
  <div class="pagina estrecha center quiz-intro">
    <div class="quiz-ico">⚡</div>
    <h1>Ronda relámpago</h1>
    <p class="muted">
      ${DURACION} segundos. Preguntas de verdadero/falso y opción múltiple sobre todo el capítulo,
      escogidas al azar entre ${banco.length}. Cada acierto suma tiempo y sube el multiplicador;
      cada fallo lo resetea. <b>No afecta a tu agenda de repaso</b>: aquí solo se juega.
    </p>
    <div class="quiz-premios">
      <div><b>+8 🪙</b><span>por acierto</span></div>
      <div><b>+2 s</b><span>por acierto</span></div>
      <div><b>×5</b><span>multiplicador máximo</span></div>
    </div>
    <button class="btn gold big" data-empezar>⚡ Empezar</button>
    <a class="btn ghost" href="#/">Volver</a>
  </div>`;

  host.querySelector('[data-empezar]').addEventListener('click', () => {
    audio.despertar();
    audio.click();
    jugar(host, barajar(banco));
  });
}

function jugar(host, banco) {
  const est = {
    i: 0, aciertos: 0, fallos: 0, racha: 0, mejorRacha: 0,
    fichas: 0, restante: DURACION, bloqueado: false
  };

  host.innerHTML = `
  <div class="quiz">
    <div class="quiz-hud">
      <div class="quiz-tiempo"><div class="qt-barra"><i data-barra style="width:100%"></i></div><b data-seg>${DURACION}</b></div>
      <div class="quiz-mult" data-mult>×1</div>
      <div class="quiz-marcador"><b data-aciertos>0</b> aciertos · <span data-fichas>0</span> 🪙</div>
    </div>
    <div class="quiz-mesa" data-mesa></div>
  </div>`;

  const mesa = host.querySelector('[data-mesa]');
  const seg = host.querySelector('[data-seg]');
  const barra = host.querySelector('[data-barra]');
  const multEl = host.querySelector('[data-mult]');

  const reloj = setInterval(() => {
    est.restante -= 1;
    seg.textContent = Math.max(0, Math.round(est.restante));
    barra.style.width = Math.max(0, est.restante / DURACION * 100) + '%';
    if (est.restante <= 10) host.querySelector('.quiz-tiempo').classList.add('urgente');
    if (est.restante <= 0) terminar();
  }, 1000);

  function mult() {
    return est.racha >= 12 ? 5 : est.racha >= 8 ? 3 : est.racha >= 5 ? 2 : est.racha >= 3 ? 1.5 : 1;
  }

  function pintar() {
    if (est.i >= banco.length) est.i = 0;         // el banco se recicla
    const c = banco[est.i];
    est.bloqueado = false;
    const m = MAZOS[c.mazo];

    const opciones = c.tipo === 'vf'
      ? `<button class="opcion" data-v="true">✔️ Verdadero</button>
         <button class="opcion" data-v="false">✖️ Falso</button>`
      : c.opciones.map((o, i) =>
          `<button class="opcion" data-v="${i}"><span class="op-letra">${'ABCD'[i]}</span><span>${mdInline(o)}</span></button>`
        ).join('');

    mesa.innerHTML = `
      <div class="carta quiz-carta entra">
        <div class="carta-cab">
          <span class="carta-mazo" style="--m:${m ? m.color : '#888'}">${m ? m.ico + ' ' + m.nombre : ''}</span>
        </div>
        <div class="carta-pregunta">${md(c.q)}</div>
        <div class="carta-opciones ${c.tipo === 'vf' ? 'vf' : ''}">${opciones}</div>
        <div class="quiz-feedback" data-fb hidden></div>
      </div>`;

    mesa.querySelectorAll('.opcion').forEach(b => {
      b.addEventListener('click', () => responder(c, c.tipo === 'vf' ? b.dataset.v === 'true' : Number(b.dataset.v), b));
    });

    audio.repartir();
    tipografiar([mesa]);
  }

  function responder(c, elegida, boton) {
    if (est.bloqueado) return;
    est.bloqueado = true;
    const bien = elegida === c.correcta;
    // Responder ya es estudiar, se acierte o no: cuenta para la racha del día.
    // Aquí y no en terminar(), que no llega a correr si te vas a mitad de ronda.
    marcarActividad();

    mesa.querySelectorAll('.opcion').forEach(b => {
      b.disabled = true;
      const v = c.tipo === 'vf' ? b.dataset.v === 'true' : Number(b.dataset.v);
      if (v === c.correcta) b.classList.add('correcta');
      else if (b === boton) b.classList.add('incorrecta');
    });

    const fb = mesa.querySelector('[data-fb]');
    fb.hidden = false;
    fb.innerHTML = `${md(c.a)}${c.why ? `<div class="resp-why"><b>Por qué.</b> ${mdInline(c.why)}</div>` : ''}
      ${(c.refs || []).filter(r => REFS.has(r)).map(r =>
        `<a class="chip-ref" href="#/ref/${r}" title="${etiquetaRef(r)}">${etiquetaCorta(r)}</a>`).join('')}`;
    tipografiar([fb]);

    if (bien) {
      const antes = mult();
      est.aciertos++; est.racha++;
      if (est.racha > est.mejorRacha) est.mejorRacha = est.racha;
      const ganancia = Math.round(8 * mult());
      est.fichas += ganancia;   // marcador de la ronda, no dinero
      est.restante = Math.min(DURACION, est.restante + 2);
      sumarXP(3);
      flotante(`+${ganancia}`, boton);
      if (mult() > antes) { audio.racha(est.racha); destello('rgba(242,193,78,.18)'); }
      else audio.moneda(Math.min(12, est.racha));
    } else {
      est.fallos++; est.racha = 0;
      audio.fallo();
      sacudir(mesa.querySelector('.carta'));
    }

    host.querySelector('[data-aciertos]').textContent = est.aciertos;
    host.querySelector('[data-fichas]').textContent = est.fichas;
    multEl.textContent = '×' + mult();
    multEl.classList.toggle('activo', mult() > 1);

    setTimeout(() => { est.i++; if (est.restante > 0) pintar(); }, bien ? 900 : 2600);
  }

  function terminar() {
    clearInterval(reloj);
    const precision = est.aciertos + est.fallos > 0
      ? Math.round(est.aciertos / (est.aciertos + est.fallos) * 100) : 0;
    const bono = est.aciertos >= 20 ? 150 : est.aciertos >= 12 ? 70 : est.aciertos >= 6 ? 30 : 0;
    if (bono) sumarXP(Math.round(bono / 5));
    S.stats.mejorQuiz = Math.max(S.stats.mejorQuiz || 0, est.aciertos);
    guardar();

    host.querySelector('.quiz').innerHTML = `
      <div class="rp-final ${est.aciertos >= 20 ? 'jackpot' : ''}">
        <div class="final-ico">${est.aciertos >= 20 ? '🎰' : '⚡'}</div>
        <h1>${est.aciertos >= 20 ? '¡Ronda de leyenda!' : 'Se acabó el tiempo'}</h1>
        <div class="final-stats">
          <div class="fs"><span class="fs-n">${est.aciertos}</span><span class="fs-l">aciertos</span></div>
          <div class="fs"><span class="fs-n">${precision}%</span><span class="fs-l">precisión</span></div>
          <div class="fs"><span class="fs-n">×${est.mejorRacha >= 12 ? 5 : est.mejorRacha >= 8 ? 3 : est.mejorRacha >= 5 ? 2 : est.mejorRacha >= 3 ? 1.5 : 1}</span><span class="fs-l">mejor multiplicador</span></div>
          <div class="fs"><span class="fs-n">${est.fichas + bono}</span><span class="fs-l">fichas 🪙</span></div>
        </div>
        ${bono ? `<div class="final-bono">Bono de ronda: <b>+${bono} 🪙</b></div>` : ''}
        ${S.stats.mejorQuiz === est.aciertos && est.aciertos > 0 ? `<div class="final-bono">🏅 Nuevo récord personal</div>` : ''}
        <div class="final-acciones">
          <a class="btn gold big" href="#/quiz">⚡ Otra ronda</a>
          <a class="btn ghost" href="#/">Volver a la mesa</a>
        </div>
      </div>`;

    if (est.aciertos >= 20) { audio.jackpot(); lluviaMonedas(60); confeti(110, 0.3); }
    else { audio.fanfarriaCorta(); confeti(40, 0.32); }

    emitir('progreso');
    revisarLogros();
  }

  // Limpia el reloj si el usuario navega fuera
  const obs = new MutationObserver(() => {
    if (!document.body.contains(mesa)) { clearInterval(reloj); obs.disconnect(); }
  });
  obs.observe(document.getElementById('view'), { childList: true });

  pintar();
}
