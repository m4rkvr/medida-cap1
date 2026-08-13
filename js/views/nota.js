/* ============================================================
   views/nota.js — simulador de nota

   Muestra la nota que da tu avance real y deja moverla: cada barra
   simula "¿y si tuviera tantos hechos?" sin tocar nada guardado.
   ============================================================ */

import { tipografiar } from '../math.js';
import {
  PESOS, EXIGENCIA, CURVA, NOTA_MIN, NOTA_APRUEBA, NOTA_MAX, ETIQUETAS,
  totales, hechos, logro, nota, notaExacta, fmt, cuantoFalta, colorNota,
  curva, fraccionParaNota, fraccionEquivalente, marginal
} from '../nota.js';
import * as audio from '../audio.js';

const OBJETIVOS = [4.0, 5.0, 5.5, 6.0, 7.0];

/* ------------------------------------------------------------ el gráfico

   Eje vertical: la nota, de 1,0 a 7,0. Eje horizontal: qué fracción del
   capítulo llevas (contando lo mismo en los tres frentes). La línea gruesa
   es la escala real, curvada; la punteada, la escala lineal de antes, para
   que se vea de un vistazo qué cambia.                                    */

const G = { w: 720, h: 300, l: 46, r: 20, t: 14, b: 34 };
const gx = p => G.l + Math.min(1, Math.max(0, p)) * (G.w - G.l - G.r);
const gy = n => G.t + (NOTA_MAX - n) / (NOTA_MAX - NOTA_MIN) * (G.h - G.t - G.b);

/** Bandas de color por tramo de nota, del rojo al verde. */
const BANDAS = [
  [1.0, 4.0, 'var(--red)',   .07],
  [4.0, 5.0, '#ff9a3c',      .07],
  [5.0, 6.0, 'var(--gold)',  .07],
  [6.0, 7.0, 'var(--mint)',  .09]
];

