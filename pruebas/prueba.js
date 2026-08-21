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

/* 39 de Stein-Shakarchi (sin `fuente`) mas los 6 del temario de la I1, que
   vienen de Tao y del profesor y por eso llevan `fuente`. La lista se parte
   por ese campo en la vista de ejercicios, asi que se comprueba aqui. */
var DE_STEIN = EJERCICIOS.filter(function (e) { return !e.fuente; });
var DE_I1    = EJERCICIOS.filter(function (e) { return !!e.fuente; });
chk(DE_STEIN.length === 39, "esperaba 39 ejercicios de Stein, hay " + DE_STEIN.length);
chk(DE_I1.length === 6, "esperaba 6 ejercicios del temario I1, hay " + DE_I1.length);
DE_I1.forEach(function (e) {
  chk(e.fuente === 'tao' || e.fuente === 'nikola', "fuente rara en " + e.n + ": " + e.fuente);
});
chk(PROBLEMAS.length === 7, "esperaba 7 problemas, hay " + PROBLEMAS.length);
EJERCICIOS.concat(PROBLEMAS).forEach(function(e) {
  chk(!!e.titulo && !!e.enunciado, "ejercicio " + e.n + " incompleto");
  chk(e.dif >= 1 && e.dif <= 5, "dificultad rara en " + e.n);
  chk((e.esqueleto || []).length > 0, "ejercicio " + e.n + " sin esqueleto");
  chk(!!e.pista, "ejercicio " + e.n + " sin pista");
});
var esperado = []; for (var i = 1; i <= 45; i++) esperado.push(i);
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

/* ---------------------------------------------------------- el temario de la I1

   Aqui se guardan las dos cosas que se rompen solas al editar contenido a
   mano: que RUTA cubra los 14 ejercicios del PDF y ni uno mas, y que todo
   lo que apunta a un teorema o a un ejercicio apunte a algo que existe. */

chk(TEMARIO.length === 3, "el temario tiene " + TEMARIO.length + " bloques, no 3");
var bloquesEsperados = ['I', 'II', 'III'];
chk(TEMARIO.map(function (t) { return t.n; }).join(',') === bloquesEsperados.join(','),
    "los bloques del temario no son I, II, III");

TEMARIO.forEach(function (t) {
  chk(t.refs.length > 0, "bloque " + t.n + " sin refs");
  t.refs.forEach(function (id) {
    chk(REFS.has(id), "temario " + t.n + ": ref inexistente " + id);
  });
  t.secciones.forEach(function (s) {
    chk(SECCIONES.some(function (x) { return x.id === s; }),
        "temario " + t.n + ": seccion inexistente " + s);
  });
});

/* Los 14 items, en orden y sin huecos. Es la comprobacion que evita el fallo
   silencioso de borrar un item al editar y no enterarse. */
chk(RUTA.length === 14, "la ruta tiene " + RUTA.length + " items, no 14");
var esperadaRuta = [];
for (var ri = 1; ri <= 14; ri++) esperadaRuta.push(ri);
chk(RUTA.map(function (x) { return x.i; }).join(',') === esperadaRuta.join(','),
    "los items de la ruta no van del 1 al 14 en orden");

/* Cada bloque del temario declara sus items y la ruta tiene que estar de
   acuerdo: sin esto los dos listados se desincronizan sin avisar. */
var itemsDeclarados = [];
TEMARIO.forEach(function (t) { itemsDeclarados = itemsDeclarados.concat(t.items); });
chk(itemsDeclarados.slice().sort(function (a, b) { return a - b; }).join(',') === esperadaRuta.join(','),
    "los items que declara TEMARIO no son los 14 de RUTA");

RUTA.forEach(function (x) {
  chk(!!x.fuente && !!x.etiqueta, "item " + x.i + " sin fuente o sin etiqueta");
  chk(bloquesEsperados.indexOf(x.bloque) !== -1, "item " + x.i + ": bloque raro " + x.bloque);
  chk(x.ejs.length > 0, "item " + x.i + " no apunta a ningun ejercicio");
  x.ejs.forEach(function (n) {
    chk(!!ejercicio(n), "item " + x.i + " apunta al ejercicio " + n + ", que no existe");
  });
  chk(!!x.porQueEntra && !!x.comoSeTeOcurre, "item " + x.i + " sin capa de examen");
  chk(x.queMiraElCorrector.length > 0 && x.errores.length > 0 && x.variantes.length > 0,
      "item " + x.i + ": alguna de las tres listas esta vacia");
  chk(TEMARIO.some(function (t) { return t.n === x.bloque && t.items.indexOf(x.i) !== -1; }),
      "item " + x.i + ": su bloque " + x.bloque + " no lo declara");
});

