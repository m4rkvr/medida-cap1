/* Simula sesiones reales de estudio contra store.js + srs.js + logros.js */

var fallos = [];
function chk(c, m) { if (!c) fallos.push(m); }

// ---------- estado inicial
chk(S.fichas === 50, "fichas iniciales: " + S.fichas);
chk(S.xp === 0, "xp inicial: " + S.xp);
chk(rangoDe(0).nivel === 1, "rango inicial mal");
chk(rangoDe(5000).nivel === 8, "rango maximo mal: " + rangoDe(5000).nivel);
chk(rangoDe(399).nombre === 'Aprendiz de Borel', "rango 399: " + rangoDe(399).nombre);

iniciarDia();
chk(S.hoy.fecha === hoyISO(), "iniciarDia no fija la fecha");
chk(S.slot.girosGratisHoy === 1, "giro gratis no repuesto");

// ---------- SRS: la programación debe crecer al acertar
var c0 = TODAS[0].id;
chk(esNueva(c0), "la primera tarjeta deberia ser nueva");
var e1 = calificar(c0, 2);            // Bien
chk(e1.reps === 1 && e1.int === 1, "1er Bien: reps=" + e1.reps + " int=" + e1.int);
var e2 = calificar(c0, 2);
chk(e2.int === 4, "2o Bien: int=" + e2.int);
var e3 = calificar(c0, 2);
chk(e3.int > 4, "3er Bien no crecio: " + e3.int);
chk(e3.due > Date.now(), "due en el pasado");

// Fallar debe reiniciar y bajar la facilidad
var efAntes = e3.ef;
var e4 = calificar(c0, 0);            // Otra vez
chk(e4.reps === 0, "fallar no reinicia reps");
chk(e4.ef < efAntes, "fallar no baja el factor de facilidad");
chk(e4.due - Date.now() < 15 * 60 * 1000, "tras fallar deberia volver en minutos");
chk(e4.lapses === 1, "no cuenta el lapso");

// El factor de facilidad nunca baja de 1.3
for (var i = 0; i < 20; i++) calificar(c0, 0);
chk(S.srs[c0].ef >= 1.3, "ef por debajo del suelo: " + S.srs[c0].ef);

// "Fácil" debe programar más lejos que "Bien", y "Bien" más que "Difícil"
function intervaloTras(grado, veces) {
  var id = 'test-' + grado + '-' + veces;
  delete S.srs[id];
  var e;
  for (var k = 0; k < veces; k++) e = calificar(id, grado);
  return e.int;
}
chk(intervaloTras(3, 3) > intervaloTras(2, 3), "Facil no supera a Bien");
chk(intervaloTras(2, 3) > intervaloTras(1, 3), "Bien no supera a Dificil");

// ---------- economía
var fichasAntes = S.fichas;
sumarFichas(100, 'test');
chk(S.fichas === fichasAntes + 100, "sumarFichas mal");
chk(gastarFichas(50) === true, "gastarFichas deberia poder");
chk(S.fichas === fichasAntes + 50, "gastarFichas mal");
chk(gastarFichas(999999) === false, "gastarFichas no deberia permitir deuda");
chk(S.fichas >= 0, "fichas negativas");

// ---------- XP y subida de nivel
var subidas = [];
on('subida-nivel', function(r) { subidas.push(r.nivel); });
S.xp = 0;
sumarXP(160);                          // cruza el umbral de 150
chk(subidas.length === 1 && subidas[0] === 2, "no avisa de subida de nivel: " + JSON.stringify(subidas));
sumarXP(10);
chk(subidas.length === 1, "avisa de subida sin haberla");

// ---------- racha
S.racha = { dias: 0, ultimo: null, congeladores: 1, record: 0 };
chk(marcarActividad() === true, "primera actividad del dia deberia contar");
chk(S.racha.dias === 1, "racha no sube");
chk(marcarActividad() === false, "la racha no debe subir dos veces el mismo dia");
chk(S.racha.record === 1, "record no registrado");

// Saltarse un día se come el congelador; saltarse dos rompe la racha
function diasAtras(n) {
  var d = new Date(); d.setDate(d.getDate() - n); return hoyISO(d);
}
S.racha = { dias: 5, ultimo: diasAtras(2), congeladores: 1, record: 5 };
S.hoy.fecha = null;
iniciarDia();
chk(S.racha.dias === 5, "el congelador no salvo la racha: " + S.racha.dias);
chk(S.racha.congeladores === 0, "el congelador no se gasto");

