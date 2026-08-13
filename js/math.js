/* ============================================================
   math.js — puente con MathJax 3 (tex-svg vendorizado)
   + un mini-markdown inline para el contenido.
   ============================================================ */

let listo = null;

function esperarMathJax() {
  if (listo) return listo;
  listo = new Promise(resolve => {
    const t0 = Date.now();
    (function check() {
      if (window.MathJax && window.MathJax.typesetPromise) return resolve(true);
      if (Date.now() - t0 > 15000) {
        console.warn('MathJax no cargó; las fórmulas se mostrarán en TeX crudo.');
        return resolve(false);
      }
      setTimeout(check, 60);
    })();
  });
  return listo;
}

/** Tipografía las fórmulas dentro de los nodos dados. */
export async function tipografiar(nodos) {
  const ok = await esperarMathJax();
  if (!ok) return;
  const lista = Array.isArray(nodos) ? nodos : [nodos];
  const validos = lista.filter(n => n && n.isConnected !== false);
  if (!validos.length) return;
  try {
    if (window.MathJax.typesetClear) window.MathJax.typesetClear(validos);
    await window.MathJax.typesetPromise(validos);
  } catch (e) {
    console.warn('Error tipografiando', e);
  }
}

/* ------------------------------------------------------------ markdown mínimo */

export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Centinelas de control: sobreviven a esc() y ningún regex de markdown los toca.
const AB = String.fromCharCode(1);
const CI = String.fromCharCode(2);

/**
 * Convierte texto a HTML respetando las fórmulas $...$ y $$...$$.
 * Soporta **negrita**, *cursiva*, `código`, [[id|texto]] (referencia interna),
 * listas con "- " y párrafos separados por línea en blanco.
 */
export function md(texto) {
  if (!texto) return '';
  const formulas = [];

  // 1. Aparcar las fórmulas para que el markdown no las toque
  let t = String(texto).replace(
    /\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\\n])+?\$/g,
    m => { formulas.push(m); return AB + (formulas.length - 1) + CI; }
  );

  // 2. Escapar HTML
  t = esc(t);

  // 3. Markdown inline
  t = t
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(¡¿—-])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<a class="xref" data-ref="$1" href="#/ref/$1">$2</a>')
    .replace(/\[\[([^\]]+)\]\]/g, '<a class="xref" data-ref="$1" href="#/ref/$1">$1</a>');

  // 4. Bloques: listas y párrafos
  const salida = t.split(/\n{2,}/).map(bloque => {
    const b = bloque.trim();
    if (!b) return '';
    const lineas = b.split('\n');
    if (lineas.every(l => /^\s*[-•]\s+/.test(l))) {
      return '<ul>' + lineas.map(l => `<li>${l.replace(/^\s*[-•]\s+/, '')}</li>`).join('') + '</ul>';
    }
    if (lineas.every(l => /^\s*\d+[.)]\s+/.test(l))) {
      return '<ol>' + lineas.map(l => `<li>${l.replace(/^\s*\d+[.)]\s+/, '')}</li>`).join('') + '</ol>';
    }
    return `<p>${lineas.join('<br>')}</p>`;
  }).join('');

  // 5. Devolver las fórmulas a su sitio, ESCAPADAS.
  //
  // Esto es imprescindible y cuesta verlo. Las fórmulas se aparcan antes de
  // esc(), para que el markdown no las toque; si se devolvieran crudas, un
  // `<` seguido de letra —`|x-x_0|<r`, `f(x)<a`, `$x<y$`— lo lee el parser de
  // HTML como el principio de una etiqueta y se traga el texto hasta el
  // siguiente `>`. (Con `<\infty` no pasa: la barra no puede abrir etiqueta.)
  //
  // Escapar aquí es transparente para MathJax, que lee el TeX del
  // `textContent` del nodo, y ahí `&lt;` ya ha vuelto a ser `<`.
  return salida.replace(
    new RegExp(AB + '(\\d+)' + CI, 'g'),
    (_, i) => esc(formulas[+i])
  );
}

/** Igual que md() pero sin el <p> envolvente (para títulos y celdas). */
export function mdInline(texto) {
  return md(texto)
    .replace(/^<p>/, '')
    .replace(/<\/p>$/, '')
    .replace(/<\/p>\s*<p>/g, ' ');
}
