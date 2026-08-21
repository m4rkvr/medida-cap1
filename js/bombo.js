/* ============================================================
   bombo.js — el motor de la ruleta

   Todo el material del capítulo, del tipo que sea, se normaliza aquí
   a una MISMA forma de carta. A partir de ahí la ruleta no tiene que
   saber si lo que ha sacado es un escalón, una tarjeta o un problema
   de una prueba pasada: pregunta, se revela, se califica.

   Seis materiales:
     esc  escalones de los ejercicios      (content/miniejercicios.js)
     tar  tarjetas del capítulo            (content/cards.js)
     tru  trucos del recetario             (content/trucos.js)
     enu  enunciados completos             (content/ejercicios.js)
     pru  problemas de pruebas pasadas     (content/pruebas.js)
     cf   cierto o falso del temario I1    (content/i1.js)

   Qué entra en el bombo lo elige el usuario, y su elección viaja en
   la URL — que es la única cosa de esta app que sobrevive a una
   recarga, porque no se guarda nada en el navegador.
   ============================================================ */

import { MINIS, minisDe } from '../content/miniejercicios.js';
import { TODAS, MAZOS } from '../content/cards.js';
import { TRUCOS, FAMILIAS } from '../content/trucos.js';
import { EJERCICIOS, PROBLEMAS, DIFICULTAD, ejercicio, problema } from '../content/ejercicios.js';
import { PROBLEMAS_PRUEBA, unidadesDe } from '../content/pruebas.js';
import { VF } from '../content/i1.js';
import { REFS } from '../content/index.js';

/* ------------------------------------------------------------ catálogos */

export const MATERIALES = {
  esc: { ico: '🪜', nombre: 'Escalones',      ayuda: 'Trozos pequeños de un ejercicio grande. Se responden en dos o tres líneas.' },
  tar: { ico: '🃏', nombre: 'Tarjetas',       ayuda: 'Definiciones, enunciados de teoremas e ideas de demostración. Hay verdadero/falso y opción múltiple.' },
  tru: { ico: '🧰', nombre: 'Trucos',         ayuda: 'Los movimientos que se repiten en los ejercicios: delante el disparador, detrás el procedimiento.' },
  enu: { ico: '✍️', nombre: 'Enunciados',     ayuda: 'Los 52 ejercicios y problemas enteros, con su pista y su solución detallada.' },
  pru: { ico: '📝', nombre: 'Pruebas pasadas', ayuda: 'Problemas de interrogaciones anteriores, con la solución del profesor.' },
  cf:  { ico: '⚖️', nombre: 'Cierto o falso',  ayuda: 'El formato de la primera pregunta de la I1: decides el veredicto y detrás está la demostración o el contraejemplo.' }
};

export const CLAVES_MATERIAL = Object.keys(MATERIALES);

/** Los cuatro botones de calificación. Dirigen el azar del resto de la sesión. */
export const GRADOS = [
  { g: 0, txt: 'Otra vez', tecla: '1', color: '#ff4d6d' },
  { g: 1, txt: 'Difícil',  tecla: '2', color: '#ff9a3c' },
  { g: 2, txt: 'Bien',     tecla: '3', color: '#3ee0a5' },
  { g: 3, txt: 'Fácil',    tecla: '4', color: '#4cc9f0' }
];

