/* ============================================================
   content/index.js — árbol del capítulo + índice de referencias
   ============================================================ */

import s1 from './s1-preliminares.js';
import s2 from './s2-medida-exterior.js';
import s3 from './s3-medibles.js';
import s4 from './s4-funciones-medibles.js';
import s5 from './s5-brunn-minkowski.js';

export const SECCIONES = [s1, s2, s3, s4, s5];

/** Índice plano: id -> {bloque, seccion} para todos los def/thm. */
export const REFS = (() => {
  const m = new Map();
  for (const sec of SECCIONES) {
    for (const b of sec.bloques) {
      if ((b.t === 'thm' || b.t === 'def') && b.id) m.set(b.id, { bloque: b, seccion: sec });
    }
  }
  return m;
})();

export function ref(id) { return REFS.get(id) || null; }

/** Etiqueta corta y legible para una referencia: "Teorema 3.4 (Aproximación)". */
export function etiquetaRef(id) {
  const e = REFS.get(id);
  if (!e) return id;
  const b = e.bloque;
  if (b.t === 'def') return b.nombre;
  const kind = b.kind ? b.kind.charAt(0).toUpperCase() + b.kind.slice(1) : '';
  const num = b.num ? ' ' + b.num : '';
  return (kind + num).trim() + (b.nombre ? ` (${b.nombre})` : '');
}

/** Etiqueta ultra corta para chips: "Thm 3.4". */
export function etiquetaCorta(id) {
  const e = REFS.get(id);
  if (!e) return id;
  const b = e.bloque;
  if (b.t === 'def') return b.nombre;
  const abrev = {
    teorema: 'Thm', lema: 'Lema', corolario: 'Cor',
    propiedad: 'Prop', observacion: 'Obs'
  }[b.kind] || 'Ref';
  return `${abrev} ${b.num || ''}`.trim();
}

/** Todos los teoremas/def de una sección. */
export function refsDeSeccion(secId) {
  const sec = SECCIONES.find(s => s.id === secId);
  if (!sec) return [];
  return sec.bloques.filter(b => (b.t === 'thm' || b.t === 'def') && b.id);
}

export function seccion(id) {
  return SECCIONES.find(s => s.id === id) || null;
}

/** Grafo de dependencias derivado de los campos `usa`. */
export function grafo() {
  const nodos = [];
  const aristas = [];
  for (const sec of SECCIONES) {
    for (const b of sec.bloques) {
      if ((b.t === 'thm' || b.t === 'def') && b.id) {
        nodos.push({ id: b.id, seccion: sec.id, kind: b.t === 'def' ? 'def' : b.kind, num: b.num, nombre: b.nombre, color: sec.color });
        for (const u of (b.usa || [])) aristas.push({ de: u, a: b.id });
      }
    }
  }
  return { nodos, aristas: aristas.filter(a => REFS.has(a.de)) };
}
