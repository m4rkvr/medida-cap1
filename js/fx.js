/* ============================================================
   fx.js — efectos visuales: confeti, lluvia de monedas,
   números flotantes, sacudidas, toasts.
   ============================================================ */

const capa = () => document.getElementById('fxlayer');
const contenedorToasts = () => document.getElementById('toasts');

const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------ toasts */

export function toast(texto, { icono = '✨', tono = '', ms = 2600 } = {}) {
  const cont = contenedorToasts();
  if (!cont) return;
  const el = document.createElement('div');
  el.className = 'toast' + (tono ? ' ' + tono : '');
  el.innerHTML = `<span class="toast-ico">${icono}</span><span>${texto}</span>`;
  cont.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 400);
  }, ms);
}

/* ------------------------------------------------------------ número flotante */

/** "+30 🪙" que sube y se desvanece desde un elemento. */
export function flotante(texto, origen, { color = 'var(--gold)', tam = 20 } = {}) {
  const c = capa();
  if (!c) return;
  const r = origen && origen.getBoundingClientRect
    ? origen.getBoundingClientRect()
    : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };

  const el = document.createElement('div');
  el.className = 'fx-float';
  el.textContent = texto;
  el.style.left = (r.left + r.width / 2) + 'px';
  el.style.top = (r.top + r.height / 2) + 'px';
  el.style.color = color;
  el.style.fontSize = tam + 'px';
  el.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');
  c.appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

/* ------------------------------------------------------------ monedas */

/** Monedas que salen disparadas desde un origen hacia el contador de fichas. */
export function monedasVolando(origen, cantidad = 8, destino = null) {
  if (reducido) return;
  const c = capa();
  if (!c) return;
  const o = origen && origen.getBoundingClientRect ? origen.getBoundingClientRect() : null;
  const dst = (destino || document.getElementById('hudChips'));
  const d = dst ? dst.getBoundingClientRect() : { left: innerWidth - 120, top: 20, width: 40, height: 20 };

  const x0 = o ? o.left + o.width / 2 : innerWidth / 2;
  const y0 = o ? o.top + o.height / 2 : innerHeight / 2;
  const x1 = d.left + d.width / 2;
  const y1 = d.top + d.height / 2;

  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement('div');
    el.className = 'fx-coin';
    el.textContent = '🪙';
    el.style.left = x0 + 'px';
    el.style.top = y0 + 'px';
    el.style.setProperty('--x1', (x1 - x0) + 'px');
    el.style.setProperty('--y1', (y1 - y0) + 'px');
    el.style.setProperty('--sx', (Math.random() * 160 - 80) + 'px');
    el.style.setProperty('--sy', (-60 - Math.random() * 120) + 'px');
    el.style.animationDelay = (i * 45) + 'ms';
    c.appendChild(el);
    setTimeout(() => el.remove(), 1200 + i * 45);
  }
}

/** Lluvia de monedas desde arriba (jackpot). */
export function lluviaMonedas(cantidad = 60, ms = 3200) {
  if (reducido) { toast('¡JACKPOT!', { icono: '🎰', tono: 'gold' }); return; }
  const c = capa();
  if (!c) return;
  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement('div');
    el.className = 'fx-rain';
    el.textContent = Math.random() < 0.25 ? '💰' : '🪙';
    el.style.left = (Math.random() * 100) + 'vw';
    el.style.fontSize = (18 + Math.random() * 26) + 'px';
    el.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
    el.style.animationDelay = (Math.random() * (ms / 1000) * 0.7) + 's';
    c.appendChild(el);
    setTimeout(() => el.remove(), ms + 2200);
  }
}

/* ------------------------------------------------------------ confeti */

const COLORES = ['#f2c14e', '#3ee0a5', '#ff4d6d', '#8b6cff', '#4cc9f0', '#ffd97a'];

