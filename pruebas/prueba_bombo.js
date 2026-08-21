/* Prueba el motor de la ruleta: normalización, filtros, códec y pesos. */

var fallos = [];
function chk(c, m) { if (!c) fallos.push(m); }

/* ============================================================
   1. La baraja: todo el material normalizado
   ============================================================ */

chk(BARAJA.length > 400, "la baraja sale demasiado corta: " + BARAJA.length);

for (var k = 0; k < CLAVES_MATERIAL.length; k++) {
  var mat = CLAVES_MATERIAL[k];
  chk(TOTALES[mat] > 0, "no hay ni una carta del material " + mat);
}

// Cada material trae lo que dice traer
chk(TOTALES.esc === TOTAL_MINIS, "escalones: " + TOTALES.esc + " vs " + TOTAL_MINIS);
chk(TOTALES.tar === TODAS.length, "tarjetas: " + TOTALES.tar + " vs " + TODAS.length);
chk(TOTALES.tru === TRUCOS.length, "trucos: " + TOTALES.tru + " vs " + TRUCOS.length);
chk(TOTALES.enu === EJERCICIOS.length + PROBLEMAS.length,
    "enunciados: " + TOTALES.enu);
chk(TOTALES.pru === TOTAL_UNIDADES, "pruebas: " + TOTALES.pru + " vs " + TOTAL_UNIDADES);
chk(TOTALES.cf === VF.length, "cierto o falso: " + TOTALES.cf + " vs " + VF.length);

/* Las fichas de cierto o falso son cartas CERRADAS: la ruleta les pinta los
   dos botones y compara con `correcta`. Si alguna llegara como 'abierta' se
   quedaria sin botones y sin manera de responderla. */
BARAJA.filter(function (c) { return c.material === 'cf'; }).forEach(function (c) {
  chk(c.tipo === 'vf', c.id + ": deberia ser una carta de verdadero/falso");
  chk(typeof c.correcta === 'boolean', c.id + ": sin veredicto booleano");
  chk(c.respuesta.length > 0 && c.respuesta[0].pasos.length > 0,
      c.id + ": sin demostracion ni contraejemplo");
  chk(c.secciones.length > 0, c.id + ": sin seccion, se caeria de todo filtro por §");
});
/* El temario llega hasta §1.4: ninguna ficha puede caer en §5. */
chk(!BARAJA.some(function (c) {
  return c.material === 'cf' && c.secciones.indexOf('s5') !== -1;
}), "hay cierto/falso etiquetado en §5, que no entra en la I1");

/* Toda carta tiene que ser jugable: id único, pregunta, y una respuesta con
   algo dentro. Esto es lo que caza un escalón o un problema mal escrito. */
var idsVistos = {};
var sinPregunta = [], sinRespuesta = [], duplicados = [], sinEtiqueta = [];

for (var i = 0; i < BARAJA.length; i++) {
  var c = BARAJA[i];

  if (idsVistos[c.id]) duplicados.push(c.id);
  idsVistos[c.id] = true;

  if (!c.pregunta || !String(c.pregunta).trim()) sinPregunta.push(c.id);
  if (!c.etiqueta || !String(c.etiqueta).trim()) sinEtiqueta.push(c.id);

  var hayTexto = false;
  for (var j = 0; j < (c.respuesta || []).length; j++) {
    var pasos = c.respuesta[j].pasos || [];
    for (var q = 0; q < pasos.length; q++) {
      if (pasos[q] && String(pasos[q]).trim()) hayTexto = true;
    }
  }
  if (!hayTexto) sinRespuesta.push(c.id);
}

chk(duplicados.length === 0, "ids duplicados: " + duplicados.slice(0, 5).join(', '));
chk(sinPregunta.length === 0, "cartas sin pregunta: " + sinPregunta.slice(0, 5).join(', '));
chk(sinRespuesta.length === 0, "cartas sin respuesta: " + sinRespuesta.slice(0, 5).join(', '));
chk(sinEtiqueta.length === 0, "cartas sin etiqueta: " + sinEtiqueta.slice(0, 5).join(', '));