/** Nombres legibles de los temas. Si falta uno, se enseña su id tal cual. */
export const ETIQUETAS_TEMA = {
  cantor: 'Cantor', 'cantor-lebesgue': 'Cantor–Lebesgue',
  'no-medible': 'No medibles', 'borel-cantelli': 'Borel–Cantelli',
  'medida-cero': 'Medida cero', 'medida-positiva': 'Medida positiva',
  invariancia: 'Invariancia', lineal: 'Lineal', abiertos: 'Abiertos',
  borel: 'Borel', gdelta: 'G_δ / F_σ', jordan: 'Jordan',
  'medida-exterior': 'Medida exterior', ctp: 'Casi todo punto',
  medibilidad: 'Medibilidad', riemann: 'Riemann', lusin: 'Lusin',
  'suma-conjuntos': 'Suma', desigualdades: 'Desigualdades', 'am-gm': 'AM–GM',
  densidad: 'Densidad', steinhaus: 'Steinhaus', homeomorfismo: 'Homeomorfismo',
  'valor-intermedio': 'Valor intermedio', recubrimientos: 'Recubrimientos',
  frontera: 'Frontera', whitney: 'Whitney', medida: 'Medida',
  oscilacion: 'Oscilación', 'brunn-minkowski': 'Brunn–Minkowski',
  isoperimetrica: 'Isoperimétrica', convexos: 'Convexos',
  diofantico: 'Diofántico', entornos: 'Entornos', digitos: 'Dígitos',
  diferencia: 'Diferencia', aditividad: 'Aditividad'
};

export function etiquetaTema(t) { return ETIQUETAS_TEMA[t] || t; }

/** Las claves de los 46 ejercicios y problemas: '1'…'39', 'p1'…'p7'. */
export const CLAVES_EJ = EJERCICIOS.map(e => String(e.n))
  .concat(PROBLEMAS.map(e => 'p' + e.n));

const ES_SECCION = /^s[1-5]$/;

/* ------------------------------------------------------------ utilidades */

/** Secciones ('s1'…'s5') que aparecen en una lista de temas. */
function seccionesDeTemas(temas) {
  return (temas || []).filter(t => ES_SECCION.test(t));
}

/** Temas "de verdad", sin las etiquetas de sección. */
function temasLimpios(temas) {
  return (temas || []).filter(t => !ES_SECCION.test(t));
}

/** Sección de una referencia interna ('thm-3.4' → 's3'), si existe. */
function seccionDeRef(id) {
  const e = REFS.get(id);
  return e ? e.seccion.id : null;
}

function unicos(lista) {
  return [...new Set(lista.filter(Boolean))];
}

/** Datos del ejercicio (o problema) dueño de una clave '7' / 'p3'. */
export function duenoDe(k) {
  const esProblema = String(k).startsWith('p');
  const n = Number(esProblema ? String(k).slice(1) : k);
  const e = esProblema ? problema(n) : ejercicio(n);
  return { e, n, esProblema,
           etiqueta: `${esProblema ? 'Problema' : 'Ejercicio'} ${n}`,
           ruta: `#/${esProblema ? 'pr' : 'ej'}/${n}` };
}

/* ============================================================
   Normalización: cada material → la misma carta

   { id, material, ejKey, etiqueta, sub, ruta,
     secciones: ['s1'], dif: 1..5|null, temas: [],
     tipo: 'abierta'|'vf'|'opcion', opciones, correcta,
     montaje, pregunta,
     respuesta: [{ etq, pasos: [markdown] }],
     color }
   ============================================================ */

function cartaDeEscalon(m, k, pos, total) {
  const d = duenoDe(k);
  const e = d.e;
  return {
    id: 'esc:' + m.id,
    material: 'esc',
    ejKey: k,
    etiqueta: `${d.etiqueta} · escalón ${pos} de ${total}`,
    sub: m.t || '',
    ruta: d.ruta,
    secciones: seccionesDeTemas(e && e.temas),
    dif: e ? e.dif : null,
    temas: temasLimpios(e && e.temas),
    tipo: 'abierta',
    montaje: m.ctx || '',
    pregunta: m.q,
    respuesta: [{ etq: '', pasos: [m.sol] }],
    color: e ? DIFICULTAD[e.dif].color : 'var(--mint)'
  };
}

