/* ============================================================
   store.js — estado persistente (localStorage) + eventos
   Una sola clave versionada para todo el progreso.
   ============================================================ */

const KEY = 'casino-medida:v1';

/* La moneda del juego. Solo se gana resolviendo ejercicios y escalones:
   no hay ingresos por repasar, leer ni por la ruleta. */
export const MONEDA = {
  simbolo: '¥',
  ico: '💴',
  nombre: 'yen',
  /** 1250 -> "¥1.250" */
  fmt(n) { return this.simbolo + Math.round(n).toLocaleString('es'); }
};

export const RANGOS = [
  { xp: 0,     nombre: 'Novato de conjuntos',      ico: '🎓' },
  { xp: 150,   nombre: 'Aprendiz de Borel',        ico: '📐' },
  { xp: 400,   nombre: 'Cazador de cubos diádicos',ico: '🎲' },
  { xp: 800,   nombre: 'Contador de medida',       ico: '📏' },
  { xp: 1400,  nombre: 'Domador de Vitali',        ico: '💎' },
  { xp: 2200,  nombre: 'Caballero de Egorov',      ico: '⚔️' },
  { xp: 3300,  nombre: 'Maestro de Lebesgue',      ico: '👑' },
  { xp: 5000,  nombre: 'Leyenda de Carathéodory',  ico: '🏆' }
];

function estadoInicial() {
  return {
    v: 1,
    creado: Date.now(),
    fichas: 50,
    xp: 0,
    // SRS: { [cardId]: {ef, int, due, reps, lapses, vistas} }
    srs: {},
    // Ejercicios: { [exId]: 'pendiente' | 'intentado' | 'resuelto' }
    ejercicios: {},
    // Mini-ejercicios (escalera hacia el ejercicio grande): { [miniId]: true }
    minis: {},
    // Escalones que YA se cobraron alguna vez. A diferencia de `minis`, de aquí
    // no se borra nunca: desmarcar y volver a marcar no puede pagar dos veces.
    pagados: {},
    // Problemas de pruebas pasadas ya trabajados: { [unidadId]: timestamp }
    pruebas: {},
    // Ayudas ya pedidas: { ['pista-'|'sol-' + exId]: true }
    ayudas: {},
    // Secciones leídas: { [pageId]: true }
    leidas: {},
    logros: {},            // { [id]: timestamp }
    compras: {},           // { [itemId]: cantidad }
    tema: 'fieltro',
    racha: { dias: 0, ultimo: null, congeladores: 1, record: 0 },
    hoy: { fecha: null, nuevas: 0, repasos: 0, fichas: 0, tiempo: 0 },
    historial: [],         // [{fecha, repasos, aciertos, fichas}]
    stats: { totalRepasos: 0, totalAciertos: 0, mejorRacha: 0, sesiones: 0, jackpots: 0,
             girosSlot: 0, mejorMultiplicador: 0 },
    ajustes: { nuevasPorDia: 12, sonido: true, volumen: 0.7, psico: true, sonidoUI: true },
    slot: { girosGratisHoy: 1, ultimoResultado: null, multiplicadorSesion: 1 },
    // Capa de enganche (ver js/psico.js). Todo esto es apagable desde Ajustes.
    psico: {
      ultimoBono: null,    // fecha ISO del último bono diario cobrado
      diasBono: 0,         // días seguidos cobrando el bono
      desdeGordo: 0,       // acciones desde el último premio gordo (pity timer)
      totalGordos: 0,
      misiones: { fecha: null, lista: [] }
    }
  };
}

/* Sub-objetos que hay que fusionar campo a campo: una partida vieja puede
   traerlos a medias, y un `Object.assign` plano dejaría agujeros (por ejemplo
   `psico.misiones` sin definir, que revienta al apuntar progreso). */
const RAMAS_ESTADO = ['racha', 'hoy', 'stats', 'ajustes', 'slot', 'psico'];

/**
 * Lleva unos datos cualesquiera (localStorage o JSON importado) a un estado
 * completo y coherente. Es el único sitio donde se migran versiones viejas.
 */
function normalizarEstado(datos) {
  const s = datos && typeof datos === 'object' ? datos : {};
  const base = estadoInicial();

  // Antes las ayudas se compraban con fichas y vivían en `compras`; ahora son
  // gratuitas y viven en `ayudas`. Rescatamos lo ya desbloqueado.
  if (s.compras && !s.ayudas) {
    s.ayudas = {};
    for (const k of Object.keys(s.compras)) {
      if (k.startsWith('pista-') || k.startsWith('sol-')) s.ayudas[k] = true;
    }
  }

  const out = Object.assign(base, s);
  for (const k of RAMAS_ESTADO) out[k] = Object.assign(estadoInicial()[k], s[k] || {});

  // Las misiones del día se leen sin comprobar: mejor completarlas aquí.
  const m = out.psico.misiones;
  if (!m || typeof m !== 'object') out.psico.misiones = { fecha: null, lista: [] };
  else {
    if (!Array.isArray(m.lista)) m.lista = [];
    if (!m.progreso || typeof m.progreso !== 'object') {
      m.progreso = { escalones: 0, ejercicios: 0, tiradas: 0, escaleras: 0 };
    }
  }

  // Partidas anteriores a `pagados`: lo ya marcado se da por cobrado, que es
  // justo lo que pasó. Si no, desmarcarlo y volver a marcarlo pagaría de nuevo.
  if (!s.pagados) out.pagados = Object.assign({}, out.minis);

  return out;
}