// Los ids llevan el prefijo de su material: sin eso chocarían entre materiales
var malPrefijo = BARAJA.filter(function (c) { return c.id.indexOf(c.material + ':') !== 0; });
chk(malPrefijo.length === 0, "ids sin prefijo de material: " + malPrefijo.length);

// Las cartas de escalón y de enunciado saben a qué ejercicio pertenecen
var escSinDueno = BARAJA.filter(function (c) {
  return (c.material === 'esc' || c.material === 'enu') && !c.ejKey;
});
chk(escSinDueno.length === 0, "escalones/enunciados sin ejercicio: " + escSinDueno.length);

// Las claves de ejercicio que aparecen existen de verdad
var ejRaros = BARAJA.filter(function (c) {
  return c.ejKey && CLAVES_EJ.indexOf(c.ejKey) === -1;
});
chk(ejRaros.length === 0, "claves de ejercicio inventadas: " + ejRaros.length);

// Toda sección citada es una de las cinco
var secRaras = [];
BARAJA.forEach(function (c) {
  (c.secciones || []).forEach(function (s) {
    if (['s1', 's2', 's3', 's4', 's5'].indexOf(s) === -1) secRaras.push(c.id + '→' + s);
  });
});
chk(secRaras.length === 0, "secciones raras: " + secRaras.slice(0, 5).join(', '));

// Las tarjetas cerradas conservan sus opciones y su respuesta correcta
var cerradas = BARAJA.filter(function (c) { return c.tipo === 'vf' || c.tipo === 'opcion'; });
chk(cerradas.length > 0, "no se ha normalizado ninguna tarjeta cerrada");
var cerradaMala = cerradas.filter(function (c) {
  if (c.correcta === undefined || c.correcta === null) return true;
  if (c.tipo === 'opcion') return !c.opciones || !c.opciones.length;
  return typeof c.correcta !== 'boolean';
});
chk(cerradaMala.length === 0, "tarjetas cerradas mal normalizadas: " + cerradaMala.length);

// La mayoría del material debería poder situarse en una sección
var conSeccion = BARAJA.filter(function (c) { return (c.secciones || []).length; }).length;
chk(conSeccion > BARAJA.length * 0.7,
    "demasiadas cartas sin seccion: " + conSeccion + "/" + BARAJA.length);

/* ============================================================
   2. Filtros
   ============================================================ */

chk(filtrar(selTodo()).length === BARAJA.length, "selTodo() deberia dejar pasar todo");

// Un solo material
var soloEsc = filtrar({ m: ['esc'], s: null, d: null, t: null, e: null });
chk(soloEsc.length === TOTALES.esc, "filtro por material mal: " + soloEsc.length);

// Desmarcarlo todo deja el bombo vacío (vacío y "todo" NO son lo mismo)
chk(filtrar({ m: [], s: null, d: null, t: null, e: null }).length === 0,
    "un array vacio deberia vaciar el bombo");

// Sección
var s1 = filtrar({ m: null, s: ['s1'], d: null, t: null, e: null });
chk(s1.length > 0 && s1.length < BARAJA.length, "filtro por seccion mal: " + s1.length);
var fueraDeS1 = s1.filter(function (c) {
  return (c.secciones || []).length && c.secciones.indexOf('s1') === -1;
});
chk(fueraDeS1.length === 0, "el filtro de seccion deja pasar cartas de otra: " + fueraDeS1.length);

// La regla que hay que tener clara: sin dato en esa dimensión, la carta pasa.
// Los trucos no tienen dificultad y no deben caerse al filtrar por estrellas.
var porDif = filtrar({ m: null, s: null, d: [5], t: null, e: null });
chk(porDif.filter(function (c) { return c.material === 'tru'; }).length === TOTALES.tru,
    "filtrar por dificultad se lleva por delante los trucos");
chk(porDif.filter(function (c) { return c.dif !== null && c.dif !== 5; }).length === 0,
    "el filtro de dificultad deja pasar dificultades que no son");

// Ejercicios concretos
var soloSiete = filtrar({ m: ['esc', 'enu'], s: null, d: null, t: null, e: ['7'] });
chk(soloSiete.length > 0, "el ejercicio 7 no tiene material");
chk(soloSiete.filter(function (c) { return c.ejKey !== '7'; }).length === 0,
    "el filtro de ejercicio deja entrar otros");