function cartaDeTarjeta(c) {
  const mazo = MAZOS[c.mazo];
  const resp = [{ etq: '', pasos: [c.a] }];
  if (c.why) resp.push({ etq: 'Por qué', pasos: [c.why] });
  const ref = (c.refs || []).find(r => REFS.has(r));
  return {
    id: 'tar:' + c.id,
    material: 'tar',
    ejKey: null,
    etiqueta: mazo ? `${mazo.ico} ${mazo.nombre}` : '🃏 Tarjeta',
    sub: '',
    ruta: ref ? `#/ref/${ref}` : (mazo ? `#/s/${mazo.seccion}` : null),
    secciones: mazo && mazo.seccion ? [mazo.seccion] : [],
    dif: c.dif || null,
    temas: [],
    tipo: c.tipo === 'vf' || c.tipo === 'opcion' ? c.tipo : 'abierta',
    opciones: c.opciones || null,
    correcta: c.correcta,
    montaje: '',
    pregunta: c.q,
    respuesta: resp,
    color: mazo ? mazo.color : 'var(--mint)'
  };
}

function cartaDeTruco(t) {
  const f = FAMILIAS[t.fam];
  const resp = [{ etq: 'El procedimiento', pasos: t.pasos }];
  if (t.ojo) resp.push({ etq: 'Ojo', pasos: [t.ojo] });
  return {
    id: 'tru:' + t.id,
    material: 'tru',
    ejKey: null,
    etiqueta: f ? `${f.ico} ${f.nombre}` : '🧰 Truco',
    sub: t.nombre,
    ruta: '#/trucos',
    // Un truco no vive en una sección: vive donde se usa.
    secciones: unicos((t.donde || []).flatMap(k => {
      const d = duenoDe(k);
      return d.e ? seccionesDeTemas(d.e.temas) : [];
    })),
    dif: null,
    temas: [],
    tipo: 'abierta',
    montaje: '',
    pregunta: t.cuando,
    respuesta: resp,
    color: f ? f.color : 'var(--mint)'
  };
}

function cartaDeEnunciado(e, esProblema) {
  const k = (esProblema ? 'p' : '') + e.n;
  const resp = [];
  if (e.pista) resp.push({ etq: 'Pista del libro', pasos: [e.pista] });
  if ((e.esqueleto || []).length) resp.push({ etq: 'Solución detallada', pasos: e.esqueleto });
  return {
    id: 'enu:' + k,
    material: 'enu',
    ejKey: k,
    etiqueta: `${esProblema ? 'Problema' : 'Ejercicio'} ${e.n}`,
    sub: e.titulo,
    ruta: `#/${esProblema ? 'pr' : 'ej'}/${e.n}`,
    secciones: seccionesDeTemas(e.temas),
    dif: e.dif,
    temas: temasLimpios(e.temas),
    tipo: 'abierta',
    montaje: '',
    pregunta: e.enunciado,
    respuesta: resp.length ? resp : [{ etq: '', pasos: ['*Sin solución transcrita todavía.*'] }],
    color: DIFICULTAD[e.dif].color
  };
}

function cartaDePrueba(u, padre) {
  const pr = padre.prueba;
  const resp = [];
  for (const s of (u.soluciones || [])) {
    resp.push({ etq: s.etq || 'Solución', pasos: s.pasos || [] });
    if (s.nota) resp.push({ etq: 'Nota', pasos: [s.nota] });
  }
  const letra = u.letra ? ` (${u.letra})` : '';
  return {
    id: 'pru:' + u.id,
    material: 'pru',
    ejKey: null,
    etiqueta: `${pr.titulo} ${pr.anio} · Problema ${padre.n}${letra}`,
    sub: padre.titulo || '',
    ruta: `#/prueba/${pr.id}`,
    secciones: unicos((padre.usa || []).map(seccionDeRef)),
    dif: null,
    temas: temasLimpios(padre.temas),
    tipo: 'abierta',
    montaje: '',
    pregunta: u.enunciado,
    respuesta: resp.length ? resp : [{ etq: '', pasos: ['*Sin solución transcrita todavía.*'] }],
    color: 'var(--blue)'
  };
}

/* Los bloques del temario de la I1 caen sobre las secciones de la app, y hay
   que traducirlo para que el filtro por sección siga funcionando con las
   fichas de cierto o falso. */