S.racha = { dias: 5, ultimo: diasAtras(4), congeladores: 0, record: 5 };
S.hoy.fecha = null;
iniciarDia();
chk(S.racha.dias === 0, "sin congelador la racha deberia romperse: " + S.racha.dias);

// ---------- escalones: se cobran UNA vez en la vida
S.minis = {}; S.pagados = {};
chk(marcarEscalon('7.1') === true, "el primer marcado deberia cobrar");
chk(S.minis['7.1'] === true, "marcarEscalon no marca");
chk(marcarEscalon('7.1') === false, "marcar dos veces no puede cobrar dos veces");
desmarcarEscalon('7.1');
chk(!S.minis['7.1'], "desmarcarEscalon no desmarca");
chk(S.pagados['7.1'] === true, "el cobro no debe borrarse al desmarcar");
chk(marcarEscalon('7.1') === false, "desmarcar y remarcar NO puede volver a pagar");
chk(marcarEscalon('7.2') === true, "otro escalon distinto si debe cobrar");

// ---------- bono diario: lo que promete el panel es lo que paga
function fechaISO(n) { var d = new Date(); d.setDate(d.getDate() - n); return hoyISO(d); }
S.ajustes.psico = true;
S.psico.ultimoBono = null; S.psico.diasBono = 0;
chk(bonoPendiente() === true, "el bono del primer dia deberia estar pendiente");
var prometido = importeBono();
var cobrado = cobrarBono();
chk(cobrado && cobrado.importe === prometido,
    "el bono paga distinto de lo que anuncia: " + prometido + " vs " + (cobrado && cobrado.importe));
chk(cobrarBono() === null, "el bono se puede cobrar dos veces el mismo dia");

// Viniendo de ayer, la escalera sube — y el panel lo tiene que decir ANTES
S.psico.ultimoBono = fechaISO(1); S.psico.diasBono = 2;
var prometido2 = importeBono();
var cobrado2 = cobrarBono();
chk(cobrado2 && cobrado2.importe === prometido2,
    "con racha, el panel anuncia el importe de ayer: " + prometido2 + " vs " + (cobrado2 && cobrado2.importe));
chk(cobrado2.importe > prometido, "la escalera del bono no sube con los dias seguidos");

// Faltar un dia devuelve al primer peldaño
S.psico.ultimoBono = fechaISO(3); S.psico.diasBono = 5;
chk(importeBono() === 100, "tras faltar, el bono deberia reiniciarse: " + importeBono());

// ---------- cola de repaso
S.srs = {}; S.hoy.nuevas = 0; S.ajustes.nuevasPorDia = 12;
var cola = construirCola('todos', 24);
chk(cola.length > 0, "cola vacia con todo por estrenar");
chk(cola.length <= 24, "la cola ignora el limite: " + cola.length);
chk(cola.length <= 12, "la cola ignora el tope de nuevas: " + cola.length);
var idsCola = {};
cola.forEach(function(c) { chk(!idsCola[c.id], "tarjeta repetida en la cola: " + c.id); idsCola[c.id] = 1; });

S.hoy.nuevas = 12;
chk(construirCola('todos', 24).length === 0, "sin cupo de nuevas la cola deberia estar vacia");

// Las vencidas sí entran aunque se agote el cupo de nuevas
var alguna = TODAS[5].id;
S.srs[alguna] = { ef: 2.5, int: 1, due: Date.now() - 1000, reps: 1, lapses: 0, vistas: 1 };
var cola2 = construirCola('todos', 24);
chk(cola2.length === 1 && cola2[0].id === alguna, "las vencidas no entran en la cola");

// Filtrado por mazo
var soloCantor = construirCola('cantor', 24);
soloCantor.forEach(function(c) { chk(c.mazo === 'cantor', "cola de mazo contaminada: " + c.mazo); });

// ---------- contadores y progreso
S.srs = {};
var cnt = contadores('todos');
chk(cnt.total === TODAS.length, "contador total mal");
chk(cnt.nuevas === TODAS.length, "todas deberian ser nuevas");
chk(progreso('todos') === 0, "progreso deberia ser 0");
TODAS.forEach(function(c) { S.srs[c.id] = { ef: 2.5, int: 30, due: Date.now() + 1e9, reps: 5, lapses: 0, vistas: 5 }; });
chk(Math.abs(progreso('todos') - 1) < 1e-9, "progreso deberia ser 1: " + progreso('todos'));
chk(contadores('todos').maduras === TODAS.length, "no cuenta las maduras");

