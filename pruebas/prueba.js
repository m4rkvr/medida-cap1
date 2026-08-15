var fallos = [];
function chk(c, m) { if (!c) fallos.push(m); }

chk(SECCIONES.length === 5, "esperaba 5 secciones, hay " + SECCIONES.length);
var totalBloques = 0, thms = 0, defs = 0;
SECCIONES.forEach(function(s) {
  chk(!!s.id && !!s.titulo && !!s.color, "seccion incompleta: " + s.id);
  s.bloques.forEach(function(b) {
    totalBloques++;
    if (b.t === 'thm') { thms++; chk(!!b.id && !!b.enunciado, "thm sin id/enunciado en " + s.id); }
    if (b.t === 'def') { defs++; chk(!!b.id && !!b.nombre, "def sin id/nombre en " + s.id); }
    if (b.t === 'tabla') b.filas.forEach(function(f, i) {
      chk(f.length === b.cols.length, "tabla descuadrada en " + s.id + " fila " + i);
    });
  });
});

var idsFaltantes = {};
SECCIONES.forEach(function(s) { s.bloques.forEach(function(b) {
  (b.usa || []).forEach(function(u) { if (!REFS.has(u)) idsFaltantes['usa:' + u] = 1; });
}); });
var texto = JSON.stringify(SECCIONES) + JSON.stringify(EJERCICIOS) + JSON.stringify(PROBLEMAS) + JSON.stringify(CARTAS);
var m, re2 = /\[\[([a-zA-Z0-9._-]+)(\||\]\])/g;
while ((m = re2.exec(texto))) { if (!REFS.has(m[1])) idsFaltantes['link:' + m[1]] = 1; }
var faltan = Object.keys(idsFaltantes);
chk(faltan.length === 0, "referencias inexistentes -> " + faltan.join(' | '));

chk(EJERCICIOS.length === 39, "esperaba 39 ejercicios, hay " + EJERCICIOS.length);
chk(PROBLEMAS.length === 7, "esperaba 7 problemas, hay " + PROBLEMAS.length);
EJERCICIOS.concat(PROBLEMAS).forEach(function(e) {
  chk(!!e.titulo && !!e.enunciado, "ejercicio " + e.n + " incompleto");
  chk(e.dif >= 1 && e.dif <= 5, "dificultad rara en " + e.n);
  chk((e.esqueleto || []).length > 0, "ejercicio " + e.n + " sin esqueleto");
  chk(!!e.pista, "ejercicio " + e.n + " sin pista");
});
var esperado = []; for (var i = 1; i <= 39; i++) esperado.push(i);
chk(EJERCICIOS.map(function(e){ return e.n; }).join(',') === esperado.join(','), "numeracion de ejercicios rota");

chk(TODAS.length > 60, "pocas tarjetas: " + TODAS.length);
var ids = {};
TODAS.forEach(function(c) {
  chk(!ids[c.id], "id duplicado: " + c.id); ids[c.id] = 1;
  chk(!!MAZOS[c.mazo], "mazo inexistente en " + c.id + ": " + c.mazo);
  chk(!!c.q && !!c.a, "tarjeta sin q/a: " + c.id);
  if (c.tipo === 'vf') chk(typeof c.correcta === 'boolean', "vf sin booleano: " + c.id);
  if (c.tipo === 'opcion') {
    chk(c.opciones && c.opciones.length >= 2, "opcion sin opciones: " + c.id);
    chk(typeof c.correcta === 'number' && c.correcta < c.opciones.length, "indice malo: " + c.id);
  }
  (c.refs || []).forEach(function(r2) { chk(REFS.has(r2), "ref inexistente en " + c.id + ": " + r2); });
});
var porMazo = {};
TODAS.forEach(function(c) { porMazo[c.mazo] = (porMazo[c.mazo] || 0) + 1; });
Object.keys(MAZOS).forEach(function(k) {
  chk((porMazo[k] || 0) >= 4, "mazo escaso: " + k + " tiene " + (porMazo[k] || 0));
});

// Las fórmulas deben salir intactas del markdown, carácter a carácter.
// Las formulas se devuelven al HTML ESCAPADAS (si no, un '<' seguido de letra
// abre una etiqueta y el navegador se traga el resto del parrafo). Asi que se
// comparan contra su forma escapada, que es lo que MathJax leera del textContent.
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