chk(soloSiete.filter(function (c) { return c.material === 'enu'; }).length === 1,
    "deberia entrar exactamente un enunciado del ejercicio 7");

// Un problema (clave 'pN')
var soloP1 = filtrar({ m: ['enu'], s: null, d: null, t: null, e: ['p1'] });
chk(soloP1.length === 1, "el problema p1 deberia dar una carta: " + soloP1.length);

// Los filtros se cruzan en AND
var cruzado = filtrar({ m: ['esc'], s: ['s1'], d: null, t: null, e: null });
chk(cruzado.length <= soloEsc.length && cruzado.length <= s1.length, "el cruce no restringe");

// El recuento por material cuadra con el mazo
var cuenta = contarPorMaterial(soloEsc);
chk(cuenta.esc === soloEsc.length && cuenta.tar === 0, "contarPorMaterial mal");

// Los atajos producen bombos no vacíos
for (var p = 0; p < PRESETS.length; p++) {
  var n = filtrar(PRESETS[p].sel()).length;
  chk(n > 0, "el atajo '" + PRESETS[p].id + "' deja el bombo vacio");
}

/* ============================================================
   3. Códec de la URL — ida y vuelta sin perder nada
   ============================================================ */

function mismos(a, b) {
  if (a === null || b === null) return a === b;
  if (a.length !== b.length) return false;
  var x = a.slice().sort(), y = b.slice().sort();
  for (var i = 0; i < x.length; i++) if (String(x[i]) !== String(y[i])) return false;
  return true;
}

function ida(sel, nombre) {
  var txt = codificar(sel);
  var otra = decodificar(txt);
  var claves = ['m', 's', 'd', 't', 'e'];
  for (var i = 0; i < claves.length; i++) {
    var c = claves[i];
    if (!mismos(sel[c], otra[c])) {
      fallos.push("ida y vuelta rota en '" + nombre + "' campo " + c +
                  ": " + JSON.stringify(sel[c]) + " -> " + txt + " -> " + JSON.stringify(otra[c]));
      return;
    }
  }
  chk(filtrar(sel).length === filtrar(otra).length, "el bombo cambia de tamano tras la ida y vuelta en " + nombre);
}

ida(selTodo(), "todo");
ida({ m: ['esc', 'tar'], s: null, d: null, t: null, e: null }, "materiales");
ida({ m: null, s: ['s1', 's2', 's3'], d: null, t: null, e: null }, "secciones");
ida({ m: null, s: null, d: [2, 3, 4], t: null, e: null }, "dificultades");
ida({ m: null, s: null, d: null, t: ['cantor'], e: null }, "un tema");
ida({ m: null, s: null, d: null, t: null,
      e: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '12', 'p1', 'p2', 'p3'] }, "rangos de ejercicio");
ida({ m: ['esc'], s: ['s3'], d: [4, 5], t: ['no-medible'], e: ['31', '32', '33'] }, "todo a la vez");
ida({ m: [], s: null, d: null, t: null, e: null }, "bombo vaciado");

// La compresión en rangos tiene que estar haciendo su trabajo
var largo = codificar({ m: null, s: null, d: null, t: null,
                        e: CLAVES_EJ.slice(0, 30) });
chk(largo.indexOf('-') !== -1, "no se estan comprimiendo los rangos: " + largo);
chk(largo.length < 60, "el codigo de 30 ejercicios sale larguisimo: " + largo);

// El formato es el prometido, y es legible a ojo
chk(codificar({ m: ['esc', 'tar'], s: ['s1', 's2', 's3'], d: null, t: null, e: null })
      === 'm:esc,tar;s:1-3', "el formato del codigo ha cambiado");

// Un enlace roto tiene que abrir la app igual, no dejarla en blanco
var basura = ['', 'basura', 'm:no-existe', 'm', ':::', 's:99', 'd:abc',
              'e:9999', 't:tema-inventado', 'e:1-999999', 'm:esc;;;s:'];