function camino(fn, pasos = 120) {
  const pts = [];
  for (let i = 0; i <= pasos; i++) {
    const x = i / pasos;
    pts.push(`${gx(x).toFixed(1)},${gy(fn(x)).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
}

function graficoSVG() {
  const bandas = BANDAS.map(([a, b, c, o]) =>
    `<rect x="${G.l}" y="${gy(b)}" width="${G.w - G.l - G.r}" height="${gy(a) - gy(b)}"
           fill="${c}" opacity="${o}"/>`).join('');

  const rejillaY = [1, 2, 3, 4, 5, 6, 7].map(n => `
    <line class="${n === 4 ? 'g-corte' : 'g-rejilla'}"
          x1="${G.l}" y1="${gy(n)}" x2="${G.w - G.r}" y2="${gy(n)}"/>
    <text class="g-etq-y" x="${G.l - 9}" y="${gy(n) + 4}">${fmt(n)}</text>`).join('');

  const rejillaX = [0, 25, 50, 75, 100].map(pc => `
    <line class="g-rejilla tenue" x1="${gx(pc / 100)}" y1="${G.t}"
          x2="${gx(pc / 100)}" y2="${G.h - G.b}"/>
    <text class="g-etq-x" x="${gx(pc / 100)}" y="${G.h - G.b + 17}">${pc} %</text>`).join('');

  // Dónde cae cada nota entera sobre la curva: los puntos de referencia
  const hitos = [2, 3, 4, 5, 6].map(n =>
    `<circle class="g-hito" cx="${gx(fraccionParaNota(n))}" cy="${gy(n)}" r="2.6"/>`).join('');

  return `
  <svg class="nt-svg" viewBox="0 0 ${G.w} ${G.h}" preserveAspectRatio="xMidYMid meet"
       role="img" aria-label="Curva de la nota frente al avance en el capítulo">
    ${bandas}
    ${rejillaX}
    ${rejillaY}

    <path class="g-lineal" d="${camino(x => notaExacta(x))}"/>
    <path class="g-curva"  d="${camino(x => notaExacta(curva(x)))}"/>
    ${hitos}

    <line class="g-guia" data-guia-v x1="0" y1="0" x2="0" y2="0"/>
    <line class="g-guia" data-guia-h x1="0" y1="0" x2="0" y2="0"/>
    <circle class="g-tu-halo" data-tu-halo cx="-99" cy="-99" r="11"/>
    <circle class="g-tu"      data-tu      cx="-99" cy="-99" r="5.5"/>
    <g data-etiqueta transform="translate(-99,-99)">
      <rect class="g-globo" x="-24" y="-32" width="48" height="23" rx="6"/>
      <text class="g-globo-txt" data-tu-txt x="0" y="-16">1,0</text>
    </g>

    <text class="g-eje-x" x="${(G.l + G.w - G.r) / 2}" y="${G.h - 3}">
      capítulo completado
    </text>
  </svg>`;
}

/** Cuánto capítulo cuesta cada nota entera, y cuánto el salto anterior. */
function escalonesHTML() {
  let prev = 0;
  return [1, 2, 3, 4, 5, 6, 7].map(n => {
    const x = fraccionParaNota(n);
    const salto = x - prev;
    prev = x;
    return `
    <div class="esc-fila ${n === 4 ? 'aprueba' : ''}">
      <span class="esc-nota" style="color:${colorNota(n)}">${fmt(n)}</span>
      <span class="esc-barra"><i style="width:${(x * 100).toFixed(1)}%;
        background:${colorNota(n)}"></i></span>
      <span class="esc-pct">${(x * 100).toFixed(0)} %</span>
      <span class="esc-salto">${n === 1 ? '—' : `+${(salto * 100).toFixed(0)} pts`}</span>
    </div>`;
  }).join('');
}

/** La regla 1–7 con tu marcador: la lectura más rápida de todas. */
function reglaHTML() {
  const marcas = [1, 2, 3, 4, 5, 6, 7].map(n =>
    `<span class="rg-marca" style="left:${(n - 1) / 6 * 100}%">${n}</span>`).join('');
  return `
  <div class="nt-regla">
    <div class="rg-barra">
      ${BANDAS.map(([a, b, c]) => `<i style="left:${(a - 1) / 6 * 100}%;
         width:${(b - a) / 6 * 100}%; background:${c}"></i>`).join('')}
      <span class="rg-4" title="4,0 · aprobado"></span>
      <span class="rg-tu" data-regla-tu style="left:0%"><b data-regla-txt>1,0</b></span>
    </div>
    <div class="rg-marcas">${marcas}</div>
  </div>`;
}

export function vistaNota(host) {
  const tot = totales();
  const real = hechos();
  const notaReal = nota(logro(real, tot));

  // Copia con la que se juega; nunca se guarda
  let sim = Object.assign({}, real);

  const barra = k => {
    const et = ETIQUETAS[k];
    return `
    <div class="nt-frente" data-frente="${k}">
      <div class="nt-frente-cab">
        <span class="nt-frente-nombre">${et.ico} ${et.nombre}</span>
        <span class="nt-peso">pesa ${Math.round(PESOS[k] * 100)} %</span>
      </div>
      <input class="nt-rango" type="range" min="0" max="${tot[k]}" value="${sim[k]}"
             data-rango="${k}" aria-label="${et.nombre}">
      <div class="nt-frente-pie">
        <span><b data-cuenta="${k}">${sim[k]}</b> / ${tot[k]}</span>
        <span class="nt-marginal" data-marginal="${k}"></span>
        <span class="nt-real">tienes ${real[k]}</span>
      </div>
    </div>`;
  };

  host.innerHTML = `
  <div class="pagina nota">
    <header class="pg-hero">
      <div class="pg-hero-ico">🎯</div>
      <div>
        <div class="pg-kicker">Escala 1,0 – 7,0 · exigencia ${Math.round(EXIGENCIA * 100)} %</div>
        <h1 class="pg-titulo">Simulador de nota</h1>
        <p class="pg-resumen">Esta es la nota que da tu avance en el capítulo. Mueve las barras para ver qué pasaría si resolvieras más, sin que se guarde nada.</p>
      </div>
    </header>

    <section class="nt-marcador">
      <div class="nt-nota" data-nota-caja>
        <div class="nt-nota-num" data-nota>${fmt(notaReal)}</div>
        <div class="nt-nota-txt" data-nota-txt></div>
      </div>
      ${reglaHTML()}
    </section>

    <section class="nt-grafico">
      ${graficoSVG()}
      <div class="nt-leyenda">
        <span class="lg lg-curva">escala real (curvada)</span>
        <span class="lg lg-lineal">escala lineal, la de antes</span>
        <span class="lg lg-tu">dónde estás</span>
      </div>
      <p class="muted nt-grafico-pie" data-grafico-pie></p>
    </section>

    <section class="nt-medidor">
      <div class="nt-medidor-barra">
        <i data-logro style="width:0%"></i>
        <span class="nt-corte" style="left:${EXIGENCIA * 100}%" title="${Math.round(EXIGENCIA * 100)} % = 4,0"></span>
      </div>
      <div class="nt-medidor-pie">
        <span>logro <b data-pct>0</b> %</span>
        <span class="nt-corte-txt">la marca es el 4,0</span>
      </div>
    </section>

    <div class="nt-aviso" data-aviso hidden>
      <span>Estás simulando. Tu nota real es <b>${fmt(notaReal)}</b>.</span>
      <button class="btn peq" data-reset>Volver a lo real</button>
    </div>

    <section class="nt-frentes">
      ${Object.keys(PESOS).map(barra).join('')}
    </section>

    <section>
      <h2 class="pg-h2">Qué te falta para cada nota</h2>
      <p class="muted nt-nota-tabla-sub">Contando solo ese frente y dejando los demás como están <b>ahora mismo</b>.</p>
      <div class="nt-tabla" data-tabla></div>
    </section>

    <section>
      <h2 class="pg-h2">Lo que cuesta cada escalón</h2>
      <p class="muted">Cuánto del capítulo hay que llevar para cada nota, y cuánto cuesta el salto anterior. El precio sube siempre.</p>
      <div class="nt-escalones">${escalonesHTML()}</div>
    </section>

    <section class="nt-formula">
      <h2 class="pg-h2">Cómo se calcula</h2>
      <p>Cada frente aporta su fracción, pero <b>pasada por una curva</b>: los primeros
         ejercicios de un capítulo enseñan el grueso de los trucos y los últimos son
         variaciones de lo que ya sabes hacer, así que no pueden valer lo mismo.</p>
      <p class="nt-eq">$$\\mathrm{curva}(x)=\\frac{\\log(1+${CURVA}x)}{\\log ${CURVA + 1}}$$</p>
      <p>Vale $0$ en $0$ y $1$ en $1$, sube deprisa al principio y se aplana al final.
         El logro es la media ponderada de los tres frentes ya curvados:</p>
      <p class="nt-eq">$$p=${Object.keys(PESOS).map(k => `${PESOS[k].toFixed(2)}\\,\\mathrm{curva}\\!\\left(\\frac{\\text{${ETIQUETAS[k].nombre.toLowerCase()}}}{${tot[k]}}\\right)`).join('+')}$$</p>
      <p>Y la nota sale de la escala con exigencia del ${Math.round(EXIGENCIA * 100)} %, lineal a trozos:</p>
      <p class="nt-eq">$$N(p)=\\begin{cases} 1{,}0+3{,}0\\,\\dfrac{p}{${EXIGENCIA}} & p<${EXIGENCIA}\\\\[6pt] 4{,}0+3{,}0\\,\\dfrac{p-${EXIGENCIA}}{1-${EXIGENCIA}} & p\\ge${EXIGENCIA}\\end{cases}$$</p>
      <p class="muted">Como la curva es cóncava, <b>repartir el esfuerzo entre los tres frentes rinde más</b>
         que vaciar uno solo: leer una sección cuando llevas cero teoría vale mucho más que
         el ejercicio número cuarenta.</p>
    </section>
  </div>`;

  const $ = s => host.querySelector(s);

  function pintar() {
    const p = logro(sim, tot);
    const n = nota(p);
    const exacta = notaExacta(p);
    const simulando = Object.keys(sim).some(k => sim[k] !== real[k]);
    const color = colorNota(n);

    $('[data-nota]').textContent = fmt(n);
    $('[data-nota-caja]').style.setProperty('--nc', color);
    $('[data-nota-txt]').textContent =
      n >= 6.5 ? 'dominado' : n >= NOTA_APRUEBA ? 'aprobado' : 'todavía no';
    $('[data-logro]').style.width = (p * 100).toFixed(1) + '%';
    $('[data-pct]').textContent = Math.round(p * 100);
    $('[data-aviso]').hidden = !simulando;

    /* ---- la regla 1–7 ---- */
    const enRegla = (exacta - NOTA_MIN) / (NOTA_MAX - NOTA_MIN) * 100;
    const marca = $('[data-regla-tu]');
    marca.style.left = enRegla.toFixed(2) + '%';
    marca.style.setProperty('--nc', color);
    $('[data-regla-txt]').textContent = fmt(n);

    /* ---- el punto sobre la curva ----
       Se coloca en la fracción uniforme equivalente a tu logro, así que cae
       EXACTAMENTE sobre la línea dibujada, no al lado. */
    const x = fraccionEquivalente(p);
    const cx = gx(x), cy = gy(exacta);
    $('[data-tu]').setAttribute('cx', cx);
    $('[data-tu]').setAttribute('cy', cy);
    $('[data-tu]').setAttribute('fill', color);
    $('[data-tu-halo]').setAttribute('cx', cx);
    $('[data-tu-halo]').setAttribute('cy', cy);
    $('[data-tu-halo]').setAttribute('fill', color);
    const gv = $('[data-guia-v]');
    gv.setAttribute('x1', cx); gv.setAttribute('x2', cx);
    gv.setAttribute('y1', cy); gv.setAttribute('y2', G.h - G.b);
    const gh = $('[data-guia-h]');
    gh.setAttribute('x1', G.l); gh.setAttribute('x2', cx);
    gh.setAttribute('y1', cy);  gh.setAttribute('y2', cy);
    // El globo se despega del borde izquierdo cuando el punto está muy abajo
    $('[data-etiqueta]').setAttribute('transform',
      `translate(${Math.max(G.l + 26, Math.min(G.w - G.r - 26, cx))},${Math.max(G.t + 34, cy)})`);
    $('[data-tu-txt]').textContent = fmt(n);
    $('[data-tu-txt]').setAttribute('fill', color);

    /* ---- el pie que explica la curva con TUS números ---- */
    const sigNota = Math.min(NOTA_MAX, Math.floor(exacta) + 1);
    const faltaX = Math.max(0, fraccionParaNota(sigNota) - x);
    $('[data-grafico-pie]').innerHTML = exacta >= NOTA_MAX - 1e-9
      ? 'Capítulo entero. No queda nada que subir.'
      : `Llevas el equivalente a un <b>${(x * 100).toFixed(0) } %</b> del capítulo. ` +
        `Para el <b>${fmt(sigNota)}</b> te falta otro <b>${(faltaX * 100).toFixed(0)} %</b> ` +
        `— y el escalón siguiente costará más que este.`;

    /* ---- lo que vale la siguiente unidad de cada frente ---- */
    const marg = marginal(sim, tot);
    for (const k of Object.keys(PESOS)) {
      host.querySelector(`[data-cuenta="${k}"]`).textContent = sim[k];
      host.querySelector(`[data-frente="${k}"]`).classList.toggle('tocado', sim[k] !== real[k]);
      const cel = host.querySelector(`[data-marginal="${k}"]`);
      cel.textContent = marg[k] > 0.0005 ? `el siguiente: +${fmt2(marg[k])}` : 'completo';
      cel.classList.toggle('lleno', !(marg[k] > 0.0005));
    }
  }

  /** Dos decimales con coma: los incrementos son pequeños y uno no basta. */
  function fmt2(x) { return x.toFixed(2).replace('.', ','); }

  function pintarTabla() {
    const filas = OBJETIVOS.map(obj => {
      const alcanzada = nota(logro(real, tot)) >= obj - 1e-9;
      const celdas = Object.keys(PESOS).map(k => {
        if (alcanzada) return `<td class="ok">—</td>`;
        const falta = cuantoFalta(k, obj, real, tot);
        return falta === null
          ? `<td class="no">no llega</td>`
          : `<td><b>+${falta}</b></td>`;
      }).join('');
      return `<tr class="${alcanzada ? 'lograda' : ''}">
        <th>${fmt(obj)}${alcanzada ? ' ✅' : ''}</th>${celdas}</tr>`;
    }).join('');

    $('[data-tabla]').innerHTML = `
      <table>
        <thead><tr><th>Nota</th>${
          Object.keys(PESOS).map(k => `<th>${ETIQUETAS[k].ico}<span>${ETIQUETAS[k].nombre}</span></th>`).join('')
        }</tr></thead>
        <tbody>${filas}</tbody>
      </table>`;
  }

  // El deslizador suena, y el tono sube con el valor: se oye hacia dónde vas
  // sin mirar el número. Un paso de cada dos, para que arrastrar no crepite.
  let ultimoPaso = -1;
  host.querySelectorAll('[data-rango]').forEach(r => {
    r.addEventListener('input', () => {
      const k = r.dataset.rango;
      sim[k] = Number(r.value);
      const p = Number(r.max) ? Number(r.value) / Number(r.max) : 0;
      const paso = Math.round(p * 24);
      if (paso !== ultimoPaso) { ultimoPaso = paso; audio.deslizador(p); }
      pintar();
    });
  });

  $('[data-reset]').addEventListener('click', () => {
    sim = Object.assign({}, real);
    host.querySelectorAll('[data-rango]').forEach(r => { r.value = real[r.dataset.rango]; });
    audio.click();
    pintar();
  });

  pintar();
  pintarTabla();
  tipografiar([host]);
}