const SECCIONES_DE_BLOQUE = { I: ['s1', 's2'], II: ['s3'], III: ['s4'] };

function cartaDeVF(v) {
  const resp = [{
    // El enunciado del profesor pide una cosa u otra según el veredicto, así
    // que la etiqueta lo dice en vez de un genérico "Solución".
    etq: v.veredicto === 'Cierto' ? 'Demostración' : 'Contraejemplo',
    pasos: v.razon || []
  }];
  if (v.hipotesisQueFalta) {
    resp.push({ etq: 'La hipótesis que falta', pasos: [v.hipotesisQueFalta] });
  }
  return {
    id: 'cf:' + v.id,
    material: 'cf',
    ejKey: null,
    etiqueta: `⚖️ Cierto o falso · bloque ${v.bloque}`,
    sub: 'Si es cierto, demuéstralo; si es falso, da un contraejemplo',
    ruta: '#/i1/vf',
    secciones: SECCIONES_DE_BLOQUE[v.bloque] || [],
    dif: v.dif || null,
    temas: temasLimpios(v.temas),
    tipo: 'vf',
    correcta: v.veredicto === 'Cierto',
    montaje: '',
    pregunta: v.afirmacion,
    respuesta: resp,
    color: 'var(--gold)'
  };
}

/** Todo el material del capítulo, ya normalizado. Se construye una vez. */
export const BARAJA = (() => {
  const out = [];

  for (const k of Object.keys(MINIS)) {
    const lista = minisDe(k);
    lista.forEach((m, i) => out.push(cartaDeEscalon(m, k, i + 1, lista.length)));
  }
  for (const c of TODAS) out.push(cartaDeTarjeta(c));
  for (const t of TRUCOS) out.push(cartaDeTruco(t));
  for (const e of EJERCICIOS) out.push(cartaDeEnunciado(e, false));
  for (const e of PROBLEMAS) out.push(cartaDeEnunciado(e, true));
  for (const p of PROBLEMAS_PRUEBA) {
    for (const u of unidadesDe(p)) out.push(cartaDePrueba(u, p));
  }
  for (const v of VF) out.push(cartaDeVF(v));

  return out;
})();

export const POR_CARTA = new Map(BARAJA.map(c => [c.id, c]));

/** Cuántas cartas hay de cada material, sin filtrar. */
export const TOTALES = (() => {
  const t = {};
  for (const k of CLAVES_MATERIAL) t[k] = 0;
  for (const c of BARAJA) t[c.material]++;
  return t;
})();

/** Los temas que existen de verdad en el contenido, de más usado a menos. */
export const TEMAS_DISPONIBLES = (() => {
  const cuenta = new Map();
  for (const c of BARAJA) {
    for (const t of c.temas) cuenta.set(t, (cuenta.get(t) || 0) + 1);
  }
  return [...cuenta.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([t]) => t);
})();

/* ============================================================
   La selección

   { m, s, d, t, e }  — cada campo es un array, o `null` para "todo".
   `null` y "array vacío" NO son lo mismo: vacío quiere decir que el
   usuario lo ha desmarcado todo y el bombo se queda sin nada.
   ============================================================ */

export function selTodo() {
  return { m: null, s: null, d: null, t: null, e: null };
}

/**
 * Regla de filtrado, y conviene tenerla clara: los filtros de sección,
 * dificultad, tema y ejercicio solo afectan al material que tiene ese dato.
 * Un truco no tiene dificultad, así que filtrar por estrellas no lo tira del
 * bombo — para quitar los trucos se desmarcan los trucos.
 */
function pasaLista(valores, filtro) {
  if (!filtro) return true;
  if (!valores || !valores.length) return true;
  return valores.some(v => filtro.includes(v));
}

function pasaUno(valor, filtro) {
  if (!filtro) return true;
  if (valor == null) return true;
  return filtro.includes(valor);
}