for (var b = 0; b < basura.length; b++) {
  var sel = null, ok = true;
  try { sel = decodificar(basura[b]); filtrar(sel); }
  catch (err) { ok = false; }
  chk(ok, "decodificar('" + basura[b] + "') revienta");
}
chk(decodificar('m:no-existe').m.length === 0, "acepta materiales inventados");
chk(decodificar('s:99').s.length === 0, "acepta secciones inventadas");
chk(decodificar('basura').m === null, "una cadena sin sentido deberia dejar 'todo'");
chk(decodificar('').m === null, "el codigo vacio deberia ser 'todo'");

// El código no lleva caracteres que haya que escapar en una URL
var muestra = codificar({ m: ['esc', 'tar'], s: ['s1'], d: [1, 2],
                          t: ['cantor'], e: ['1', '2', '3', 'p1'] });
chk(/^[a-zA-Z0-9:;,\-]*$/.test(muestra), "el codigo lleva caracteres que la URL escaparia: " + muestra);

/* ============================================================
   4. Pesos de la sesión
   ============================================================ */

reiniciarSesion();
var idA = BARAJA[0].id, idB = BARAJA[1].id;

chk(!vista(idA), "una carta sin ver no deberia constar como vista");
var pesoNueva = pesoDe(idA);

apuntar(idA, 0);                        // fallada
chk(vista(idA), "apuntar no registra la carta");
chk(pesoDe(idA) > pesoNueva, "fallar deberia hacer que vuelva antes");
var pesoFallo = pesoDe(idA);

apuntar(idB, 3);                        // facil
chk(pesoDe(idB) < pesoNueva, "'facil' deberia apartar la carta");
chk(pesoDe(idA) > pesoDe(idB), "lo fallado no pesa mas que lo facil");

apuntar(idA, 2);                        // recalificada a "bien"
chk(pesoDe(idA) < pesoFallo, "recalificar no baja el peso");

var cs = contarSesion([BARAJA[0], BARAJA[1], BARAJA[2]]);
chk(cs.vistas === 2 && cs.sinVer === 1, "contarSesion mal: " + JSON.stringify(cs));

reiniciarSesion();
chk(!vista(idA), "reiniciarSesion no limpia");
chk(pesoDe(idA) === pesoNueva, "reiniciarSesion no devuelve el peso de nueva");

/* ---- el sorteo ---- */

chk(sortear([]) === null, "sortear con el bombo vacio deberia dar null");

var uno = [BARAJA[0]];
chk(sortear(uno, BARAJA[0].id) === BARAJA[0],
    "con una sola carta hay que devolverla aunque sea la de antes");

// Nunca repite la anterior si hay alternativa
var tres = BARAJA.slice(0, 3);
var repitio = false;
for (var s = 0; s < 200; s++) {
  if (sortear(tres, tres[0].id).id === tres[0].id) repitio = true;
}
chk(!repitio, "el sorteo repite la carta anterior");

// Y siempre devuelve algo del mazo
var fuera = false;
for (var s2 = 0; s2 < 200; s2++) {
  var sacada = sortear(tres, null);
  if (tres.indexOf(sacada) === -1) fuera = true;
}
chk(!fuera, "el sorteo devuelve cartas que no estan en el bombo");

// Los pesos sesgan de verdad: lo fallado sale más que lo dominado
reiniciarSesion();
var par = BARAJA.slice(0, 2);
apuntar(par[0].id, 0);      // fallada
apuntar(par[1].id, 3);      // facil
var vecesFallada = 0;
for (var s3 = 0; s3 < 600; s3++) {
  if (sortear(par, null).id === par[0].id) vecesFallada++;
}
chk(vecesFallada > 400, "el sesgo hacia lo fallado no se nota: " + vecesFallada + "/600");
reiniciarSesion();

/* ============================================================
   5. Nada de esto puede tocar el navegador
   ============================================================ */

// El bundle corre SIN localStorage definido: si bombo.js lo tocara, ya habría
// reventado antes de llegar aquí. Lo dejamos dicho para que se entienda.
chk(typeof localStorage === 'undefined', "el entorno de prueba no deberia tener localStorage");

return JSON.stringify({
  FALLOS: fallos,
  comprobaciones: 'motor de la ruleta',
  baraja: BARAJA.length,
  porMaterial: TOTALES,
  temas: TEMAS_DISPONIBLES.length,
  ejemploDeCodigo: muestra
}, null, 1);