// ---------- logros
S.logros = {}; S.fichas = 0;
S.stats.sesiones = 1; S.stats.totalRepasos = 10;
var nuevos = revisar();
chk(nuevos.length >= 2, "no desbloqueo los logros basicos: " + nuevos.length);
chk(!!S.logros['primera-medida'], "falta el logro de primera sesion");
chk(S.fichas > 0, "los logros no pagaron");
var fichasTrasLogros = S.fichas;
chk(revisar().length === 0, "los logros se pagan dos veces");
chk(S.fichas === fichasTrasLogros, "pago duplicado de logros");

// El logro de mazo maduro depende del estado real del SRS
S.logros = {};
revisar();
chk(!!S.logros['cantor-completo'], "con todo maduro deberia darse Cantor completo");

// ---------- persistencia (guardar() está debounced: hay que dejar correr el timer)
guardar();
chk(localStorage.getItem('casino-medida:v1') === null, "guardar() deberia ser diferido, no sincrono");
__flush();
var crudo = localStorage.getItem('casino-medida:v1');
chk(!!crudo, "no guardo nada en localStorage");
var releido = JSON.parse(crudo);
chk(releido.fichas === S.fichas, "las fichas no persisten");
chk(Object.keys(releido.srs).length === Object.keys(S.srs).length, "el SRS no persiste");

// ---------- exportar / importar
var copia = exportar();
var fichasPrevias = S.fichas;
reiniciar();
__flush();
chk(S.fichas === 50, "reiniciar no vuelve al estado inicial");
importar(copia);
__flush();
chk(S.fichas === fichasPrevias, "importar no restaura las fichas: " + S.fichas);
chk(S.pagados && S.pagados['7.1'] === true, "importar pierde los escalones ya cobrados");

// Una copia vieja o a medias tiene que salir completa, no con agujeros: estas
// ramas se leen sin comprobar y un hueco revienta al apuntar progreso.
importar(JSON.stringify({ fichas: 777, minis: { '3.1': true, '3.2': true } }));
__flush();
chk(S.fichas === 777, "importar parcial no respeta lo que si venia");
chk(S.ajustes && S.ajustes.sonido === true, "importar parcial deja `ajustes` sin rellenar");
chk(S.racha && S.racha.congeladores === 1, "importar parcial deja `racha` sin rellenar");
chk(S.psico && S.psico.misiones && S.psico.misiones.progreso,
    "importar parcial deja `psico.misiones.progreso` sin definir");
chk(S.pagados && S.pagados['3.1'] === true && S.pagados['3.2'] === true,
    "una partida sin `pagados` deberia dar por cobrado lo ya marcado");
// Y lo importante: la app puede seguir funcionando encima de esa copia
var revento = false;
try { apuntar('escalones'); } catch (e) { revento = true; }
chk(!revento, "apuntar() revienta sobre una partida importada a medias");
chk(marcarEscalon('3.1') === false, "tras importar, lo ya marcado no puede volver a pagar");

// ---------- el historial recoge los dias de solo ejercicios
S.historial = [];
S.hoy = { fecha: fechaISO(1), nuevas: 0, repasos: 0, fichas: 900, tiempo: 0 };
iniciarDia();
chk(S.historial.length === 1, "un dia con yenes pero sin tiradas no se archiva");
chk(S.historial[0].fichas === 900, "el historial no guarda lo ganado: " + JSON.stringify(S.historial[0]));
S.historial = [];
S.hoy = { fecha: fechaISO(1), nuevas: 0, repasos: 0, fichas: 0, tiempo: 0 };
iniciarDia();
chk(S.historial.length === 0, "un dia sin nada de nada no deberia archivarse");

// ---------- la escala de la nota (curva logaritmica)
// La curva tiene que llevar 0 a 0 y 1 a 1: si no, el 1,0 y el 7,0 se mueven.
chk(Math.abs(curva(0)) < 1e-12, "curva(0) deberia ser 0, es " + curva(0));
chk(Math.abs(curva(1) - 1) < 1e-12, "curva(1) deberia ser 1, es " + curva(1));