export function pasaFiltro(c, sel) {
  if (sel.m && !sel.m.includes(c.material)) return false;
  if (!pasaLista(c.secciones, sel.s)) return false;
  if (!pasaUno(c.dif, sel.d)) return false;
  if (!pasaLista(c.temas, sel.t)) return false;
  if (!pasaUno(c.ejKey, sel.e)) return false;
  return true;
}

/** Las cartas que entran en el bombo con esta selección. */
export function filtrar(sel) {
  return BARAJA.filter(c => pasaFiltro(c, sel));
}

/** Recuento por material del bombo actual: { esc: 42, tar: 69, … }. */
export function contarPorMaterial(mazo) {
  const t = {};
  for (const k of CLAVES_MATERIAL) t[k] = 0;
  for (const c of mazo) t[c.material]++;
  return t;
}

/* ------------------------------------------------------------ atajos */

export const PRESETS = [
  { id: 'todo',      txt: 'Todo el capítulo', sel: () => selTodo() },
  { id: 'escalones', txt: 'Solo escalones',   sel: () => ({ ...selTodo(), m: ['esc'] }) },
  { id: 'tarjetas',  txt: 'Solo tarjetas',    sel: () => ({ ...selTodo(), m: ['tar'] }) },
  { id: 'trucos',    txt: 'Solo trucos',      sel: () => ({ ...selTodo(), m: ['tru'] }) },
  { id: 'pruebas',   txt: 'Solo pruebas pasadas', sel: () => ({ ...selTodo(), m: ['pru'] }) },
  { id: 'ciertofalso', txt: 'Solo cierto o falso', sel: () => ({ ...selTodo(), m: ['cf'] }) },
  { id: 'dificil',   txt: 'Lo difícil (★★★★+)', sel: () => ({ ...selTodo(), m: ['esc', 'enu'], d: [4, 5] }) },
  // El bombo de la I1: el temario llega hasta §1.4, así que §5 se queda fuera.
  { id: 'i1', txt: 'Temario de la I1', sel: () => ({ ...selTodo(), s: ['s1', 's2', 's3', 's4'] }) }
];

/* ============================================================
   Códec de la URL

   #/ruleta?b=m:esc,tar;s:1,2,3;d:2-4;t:cantor;e:1-9,12,p1-p3

   `;` `:` `,` y `-` son legales sin escapar dentro de un query, y el
   parser de js/router.js ya separa el `?` y decodifica. Una clave que
   no aparece significa "todo". El decodificador es deliberadamente
   tolerante: un enlace estropeado tiene que abrir la app igual, no
   dejarla en blanco.
   ============================================================ */

/** [1,2,3,5,9,10] → "1-3,5,9,10" — se comprime a partir de tres seguidos. */
function comprimir(nums) {
  const orden = [...nums].sort((a, b) => a - b);
  const trozos = [];
  let i = 0;
  while (i < orden.length) {
    let j = i;
    while (j + 1 < orden.length && orden[j + 1] === orden[j] + 1) j++;
    if (j - i >= 2) trozos.push(orden[i] + '-' + orden[j]);
    else for (let k = i; k <= j; k++) trozos.push(String(orden[k]));
    i = j + 1;
  }
  return trozos.join(',');
}

/** "1-3,5" → [1,2,3,5]. Lo que no sea un número se ignora. */
function expandir(txt) {
  const out = [];
  for (const trozo of String(txt).split(',')) {
    const m = trozo.match(/^(\d+)-(\d+)$/);
    if (m) {
      const a = Number(m[1]), b = Number(m[2]);
      if (b - a > 500) continue;                 // un enlace absurdo no cuelga la app
      for (let k = Math.min(a, b); k <= Math.max(a, b); k++) out.push(k);
    } else if (/^\d+$/.test(trozo)) {
      out.push(Number(trozo));
    }
  }
  return out;
}