export function confeti(cantidad = 90, origenY = 0.32) {
  if (reducido) return;
  const c = capa();
  if (!c) return;
  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement('i');
    el.className = 'fx-confeti';
    const ang = (Math.random() * Math.PI) - Math.PI / 2;
    const fuerza = 180 + Math.random() * 420;
    el.style.left = (48 + Math.random() * 4) + 'vw';
    el.style.top = (origenY * 100) + 'vh';
    el.style.background = COLORES[i % COLORES.length];
    el.style.setProperty('--dx', Math.sin(ang) * fuerza + 'px');
    el.style.setProperty('--dy', (-Math.abs(Math.cos(ang)) * fuerza * 0.7) + 'px');
    el.style.setProperty('--rot', (Math.random() * 1080 - 540) + 'deg');
    el.style.animationDuration = (1.3 + Math.random() * 1.1) + 's';
    el.style.width = (5 + Math.random() * 6) + 'px';
    el.style.height = (8 + Math.random() * 8) + 'px';
    c.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
}

/* ------------------------------------------------------------ sacudida / destello */

export function sacudir(el, fuerte = false) {
  if (!el || reducido) return;
  el.classList.remove('fx-shake', 'fx-shake-fuerte');
  void el.offsetWidth;
  el.classList.add(fuerte ? 'fx-shake-fuerte' : 'fx-shake');
  setTimeout(() => el.classList.remove('fx-shake', 'fx-shake-fuerte'), 700);
}

export function destello(color = 'rgba(242,193,78,.22)', ms = 420) {
  if (reducido) return;
  const c = capa();
  if (!c) return;
  const el = document.createElement('div');
  el.className = 'fx-flash';
  el.style.background = `radial-gradient(circle at 50% 45%, ${color}, transparent 65%)`;
  el.style.animationDuration = ms + 'ms';
  c.appendChild(el);
  setTimeout(() => el.remove(), ms + 60);
}

export function pulsar(el) {
  if (!el) return;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 500);
}

/* ============================================================
   Respuesta al tacto — lo que hace que pulsar sea agradable
   ============================================================ */

/**
 * Onda que sale del punto exacto donde pulsaste. La usa la capa global de
 * main.js sobre cualquier botón: es la mitad visual del "tock" del audio.
 */
export function onda(el, ev) {
  if (!el || reducido) return;
  const r = el.getBoundingClientRect();
  if (!r.width) return;
  const x = ev && ev.clientX != null ? ev.clientX - r.left : r.width / 2;
  const y = ev && ev.clientY != null ? ev.clientY - r.top : r.height / 2;
  // Radio: hasta la esquina más lejana, para que cubra el botón entero
  const rad = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));

  const el2 = document.createElement('span');
  el2.className = 'fx-onda';
  el2.style.left = x + 'px';
  el2.style.top = y + 'px';
  el2.style.width = el2.style.height = rad * 2 + 'px';

  // El contenedor necesita recortar la onda; se restaura si ya tenía valor
  const antes = getComputedStyle(el).position;
  if (antes === 'static') el.style.position = 'relative';
  el.classList.add('con-onda');
  el.appendChild(el2);
  setTimeout(() => el2.remove(), 620);
}

/** Chispas radiales desde un elemento: micro-celebración, sin ocupar pantalla. */
export function chispas(el, n = 10, color = 'var(--gold)') {
  if (!el || reducido) return;
  const c = capa();
  if (!c) return;
  const r = el.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2 + Math.random() * 0.5;
    const d = 26 + Math.random() * 34;
    const s = document.createElement('i');
    s.className = 'fx-chispa';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.background = color;
    s.style.setProperty('--dx', Math.cos(ang) * d + 'px');
    s.style.setProperty('--dy', Math.sin(ang) * d + 'px');
    s.style.animationDelay = (Math.random() * 60) + 'ms';
    c.appendChild(s);
    setTimeout(() => s.remove(), 800);
  }
}

/** Anillo que se expande desde un elemento: "esto ha contado". */
export function aro(el, color = 'var(--mint)') {
  if (!el || reducido) return;
  const c = capa();
  if (!c) return;
  const r = el.getBoundingClientRect();
  const a = document.createElement('span');
  a.className = 'fx-aro';
  a.style.left = (r.left + r.width / 2) + 'px';
  a.style.top = (r.top + r.height / 2) + 'px';
  a.style.width = r.width + 'px';
  a.style.height = r.height + 'px';
  a.style.borderColor = color;
  c.appendChild(a);
  setTimeout(() => a.remove(), 700);
}