var pruebasMd = [
  ['Sea $m_*(E)$ y $$\\int f$$ fin', ['$m_*(E)$', '$$\\int f$$']],
  ['**negrita** y *cursiva* y `codigo`', []],
  ['Con 5 numeros 3 sueltos 7 y $x^2$', ['$x^2$']],
  ['$\\{x : f(x) < a\\}$ es medible', ['$\\{x : f(x) < a\\}$']],
  // el caso que rompia de verdad: '<' PEGADO a una letra
  ['Sea $B=\\lbrace x:|x-x_0|<r\\rbrace$ y ya', ['$B=\\lbrace x:|x-x_0|<r\\rbrace$']],
  ['Si $x<y$ hay $z$ con $x<z<y$ fin', ['$x<y$', '$z$', '$x<z<y$']]
];
pruebasMd.forEach(function(p) {
  var html = md(p[0]);
  p[1].forEach(function(formula) {
    chk(html.indexOf(escHtml(formula)) >= 0, "md rompio la formula " + formula + " -> " + html);
  });
  var n = (html.match(/\$/g) || []).length;
  var esperados = p[1].join('').split('$').length - 1;
  chk(n === esperados, "md dejo " + n + " dolares, esperaba " + esperados + " en <" + p[0] + ">");
  // y el HTML tiene que ser PARSEABLE: todo '<' debe abrir una etiqueta de md()
  var TAGS = { p:1, br:1, strong:1, em:1, code:1, ul:1, ol:1, li:1, a:1 };
  for (var i = 0; i < html.length; i++) {
    if (html.charAt(i) !== '<') continue;
    var m = /^\/?([a-zA-Z][a-zA-Z0-9]*)(\s|>|\/)/.exec(html.slice(i + 1));
    chk(!!m && !!TAGS[m[1].toLowerCase()],
        "md dejo un '<' crudo que el navegador leeria como etiqueta: " + html.slice(i, i + 30));
  }
});
chk(md('**a**').indexOf('<strong>a</strong>') >= 0, "md no hace negrita");
chk(md('- uno\n- dos').indexOf('<ul>') >= 0, "md no hace listas");
chk(md('[[thm-3.4|X]]').indexOf('data-ref="thm-3.4"') >= 0, "md no hace referencias");
chk(md('3 < 5 y <script>').indexOf('&lt;') >= 0, "md no escapa HTML");

var g = grafo();
chk(g.nodos.length === thms + defs, "grafo incompleto: " + g.nodos.length + " vs " + (thms + defs));
chk(g.aristas.length > 15, "pocas aristas: " + g.aristas.length);

// Cada teorema debe tener etiqueta legible
SECCIONES.forEach(function(s) { s.bloques.forEach(function(b) {
  if (b.t === 'thm') chk(etiquetaCorta(b.id).length > 2, "etiqueta rara: " + b.id);
}); });


/* ---------------------------------------------------------- la prueba que viene */

if (typeof EXAMEN !== 'undefined' && EXAMEN) {
  var tEx = new Date(EXAMEN.cuando).getTime();
  chk(isFinite(tEx), "la fecha del examen no se puede leer: " + EXAMEN.cuando);

  // El desfase horario EXPLICITO es lo que hace que la cuenta atras salga igual
  // en Santiago que en Madrid. Sin el, cada navegador la lee en SU zona.
  chk(/[+-]\d{2}:\d{2}$/.test(EXAMEN.cuando),
      "la fecha del examen no lleva desfase horario: " + EXAMEN.cuando);
  chk(!!EXAMEN.nombre && !!EXAMEN.etiqueta, "al examen le falta nombre o etiqueta");

  // La etiqueta que se ensena tiene que decir la misma hora que la fecha real:
  // es facil cambiar una y olvidarse de la otra.
  var hhEx = EXAMEN.cuando.slice(11, 16);
  chk(EXAMEN.etiqueta.indexOf(hhEx) !== -1,
      "la etiqueta dice '" + EXAMEN.etiqueta + "' pero la fecha es a las " + hhEx);

  // Las tres fases, con relojes falsos
  var exAntes   = faltaPara(EXAMEN.cuando, tEx - 90000);
  var exDurante = faltaPara(EXAMEN.cuando, tEx + 60000);
  var exDespues = faltaPara(EXAMEN.cuando, tEx + 86400000);
  chk(exAntes.fase === 'antes',     "fase antes: " + exAntes.fase);
  chk(exDurante.fase === 'durante', "fase durante: " + exDurante.fase);
  chk(exDespues.fase === 'despues', "fase despues: " + exDespues.fase);

  chk(exAntes.minutos === 1 && exAntes.segundos === 30,
      "descomposicion mal: " + exAntes.minutos + "m" + exAntes.segundos + "s");

  var exDos = faltaPara(EXAMEN.cuando, tEx - (2 * 86400000 + 3 * 3600000 + 4 * 60000));
  chk(exDos.dias === 2 && exDos.horas === 3 && exDos.minutos === 4,
      "descomposicion de dias mal: " + [exDos.dias, exDos.horas, exDos.minutos].join('/'));

  // Nunca numeros negativos en pantalla, pase lo que pase con el reloj de quien mira
  chk(exDespues.dias >= 0 && exDespues.horas >= 0 &&
      exDespues.minutos >= 0 && exDespues.segundos >= 0,
      "la cuenta atras se va a negativo pasada la fecha");

  // Pasada la prueba deja de anunciarse sola: la pagina no se queda rancia
  chk(examenVigente(tEx - 1000) !== null, "no anuncia el examen justo antes");
  chk(examenVigente(tEx + 60000) !== null, "no anuncia el examen mientras ocurre");
  chk(examenVigente(tEx + 86400000) === null, "sigue anunciando el examen al dia siguiente");

  // Una fecha rota no puede tumbar la portada
  chk(faltaPara('esto-no-es-una-fecha') === null, "una fecha invalida deberia dar null");
}

return JSON.stringify({
  secciones: SECCIONES.length, bloques: totalBloques, teoremas: thms, definiciones: defs,
  ejercicios: EJERCICIOS.length, problemas: PROBLEMAS.length,
  tarjetas: TODAS.length, manuales: CARTAS.length, automaticas: TODAS.length - CARTAS.length,
  porMazo: porMazo, nodos: g.nodos.length, aristas: g.aristas.length,
  FALLOS: fallos
}, null, 1);