/** Las claves de ejercicio se parten en números y problemas: "1-9,p1-p3". */
function comprimirEj(claves) {
  const nums = claves.filter(k => /^\d+$/.test(k)).map(Number);
  const probs = claves.filter(k => /^p\d+$/.test(k)).map(k => Number(k.slice(1)));
  const trozos = [];
  if (nums.length) trozos.push(comprimir(nums));
  if (probs.length) trozos.push(comprimir(probs).replace(/(\d+)/g, 'p$1'));
  return trozos.join(',');
}

function expandirEj(txt) {
  const nums = [], probs = [];
  for (const trozo of String(txt).split(',')) {
    if (trozo.startsWith('p')) probs.push(trozo.replace(/p/g, ''));
    else nums.push(trozo);
  }
  return expandir(nums.join(',')).map(String)
    .concat(expandir(probs.join(',')).map(n => 'p' + n))
    .filter(k => CLAVES_EJ.includes(k));
}

export function codificar(sel) {
  const partes = [];
  if (sel.m) partes.push('m:' + sel.m.join(','));
  if (sel.s) partes.push('s:' + comprimir(sel.s.map(s => Number(String(s).replace('s', '')))));
  if (sel.d) partes.push('d:' + comprimir(sel.d));
  if (sel.t) partes.push('t:' + sel.t.join(','));
  if (sel.e) partes.push('e:' + comprimirEj(sel.e));
  return partes.join(';');
}

export function decodificar(txt) {
  const sel = selTodo();
  if (!txt) return sel;

  for (const grupo of String(txt).split(';')) {
    const corte = grupo.indexOf(':');
    if (corte < 1) continue;
    const clave = grupo.slice(0, corte);
    const valor = grupo.slice(corte + 1);

    if (clave === 'm') {
      sel.m = valor.split(',').filter(v => CLAVES_MATERIAL.includes(v));
    } else if (clave === 's') {
      sel.s = expandir(valor).filter(n => n >= 1 && n <= 5).map(n => 's' + n);
    } else if (clave === 'd') {
      sel.d = expandir(valor).filter(n => n >= 1 && n <= 5);
    } else if (clave === 't') {
      sel.t = valor.split(',').filter(v => TEMAS_DISPONIBLES.includes(v));
    } else if (clave === 'e') {
      sel.e = expandirEj(valor);
    }
  }
  return sel;
}

/* ============================================================
   Pesos de la sesión

   No hay agenda de repaso ni calendario: nada de esto se guarda. Lo
   único que la ruleta recuerda es lo que ha pasado EN ESTA VISITA, y
   solo para que lo que fallas vuelva pronto y lo que dominas se
   aparte. Al recargar, el bombo vuelve a estar entero.
   ============================================================ */

const PESOS = { nueva: 5, 0: 8, 1: 3, 2: 1, 3: 0.4 };

const vistasSesion = new Map();

export function apuntar(id, grado) {
  vistasSesion.set(id, grado);
}

export function pesoDe(id) {
  const g = vistasSesion.get(id);
  return g === undefined ? PESOS.nueva : PESOS[g];
}

export function vista(id) { return vistasSesion.has(id); }

export function reiniciarSesion() { vistasSesion.clear(); }

/** Cuántas del mazo se han visto ya en esta sesión. */
export function contarSesion(mazo) {
  let vistas = 0, falladas = 0;
  for (const c of mazo) {
    if (!vistasSesion.has(c.id)) continue;
    vistas++;
    if (vistasSesion.get(c.id) === 0) falladas++;
  }
  return { vistas, falladas, sinVer: mazo.length - vistas };
}

/**
 * Saca una carta del bombo. Es una ruleta: hay azar de verdad, pero con
 * pesos, y nunca repite la de antes si hay alternativa.
 */
export function sortear(mazo, evitarId) {
  if (!mazo.length) return null;
  const candidatos = mazo.filter(c => c.id !== evitarId);
  const pool = candidatos.length ? candidatos : mazo;

  const pesos = pool.map(c => pesoDe(c.id));
  const total = pesos.reduce((a, b) => a + b, 0);
  if (total <= 0) return pool[Math.floor(Math.random() * pool.length)];

  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= pesos[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}