/**
 * Cartel central, estilo anuncio de sala: entra de golpe, rebota y se va.
 * Reservado para hitos (rachas, escaleras cerradas, premios gordos): si sale
 * por cualquier cosa deja de significar nada.
 */
export function anuncio(texto, sub = '', { ms = 1500, tono = 'gold' } = {}) {
  const c = capa();
  if (!c) { toast(texto, { tono }); return; }
  const el = document.createElement('div');
  el.className = 'fx-anuncio ' + tono + (reducido ? ' quieto' : '');
  el.innerHTML = `<b>${texto}</b>${sub ? `<span>${sub}</span>` : ''}`;
  c.appendChild(el);
  setTimeout(() => {
    el.classList.add('sale');
    setTimeout(() => el.remove(), 380);
  }, ms);
}

/** Marco de luz recorriendo el borde de la pantalla. Solo para premios gordos. */
export function marcoDorado(ms = 2200) {
  if (reducido) return;
  const c = capa();
  if (!c) return;
  const el = document.createElement('div');
  el.className = 'fx-marco';
  el.style.animationDuration = ms + 'ms';
  c.appendChild(el);
  setTimeout(() => el.remove(), ms + 100);
}

/* ============================================================
   Refuerzo sensorial (ver js/psico.js)
   ============================================================ */

/**
 * Cuenta un número hacia arriba dígito a dígito. El dinero que sube solo
 * ante los ojos vale mucho más, psicológicamente, que aparecer ya sumado.
 */
export function contarHasta(el, desde, hasta, { ms = 700, fmt = n => Math.round(n) } = {}) {
  if (!el) return;
  if (reducido || desde === hasta) { el.textContent = fmt(hasta); return; }
  const t0 = performance.now();
  const paso = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    const suave = 1 - Math.pow(1 - k, 3);        // ease-out cúbico
    el.textContent = fmt(desde + (hasta - desde) * suave);
    if (k < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

/**
 * Panel de premio: el medidor recorre los multiplicadores y frena en el
 * que tocó. Si el resultado fue "casi", se para pegado al ×10 y lo dice.
 */
export function panelPremio({ mult, etq, tono, gordo, casi, importe, fmtImporte }) {
  const ESCALA = [1, 2, 3, 5, 10];
  const idx = Math.max(0, ESCALA.indexOf(mult));

  const el = document.createElement('div');
  el.className = 'premio' + (gordo ? ' gordo' : '') + (casi ? ' casi' : '');
  el.setAttribute('aria-live', 'polite');
  el.innerHTML = `
    <div class="premio-caja">
      <div class="premio-escala">
        ${ESCALA.map((m, i) => `<span class="premio-paso" data-i="${i}">×${m}</span>`).join('')}
      </div>
      <div class="premio-importe">${fmtImporte(importe)}</div>
      ${etq ? `<div class="premio-etq ${tono}">${etq}</div>` : ''}
      ${casi ? `<div class="premio-casi">te quedaste a un paso del ×10</div>` : ''}
    </div>`;
  (capa() || document.body).appendChild(el);

  const pasos = [...el.querySelectorAll('.premio-paso')];
  if (reducido) {
    pasos[idx].classList.add('activo');
  } else {
    // Recorre la escala y frena en el resultado
    let i = 0;
    const avanzar = () => {
      pasos.forEach(p => p.classList.remove('activo'));
      pasos[i % pasos.length].classList.add('activo');
      if (i >= idx + pasos.length) return;
      i++;
      setTimeout(avanzar, 60 + Math.pow(i, 2) * 1.6);
    };
    avanzar();
  }

  setTimeout(() => { el.classList.add('sale'); setTimeout(() => el.remove(), 400); }, gordo ? 2600 : 1900);
}