function cargar() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return estadoInicial();
    return normalizarEstado(JSON.parse(raw));
  } catch (e) {
    console.warn('No se pudo leer el progreso, empezando de cero.', e);
    return estadoInicial();
  }
}

export const S = cargar();

let pendiente = null;
export function guardar() {
  if (pendiente) return;
  pendiente = setTimeout(() => {
    pendiente = null;
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { console.warn('No se pudo guardar', e); }
  }, 120);
}

/* ------------------------------------------------------------ eventos */

const oyentes = new Map();

export function on(evento, fn) {
  if (!oyentes.has(evento)) oyentes.set(evento, new Set());
  oyentes.get(evento).add(fn);
  return () => oyentes.get(evento).delete(fn);
}

export function emitir(evento, dato) {
  const set = oyentes.get(evento);
  if (set) for (const fn of set) { try { fn(dato); } catch (e) { console.error(e); } }
}

/* ------------------------------------------------------------ fechas */

export function hoyISO(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function diasEntre(aISO, bISO) {
  const a = new Date(aISO + 'T00:00:00');
  const b = new Date(bISO + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

/** Arranca el día: resetea contadores diarios y actualiza la racha. */
export function iniciarDia() {
  const f = hoyISO();
  if (S.hoy.fecha !== f) {
    // Un día cuenta si hubo tiradas O si se ganó algo: desde que la práctica
    // principal son los ejercicios, `repasos` se queda en 0 en días de trabajo.
    if (S.hoy.fecha && (S.hoy.repasos > 0 || S.hoy.fichas > 0)) {
      S.historial.push({
        fecha: S.hoy.fecha,
        repasos: S.hoy.repasos,
        fichas: S.hoy.fichas
      });
      if (S.historial.length > 400) S.historial.shift();
    }
    S.hoy = { fecha: f, nuevas: 0, repasos: 0, fichas: 0, tiempo: 0 };
    S.slot.girosGratisHoy = 1;
  }

  // Racha: se rompe si pasó más de 1 día sin estudiar (salvo congelador)
  const u = S.racha.ultimo;
  if (u && u !== f) {
    const d = diasEntre(u, f);
    if (d > 1) {
      if (S.racha.congeladores > 0 && d === 2) {
        S.racha.congeladores--;
        emitir('congelador-usado');
      } else {
        S.racha.dias = 0;
      }
    }
  }
  guardar();
}

/** Registra actividad de estudio de hoy (mantiene/incrementa la racha). */
export function marcarActividad() {
  const f = hoyISO();
  if (S.racha.ultimo === f) return false;
  S.racha.dias += 1;
  S.racha.ultimo = f;
  if (S.racha.dias > S.racha.record) S.racha.record = S.racha.dias;
  if (S.racha.dias > S.stats.mejorRacha) S.stats.mejorRacha = S.racha.dias;
  emitir('racha', S.racha.dias);
  guardar();
  return true;
}

/* ------------------------------------------------------------ economía */

export function sumarFichas(n, motivo = '') {
  if (!n) return;
  S.fichas = Math.max(0, S.fichas + n);
  if (n > 0) S.hoy.fichas += n;
  emitir('fichas', { total: S.fichas, delta: n, motivo });
  guardar();
}

export function gastarFichas(n) {
  if (S.fichas < n) return false;
  S.fichas -= n;
  emitir('fichas', { total: S.fichas, delta: -n, motivo: 'gasto' });
  guardar();
  return true;
}

/* ------------------------------------------------------------ escalones */

/**
 * Marca un escalón como hecho. Devuelve `true` solo la primera vez que se
 * cobra en toda la partida: la marca se puede quitar y volver a poner, pero
 * el premio, la XP y el progreso de las misiones se pagan una vez y ya.
 */
export function marcarEscalon(id) {
  const nuevo = !S.pagados[id];
  S.minis[id] = true;
  S.pagados[id] = true;
  guardar();
  return nuevo;
}

/** Quita la marca. No devuelve nada de lo cobrado — ni lo vuelve a cobrar. */
export function desmarcarEscalon(id) {
  delete S.minis[id];
  guardar();
}

export function rangoDe(xp) {
  let i = 0;
  for (let k = 0; k < RANGOS.length; k++) if (xp >= RANGOS[k].xp) i = k;
  const actual = RANGOS[i];
  const sig = RANGOS[i + 1] || null;
  const base = actual.xp;
  const techo = sig ? sig.xp : actual.xp;
  const pct = sig ? Math.min(100, ((xp - base) / (techo - base)) * 100) : 100;
  return { nivel: i + 1, ...actual, siguiente: sig, pct, faltan: sig ? techo - xp : 0 };
}

export function sumarXP(n) {
  if (!n) return;
  const antes = rangoDe(S.xp).nivel;
  S.xp += n;
  const despues = rangoDe(S.xp);
  emitir('xp', { total: S.xp, delta: n });
  if (despues.nivel > antes) emitir('subida-nivel', despues);
  guardar();
}

/* ------------------------------------------------------------ import/export */

export function exportar() {
  return JSON.stringify(S, null, 2);
}

export function importar(json) {
  const datos = JSON.parse(json);
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new Error('JSON inválido');
  // Mismo camino que al cargar de localStorage: una copia vieja se migra igual
  // que una partida vieja, en vez de entrar tal cual y dejar huecos.
  Object.keys(S).forEach(k => delete S[k]);
  Object.assign(S, normalizarEstado(datos));
  guardar();
  emitir('importado');
}

export function reiniciar() {
  Object.keys(S).forEach(k => delete S[k]);
  Object.assign(S, estadoInicial());
  guardar();
  emitir('importado');
}