/* Los seis ejercicios nuevos tienen que estar en la ruta, o se habrian
   escrito para nada. */
DE_I1.forEach(function (e) {
  chk(EJS_DEL_TEMARIO.indexOf(e.n) !== -1,
      "el ejercicio " + e.n + " es del temario I1 y la ruta no lo enlaza");
});

/* Cierto o falso. El veredicto sin razon no vale nada — es literalmente lo
   que dice el enunciado del profesor — asi que se comprueba que ninguna
   ficha se quede sin ella. */
var idsVF = {};
chk(VF.length >= 40, "pocas fichas de cierto o falso: " + VF.length);
VF.forEach(function (v) {
  chk(!idsVF[v.id], "cierto/falso duplicado: " + v.id); idsVF[v.id] = 1;
  chk(v.veredicto === 'Cierto' || v.veredicto === 'Falso',
      v.id + ": veredicto raro -> " + v.veredicto);
  chk(!!v.afirmacion, v.id + " sin afirmacion");
  chk((v.razon || []).length > 0, v.id + " sin demostracion ni contraejemplo");
  chk(bloquesEsperados.indexOf(v.bloque) !== -1, v.id + ": bloque raro " + v.bloque);
  chk(v.dif >= 1 && v.dif <= 5, v.id + ": dificultad rara");
  (v.refs || []).forEach(function (id) {
    chk(REFS.has(id), v.id + ": ref inexistente " + id);
  });
});
/* Los tres bloques tienen que tener fichas: un bloque vacio deja media
   materia sin practicar y no lo cazaria nada. */
bloquesEsperados.forEach(function (b) {
  chk(vfDeBloque(b).length >= 10, "el bloque " + b + " solo tiene " + vfDeBloque(b).length + " fichas");
});

/* Chuleta y errores: las tablas mal formadas son el fallo tipico al editar
   a mano, y en la pagina salen como filas descuadradas sin que nada pete. */
chk(CHULETA.length > 0, "la chuleta esta vacia");
CHULETA.forEach(function (c) {
  chk(!!c.titulo, "bloque de chuleta sin titulo: " + c.id);
  chk(!!c.md || !!c.tabla, c.id + ": ni texto ni tabla");
  if (c.tabla) {
    chk(c.tabla.cols.length > 0, c.id + ": tabla sin columnas");
    c.tabla.filas.forEach(function (f, i) {
      chk(f.length === c.tabla.cols.length,
          c.id + ": la fila " + (i + 1) + " tiene " + f.length + " celdas y hay " +
          c.tabla.cols.length + " columnas");
    });
  }
});

chk(ERRORES.length > 0, "no hay errores tipicos");
ERRORES.forEach(function (e) {
  chk(!!e.que && !!e.porQue && !!e.comoSeArregla, e.id + ": ficha de error incompleta");
  chk(e.gravedad >= 1 && e.gravedad <= 3, e.id + ": gravedad rara");
  chk((e.donde || []).length > 0, e.id + ": no dice donde pasa");
});

/* Las referencias internas [[...]] de todo el archivo, como se hace arriba
   con las secciones. */
var idsI1 = {};
var textoI1 = JSON.stringify(TEMARIO) + JSON.stringify(FUERA) + JSON.stringify(RUTA) +
              JSON.stringify(VF) + JSON.stringify(CHULETA) + JSON.stringify(ERRORES);
var m3, re3 = /\[\[([a-zA-Z0-9._-]+)(\||\]\])/g;
while ((m3 = re3.exec(textoI1))) { if (!REFS.has(m3[1])) idsI1['link:' + m3[1]] = 1; }
chk(Object.keys(idsI1).length === 0,
    "i1.js enlaza a referencias inexistentes -> " + Object.keys(idsI1).join(' | '));

return JSON.stringify({
  secciones: SECCIONES.length, bloques: totalBloques, teoremas: thms, definiciones: defs,
  ejercicios: EJERCICIOS.length, problemas: PROBLEMAS.length,
  temarioI1: RUTA.length, ciertoFalso: VF.length, chuleta: CHULETA.length, erroresTipicos: ERRORES.length,
  tarjetas: TODAS.length, manuales: CARTAS.length, automaticas: TODAS.length - CARTAS.length,
  porMazo: porMazo, nodos: g.nodos.length, aristas: g.aristas.length,
  FALLOS: fallos
}, null, 1);