// Creciente y ESTRICTAMENTE concava: es lo que significa "cuanto mas sabes,
// menos avanzas". Se comprueba en 200 puntos con diferencias segundas.
var creciente = true, concava = true, h = 1 / 200;
for (var i = 1; i < 200; i++) {
  var a = curva((i - 1) * h), b = curva(i * h), c = curva((i + 1) * h);
  if (!(b > a)) creciente = false;
  if (!(c - b < b - a - 1e-12)) concava = false;
}
chk(creciente, "la curva no es creciente");
chk(concava, "la curva no es estrictamente concava: habria tramos donde avanzar rinde igual o mas");

// Ida y vuelta: curvaInv es la inversa de verdad
var invOK = true;
for (var i = 0; i <= 20; i++) {
  var x = i / 20;
  if (Math.abs(curvaInv(curva(x)) - x) > 1e-9) invOK = false;
}
chk(invOK, "curvaInv no invierte a curva");

// Las marcas huerfanas (escalones que ya no existen) no inflan la nota
S.minis = {}; S.ejercicios = {}; S.leidas = {};
S.minis['no-existe-99.9'] = true;
chk(hechos().escalones === 0, "un escalon inexistente cuenta para la nota: " + hechos().escalones);
S.minis['1.1'] = true;
chk(hechos().escalones === 1, "un escalon real no cuenta: " + hechos().escalones);
S.minis = {};

// Los extremos de la escala no se mueven
chk(nota(logro({ ejercicios: 0, escalones: 0, lectura: 0 })) === 1,
    "el capitulo intacto ya no da 1,0");
var TOT = totales();
chk(nota(logro({ ejercicios: TOT.ejercicios, escalones: TOT.escalones, lectura: TOT.lectura })) === 7,
    "el capitulo entero ya no da 7,0");
chk(Math.abs(notaExacta(EXIGENCIA) - 4) < 1e-9, "la exigencia ya no cae en el 4,0");

// Cada escalon de nota cuesta MAS que el anterior: el corazon del cambio
var costes = [], antes = 0, subeSiempre = true;
for (var n = 2; n <= 7; n++) {
  var x = fraccionParaNota(n);
  costes.push(x - antes);
  antes = x;
}
for (var i = 1; i < costes.length; i++) {
  if (!(costes[i] > costes[i - 1] + 1e-9)) subeSiempre = false;
}
chk(subeSiempre, "los escalones de nota no encarecen: " + costes.map(function (c) {
  return (c * 100).toFixed(1);
}).join(' / '));
chk(fraccionParaNota(7) > 0.999, "el 7,0 no exige el capitulo entero");
chk(fraccionParaNota(1) < 1e-9, "el 1,0 no parte de cero");

// El punto del grafico cae EXACTAMENTE sobre la curva dibujada
var sobreLaCurva = true;
for (var i = 0; i <= 10; i++) {
  var p = i / 10;
  if (Math.abs(notaExacta(curva(fraccionEquivalente(p))) - notaExacta(p)) > 1e-9) sobreLaCurva = false;
}
chk(sobreLaCurva, "el marcador del grafico no cae sobre la curva");

// El valor de la siguiente unidad decrece segun avanzas
var m0 = marginal({ ejercicios: 0, escalones: 0, lectura: 0 }, TOT).ejercicios;
var m1 = marginal({ ejercicios: 20, escalones: 0, lectura: 0 }, TOT).ejercicios;
var m2 = marginal({ ejercicios: 40, escalones: 0, lectura: 0 }, TOT).ejercicios;
chk(m0 > m1 && m1 > m2, "el ejercicio marginal no vale cada vez menos: " + [m0, m1, m2].join(' / '));
chk(marginal({ ejercicios: TOT.ejercicios, escalones: 0, lectura: 0 }, TOT).ejercicios === 0,
    "un frente completo sigue dando margen");

// Repartir rinde mas que vaciar un frente (efecto de la concavidad)
var repartido = logro({ ejercicios: Math.round(TOT.ejercicios * 0.3),
                        escalones: Math.round(TOT.escalones * 0.3),
                        lectura: Math.round(TOT.lectura * 0.3) }, TOT);
var concentrado = logro({ ejercicios: TOT.ejercicios, escalones: 0, lectura: 0 }, TOT);
chk(repartido > 0 && concentrado > 0, "logro degenerado");
chk(nota(repartido) > 1 && nota(concentrado) > 1, "ni repartir ni concentrar suben del 1,0");

return JSON.stringify({
  FALLOS: fallos,
  comprobaciones: 'bucle de juego + escala de la nota',
  escalonesDeNota: costes.map(function (c) { return +(c * 100).toFixed(1); })
}, null, 1);
