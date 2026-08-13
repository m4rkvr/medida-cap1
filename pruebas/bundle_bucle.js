
// ---- entorno mínimo: localStorage, temporizadores, DOM inerte, audio mudo
var localStorage = (function () {
  var d = {};
  return {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(d, k) ? d[k] : null; },
    setItem: function (k, v) { d[k] = String(v); },
    removeItem: function (k) { delete d[k]; }
  };
})();
var __timers = [];
function setTimeout(fn, ms) { __timers.push(fn); return __timers.length; }
function clearTimeout() {}
// Ejecuta los temporizadores pendientes: `guardar()` está debounced a 120 ms.
function __flush() {
  for (var v = 0; v < 5 && __timers.length; v++) {
    var t = __timers; __timers = [];
    t.forEach(function (f) { try { f(); } catch (e) {} });
  }
}
function nodoFalso() {
  var n = {
    style: {}, dataset: {}, files: [], value: '', textContent: '', innerHTML: '',
    hidden: false, disabled: false, checked: false,
    classList: { add: function () {}, remove: function () {}, toggle: function () {}, contains: function () { return false; } },
    appendChild: function () {}, removeChild: function () {}, remove: function () {},
    addEventListener: function () {}, removeEventListener: function () {},
    getBoundingClientRect: function () { return { left: 0, top: 0, width: 10, height: 10 }; },
    querySelector: function () { return nodoFalso(); },
    querySelectorAll: function () { return []; },
    closest: function () { return nodoFalso(); },
    setAttribute: function () {}, insertAdjacentHTML: function () {}
  };
  n.parentElement = null;
  return n;
}
var document = {
  getElementById: function () { return nodoFalso(); },
  querySelector: function () { return nodoFalso(); },
  querySelectorAll: function () { return []; },
  createElement: function () { return nodoFalso(); },
  createElementNS: function () { return nodoFalso(); },
  addEventListener: function () {},
  body: { contains: function () { return true; }, classList: nodoFalso().classList },
  documentElement: { dataset: {} },
  readyState: 'complete'
};
var window = {
  addEventListener: function () {},
  removeEventListener: function () {},
  matchMedia: function () { return { matches: false }; },
  AudioContext: null, webkitAudioContext: null,
  innerWidth: 1200, innerHeight: 800
};
var navigator = { clipboard: null };
var location = { hash: '#/', origin: '', pathname: '/' };
var innerWidth = 1200, innerHeight = 800;
var console = { log: function () {}, warn: function () {}, error: function () {} };

;
/* §1 — Preliminares (Stein & Shakarchi, Real Analysis, Cap. 1) */
var r = String.raw;
var s1 = {
  id: 's1',
  num: '1',
  titulo: 'Preliminares',
  ico: '🎲',
  resumen: 'Rectángulos, cubos y la descomposición de un abierto. Las piezas con las que se construye todo lo demás.',
  color: '#4cc9f0',
  bloques: [

    { t: 'quote', autor: 'E. Borel, 1898', md:
      r`Los conjuntos cuya medida podemos definir en virtud de las ideas precedentes los llamaremos *conjuntos medibles*; hacemos esto sin pretender dar a entender que no sea posible asignar una medida a otros conjuntos.` },

    { t: 'p', md:
      r`La idea central para calcular el "volumen" de un subconjunto de $\mathbb{R}^d$ es **aproximarlo por uniones de piezas cuya geometría es simple y cuyo volumen ya conocemos**. Esas piezas serán rectángulos y cubos. Todo el capítulo es esta frase, repetida con cada vez más precisión.` },

    { t: 'callout', tono: 'idea', titulo: 'El plan del capítulo en una línea', md:
      r`Cubos $\to$ medida exterior $m_*$ (definida para **todo** conjunto, pero solo subaditiva) $\to$ restringirse a los conjuntos *medibles* $\to$ ahí $m_*$ sí es **aditiva numerable** y se llama medida de Lebesgue $m$.` },

    { t: 'h', txt: 'Puntos, distancias y conjuntos' },

    { t: 'p', md:
      r`Trabajamos en $\mathbb{R}^d$ con la norma euclídea $|x| = \left(\sum_{j=1}^d x_j^2\right)^{1/2}$ y la distancia $d(x,y) = |x-y|$. La **distancia entre conjuntos** es
      $$d(E,F) = \inf\{\,|x-y| : x \in E,\ y \in F\,\}.$$` },

    { t: 'tabla',
      cols: ['Concepto', 'Definición', 'Por qué importa aquí'],
      filas: [
        ['Bola abierta', r`$B_r(x) = \{y : |y-x| < r\}$`, 'La pieza básica de la topología'],
        ['Abierto', r`$\mathcal{O}$ es abierto si todo $x\in\mathcal{O}$ tiene $B_r(x)\subset\mathcal{O}$`, r`La medida exterior se aproxima **desde fuera** con abiertos`],
        ['Cerrado', 'Complemento de un abierto; contiene sus puntos límite', r`Se aproxima **desde dentro** con cerrados`],
        ['Compacto', 'Cerrado y acotado (Heine–Borel en $\\mathbb{R}^d$)', 'Permite pasar de recubrimientos infinitos a finitos'],
        ['Perfecto', 'Cerrado y sin puntos aislados', 'El conjunto de Cantor lo es'],
        ['Punto aislado', r`$x\in E$ con $B_r(x)\cap E = \{x\}$ para algún $r$`, 'Su ausencia es lo que hace "gordo" a Cantor']
      ] },

    { t: 'h', txt: 'Rectángulos y cubos' },

    { t: 'def', id: 'def-rectangulo', nombre: 'Rectángulo cerrado y su volumen', md:
      r`Un **rectángulo cerrado** en $\mathbb{R}^d$ es un producto de intervalos cerrados y acotados
      $$R = [a_1,b_1] \times [a_2,b_2] \times \cdots \times [a_d,b_d],$$
      con $a_j \le b_j$. Su **volumen** es
      $$|R| = \prod_{j=1}^{d} (b_j - a_j).$$
      Un **cubo** es un rectángulo con todos los lados iguales. Si el lado común es $\ell$, entonces $|Q| = \ell^d$.`,
      intuicion:
      r`En $d=1$ el "volumen" es la longitud, en $d=2$ el área, en $d=3$ el volumen de siempre. La definición se elige para que coincida con el cálculo elemental.` },

    { t: 'def', id: 'def-casi-disjunta', nombre: 'Unión casi disjunta', md:
      r`Una unión $\bigcup_k R_k$ de rectángulos es **casi disjunta** si los **interiores** de los $R_k$ son disjuntos dos a dos. Se permite que compartan caras.`,
      intuicion:
      r`Es la noción correcta de "no se solapan" para rectángulos cerrados: $[0,1]$ y $[1,2]$ comparten el punto $1$, pero para efectos de longitud eso no cuenta. Sin esta relajación no podríamos partir $[0,2]$ en dos.` },

    { t: 'thm', id: 'lema-1.1', kind: 'lema', num: '1.1', nombre: 'Aditividad para rectángulos',
      enunciado:
        r`Si un rectángulo es la unión casi disjunta de finitos rectángulos, $R = \bigcup_{k=1}^{N} R_k$, entonces
        $$|R| = \sum_{k=1}^{N} |R_k|.$$`,
      idea:
        r`Extender indefinidamente todos los lados de $R_1,\dots,R_N$ para formar una **rejilla**. La rejilla parte todo en rectangulitos $\tilde R_1,\dots,\tilde R_M$, y el volumen de cada pieza grande es la suma de los volumenes de sus rectangulitos, por la propiedad distributiva del producto.`,
      demo: [
        r`Extiende indefinidamente los lados de todos los $R_k$. Se obtiene una rejilla finita de rectángulos $\tilde R_1, \dots, \tilde R_M$.`,
        r`Cada $R_k$ es la unión de los $\tilde R_j$ con $j$ en un cierto conjunto de índices $J_k$; los $J_k$ son disjuntos y su unión es $\{1,\dots,M\}$.`,
        r`Para un solo rectángulo partido por una rejilla, $|\tilde R| = \sum_j |\tilde R_j|$ sale de expandir el producto $\prod_j (b_j - a_j)$ sumando las particiones de cada lado.`,
        r`Entonces $|R| = \sum_{j=1}^{M} |\tilde R_j| = \sum_{k=1}^{N} \sum_{j \in J_k} |\tilde R_j| = \sum_{k=1}^{N} |R_k|.$`
      ],
      usa: [],
      trampa:
        r`Es **finito**, no numerable. Que la versión numerable valga (Observación 5 de §2) es un teorema aparte y bastante más caro.` },

    { t: 'thm', id: 'lema-1.2', kind: 'lema', num: '1.2', nombre: 'Subaditividad para recubrimientos finitos',
      enunciado:
        r`Si $R, R_1, \dots, R_N$ son rectángulos y $R \subset \bigcup_{k=1}^{N} R_k$, entonces
        $$|R| \le \sum_{k=1}^{N} |R_k|.$$`,
      idea:
        r`La misma rejilla que en [[lema-1.1|el Lema 1.1]], pero ahora los conjuntos de índices $J_k$ **no** son disjuntos: cada rectangulito de $R$ se cuenta al menos una vez, quizá varias. De ahí la desigualdad en lugar de la igualdad.`,
      demo: [
        r`Forma la rejilla extendiendo los lados de $R, R_1, \dots, R_N$.`,
        r`Cada $\tilde R_j$ contenido en $R$ está contenido en algún $R_k$, así que aparece en al menos un $J_k$.`,
        r`Sumar sobre todos los $k$ cuenta cada pieza al menos una vez: $|R| = \sum_{\tilde R_j \subset R} |\tilde R_j| \le \sum_k \sum_{j\in J_k} |\tilde R_j| = \sum_k |R_k|$.`
      ],
      usa: ['lema-1.1'],
      trampa:
        r`Este lema es el que hace que $m_*(Q) = |Q|$ para un cubo cerrado no sea trivial: es lo que impide que un recubrimiento astuto "ahorre" volumen.` },

    { t: 'h', txt: 'La estructura de los conjuntos abiertos' },

    { t: 'thm', id: 'thm-1.3', kind: 'teorema', num: '1.3', nombre: 'Abiertos de la recta',
      enunciado:
        r`Todo subconjunto abierto $\mathcal{O} \subset \mathbb{R}$ puede escribirse **de manera única** como unión numerable de intervalos abiertos **disjuntos**.`,
      idea:
        r`Para cada $x \in \mathcal{O}$ toma $I_x$, el mayor intervalo abierto que contiene a $x$ y está en $\mathcal{O}$. Dos de estos intervalos o coinciden o son disjuntos, y cada uno contiene un racional: eso los hace numerables.`,
      demo: [
        r`Para $x \in \mathcal{O}$ define $a_x = \inf\{a < x : (a,x) \subset \mathcal{O}\}$ y $b_x = \sup\{b > x : (x,b) \subset \mathcal{O}\}$, y pon $I_x = (a_x, b_x)$. Se admite $a_x=-\infty$ o $b_x=+\infty$.`,
        r`Por construcción $x \in I_x \subset \mathcal{O}$, luego $\mathcal{O} = \bigcup_{x\in\mathcal{O}} I_x$.`,
        r`Si $I_x \cap I_y \neq \emptyset$ entonces $I_x \cup I_y$ es un intervalo abierto dentro de $\mathcal{O}$ que contiene a ambos; por maximalidad $I_x = I_y$. Luego la familia $\{I_x\}$ consta de intervalos disjuntos.`,
        r`Cada intervalo contiene un racional distinto, y $\mathbb{Q}$ es numerable: la familia es numerable.`,
        r`Unicidad: los extremos $a_x, b_x$ no pertenecen a $\mathcal{O}$, así que la descomposición está forzada.`
      ],
      usa: [],
      trampa:
        r`**Solo vale en $\mathbb{R}$.** En $\mathbb{R}^2$ un disco abierto no es unión disjunta de rectángulos abiertos (Ejercicio 12). Por eso en dimensión $d$ hay que renunciar a "disjunto" y conformarse con "casi disjunto".` },

    { t: 'thm', id: 'thm-1.4', kind: 'teorema', num: '1.4', nombre: 'Descomposición diádica de un abierto',
      enunciado:
        r`Todo subconjunto abierto $\mathcal{O} \subset \mathbb{R}^d$, con $d \ge 1$, puede escribirse como unión **numerable** de cubos cerrados **casi disjuntos**.`,
      idea:
        r`Rejilla diádica codiciosa: acepta los cubos de la rejilla de lado $1$ que caben enteros dentro de $\mathcal{O}$, descarta los que ni tocan $\mathcal{O}$, bisecta los dudosos y repite. Todo punto de $\mathcal{O}$ acaba capturado porque tiene una bola libre alrededor.`,
      demo: [
        r`Considera la rejilla de cubos cerrados de lado $1$ con vértices en $\mathbb{Z}^d$. **Acepta** los que están contenidos en $\mathcal{O}$, **descarta** los disjuntos de $\overline{\mathcal{O}}$, y deja **pendientes** el resto.`,
        r`Bisecta cada cubo pendiente en $2^d$ cubos de lado $1/2$ y repite la clasificación. Iterando se obtienen cubos de lado $2^{-k}$.`,
        r`La colección $\mathcal{Q}$ de todos los cubos aceptados es numerable (hay finitos de cada tamaño en cada región acotada) y sus interiores son disjuntos por construcción diádica.`,
        r`Claramente $\bigcup_{Q\in\mathcal{Q}} Q \subset \mathcal{O}$.`,
        r`Recíprocamente, si $x \in \mathcal{O}$ hay $B_\varepsilon(x) \subset \mathcal{O}$. Un cubo diádico de lado $2^{-k}$ que contiene a $x$ tiene diámetro $\sqrt{d}\,2^{-k} < \varepsilon$ para $k$ grande, luego está dentro de $\mathcal{O}$ y fue aceptado (en ese paso o antes). Así $x \in \bigcup_{Q\in\mathcal{Q}} Q$.`
      ],
      usa: [],
      trampa:
        r`"Casi disjunto" no se puede mejorar a "disjunto" (Ejercicio 12), y "cerrado" no se puede cambiar por "abierto" sin perder la cobertura de los bordes.` },

    { t: 'viz', name: 'cubos', titulo: 'Teorema 1.4 en vivo',
      pie: 'Sube el nivel para bisecar los cubos pendientes. Fíjate en cómo los cubos aceptados se pegan al borde sin llegar nunca a cubrirlo con un número finito.' },

    { t: 'callout', tono: 'ojo', titulo: '¿Por qué tanto esfuerzo con los abiertos?', md:
      r`Porque la definición de medibilidad de §3 es *"$E$ se aproxima bien por un abierto"*. El [[thm-1.4|Teorema 1.4]] es el puente: convierte cualquier abierto en una suma de cubos, y los cubos es lo único cuyo volumen sabemos calcular a mano.` },

    { t: 'h', txt: 'El conjunto de Cantor' },

    { t: 'p', md:
      r`El ejemplo que rompe todas las intuiciones ingenuas. Se construye quitando tercios centrales:
      $$C_0 = [0,1], \qquad C_1 = [0,\tfrac13] \cup [\tfrac23,1], \qquad C_2 = [0,\tfrac19]\cup[\tfrac29,\tfrac13]\cup[\tfrac23,\tfrac79]\cup[\tfrac89,1], \ \dots$$
      Cada $C_k$ es unión de $2^k$ intervalos cerrados de longitud $3^{-k}$. El **conjunto de Cantor** es
      $$\mathcal{C} = \bigcap_{k=0}^{\infty} C_k.$$` },

    { t: 'viz', name: 'cantor', titulo: 'Construcción de $\\mathcal{C}$',
      pie: 'Cada paso conserva la fracción $2/3$ de la longitud. Después de $k$ pasos queda $(2/3)^k$, que tiende a cero — y sin embargo no se queda uno sin puntos.' },

    { t: 'tabla',
      cols: ['Propiedad', '¿La cumple?', 'Por qué'],
      filas: [
        ['Compacto', 'Sí', 'Intersección de cerrados encajados dentro de $[0,1]$'],
        ['Totalmente disconexo', 'Sí', 'No contiene ningún intervalo: entre dos puntos siempre hay un hueco borrado (Ej. 1)'],
        ['Perfecto', 'Sí', 'Todo punto es límite de extremos de intervalos de $C_k$ (Ej. 1)'],
        ['No numerable', 'Sí', r`Biyección con las sucesiones de ceros y doses: $x = \sum a_k 3^{-k}$ con $a_k \in \{0,2\}$ (Ej. 2)`],
        ['Medida cero', 'Sí', r`$m_*(\mathcal{C}) \le m(C_k) = (2/3)^k \to 0$`],
        ['Denso en ninguna parte', 'Sí', 'Es cerrado y con interior vacío']
      ] },

    { t: 'callout', tono: 'trampa', titulo: 'La lección de Cantor', md:
      r`"No numerable" y "medida positiva" **no** son lo mismo. $\mathcal{C}$ tiene tantos puntos como $\mathbb{R}$ y mide $0$. Y al revés: cambiando las longitudes que se quitan (Ejercicios 3 y 4) se construyen conjuntos $\hat{\mathcal{C}}$ igual de flacos topológicamente pero con $m(\hat{\mathcal{C}}) > 0$. Esos conjuntos gordos son la fuente de casi todos los contraejemplos del capítulo.` },

    { t: 'ex', ids: [1, 2, 3, 4], titulo: 'Ejercicios de esta sección' },

    { t: 'callout', tono: 'idea', titulo: 'Antes de pasar a §2', md:
      r`Asegúrate de poder recitar: qué dice el [[thm-1.4|Teorema 1.4]], por qué necesita "casi disjunto", y por qué $m(\mathcal{C}) = 0$ pero $\mathcal{C}$ no es numerable. Son las tres cosas que se usan sin avisar en el resto del capítulo.` }
  ]
};

;
/* §2 — La medida exterior (Stein & Shakarchi, Cap. 1) */
var r = String.raw;
var s2 = {
  id: 's2',
  num: '2',
  titulo: 'La medida exterior',
  ico: '📏',
  resumen: 'Un número asignado a *todo* subconjunto de ℝᵈ. Monótona y subaditiva, pero todavía no aditiva.',
  color: '#3ee0a5',
  bloques: [

    { t: 'p', md:
      r`Queremos asignar un tamaño a **cualquier** subconjunto de $\mathbb{R}^d$. La estrategia: taparlo con cubos y cobrar lo mínimo posible.` },

    { t: 'def', id: 'def-medida-exterior', nombre: 'Medida exterior de Lebesgue', md:
      r`Si $E \subset \mathbb{R}^d$, su **medida exterior** es
      $$m_*(E) \;=\; \inf \sum_{j=1}^{\infty} |Q_j|,$$
      donde el ínfimo se toma sobre **todos los recubrimientos numerables** $E \subset \bigcup_{j=1}^{\infty} Q_j$ por cubos **cerrados**.`,
      intuicion:
      r`"El precio más barato de envolver $E$ con cajas cúbicas, permitiendo infinitas cajas". Está definida para todo $E$, con valores en $[0,+\infty]$. El ínfimo siempre existe porque el conjunto de sumas no es vacío ($\mathbb{R}^d$ se recubre con cubos).` },

    { t: 'callout', tono: 'ojo', titulo: 'Tres detalles de la definición que sí importan', md:
      r`- **Numerable, no finito.** Con recubrimientos finitos se obtiene el *contenido de Jordan* $J_*$, que es otra cosa: $J_*(\mathbb{Q}\cap[0,1]) = 1$ mientras que $m_*(\mathbb{Q}\cap[0,1]) = 0$ (Ejercicio 14).
      - **Cubos, no rectángulos.** Da igual: usar rectángulos produce exactamente la misma medida (Ejercicio 15), vía el [[lema-1.1|Lema 1.1]].
      - **Cerrados, no abiertos.** También da igual, porque un cubo abierto y su clausura tienen el mismo volumen.` },

    { t: 'h', txt: 'Ejemplos obligatorios' },

    { t: 'tabla',
      cols: ['Conjunto', r`$m_*$`, 'Argumento'],
      filas: [
        [r`Un punto`, r`$0$`, r`Se tapa con un cubo de lado $\varepsilon$ arbitrariamente pequeño`],
        [r`Un cubo cerrado $Q$`, r`$|Q|$`, r`$\le$ es trivial; $\ge$ necesita el [[lema-1.2|Lema 1.2]] y compacidad`],
        [r`Un cubo abierto $Q$`, r`$|Q|$`, r`Encajado entre un cubo cerrado ligeramente menor y $\overline{Q}$`],
        [r`Un rectángulo $R$`, r`$|R|$`, r`Se parte en cubos casi disjuntos y se usa la Observación 5`],
        [r`$\mathbb{R}^d$`, r`$+\infty$`, r`Contiene cubos de volumen arbitrariamente grande`],
        [r`$\mathbb{Q} \cap [0,1]$`, r`$0$`, r`Numerable: al $j$-ésimo racional se le pone un intervalo de longitud $\varepsilon 2^{-j}$`],
        [r`El conjunto de Cantor $\mathcal{C}$`, r`$0$`, r`$m_*(\mathcal{C}) \le (2/3)^k$ para todo $k$`]
      ] },

    { t: 'callout', tono: 'trampa', titulo: 'El ejemplo del cubo cerrado no es trivial', md:
      r`Que $m_*(Q) \ge |Q|$ requiere trabajo: hay que ver que **ningún** recubrimiento numerable astuto puede costar menos que $|Q|$. La demostración agranda cada $Q_j$ a un cubo abierto $S_j$ con $|S_j| \le (1+\varepsilon)|Q_j|$, usa la compacidad de $Q$ para quedarse con un subrecubrimiento **finito**, aplica el [[lema-1.2|Lema 1.2]] y hace $\varepsilon \to 0$. Es el primer sitio donde la compacidad hace un trabajo real.` },

    { t: 'h', txt: 'Las cinco observaciones' },

    { t: 'p', md:
      r`Estas cinco propiedades son todo lo que $m_*$ sabe hacer **sin** hipótesis de medibilidad. Vale la pena sabérselas numeradas, porque el libro las cita así el resto del capítulo.` },

    { t: 'thm', id: 'obs-1', kind: 'observacion', num: '1', nombre: 'Monotonía',
      enunciado: r`Si $E_1 \subset E_2$, entonces $m_*(E_1) \le m_*(E_2)$.`,
      idea: r`Todo recubrimiento de $E_2$ es también un recubrimiento de $E_1$, luego el ínfimo para $E_1$ se toma sobre un conjunto mayor de candidatos.`,
      usa: [] },

    { t: 'thm', id: 'obs-2', kind: 'observacion', num: '2', nombre: 'Subaditividad numerable',
      enunciado:
        r`Si $E = \bigcup_{j=1}^{\infty} E_j$, entonces
        $$m_*(E) \le \sum_{j=1}^{\infty} m_*(E_j).$$`,
      idea:
        r`El **truco del $\varepsilon 2^{-j}$**: recubre cada $E_j$ con un coste que exceda a $m_*(E_j)$ en menos de $\varepsilon 2^{-j}$; la unión de todos esos recubrimientos es numerable y cuesta menos de $\sum m_*(E_j) + \varepsilon$.`,
      demo: [
        r`Si algún $m_*(E_j) = \infty$ no hay nada que probar. Supón todos finitos y fija $\varepsilon > 0$.`,
        r`Para cada $j$ elige cubos $\{Q_{j,k}\}_k$ con $E_j \subset \bigcup_k Q_{j,k}$ y $\sum_k |Q_{j,k}| \le m_*(E_j) + \varepsilon 2^{-j}$.`,
        r`La familia $\{Q_{j,k}\}_{j,k}$ es numerable (unión numerable de familias numerables) y recubre $E$.`,
        r`Por tanto $m_*(E) \le \sum_{j,k} |Q_{j,k}| \le \sum_j m_*(E_j) + \varepsilon$. Haz $\varepsilon \to 0$.`
      ],
      usa: [],
      trampa:
        r`Es **desigualdad**, y en general estricta: existen $E_1, E_2$ disjuntos con $m_*(E_1 \cup E_2) < m_*(E_1) + m_*(E_2)$ (Ejercicio 33, con $E_1 = \mathcal{N}$ el conjunto de Vitali). Esa es exactamente la razón de existir de §3.` },

    { t: 'thm', id: 'obs-3', kind: 'observacion', num: '3', nombre: 'Regularidad exterior',
      enunciado:
        r`Para todo $E \subset \mathbb{R}^d$ y todo $\varepsilon > 0$ existe un **abierto** $\mathcal{O} \supset E$ con
        $$m_*(\mathcal{O}) \le m_*(E) + \varepsilon, \qquad\text{es decir}\qquad m_*(E) = \inf_{E \subset \mathcal{O},\ \mathcal{O}\text{ abierto}} m_*(\mathcal{O}).$$`,
      idea:
        r`Agranda ligeramente cada cubo del recubrimiento hasta hacerlo abierto, pagando solo $\varepsilon 2^{-j}$ extra por cubo.`,
      demo: [
        r`Toma cubos $Q_j$ con $E \subset \bigcup Q_j$ y $\sum |Q_j| \le m_*(E) + \varepsilon/2$.`,
        r`Reemplaza cada $Q_j$ por un cubo **abierto** $Q_j^\circ \supset Q_j$ con $|Q_j^\circ| \le |Q_j| + \varepsilon 2^{-j-1}$.`,
        r`$\mathcal{O} = \bigcup_j Q_j^\circ$ es abierto, contiene a $E$, y por la Observación 2, $m_*(\mathcal{O}) \le \sum |Q_j^\circ| \le m_*(E) + \varepsilon$.`
      ],
      usa: ['obs-2'],
      trampa:
        r`Ojo: esto dice que $m_*(\mathcal{O} ) $ está cerca de $m_*(E)$, **no** que $m_*(\mathcal{O} \smallsetminus E)$ sea pequeño. Esa segunda afirmación, mucho más fuerte, es precisamente la **definición de medibilidad**. Confundirlas es el error clásico del capítulo.` },

    { t: 'thm', id: 'obs-4', kind: 'observacion', num: '4', nombre: 'Aditividad a distancia positiva',
      enunciado:
        r`Si $E = E_1 \cup E_2$ y $d(E_1, E_2) > 0$, entonces
        $$m_*(E) = m_*(E_1) + m_*(E_2).$$`,
      idea:
        r`Si los dos trozos están separados por una franja, se pueden usar cubos tan pequeños que ninguno toque a los dos a la vez; entonces el recubrimiento se parte limpiamente en dos.`,
      demo: [
        r`$\le$ es la Observación 2. Falta $\ge$.`,
        r`Fija $\varepsilon>0$ y toma cubos $Q_j$ recubriendo $E$ con $\sum|Q_j| \le m_*(E)+\varepsilon$. Subdividiendo, se puede suponer que $\operatorname{diam}(Q_j) < d(E_1,E_2)$ para todo $j$ (subdividir no aumenta la suma, por el [[lema-1.1|Lema 1.1]]).`,
        r`Con ese diámetro, ningún $Q_j$ corta a $E_1$ y a $E_2$ simultáneamente. Sea $J_i = \{j : Q_j \cap E_i \neq \emptyset\}$; entonces $J_1 \cap J_2 = \emptyset$.`,
        r`$E_1 \subset \bigcup_{j\in J_1} Q_j$ y $E_2 \subset \bigcup_{j\in J_2} Q_j$, luego $m_*(E_1)+m_*(E_2) \le \sum_{J_1}|Q_j| + \sum_{J_2}|Q_j| \le \sum_j |Q_j| \le m_*(E)+\varepsilon$.`
      ],
      usa: ['obs-2', 'lema-1.1'],
      trampa:
        r`**"Disjuntos" no basta, hace falta distancia positiva.** Dos conjuntos disjuntos pueden estar infinitamente pegados (los racionales y los irracionales de $[0,1]$) y ahí la aditividad falla.` },

    { t: 'thm', id: 'obs-5', kind: 'observacion', num: '5', nombre: 'Aditividad numerable para cubos casi disjuntos',
      enunciado:
        r`Si $E = \bigcup_{j=1}^{\infty} Q_j$ es una unión numerable **casi disjunta** de cubos, entonces
        $$m_*(E) = \sum_{j=1}^{\infty} |Q_j|.$$`,
      idea:
        r`Encoge cada cubo un poquito para separarlos de verdad, aplica la Observación 4 repetidamente a una unión finita, y luego pasa al límite.`,
      demo: [
        r`$\le$ sale de la Observación 2 más $m_*(Q_j) = |Q_j|$.`,
        r`Para $\ge$: fija $\varepsilon>0$ y $N$. Elige cubos cerrados $\tilde Q_j \subset Q_j$ con $|Q_j| \le |\tilde Q_j| + \varepsilon 2^{-j}$ y con $d(\tilde Q_i, \tilde Q_j) > 0$ para $i \neq j$ (basta encogerlos hacia su centro).`,
        r`Por la Observación 4 aplicada $N-1$ veces, $m_*\!\left(\bigcup_{j\le N}\tilde Q_j\right) = \sum_{j\le N} |\tilde Q_j| \ge \sum_{j\le N}|Q_j| - \varepsilon$.`,
        r`Como $\bigcup_{j\le N}\tilde Q_j \subset E$, la monotonía da $m_*(E) \ge \sum_{j\le N} |Q_j| - \varepsilon$. Haz $N\to\infty$ y $\varepsilon\to 0$.`
      ],
      usa: ['obs-1', 'obs-2', 'obs-4'],
      trampa:
        r`Combinada con el [[thm-1.4|Teorema 1.4]], esta observación dice que **la medida exterior de un abierto es la suma de los volúmenes de los cubos de cualquiera de sus descomposiciones diádicas** — y de paso demuestra que esa suma no depende de la descomposición elegida.` },

    { t: 'callout', tono: 'idea', titulo: 'El estado de la cuestión al terminar §2', md:
      r`$m_*$ está definida para todo conjunto, es monótona y subaditiva numerable, vale lo que debe sobre cubos y rectángulos, y es aditiva en dos casos particulares (distancia positiva; cubos casi disjuntos).

      Lo que **no** tenemos: aditividad para uniones disjuntas cualesquiera. Y no es un fallo de la demostración — es genuinamente falso (Ejercicio 33). La salida no es arreglar $m_*$, sino **restringir el dominio**.` },

    { t: 'ex', ids: [14, 15, 5, 6, 7], titulo: 'Ejercicios de esta sección' }
  ]
};

;
/* §3 — Conjuntos medibles y la medida de Lebesgue (Stein & Shakarchi, Cap. 1) */
var r = String.raw;
var s3 = {
  id: 's3',
  num: '3',
  titulo: 'Conjuntos medibles y la medida de Lebesgue',
  ico: '🧩',
  resumen: 'El corazón del capítulo: la σ-álgebra de Lebesgue, la aditividad numerable, los teoremas de aproximación y el conjunto de Vitali.',
  color: '#f2c14e',
  bloques: [

    { t: 'def', id: 'def-medible', nombre: 'Conjunto medible (Lebesgue)', md:
      r`Un conjunto $E \subset \mathbb{R}^d$ es **medible Lebesgue** si para todo $\varepsilon > 0$ existe un **abierto** $\mathcal{O}$ con
      $$E \subset \mathcal{O} \qquad\text{y}\qquad m_*(\mathcal{O} \smallsetminus E) \le \varepsilon.$$
      Para tales conjuntos se define la **medida de Lebesgue** como $m(E) = m_*(E)$.`,
      intuicion:
      r`"$E$ se puede envolver en un abierto sin que sobre casi nada." Compárala con la [[obs-3|Observación 3]], que solo daba $m_*(\mathcal{O}) \approx m_*(E)$: aquí lo pequeño es **la diferencia de conjuntos**, no la diferencia de números. Si $m_*(E)=\infty$, la Observación 3 no dice nada mientras que esta definición sigue teniendo contenido.` },

    { t: 'callout', tono: 'trampa', titulo: 'El error que todo el mundo comete una vez', md:
      r`$m_*(\mathcal{O}) - m_*(E) \le \varepsilon$ **no implica** $m_*(\mathcal{O}\smallsetminus E) \le \varepsilon$. La resta de números solo controla la diferencia de conjuntos cuando ya se sabe que hay aditividad — que es justo lo que estamos intentando construir. Razonar al revés es circular.` },

    { t: 'h', txt: 'Las cinco propiedades: se construye la σ-álgebra' },

    { t: 'thm', id: 'prop-3-1', kind: 'propiedad', num: '1', nombre: 'Los abiertos son medibles',
      enunciado: r`Todo conjunto abierto de $\mathbb{R}^d$ es medible.`,
      idea: r`Toma $\mathcal{O} = E$; la diferencia es vacía.`,
      usa: [] },

    { t: 'thm', id: 'prop-3-2', kind: 'propiedad', num: '2', nombre: 'Medida nula ⟹ medible',
      enunciado: r`Si $m_*(E) = 0$, entonces $E$ es medible. En particular, **todo subconjunto de un conjunto de medida nula es medible** (la medida de Lebesgue es *completa*).`,
      idea: r`Por la [[obs-3|Observación 3]] hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}) \le \varepsilon$; entonces $\mathcal{O}\smallsetminus E \subset \mathcal{O}$ y la monotonía cierra el argumento.`,
      usa: ['obs-1', 'obs-3'],
      trampa: r`Esta propiedad es lo que distingue a la σ-álgebra de Lebesgue de la de Borel: la de Borel **no** es completa. Existen conjuntos medibles Lebesgue que no son de Borel (Ejercicio 35).` },

    { t: 'thm', id: 'prop-3-3', kind: 'propiedad', num: '3', nombre: 'Uniones numerables',
      enunciado: r`Si $E = \bigcup_{j=1}^{\infty} E_j$ con cada $E_j$ medible, entonces $E$ es medible.`,
      idea: r`El truco del $\varepsilon 2^{-j}$ otra vez: envuelve $E_j$ en $\mathcal{O}_j$ con sobrante $\le \varepsilon 2^{-j}$; como $\left(\bigcup\mathcal{O}_j\right)\smallsetminus E \subset \bigcup(\mathcal{O}_j \smallsetminus E_j)$, la subaditividad da $\le \varepsilon$.`,
      usa: ['obs-2'] },

    { t: 'thm', id: 'prop-3-4', kind: 'propiedad', num: '4', nombre: 'Cerrados y complementos',
      enunciado: r`Los conjuntos **cerrados** son medibles, y si $E$ es medible entonces $E^c$ también lo es.`,
      idea:
        r`Primero se prueba que los cerrados son medibles (reduciendo al caso compacto y usando el [[lema-3.1|Lema 3.1]]). Luego, dado $E$ medible, se toman abiertos $\mathcal{O}_n \supset E$ con $m_*(\mathcal{O}_n \smallsetminus E) \le 1/n$; los cerrados $\mathcal{O}_n^c$ son medibles, $S = \bigcup_n \mathcal{O}_n^c$ es medible por la Propiedad 3, $S \subset E^c$, y $E^c \smallsetminus S \subset \mathcal{O}_n\smallsetminus E$ para todo $n$, luego $m_*(E^c\smallsetminus S)=0$ y $E^c = S \cup (E^c\smallsetminus S)$ es medible.`,
      demo: [
        r`**Caso compacto.** Sea $F$ compacto, así $m_*(F) < \infty$. Por la [[obs-3|Observación 3]] toma abierto $\mathcal{O}\supset F$ con $m_*(\mathcal{O}) \le m_*(F)+\varepsilon$.`,
        r`$\mathcal{O}\smallsetminus F$ es abierto, así que por el [[thm-1.4|Teorema 1.4]] es unión numerable de cubos casi disjuntos, $\mathcal{O}\smallsetminus F = \bigcup_j Q_j$.`,
        r`Para $N$ fijo, $K = \bigcup_{j\le N} Q_j$ es compacto y disjunto de $F$, luego $d(K,F)>0$ por el [[lema-3.1|Lema 3.1]]. Como $K\cup F\subset\mathcal{O}$, las Observaciones 1 y 4 dan $m_*(\mathcal{O}) \ge m_*(F) + m_*(K) = m_*(F) + \sum_{j\le N}|Q_j|$.`,
        r`Entonces $\sum_{j\le N}|Q_j| \le \varepsilon$ para todo $N$, luego $m_*(\mathcal{O}\smallsetminus F) \le \sum_j |Q_j| \le \varepsilon$.`,
        r`**Caso cerrado general.** $F = \bigcup_n (F \cap \overline{B_n(0)})$ es unión numerable de compactos; aplica la Propiedad 3.`,
        r`**Complementos.** Como arriba, con $\mathcal{O}_n$ y $S=\bigcup_n \mathcal{O}_n^c$.`
      ],
      usa: ['lema-3.1', 'thm-1.4', 'obs-1', 'obs-3', 'obs-4', 'prop-3-3'] },

    { t: 'thm', id: 'prop-3-5', kind: 'propiedad', num: '5', nombre: 'Intersecciones numerables',
      enunciado: r`Si cada $E_j$ es medible, entonces $\bigcap_{j=1}^{\infty} E_j$ es medible.`,
      idea: r`De Morgan: $\bigcap E_j = \left(\bigcup E_j^c\right)^c$, y ya tenemos complementos (Propiedad 4) y uniones (Propiedad 3).`,
      usa: ['prop-3-3', 'prop-3-4'] },

    { t: 'callout', tono: 'idea', titulo: 'Lo que acabamos de construir', md:
      r`Las Propiedades 1–5 dicen exactamente que **los conjuntos medibles forman una σ-álgebra que contiene a los abiertos** (y por tanto a todos los borelianos), y que además es **completa**. Todavía no sabemos si $m$ es aditiva — eso es el Teorema 3.2.` },

    { t: 'thm', id: 'lema-3.1', kind: 'lema', num: '3.1', nombre: 'Separación cerrado–compacto',
      enunciado: r`Si $F$ es cerrado, $K$ es compacto y $F \cap K = \emptyset$, entonces $d(F,K) > 0$.`,
      idea: r`Cada $x\in K$ está a distancia positiva de $F$; cubre $K$ con bolas, extrae subrecubrimiento finito y toma el mínimo de los radios.`,
      demo: [
        r`Como $F$ es cerrado, para cada $x \in K$ existe $\delta_x > 0$ con $d(x,F) > 3\delta_x$.`,
        r`Las bolas $B_{2\delta_x}(x)$ recubren $K$; por compacidad hay un subrecubrimiento finito $B_{2\delta_1}(x_1),\dots,B_{2\delta_N}(x_N)$.`,
        r`Sea $\delta = \min(\delta_1,\dots,\delta_N) > 0$. Si $x\in K$ e $y\in F$, entonces $x \in B_{2\delta_j}(x_j)$ para algún $j$, y $|y - x_j| > 3\delta_j$, luego $|y-x| \ge |y-x_j| - |x-x_j| > 3\delta_j - 2\delta_j = \delta_j \ge \delta$.`
      ],
      usa: [],
      trampa: r`**Hace falta que uno sea compacto.** Dos cerrados disjuntos pueden estar a distancia $0$: en $\mathbb{R}^2$, la hipérbola $xy=1$ y el eje $x$.` },

    { t: 'h', txt: 'El teorema fundamental' },

    { t: 'thm', id: 'thm-3.2', kind: 'teorema', num: '3.2', nombre: 'Aditividad numerable',
      enunciado:
        r`Si $E_1, E_2, \dots$ son medibles y **disjuntos dos a dos**, y $E = \bigcup_{j=1}^{\infty} E_j$, entonces
        $$m(E) = \sum_{j=1}^{\infty} m(E_j).$$`,
      idea:
        r`Aproximar cada $E_j$ desde dentro por un **cerrado** $F_j$ (esto se puede porque $E_j^c$ es medible). Los $F_j$ son cerrados disjuntos y, si están acotados, compactos: entonces la [[obs-4|Observación 4]] da aditividad exacta para finitos. Luego se pasa al límite.`,
      demo: [
        r`**Paso 1: cada $E_j$ acotado.** Aplicando la definición de medibilidad a $E_j^c$ se obtiene un cerrado $F_j \subset E_j$ con $m_*(E_j \smallsetminus F_j) \le \varepsilon 2^{-j}$.`,
        r`Los $F_1,\dots,F_N$ son compactos y disjuntos, luego a distancia positiva dos a dos ([[lema-3.1|Lema 3.1]]). Por la [[obs-4|Observación 4]] iterada, $m\!\left(\bigcup_{j\le N} F_j\right) = \sum_{j\le N} m(F_j)$.`,
        r`Como $\bigcup_{j\le N}F_j \subset E$, la monotonía da $m(E) \ge \sum_{j\le N} m(F_j) \ge \sum_{j\le N} \big(m(E_j) - \varepsilon 2^{-j}\big) \ge \sum_{j\le N} m(E_j) - \varepsilon$.`,
        r`Haciendo $N\to\infty$ y $\varepsilon\to 0$: $m(E) \ge \sum_j m(E_j)$. La desigualdad opuesta es la [[obs-2|Observación 2]].`,
        r`**Paso 2: caso general.** Parte $\mathbb{R}^d$ en los anillos $S_k = \{x : k-1 \le |x| < k\}$ y aplica el paso 1 a los conjuntos acotados $E_{j,k} = E_j \cap S_k$, sumando en $j$ y $k$.`
      ],
      usa: ['lema-3.1', 'obs-2', 'obs-4', 'def-medible'],
      trampa:
        r`Todas las hipótesis se usan: sin **disjuntos** es falso, sin **medibles** es falso (Ejercicio 33), y "numerable" no se puede subir a "arbitrario" (una unión no numerable de puntos puede ser todo $[0,1]$, con medida $1 \ne 0$).` },

    { t: 'thm', id: 'cor-3.3', kind: 'corolario', num: '3.3', nombre: 'Continuidad de la medida',
      enunciado:
        r`Sean $E_1, E_2, \dots$ medibles.
        - **(i)** Si $E_k \nearrow E$ (creciente, $E=\bigcup E_k$), entonces $m(E) = \lim_{N\to\infty} m(E_N)$.
        - **(ii)** Si $E_k \searrow E$ (decreciente, $E=\bigcap E_k$) **y $m(E_k) < \infty$ para algún $k$**, entonces $m(E) = \lim_{N\to\infty} m(E_N)$.`,
      idea:
        r`Para (i) se convierte la sucesión creciente en una unión disjunta: $G_1 = E_1$, $G_k = E_k \smallsetminus E_{k-1}$. Entonces $\sum_{k\le N} m(G_k) = m(E_N)$ es una suma parcial de la serie que da $m(E)$. Para (ii) se pasa a complementos dentro de $E_k$.`,
      demo: [
        r`**(i)** Con $G_k = E_k\smallsetminus E_{k-1}$ los $G_k$ son medibles y disjuntos, $E = \bigcup_k G_k$ y $E_N = \bigcup_{k\le N} G_k$.`,
        r`Por el [[thm-3.2|Teorema 3.2]], $m(E) = \sum_{k=1}^\infty m(G_k) = \lim_N \sum_{k\le N} m(G_k) = \lim_N m(E_N)$.`,
        r`**(ii)** Supón $m(E_1)<\infty$ (si no, empieza en el índice donde la medida es finita). Sea $Y_k = E_1 \smallsetminus E_k$: es creciente y $\bigcup_k Y_k = E_1\smallsetminus E$.`,
        r`Por (i), $m(E_1) - m(E) = m(E_1\smallsetminus E) = \lim_N m(Y_N) = \lim_N \big(m(E_1) - m(E_N)\big)$. Cancela $m(E_1)$, que es finito.`
      ],
      usa: ['thm-3.2'],
      trampa:
        r`**La hipótesis de finitud en (ii) es imprescindible.** Con $E_k = (k,\infty) \subset \mathbb{R}$: $E_k \searrow \emptyset$, pero $m(E_k) = \infty$ para todo $k$ mientras que $m(\emptyset) = 0$. En el paso final de la demostración se cancela $m(E_1)$ — y $\infty - \infty$ no se cancela.` },

    { t: 'h', txt: 'Teoremas de aproximación' },

    { t: 'thm', id: 'thm-3.4', kind: 'teorema', num: '3.4', nombre: 'Aproximación por conjuntos simples',
      enunciado:
        r`Sea $E \subset \mathbb{R}^d$ medible. Para todo $\varepsilon > 0$:
        - **(i)** existe un **abierto** $\mathcal{O} \supset E$ con $m(\mathcal{O}\smallsetminus E) \le \varepsilon$;
        - **(ii)** existe un **cerrado** $F \subset E$ con $m(E \smallsetminus F) \le \varepsilon$;
        - **(iii)** si $m(E) < \infty$, existe un **compacto** $K \subset E$ con $m(E\smallsetminus K) \le \varepsilon$;
        - **(iv)** si $m(E) < \infty$, existen finitos **cubos** $Q_1,\dots,Q_N$ tales que
        $$m\left(E \,\triangle\, \bigcup_{j=1}^{N} Q_j\right) \le \varepsilon,$$
        donde $A \triangle B = (A\smallsetminus B)\cup(B\smallsetminus A)$ es la diferencia simétrica.`,
      idea:
        r`(i) es la definición. (ii) se obtiene aplicando (i) a $E^c$. (iii) se saca de (ii) intersecando con bolas grandes y usando el [[cor-3.3|Corolario 3.3]]. (iv) sale de descomponer el abierto de (i) en cubos ([[thm-1.4|Teorema 1.4]]) y quedarse con finitos, porque la serie de volúmenes converge.`,
      demo: [
        r`**(ii)** $E^c$ es medible; por (i) hay un abierto $\mathcal{O}\supset E^c$ con $m(\mathcal{O}\smallsetminus E^c)\le\varepsilon$. Toma $F = \mathcal{O}^c$: es cerrado, $F\subset E$, y $E\smallsetminus F = \mathcal{O}\smallsetminus E^c$.`,
        r`**(iii)** Con $F$ de (ii), pon $K_n = F \cap \overline{B_n(0)}$, compacto y creciente hacia $F$. Por el [[cor-3.3|Corolario 3.3(i)]], $m(K_n) \to m(F)$; elige $n$ con $m(F\smallsetminus K_n) \le \varepsilon/2$.`,
        r`**(iv)** Por (i) toma $\mathcal{O}\supset E$ con $m(\mathcal{O}\smallsetminus E)\le\varepsilon/2$. Como $m(E)<\infty$, también $m(\mathcal{O})<\infty$.`,
        r`Por el [[thm-1.4|Teorema 1.4]], $\mathcal{O} = \bigcup_{j=1}^\infty Q_j$ con cubos casi disjuntos, y por la [[obs-5|Observación 5]], $\sum_j |Q_j| = m(\mathcal{O}) < \infty$. Elige $N$ con $\sum_{j>N}|Q_j| \le \varepsilon/2$.`,
        r`Con $Q = \bigcup_{j\le N} Q_j$: $Q\smallsetminus E \subset \mathcal{O}\smallsetminus E$ y $E\smallsetminus Q \subset \bigcup_{j>N} Q_j$, luego $m(E\triangle Q)\le\varepsilon$.`
      ],
      usa: ['def-medible', 'cor-3.3', 'thm-1.4', 'obs-5'],
      trampa:
        r`(iii) y (iv) **necesitan $m(E)<\infty$**. Para (iv) es evidente: una unión finita de cubos tiene medida finita, así que nunca podría aproximar a $\mathbb{R}^d$.` },

    { t: 'callout', tono: 'idea', titulo: 'Primer principio de Littlewood', md:
      r`El apartado (iv) es la forma precisa de *"todo conjunto medible de medida finita es **casi** una unión finita de intervalos"*. Es el primero de los tres principios de Littlewood; los otros dos aparecen en §4 (Egorov y Lusin).` },

    { t: 'h', txt: 'Borelianos, $G_\\delta$ y $F_\\sigma$' },

    { t: 'p', md:
      r`La **σ-álgebra de Borel** $\mathcal{B}_{\mathbb{R}^d}$ es la menor σ-álgebra que contiene a los abiertos. Los borelianos más simples después de abiertos y cerrados son:
      - un conjunto **$G_\delta$** es una intersección numerable de abiertos (*Gebiete* + *Durchschnitt*);
      - un conjunto **$F_\sigma$** es una unión numerable de cerrados (*fermé* + *somme*).

      Por las Propiedades 1–5, **todo boreliano es medible Lebesgue**. El recíproco es falso (Ejercicio 35).` },

    { t: 'thm', id: 'cor-3.5', kind: 'corolario', num: '3.5', nombre: 'Caracterización por $G_\\delta$ y $F_\\sigma$',
      enunciado:
        r`Un conjunto $E \subset \mathbb{R}^d$ es medible si y solo si
        - **(i)** $E$ difiere de un $G_\delta$ en un conjunto de medida nula, o equivalentemente
        - **(ii)** $E$ difiere de un $F_\sigma$ en un conjunto de medida nula.`,
      idea:
        r`($\Leftarrow$) Los $G_\delta$, $F_\sigma$ y los conjuntos nulos son medibles, y la σ-álgebra es cerrada por estas operaciones. ($\Rightarrow$) Aplica el [[thm-3.4|Teorema 3.4]] con $\varepsilon = 1/n$ y toma la intersección (resp. unión) de los conjuntos resultantes.`,
      demo: [
        r`**(i), $\Rightarrow$.** Para cada $n$ toma un abierto $\mathcal{O}_n \supset E$ con $m(\mathcal{O}_n \smallsetminus E) \le 1/n$.`,
        r`Sea $G = \bigcap_n \mathcal{O}_n$: es un $G_\delta$, contiene a $E$, y $G \smallsetminus E \subset \mathcal{O}_n\smallsetminus E$ para todo $n$, luego $m(G\smallsetminus E) = 0$.`,
        r`**(ii), $\Rightarrow$.** Igual con cerrados $F_n \subset E$, $m(E\smallsetminus F_n)\le 1/n$, y $F = \bigcup_n F_n$.`
      ],
      usa: ['thm-3.4'],
      trampa:
        r`Esto dice que la σ-álgebra de Lebesgue es exactamente **la de Borel completada**: medible = boreliano $\pm$ un conjunto nulo. Ni un conjunto más.` },

    { t: 'h', txt: 'Invariancia' },

    { t: 'p', md:
      r`La medida de Lebesgue es invariante por las simetrías del espacio. Si $E$ es medible y $h \in \mathbb{R}^d$, $\delta > 0$:
      - **Traslación:** $E + h$ es medible y $m(E+h) = m(E)$.
      - **Dilatación:** $\delta E$ es medible y $m(\delta E) = \delta^d\, m(E)$.
      - **Reflexión:** $-E$ es medible y $m(-E) = m(E)$.

      Todas salen de que estas transformaciones llevan cubos en cubos multiplicando el volumen por el factor correspondiente, y por tanto conservan recubrimientos y la definición de $m_*$. La versión con dilataciones anisótropas está en el Ejercicio 7, y con transformaciones lineales generales en el Ejercicio 8 (donde $m(L(E)) = |\det L|\, m(E)$).` },

    { t: 'h', txt: 'Un conjunto no medible' },

    { t: 'p', md:
      r`¿Es medible **todo** subconjunto de $\mathbb{R}^d$? No. La construcción de Vitali lo muestra en $\mathbb{R}$, y de ahí se pasa a cualquier $d$.` },

    { t: 'def', id: 'def-vitali', nombre: 'El conjunto de Vitali $\\mathcal{N}$', md:
      r`En $[0,1]$ define la relación $x \sim y \iff x - y \in \mathbb{Q}$. Es de equivalencia, y sus clases parten $[0,1]$. Por el **axioma de elección**, sea $\mathcal{N}$ un conjunto que contiene **exactamente un elemento de cada clase**.`,
      intuicion:
      r`$\mathcal{N}$ es una "sección transversal" de $[0,1]$ módulo $\mathbb{Q}$. No hay ninguna receta explícita para construirlo: el axioma de elección lo produce sin describirlo, y esa es precisamente la razón de que pueda ser tan patológico.` },

    { t: 'thm', id: 'thm-3.6', kind: 'teorema', num: '3.6', nombre: 'El conjunto de Vitali no es medible',
      enunciado: r`El conjunto $\mathcal{N}$ no es medible.`,
      idea:
        r`Los trasladados $\mathcal{N}_k = \mathcal{N} + r_k$ por los racionales de $[-1,1]$ son **disjuntos** y quedan **encajados** entre $[0,1]$ y $[-1,2]$. Si $\mathcal{N}$ fuera medible, la aditividad numerable daría $\sum_{k} m(\mathcal{N}) $ entre $1$ y $3$: imposible, porque esa serie vale $0$ (si $m(\mathcal{N})=0$) o $\infty$ (si $m(\mathcal{N})>0$).`,
      demo: [
        r`Sea $\{r_k\}_{k=1}^\infty$ una enumeración de $\mathbb{Q}\cap[-1,1]$ y $\mathcal{N}_k = \mathcal{N} + r_k$.`,
        r`**Disjuntos:** si $x \in \mathcal{N}_k \cap \mathcal{N}_{k'}$ con $r_k \ne r_{k'}$, existen $\alpha,\beta\in\mathcal{N}$ con $\alpha + r_k = \beta + r_{k'}$, luego $\alpha - \beta \in\mathbb{Q}$, es decir $\alpha\sim\beta$. Como $\mathcal{N}$ tiene un solo representante por clase, $\alpha=\beta$ y entonces $r_k = r_{k'}$: contradicción.`,
        r`**Encaje:** $[0,1] \subset \bigcup_{k=1}^{\infty} \mathcal{N}_k \subset [-1,2]$. La inclusión izquierda es porque todo $x\in[0,1]$ es equivalente a algún $\alpha\in\mathcal{N}$, y $x - \alpha \in \mathbb{Q}\cap[-1,1]$.`,
        r`Supón $\mathcal{N}$ medible. Por invariancia por traslación cada $\mathcal{N}_k$ es medible con $m(\mathcal{N}_k) = m(\mathcal{N})$.`,
        r`Por el [[thm-3.2|Teorema 3.2]] y monotonía: $1 \le \sum_{k=1}^{\infty} m(\mathcal{N}) \le 3$.`,
        r`Si $m(\mathcal{N}) = 0$ la suma es $0 < 1$. Si $m(\mathcal{N}) > 0$ la suma es $+\infty > 3$. En ambos casos, contradicción.`
      ],
      usa: ['thm-3.2', 'def-vitali'],
      trampa:
        r`Los tres ingredientes son insustituibles: **axioma de elección** (sin él es consistente que todo conjunto sea medible), **invariancia por traslación** y **aditividad numerable**. Un "teorema de la medida" que quiera medir todos los conjuntos tiene que renunciar a alguno de los tres.` },

    { t: 'viz', name: 'vitali', titulo: 'Los trasladados $\\mathcal{N} + r_k$',
      pie: 'Cada trasladado es una copia exacta, todos disjuntos, y entre todos llenan [0,1] sin salirse de [-1,2]. Si tuvieran una medida común c, la serie ∑c no puede estar entre 1 y 3.' },

    { t: 'callout', tono: 'trampa', titulo: 'Consecuencias del Ejercicio 32', md:
      r`No solo existe un conjunto no medible: **todo conjunto de medida exterior positiva contiene uno**. Los conjuntos no medibles están por todas partes; lo raro no es encontrarlos, es evitarlos.` },

    { t: 'ex', ids: [25, 26, 27, 28, 29, 30, 31, 32, 33, 13, 16], titulo: 'Ejercicios de esta sección' }
  ]
};

;
/* §4 — Funciones medibles (Stein & Shakarchi, Cap. 1) */
var r = String.raw;
var s4 = {
  id: 's4',
  num: '4',
  titulo: 'Funciones medibles',
  ico: '📈',
  resumen: 'De conjuntos a funciones: aproximación por simples y escalonadas, y los principios de Littlewood (Egorov y Lusin).',
  color: '#8b6cff',
  bloques: [

    { t: 'p', md:
      r`Las funciones medibles son a los conjuntos medibles lo que las funciones continuas son a los abiertos. Su gran ventaja sobre las continuas: **la clase es cerrada por límites puntuales**.` },

    { t: 'h', txt: 'Los tres tipos de función elemental' },

    { t: 'tabla',
      cols: ['Tipo', 'Forma', 'Restricción'],
      filas: [
        ['Característica', r`$\chi_E(x) = 1$ si $x\in E$, $0$ si no`, r`$E$ medible`],
        ['Escalonada (*step*)', r`$\sum_{k=1}^{N} a_k \chi_{R_k}$`, r`los $R_k$ son **rectángulos**`],
        ['Simple', r`$\sum_{k=1}^{N} a_k \chi_{E_k}$`, r`los $E_k$ son **medibles cualesquiera**, de medida finita`]
      ] },

    { t: 'callout', tono: 'ojo', titulo: 'Simple ⊋ escalonada', md:
      r`Toda escalonada es simple, pero no al revés: $\chi_{\mathcal{C}}$ (característica del conjunto de Cantor) es simple y no es escalonada. Esta diferencia es la razón de que el [[thm-4.3|Teorema 4.3]] solo consiga convergencia **en casi todo punto** mientras que el [[thm-4.1|4.1]] la consigue en todo punto.` },

    { t: 'def', id: 'def-funcion-medible', nombre: 'Función medible', md:
      r`Una función $f : E \to [-\infty,+\infty]$, con $E\subset\mathbb{R}^d$ medible, es **medible** si para todo $a \in \mathbb{R}$ el conjunto
      $$f^{-1}\big([-\infty,a)\big) = \{x \in E : f(x) < a\}$$
      es medible.`,
      intuicion:
      r`Solo se exige que los **conjuntos de nivel** sean medibles, no que $f$ tenga ninguna regularidad. Es una condición mucho más débil que la continuidad: hay funciones medibles discontinuas en todo punto ($\chi_{\mathbb{Q}}$).` },

    { t: 'p', md:
      r`Las siguientes condiciones son **equivalentes** a la definición (basta con una de ellas):
      $$\{f < a\},\quad \{f \le a\},\quad \{f > a\},\quad \{f \ge a\} \ \text{ medibles para todo } a,$$
      y también: $f^{-1}(\mathcal{O})$ medible para todo abierto $\mathcal{O}$, o $f^{-1}(B)$ medible para todo boreliano $B$. Se pasa de unas a otras con complementos e intersecciones numerables, por ejemplo $\{f\le a\} = \bigcap_{n} \{f < a + 1/n\}$.` },

    { t: 'h', txt: 'Propiedades de cierre' },

    { t: 'tabla',
      cols: ['#', 'Enunciado', 'Comentario'],
      filas: [
        ['1', r`$f$ continua $\Rightarrow$ $f$ medible; $f$ medible y $\Phi$ continua $\Rightarrow$ $\Phi\circ f$ medible`, r`**Ojo al orden**: $f\circ\Phi$ con $f$ medible y $\Phi$ continua puede **no** ser medible (Ejercicio 35)`],
        ['2', r`$f,g$ medibles $\Rightarrow$ $f+g$, $fg$ medibles`, r`Para $f+g$: $\{f+g>a\} = \bigcup_{q\in\mathbb{Q}} \big(\{f>q\}\cap\{g>a-q\}\big)$`],
        ['3', r`$\{f_n\}$ medibles $\Rightarrow$ $\sup_n f_n$, $\inf_n f_n$ medibles`, r`$\{\sup_n f_n > a\} = \bigcup_n \{f_n > a\}$`],
        ['4', r`$\Rightarrow$ $\limsup_n f_n$, $\liminf_n f_n$ medibles`, r`Combinación de sup e inf`],
        ['5', r`Si $f_n \to f$ puntualmente, $f$ es medible`, r`**La propiedad estrella**: la clase es cerrada por límites puntuales`],
        ['6', r`Si $f$ es medible y $g = f$ en c.t.p., $g$ es medible`, r`Consecuencia de la completitud de la medida ([[prop-3-2|Propiedad 2]])`]
      ] },

    { t: 'callout', tono: 'idea', titulo: 'Por qué esto justifica toda la teoría', md:
      r`Las funciones continuas **no** son cerradas por límites puntuales: un límite puntual de continuas puede ser discontinuo en todo punto. Las medibles sí lo son. Ese es el motivo estructural por el que la integral de Lebesgue tiene buenos teoremas de convergencia y la de Riemann no.` },

    { t: 'h', txt: 'Aproximación' },

    { t: 'thm', id: 'thm-4.1', kind: 'teorema', num: '4.1', nombre: 'Aproximación creciente por simples',
      enunciado:
        r`Sea $f \ge 0$ medible en $\mathbb{R}^d$. Existe una sucesión **creciente** de funciones simples no negativas $\{\varphi_k\}$ con
        $$\varphi_k(x) \le \varphi_{k+1}(x) \qquad\text{y}\qquad \lim_{k\to\infty}\varphi_k(x) = f(x) \quad\text{para todo } x.$$`,
      idea:
        r`**Truncar y rebanar.** En el paso $k$: mira solo el cubo $Q_k$ centrado en el origen de lado $k$, trunca los valores en $k$, y parte el eje de valores en escalones de altura $2^{-k}$ redondeando **hacia abajo**. Redondear hacia abajo es lo que garantiza que la sucesión crezca.`,
      demo: [
        r`Sea $Q_k$ el cubo centrado en el origen de lado $k$. Define $F_k(x) = f(x)$ si $x \in Q_k$ y $f(x) \le k$; $F_k(x) = k$ si $x\in Q_k$ y $f(x) > k$; $F_k(x) = 0$ si $x \notin Q_k$.`,
        r`Cada $F_k$ es medible, acotada, de soporte acotado, y $F_k \nearrow f$ puntualmente.`,
        r`Ahora discretiza los valores: parte $[0,k]$ en intervalos $[\ell 2^{-k}, (\ell+1)2^{-k})$ y define $\varphi_k = \sum_\ell \ell 2^{-k}\, \chi_{E_{k,\ell}}$ con $E_{k,\ell} = F_k^{-1}\big([\ell 2^{-k},(\ell+1)2^{-k})\big)$, que es medible.`,
        r`$\varphi_k$ es simple, $0 \le F_k - \varphi_k \le 2^{-k}$, y refinando la malla de $2^{-k}$ a $2^{-(k+1)}$ los escalones solo pueden subir. Luego $\varphi_k \nearrow f$.`
      ],
      usa: ['def-funcion-medible'],
      trampa:
        r`La convergencia es **puntual en todo punto**, no solo en casi todo punto, y **monótona**. Esas dos cosas son las que permiten definir la integral de Lebesgue de una función no negativa como un supremo, en el Capítulo 2.` },

    { t: 'viz', name: 'simples', titulo: 'La escalera $\\varphi_k \\nearrow f$',
      pie: 'Sube el índice k: la malla de valores se parte por la mitad y el truncamiento se aleja. Los escalones nunca bajan.' },

    { t: 'thm', id: 'thm-4.2', kind: 'teorema', num: '4.2', nombre: 'Aproximación por simples (signo cualquiera)',
      enunciado:
        r`Sea $f$ medible en $\mathbb{R}^d$. Existe una sucesión de funciones simples $\{\varphi_k\}$ con
        $$|\varphi_k(x)| \le |\varphi_{k+1}(x)| \qquad\text{y}\qquad \lim_{k\to\infty}\varphi_k(x) = f(x)\quad\text{para todo } x.$$
        En particular $|\varphi_k(x)| \le |f(x)|$ para todo $x$ y todo $k$.`,
      idea:
        r`Descomponer $f = f^+ - f^-$ con $f^+ = \max(f,0)$ y $f^- = \max(-f,0)$, aplicar el [[thm-4.1|Teorema 4.1]] a cada parte (ambas son $\ge 0$ y medibles) y restar.`,
      usa: ['thm-4.1'] },

    { t: 'thm', id: 'thm-4.3', kind: 'teorema', num: '4.3', nombre: 'Aproximación por escalonadas',
      enunciado:
        r`Sea $f$ medible en $\mathbb{R}^d$. Existe una sucesión de funciones **escalonadas** $\{\psi_k\}$ que converge a $f(x)$ **en casi todo punto**.`,
      idea:
        r`Por el [[thm-4.2|Teorema 4.2]] basta aproximar $\chi_E$ con $m(E)<\infty$ por escalonadas. Y eso es exactamente el apartado (iv) del [[thm-3.4|Teorema 3.4]]: $E$ es casi una unión finita de cubos.`,
      demo: [
        r`Por el [[thm-4.2|Teorema 4.2]] basta el caso $f = \chi_E$ con $E$ medible de medida finita.`,
        r`Por el [[thm-3.4|Teorema 3.4(iv)]], para cada $\varepsilon$ hay cubos $Q_1,\dots,Q_N$ con $m\big(E \triangle \bigcup_{j\le N} Q_j\big) \le \varepsilon$.`,
        r`Extendiendo los lados de esos cubos se obtienen rectángulos casi disjuntos $\tilde R_1,\dots,\tilde R_M$ con $\bigcup_{j\le N} Q_j = \bigcup_{j\le M}\tilde R_j$. Encogiéndolos ligeramente a rectángulos disjuntos $R_j$, la función $\sum_j \chi_{R_j}$ es escalonada y difiere de $\chi_E$ salvo en un conjunto de medida $\le 2\varepsilon$.`,
        r`Tomando $\varepsilon = 2^{-k}$ y aplicando el lema de Borel–Cantelli (Ejercicio 16), la sucesión converge en casi todo punto.`
      ],
      usa: ['thm-4.2', 'thm-3.4'],
      trampa:
        r`Aquí **no** se puede exigir convergencia en todo punto: los rectángulos son objetos "de bordes rectos" y no pueden seguir la geometría de un conjunto como $\mathcal{C}$ en cada punto. El "casi" es esencial.` },

    { t: 'h', txt: 'Los tres principios de Littlewood' },

    { t: 'quote', autor: 'J. E. Littlewood', md:
      r`Todo conjunto medible es **casi** una unión finita de intervalos; toda función medible es **casi** continua; toda sucesión convergente de funciones medibles es **casi** uniformemente convergente.` },

    { t: 'tabla',
      cols: ['Principio', 'Enunciado preciso', 'Dónde'],
      filas: [
        ['1º — casi un intervalo', r`$m(E \triangle \bigcup_{j\le N} Q_j) \le \varepsilon$`, r`[[thm-3.4|Teorema 3.4(iv)]]`],
        ['2º — casi continua', r`$f|_{F_\varepsilon}$ continua con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$`, r`[[thm-4.5|Teorema 4.5, Lusin]]`],
        ['3º — casi uniforme', r`$f_k \to f$ uniformemente en $A_\varepsilon$ con $m(E\smallsetminus A_\varepsilon)\le\varepsilon$`, r`[[thm-4.4|Teorema 4.4, Egorov]]`]
      ] },

    { t: 'thm', id: 'thm-4.4', kind: 'teorema', num: '4.4', nombre: 'Egorov',
      enunciado:
        r`Sea $\{f_k\}$ una sucesión de funciones medibles definidas en un conjunto medible $E$ con $m(E) < \infty$, y supón que $f_k \to f$ en casi todo punto de $E$. Entonces para todo $\varepsilon > 0$ existe un **cerrado** $A_\varepsilon \subset E$ con
        $$m(E \smallsetminus A_\varepsilon) \le \varepsilon \qquad\text{y}\qquad f_k \to f \ \text{ uniformemente en } A_\varepsilon.$$`,
      idea:
        r`Para cada tolerancia $1/n$, los conjuntos donde *toda la cola* de la sucesión está a distancia $< 1/n$ crecen hasta llenar $E$. Por la continuidad de la medida se puede elegir un índice $k_n$ que deje fuera menos de $2^{-n}$. Intersecando en $n$ se obtiene un conjunto donde la convergencia es uniforme, y que solo perdió $\sum 2^{-n}$.`,
      demo: [
        r`Se puede suponer $f_k \to f$ en **todo** punto de $E$ (descartar un conjunto nulo no cambia nada).`,
        r`Para $n,k \ge 1$ define $E_k^n = \{x\in E : |f_j(x) - f(x)| < 1/n \ \text{ para todo } j > k\}$. Es medible.`,
        r`Para $n$ fijo, $E_k^n \nearrow E$ cuando $k\to\infty$ (por convergencia puntual, todo $x$ acaba entrando).`,
        r`Como $m(E)<\infty$, el [[cor-3.3|Corolario 3.3]] da $m(E\smallsetminus E_{k}^n)\to 0$; elige $k_n$ con $m(E\smallsetminus E_{k_n}^n) < 2^{-n}$.`,
        r`Elige $N$ con $\sum_{n\ge N} 2^{-n} < \varepsilon/2$ y pon $\tilde A_\varepsilon = \bigcap_{n\ge N} E_{k_n}^n$. Entonces $m(E\smallsetminus \tilde A_\varepsilon) \le \sum_{n\ge N} 2^{-n} < \varepsilon/2$.`,
        r`**Uniformidad:** dado $\delta>0$ toma $n\ge N$ con $1/n<\delta$; para todo $x\in\tilde A_\varepsilon$ y todo $j>k_n$ se tiene $|f_j(x)-f(x)|<1/n<\delta$, con $k_n$ **independiente de $x$**.`,
        r`Por el [[thm-3.4|Teorema 3.4(ii)]] toma un cerrado $A_\varepsilon\subset\tilde A_\varepsilon$ con $m(\tilde A_\varepsilon\smallsetminus A_\varepsilon)<\varepsilon/2$.`
      ],
      usa: ['cor-3.3', 'thm-3.4'],
      trampa:
        r`**$m(E)<\infty$ es imprescindible.** Contraejemplo en $E=\mathbb{R}$: $f_k = \chi_{[k,k+1]}$ converge puntualmente a $0$, pero en cualquier conjunto de complemento pequeño la convergencia nunca es uniforme, porque la "joroba" se escapa a infinito. Y **no** se puede pedir $m(E\smallsetminus A_\varepsilon)=0$: sobre todo $E$ la convergencia puede no ser uniforme.` },

    { t: 'viz', name: 'egorov', titulo: 'Egorov: la joroba viajera',
      pie: 'La sucesión converge puntualmente a 0, pero nunca uniformemente. Quita un conjunto pequeño (la franja sombreada) y en el resto sí lo hace uniformemente — salvo que el dominio tenga medida infinita, donde la joroba siempre encuentra sitio para escaparse.' },

    { t: 'thm', id: 'thm-4.5', kind: 'teorema', num: '4.5', nombre: 'Lusin',
      enunciado:
        r`Sea $f$ medible y **de valores finitos** en $E$, con $m(E) < \infty$. Para todo $\varepsilon > 0$ existe un **cerrado** $F_\varepsilon \subset E$ con
        $$m(E \smallsetminus F_\varepsilon) \le \varepsilon \qquad\text{y}\qquad f|_{F_\varepsilon} \ \text{ continua}.$$`,
      idea:
        r`Aproxima $f$ por escalonadas $f_k \to f$ en c.t.p. ([[thm-4.3|Teorema 4.3]]). Cada $f_k$ es continua salvo en un conjunto pequeño (los bordes de sus rectángulos): quítalo. Luego aplica [[thm-4.4|Egorov]] para que la convergencia sea uniforme en lo que queda. Límite uniforme de continuas es continua.`,
      demo: [
        r`Por el [[thm-4.3|Teorema 4.3]] toma escalonadas $f_k \to f$ en casi todo punto de $E$.`,
        r`Cada $f_k$ es continua salvo en un conjunto de medida nula (los bordes de sus rectángulos); toma $E_k \subset E$ con $m(E\smallsetminus E_k) \le \varepsilon 2^{-k-1}$ y $f_k$ continua en $E_k$.`,
        r`Por [[thm-4.4|Egorov]] hay $A_{\varepsilon/3}\subset E$ con $m(E\smallsetminus A_{\varepsilon/3})\le\varepsilon/3$ donde $f_k\to f$ uniformemente.`,
        r`Sea $F' = A_{\varepsilon/3}\cap\bigcap_k E_k$. Entonces $m(E\smallsetminus F')\le 2\varepsilon/3$, cada $f_k|_{F'}$ es continua y $f_k\to f$ uniformemente en $F'$: luego $f|_{F'}$ es continua.`,
        r`Por el [[thm-3.4|Teorema 3.4(ii)]] toma un cerrado $F_\varepsilon\subset F'$ con $m(F'\smallsetminus F_\varepsilon)\le\varepsilon/3$.`
      ],
      usa: ['thm-4.3', 'thm-4.4', 'thm-3.4'],
      trampa:
        r`Dice que **la restricción $f|_{F_\varepsilon}$ es continua**, no que $f$ sea continua en los puntos de $F_\varepsilon$. Son cosas distintas: $\chi_{\mathbb{Q}}$ restringida a los irracionales es idénticamente $0$ (continua), pero $\chi_{\mathbb{Q}}$ no es continua en ningún punto.` },

    { t: 'ex', ids: [17, 18, 21, 22, 23, 35, 36], titulo: 'Ejercicios de esta sección' }
  ]
};

;
/* §5 — La desigualdad de Brunn–Minkowski (Stein & Shakarchi, Cap. 1) */
var r = String.raw;
var s5 = {
  id: 's5',
  num: '5',
  titulo: 'La desigualdad de Brunn–Minkowski',
  ico: '💎',
  resumen: 'Cómo interactúan la medida y la suma de conjuntos. El remate geométrico del capítulo.',
  color: '#ff4d6d',
  bloques: [

    { t: 'p', md:
      r`Hasta aquí la medida ha convivido con la topología. Esta sección la enfrenta a la **estructura de grupo** de $\mathbb{R}^d$: ¿qué pasa con $m(A+B)$?` },

    { t: 'def', id: 'def-suma-conjuntos', nombre: 'Suma de conjuntos (suma de Minkowski)', md:
      r`Dados $A, B \subset \mathbb{R}^d$,
      $$A + B = \{\,x + y \;:\; x \in A,\ y \in B\,\}.$$`,
      intuicion:
      r`Es "$A$ engordado por $B$": si $B = \overline{B_r(0)}$, entonces $A+B$ es el $r$-entorno de $A$. Por eso Brunn–Minkowski está tan cerca de la desigualdad isoperimétrica.` },

    { t: 'callout', tono: 'trampa', titulo: 'La suma se porta mal', md:
      r`- $A$, $B$ cerrados **no** implica $A+B$ cerrado (Ejercicio 19c), aunque sí implica que $A+B$ es un $F_\sigma$, y por tanto medible (Ejercicio 19b).
      - $A$, $B$ medibles **no** implica $A+B$ medible. Por eso el teorema tiene que **suponer** que $A+B$ lo es.
      - $m(A) = m(B) = 0$ **no** implica $m(A+B)=0$: con $A = \mathcal{C}$ y $B = \mathcal{C}/2$ se obtiene $A+B \supset [0,1]$ (Ejercicio 20).` },

    { t: 'thm', id: 'thm-5.1', kind: 'teorema', num: '5.1', nombre: 'Brunn–Minkowski',
      enunciado:
        r`Sean $A$ y $B$ conjuntos medibles en $\mathbb{R}^d$ tales que $A+B$ **también es medible**. Entonces
        $$m(A+B)^{1/d} \;\ge\; m(A)^{1/d} + m(B)^{1/d}.$$`,
      idea:
        r`Escalera en cuatro peldaños, cada uno apoyado en el anterior: **rectángulos** (donde es AM–GM puro) $\to$ **uniones finitas de rectángulos casi disjuntos** (inducción sobre el número de rectángulos, cortando por un hiperplano de coordenada) $\to$ **abiertos** ([[thm-1.4|Teorema 1.4]]) $\to$ **compactos** $\to$ **medibles** (por regularidad interior, [[thm-3.4|Teorema 3.4]]).`,
      demo: [
        r`**Paso 1: rectángulos.** Si $A$, $B$ son rectángulos de lados $\{a_j\}$ y $\{b_j\}$, entonces $A+B$ es el rectángulo de lados $\{a_j+b_j\}$ y hay que ver
        $$\left(\prod_j (a_j+b_j)\right)^{1/d} \ge \left(\prod_j a_j\right)^{1/d} + \left(\prod_j b_j\right)^{1/d}.$$
        Dividiendo por el miembro izquierdo, esto equivale a
        $$\left(\prod_j \frac{a_j}{a_j+b_j}\right)^{1/d} + \left(\prod_j \frac{b_j}{a_j+b_j}\right)^{1/d} \le 1,$$
        y por la desigualdad **media aritmética–media geométrica** (Ejercicio 39) el primer miembro es a lo sumo
        $$\frac{1}{d}\sum_j \frac{a_j}{a_j+b_j} + \frac{1}{d}\sum_j \frac{b_j}{a_j+b_j} = \frac{1}{d}\sum_j 1 = 1.$$`,
        r`**Paso 2: uniones finitas de rectángulos casi disjuntos.** Inducción sobre el número total de rectángulos de $A$ y $B$. Si $A$ tiene al menos dos rectángulos, existe un hiperplano de coordenada $\{x_j = c\}$ que los separa. Llama $A^\pm$ a los dos trozos de $A$ y elige $c'$ de modo que el hiperplano $\{x_j = c'\}$ parta $B$ en $B^\pm$ con
        $$\frac{m(B^\pm)}{m(B)} = \frac{m(A^\pm)}{m(A)}.$$`,
        r`Como $A^+ + B^+$ y $A^- + B^-$ están en semiespacios opuestos, tienen interiores disjuntos, y $(A^++B^+)\cup(A^-+B^-) \subset A+B$. Aplicando la hipótesis de inducción a cada par:
        $$m(A+B) \ge m(A^++B^+) + m(A^-+B^-) \ge \big(m(A^+)^{1/d}+m(B^+)^{1/d}\big)^d + \big(m(A^-)^{1/d}+m(B^-)^{1/d}\big)^d.$$
        Sustituyendo las proporciones elegidas, los dos sumandos se recombinan en $\big(m(A)^{1/d}+m(B)^{1/d}\big)^d$.`,
        r`**Paso 3: abiertos.** Todo abierto es unión numerable de cubos casi disjuntos ([[thm-1.4|Teorema 1.4]]); toma uniones finitas $A_\varepsilon \subset A$, $B_\varepsilon \subset B$ con $m(A)\le m(A_\varepsilon)+\varepsilon$ y $m(B)\le m(B_\varepsilon)+\varepsilon$. Como $A+B \supset A_\varepsilon+B_\varepsilon$, el paso 2 y $\varepsilon\to0$ dan el resultado.`,
        r`**Paso 4: compactos.** Si $A$, $B$ son compactos, $A+B$ es compacto. Los conjuntos $A^\delta = \{x : d(x,A)<\delta\}$ son abiertos y decrecen a $A$; se aplica el paso 3 a $A^\delta$, $B^\delta$ y se usa $A^\delta+B^\delta \subset (A+B)^{2\delta}$ junto con el [[cor-3.3|Corolario 3.3(ii)]].`,
        r`**Paso 5: medibles.** Por el [[thm-3.4|Teorema 3.4(iii)]], aproxima $A$ y $B$ desde dentro por compactos y pasa al límite.`
      ],
      usa: ['thm-1.4', 'thm-3.4', 'cor-3.3'],
      trampa:
        r`La hipótesis "$A+B$ medible" no se puede quitar, porque la suma de medibles puede no serlo. Con $A$, $B$ compactos o abiertos el problema desaparece y la hipótesis es automática.` },

    { t: 'callout', tono: 'idea', titulo: 'Por qué el exponente $1/d$', md:
      r`Porque $m$ escala como $m(\delta E) = \delta^d m(E)$, así que $m^{1/d}$ es **homogénea de grado 1**: se comporta como una longitud. Brunn–Minkowski dice entonces que $E \mapsto m(E)^{1/d}$ es una función **cóncava** respecto de la suma de conjuntos, exactamente como lo sería una norma.

      Con igualdad si y solo si $A$ y $B$ son homotéticos (mismo conjunto salvo dilatación y traslación).` },

    { t: 'callout', tono: 'ojo', titulo: 'Consecuencia: la desigualdad isoperimétrica', md:
      r`Tomando $B = \overline{B_\delta(0)}$ y desarrollando $m(A + B)$ en potencias de $\delta$, Brunn–Minkowski produce
      $$m(\partial A\text{-ish}) \gtrsim d\, v_d^{1/d} m(A)^{(d-1)/d},$$
      es decir: **entre todos los conjuntos de volumen dado, la bola es la que tiene menor área de superficie**. Es el caso de igualdad de la homotecia con una bola.` },

    { t: 'ex', ids: [19, 20, 38, 39], titulo: 'Ejercicios de esta sección' }
  ]
};

;
/* ============================================================
   content/index.js — árbol del capítulo + índice de referencias
   ============================================================ */
const SECCIONES = [s1, s2, s3, s4, s5];

/** Índice plano: id -> {bloque, seccion} para todos los def/thm. */
const REFS = (() => {
  const m = new Map();
  for (const sec of SECCIONES) {
    for (const b of sec.bloques) {
      if ((b.t === 'thm' || b.t === 'def') && b.id) m.set(b.id, { bloque: b, seccion: sec });
    }
  }
  return m;
})();
function ref(id) { return REFS.get(id) || null; }

/** Etiqueta corta y legible para una referencia: "Teorema 3.4 (Aproximación)". */
function etiquetaRef(id) {
  const e = REFS.get(id);
  if (!e) return id;
  const b = e.bloque;
  if (b.t === 'def') return b.nombre;
  const kind = b.kind ? b.kind.charAt(0).toUpperCase() + b.kind.slice(1) : '';
  const num = b.num ? ' ' + b.num : '';
  return (kind + num).trim() + (b.nombre ? ` (${b.nombre})` : '');
}

/** Etiqueta ultra corta para chips: "Thm 3.4". */
function etiquetaCorta(id) {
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
function refsDeSeccion(secId) {
  const sec = SECCIONES.find(s => s.id === secId);
  if (!sec) return [];
  return sec.bloques.filter(b => (b.t === 'thm' || b.t === 'def') && b.id);
}
function seccion(id) {
  return SECCIONES.find(s => s.id === id) || null;
}

/** Grafo de dependencias derivado de los campos `usa`. */
function grafo() {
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

;
/* ============================================================
   §6 Ejercicios 1–39 del Capítulo 1 (Stein & Shakarchi)
   Cada uno: enunciado, dificultad, temas, pista del libro y
   esqueleto de solución.
   ============================================================ */
var r = String.raw;
const EJERCICIOS = [
{
  n: 1, dif: 2, temas: ['cantor', 's1'],
  titulo: 'Cantor es totalmente disconexo y perfecto',
  enunciado: r`Prueba que el conjunto de Cantor $\mathcal{C}$ construido en el texto es **totalmente disconexo** y **perfecto**. Es decir: dados dos puntos distintos $x, y \in \mathcal{C}$, existe un punto $z \notin \mathcal{C}$ entre $x$ e $y$; y sin embargo $\mathcal{C}$ no tiene puntos aislados.`,
  pista: r`Si $x,y\in\mathcal{C}$ y $|x-y| > 1/3^k$, entonces $x$ e $y$ pertenecen a dos intervalos distintos de $C_k$. Además, dado cualquier $x\in\mathcal{C}$ existe un extremo $y_k$ de algún intervalo de $C_k$ con $x \ne y_k$ y $|x-y_k| \le 1/3^k$.`,
  esqueleto: [
    r`**Notación.** $C_0=[0,1]$ y $C_k$ es lo que queda tras $k$ pasos. Por inducción, $C_k$ es unión de $2^{k}$ intervalos cerrados disjuntos de longitud $3^{-k}$, y $\mathcal{C}=\bigcap_{k\ge0}C_k$. Los extremos de esos intervalos **nunca se borran**: en cada paso se quita el tercio central *abierto*, que no los contiene.`,
    r`**$\mathcal{C}$ es cerrado.** Cada $C_k$ es unión finita de cerrados, luego cerrado, y una intersección arbitraria de cerrados es cerrada. Como además $\mathcal{C}\subset[0,1]$ es acotado, $\mathcal{C}$ es compacto.`,
    r`**Totalmente disconexo.** Sean $x,y\in\mathcal{C}$ con $x<y$. Elige $k$ con $3^{-k}<y-x$. Como $x,y\in C_k$ y cada componente de $C_k$ tiene diámetro $3^{-k}<y-x$, los puntos $x$ e $y$ caen en componentes **distintas** $I\ne J$ de $C_k$, con $I$ a la izquierda de $J$.`,
    r`Entre $I$ y $J$ hay al menos un intervalo abierto que fue eliminado en algún paso $j\le k$. Sea $z$ un punto suyo: entonces $x<z<y$ y $z\notin\mathcal{C}$, porque lo borrado no vuelve. Esto prueba que $\mathcal{C}$ no contiene ningún intervalo y que sus componentes conexas son puntos: es totalmente disconexo.`,
    r`**Sin puntos aislados.** Sea $x\in\mathcal{C}$ y $k\ge0$. Sea $I_k=[a_k,b_k]$ la componente de $C_k$ que contiene a $x$, de longitud $3^{-k}$. Ambos extremos $a_k,b_k$ están en $\mathcal{C}$, y como $a_k\ne b_k$, al menos uno de los dos es distinto de $x$; llámalo $y_k$. Entonces
$$y_k\in\mathcal{C}\smallsetminus\lbrace x\rbrace,\qquad |x-y_k|\le|I_k|=3^{-k}\xrightarrow[k\to\infty]{}0 .$$
Luego todo entorno de $x$ contiene puntos de $\mathcal{C}$ distintos de $x$: $x$ no es aislado.`,
    r`**Conclusión.** $\mathcal{C}$ es cerrado y sin puntos aislados, es decir **perfecto**, y a la vez totalmente disconexo. $\blacksquare$

*Observación.* Un cerrado perfecto no vacío de $\mathbb{R}$ es siempre no numerable, así que $\mathcal{C}$ es no numerable pese a tener medida $0$: es el primer ejemplo del capítulo de que "pequeño en medida" y "pequeño en cardinal" no tienen nada que ver.`
  ]
},
{
  n: 2, dif: 3, temas: ['cantor', 'cantor-lebesgue', 's1'],
  titulo: 'Expansiones ternarias y la función de Cantor–Lebesgue',
  enunciado: r`El conjunto de Cantor también se describe con expansiones en base 3.
  **(a)** Todo $x\in[0,1]$ tiene una expansión $x = \sum_{k=1}^\infty a_k 3^{-k}$ con $a_k\in\{0,1,2\}$ (no única: $1/3 = \sum_{k\ge2} 2/3^k$). Prueba que $x\in\mathcal{C}$ si y solo si $x$ admite una expansión donde todo $a_k$ es $0$ o $2$.
  **(b)** La **función de Cantor–Lebesgue** se define en $\mathcal{C}$ por $F(x) = \sum_{k=1}^\infty b_k 2^{-k}$ donde $b_k = a_k/2$. Prueba que $F$ está bien definida y es continua en $\mathcal{C}$, con $F(0)=0$ y $F(1)=1$.
  **(c)** Prueba que $F:\mathcal{C}\to[0,1]$ es **sobreyectiva**.
  **(d)** Extiende $F$ a una función continua en $[0,1]$: si $(a,b)$ es un intervalo del complemento de $\mathcal{C}$, entonces $F(a)=F(b)$, así que se define $F$ constante en ese intervalo.`,
  pista: r`(a) Quitar el tercio central en el paso $k$ es exactamente prohibir $a_k = 1$. (c) Dado $y = \sum b_k 2^{-k}$, toma $a_k = 2b_k$.`,
  esqueleto: [
    r`**(a)** Si $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, el primer paso borra $(1/3,2/3)$, que es exactamente el conjunto de los $x$ cuya **única** expansión tiene $a_1=1$. Los extremos $1/3$ y $2/3$ sobreviven porque admiten expansión alternativa: $1/3=0{,}0222\ldots_3$ y $2/3=0{,}2000\ldots_3$.`,
    r`Dentro de cada componente de $C_{k-1}$ la construcción reproduce el paso $1$ a escala $3^{-(k-1)}$, luego por inducción: $x\in C_k$ si y solo si $x$ admite una expansión con $a_1,\dots,a_k\in\lbrace0,2\rbrace$. Intersecando en $k$,
$$x\in\mathcal{C}\iff x \text{ admite una expansión ternaria con todos los } a_k\in\lbrace0,2\rbrace .$$`,
    r`**(b) $F$ está bien definida.** Un $x\in\mathcal{C}$ puede tener dos expansiones admisibles solo si es extremo de un intervalo borrado, y entonces son de la forma
$$0{,}a_1\ldots a_{n-1}2000\ldots_3 \quad\text{y}\quad 0{,}a_1\ldots a_{n-1}0222\ldots_3 .$$
Dividiendo los dígitos por $2$ se obtienen $0{,}b_1\ldots b_{n-1}1000\ldots_2$ y $0{,}b_1\ldots b_{n-1}0111\ldots_2$, que son el **mismo** número real. Luego $F(x)$ no depende de la expansión elegida.`,
    r`**Continuidad de $F$ en $\mathcal{C}$.** Si $x,x'\in\mathcal{C}$ están en la misma componente de $C_k$, sus expansiones admisibles coinciden en los $k$ primeros dígitos, luego las binarias de $F(x)$ y $F(x')$ coinciden en los $k$ primeros y
$$|F(x)-F(x')|\le 2^{-k}.$$
Dado $\varepsilon>0$ basta tomar $2^{-k}<\varepsilon$ y $\delta=3^{-k}$: si $|x-x'|<\delta$ con $x,x'\in\mathcal{C}$, están en la misma componente de $C_k$. Es continuidad **uniforme**. Además $F(0)=0$ y $F(1)=F(0{,}222\ldots_3)=0{,}111\ldots_2=1$.`,
    r`**(c) Sobreyectividad.** Dado $y\in[0,1]$, escríbelo en binario $y=\sum_k b_k2^{-k}$ y define $x=\sum_k(2b_k)3^{-k}$. Todos los dígitos ternarios de $x$ están en $\lbrace0,2\rbrace$, luego $x\in\mathcal{C}$ por (a), y $F(x)=\sum_kb_k2^{-k}=y$.`,
    r`**(d) Extensión.** Sea $(a,b)$ un intervalo borrado en el paso $n$, con
$$a=0{,}a_1\ldots a_{n-1}0222\ldots_3,\qquad b=0{,}a_1\ldots a_{n-1}2000\ldots_3 .$$
Por el cálculo de (b), $F(a)=F(b)$. Define $F$ **constante** con ese valor en todo $[a,b]$. La función resultante en $[0,1]$ es monótona creciente (los intervalos borrados respetan el orden y $F$ ya era creciente en $\mathcal{C}$) y su imagen es todo $[0,1]$ por (c).`,
    r`Una función monótona cuya imagen es un intervalo no puede tener saltos, luego la extensión es **continua** en $[0,1]$. $\blacksquare$

*Observación.* Esta $F$ —la escalera del diablo— es continua, creciente, $F(0)=0$, $F(1)=1$, y sin embargo $F'=0$ en casi todo punto (es constante fuera de $\mathcal{C}$, que es nulo). El Teorema Fundamental del Cálculo falla estrepitosamente para ella: ese es el tema del Cap. 3.`
  ]
},
{
  n: 3, dif: 2, temas: ['cantor', 'medida-cero', 's1'],
  titulo: 'Conjuntos de Cantor de disección constante',
  enunciado: r`Sea $0 < \xi < 1$ (el caso $\xi = 1/3$ es el $\mathcal{C}$ del texto). En la etapa 1 se borra el intervalo abierto central de $[0,1]$ de longitud $\xi$; en la etapa 2, dos intervalos centrales de longitud relativa $\xi$, uno en cada intervalo restante; y así sucesivamente. Sea $\mathcal{C}_\xi$ lo que queda.
  **(a)** Prueba que el complemento de $\mathcal{C}_\xi$ en $[0,1]$ es unión de intervalos abiertos de longitud total $1$.
  **(b)** Prueba directamente que $m_*(\mathcal{C}_\xi) = 0$.`,
  pista: r`Tras la etapa $k$, el conjunto restante tiene longitud total $(1-\xi)^k$.`,
  esqueleto: [
    r`**Construcción.** $C^{(\xi)}_0=[0,1]$. Dado $C^{(\xi)}_{k-1}$, unión de $2^{k-1}$ intervalos cerrados de igual longitud, se borra de cada uno el subintervalo abierto **central** de longitud relativa $\xi$, y queda $C^{(\xi)}_k$, unión de $2^{k}$ intervalos cerrados. Sea $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$, cerrado.`,
    r`**Longitud tras $k$ etapas.** De cada intervalo sobrevive la fracción $1-\xi$ de su longitud, luego si $L_k$ es la longitud total de $C^{(\xi)}_k$,
$$L_k=(1-\xi)L_{k-1},\qquad L_0=1\ \Longrightarrow\ L_k=(1-\xi)^{k}.$$
En la etapa $k$ hay $2^{k}$ intervalos, cada uno de longitud $(1-\xi)^{k}2^{-k}$.`,
    r`**(b) $m_*(\mathcal{C}_\xi)=0$.** Para cada $k$ se tiene $\mathcal{C}_\xi\subset C^{(\xi)}_k$, que es una unión **finita** de intervalos de longitud total $(1-\xi)^{k}$. Por monotonía y subaditividad finita de la medida exterior,
$$m_*(\mathcal{C}_\xi)\ \le\ m_*\big(C^{(\xi)}_k\big)\ \le\ (1-\xi)^{k}.$$
Como $0<\xi<1$, el lado derecho tiende a $0$ y la desigualdad vale para todo $k$; por tanto $m_*(\mathcal{C}_\xi)=0$. En particular $\mathcal{C}_\xi$ es medible con medida $0$.

Nota que este argumento no usa aditividad numerable: solo monotonía.`,
    r`**(a) Lo borrado suma $1$.** El complemento de $\mathcal{C}_\xi$ en $[0,1]$ es la unión disjunta de todos los intervalos abiertos eliminados. En la etapa $k$ se borran $2^{k-1}$ intervalos de longitud $\xi(1-\xi)^{k-1}2^{-(k-1)}$ cada uno, es decir, la etapa $k$ elimina longitud total $\xi(1-\xi)^{k-1}$. Sumando la serie geométrica,
$$\sum_{k\ge1}\xi(1-\xi)^{k-1}=\frac{\xi}{1-(1-\xi)}=1 .$$`,
    r`También sale sin sumar la serie: lo borrado hasta la etapa $k$ mide $1-L_k=1-(1-\xi)^{k}$, que tiende a $1$. Ambas cuentas son coherentes con (b), pues $m(\mathcal{C}_\xi)=1-1=0$. $\blacksquare$

*Observación.* El caso $\xi=1/3$ es el $\mathcal{C}$ del texto. Para **todo** $\xi\in(0,1)$ el conjunto es cerrado, perfecto, totalmente disconexo, no numerable y de medida cero: la medida no distingue entre ellos, pero el Ejercicio 34 muestra que todos son homeomorfos entre sí.`
  ]
},
{
  n: 4, dif: 3, temas: ['cantor', 'medida-positiva', 's1'],
  titulo: 'Conjuntos tipo Cantor de medida positiva',
  enunciado: r`Construye un cerrado $\hat{\mathcal{C}}$ tal que en la etapa $k$ se borran $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\ell_1 + 2\ell_2 + \cdots + 2^{k-1}\ell_k < 1$.
  **(a)** Si los $\ell_j$ son suficientemente pequeños, $\sum_{k}2^{k-1}\ell_k < 1$; prueba que entonces $m(\hat{\mathcal{C}}) = 1 - \sum_{k=1}^\infty 2^{k-1}\ell_k > 0$.
  **(b)** Si $x\in\hat{\mathcal{C}}$, existen $x_n \notin \hat{\mathcal{C}}$ con $x_n\to x$ y $x_n\in I_n$, donde $I_n$ es un subintervalo del complemento con $|I_n|\to 0$.
  **(c)** Deduce que $\hat{\mathcal{C}}$ es **perfecto** y no contiene ningún intervalo abierto.
  **(d)** Prueba que $\hat{\mathcal{C}}$ es no numerable.`,
  pista: r`El complemento es una unión numerable disjunta de intervalos abiertos; suma sus longitudes y usa la aditividad numerable.`,
  esqueleto: [
    r`**Construcción.** Fija longitudes $\ell_k>0$ con $\sum_{k\ge1}2^{k-1}\ell_k<1$; por ejemplo $\ell_k=\varepsilon\,4^{-k}$ con $0<\varepsilon<1$, que da $\sum_k 2^{k-1}\varepsilon4^{-k}=\varepsilon/2<1$. En la etapa $k$ se borra de cada uno de los $2^{k-1}$ intervalos supervivientes su subintervalo abierto central de longitud $\ell_k$. Sea $\hat{\mathcal{C}}$ la intersección: es cerrada y acotada, luego compacta.

(Hay que comprobar que la construcción es posible, es decir, que en cada etapa el intervalo central de longitud $\ell_k$ cabe; se sigue de que la longitud total superviviente $1-\sum_{j\le k}2^{j-1}\ell_j$ se mantiene positiva.)`,
    r`**(a) La medida.** El complemento de $\hat{\mathcal{C}}$ en $[0,1]$ es la unión **disjunta** de todos los intervalos borrados: son abiertos, dos a dos disjuntos, y en la etapa $k$ hay $2^{k-1}$ de longitud $\ell_k$. Por aditividad numerable ([[thm-3.2]]),
$$m\big([0,1]\smallsetminus\hat{\mathcal{C}}\big)=\sum_{k\ge1}2^{k-1}\ell_k .$$
Como $\hat{\mathcal{C}}$ es cerrado (medible) y todo vive dentro de $[0,1]$, de medida finita, se puede restar:
$$m(\hat{\mathcal{C}})=1-\sum_{k\ge1}2^{k-1}\ell_k\ >\ 0 .$$`,
    r`**(b) Puntos del complemento acercándose.** Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ el intervalo de la etapa $n$ que lo contiene. Cada intervalo se parte en dos hijos tras quitarle un trozo central, luego $|I_n|\le 2^{-n}\to0$.

En la etapa $n+1$ se borra el intervalo abierto central $J_n\subset I_n$, con $|J_n|=\ell_{n+1}\to0$. Tomando $x_n$ = centro de $J_n$ se obtiene $x_n\notin\hat{\mathcal{C}}$ y
$$|x_n-x|\le|I_n|\to0 ,$$
con $x_n\in J_n$ y $|J_n|\to0$, que es lo pedido.`,
    r`**(c) Perfecto y sin interior.** De (b): todo entorno de $x\in\hat{\mathcal{C}}$ contiene puntos del complemento, luego $\hat{\mathcal{C}}$ **no contiene ningún intervalo abierto** (interior vacío).

Sin puntos aislados: los extremos de $J_n$ pertenecen a $\hat{\mathcal{C}}$ (nunca se borran), son distintos de $x$ (porque $x\notin J_n$) y distan de $x$ a lo sumo $|I_n|\to0$. Como $\hat{\mathcal{C}}$ es además cerrado, es **perfecto**.`,
    r`**(d) No numerable.** En cada etapa cada intervalo se parte en hijo izquierdo y derecho. A cada sucesión $\epsilon=(\epsilon_1,\epsilon_2,\ldots)\in\lbrace L,R\rbrace^{\mathbb{N}}$ le corresponde una cadena decreciente de intervalos cerrados encajados con longitudes $\to0$; por el principio de encaje su intersección es exactamente un punto $x_\epsilon\in\hat{\mathcal{C}}$. Sucesiones distintas dan puntos distintos, porque se separan en la primera etapa en que difieren. Luego hay una inyección de $\lbrace L,R\rbrace^{\mathbb{N}}$ en $\hat{\mathcal{C}}$ y este es no numerable. $\blacksquare$

(Atajo: $m(\hat{\mathcal{C}})>0$ y todo conjunto numerable es nulo.)`,
    r`*Observación.* $\hat{\mathcal{C}}$ es un cerrado de medida positiva **con interior vacío**. Eso rompe la intuición de que "medida positiva" implique "contener un trocito de recta", y es la materia prima de los Ejercicios 9, 10, 35 y 36 y del Problema 3.`
  ]
},
{
  n: 5, dif: 2, temas: ['medida', 'entornos', 's2', 's3'],
  titulo: 'Medida de los entornos $\\mathcal{O}_n$',
  enunciado: r`Sea $E$ un conjunto y $\mathcal{O}_n = \{x : d(x,E) < 1/n\}$.
  **(a)** Si $E$ es **compacto**, prueba que $m(E) = \lim_{n\to\infty} m(\mathcal{O}_n)$.
  **(b)** Muestra que la conclusión de (a) puede fallar si $E$ es cerrado y no acotado, o si $E$ es abierto y acotado.`,
  pista: r`Los $\mathcal{O}_n$ decrecen; su intersección es $\overline{E}$. Aplica el [[cor-3.3|Corolario 3.3(ii)]] — y observa dónde se necesita la finitud.`,
  esqueleto: [
    r`**Preliminares.** $x\mapsto d(x,E)$ es $1$-Lipschitz, luego continua, así que $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$ es abierto. Además $\mathcal{O}_1\supset\mathcal{O}_2\supset\cdots$ y
$$\bigcap_{n\ge1}\mathcal{O}_n=\lbrace x: d(x,E)=0\rbrace=\overline{E}.$$`,
    r`**(a) Caso compacto.** Si $E$ es compacto es cerrado, luego $\bigcap_n\mathcal{O}_n=\overline{E}=E$; y es acotado, luego $\mathcal{O}_1$ está contenido en un entorno acotado de $E$ y $m(\mathcal{O}_1)<\infty$.

Los $\mathcal{O}_n$ son medibles, decrecientes y el primero tiene medida finita, así que el [[cor-3.3|Corolario 3.3(ii)]] se aplica:
$$\lim_{n\to\infty}m(\mathcal{O}_n)=m\Big(\bigcap_{n}\mathcal{O}_n\Big)=m(E). \qquad\blacksquare$$`,
    r`**(b) Cerrado no acotado.** Toma $E=\mathbb{Z}\subset\mathbb{R}$: es cerrado y $m(E)=0$ por ser numerable. Pero
$$\mathcal{O}_n=\bigcup_{k\in\mathbb{Z}}\Big(k-\frac1n,\ k+\frac1n\Big)$$
es una unión disjunta de infinitos intervalos de longitud $2/n$, luego $m(\mathcal{O}_n)=\infty$ para todo $n$ y $\lim_n m(\mathcal{O}_n)=\infty\ne0=m(E)$.

Aquí se rompe la hipótesis de **medida finita** del Corolario 3.3(ii), no la de cerrado.`,
    r`**(b) Abierto acotado.** Enumera $\mathbb{Q}\cap(0,1)=\lbrace q_j\rbrace_{j\ge1}$, fija $0<\varepsilon<1$ y toma
$$E=\bigcup_{j\ge1}\Big(q_j-\varepsilon2^{-j-2},\ q_j+\varepsilon2^{-j-2}\Big)\cap(0,1),$$
abierto y acotado, con $m(E)\le\sum_j\varepsilon2^{-j-1}=\varepsilon/2<1$ por subaditividad.`,
    r`Como $E$ contiene todos los racionales de $(0,1)$, es **denso** en $[0,1]$ y $\overline{E}=[0,1]$. Los $\mathcal{O}_n$ son abiertos acotados decrecientes con $m(\mathcal{O}_1)<\infty$, así que el Corolario 3.3(ii) sí se aplica y da
$$\lim_n m(\mathcal{O}_n)=m(\overline{E})=m([0,1])=1\ \ne\ m(E)\le\varepsilon/2 .$$
Aquí lo que falla es que $E$ sea **cerrado**: la intersección de los $\mathcal{O}_n$ da la clausura, no $E$. $\blacksquare$

*Moraleja.* La conclusión de (a) necesita las dos hipótesis por separado, y cada contraejemplo aísla una.`
  ]
},
{
  n: 6, dif: 1, temas: ['invariancia', 's3'],
  titulo: 'Medida de una bola',
  enunciado: r`Usando traslaciones y dilataciones, prueba que si $B$ es una bola de radio $r$ en $\mathbb{R}^d$, entonces $m(B) = v_d r^d$, donde $v_d = m(B_1)$ y $B_1 = \{x : |x| < 1\}$.`,
  pista: r`$B = x_0 + rB_1$. Aplica la invariancia por traslación y $m(\delta E) = \delta^d m(E)$.`,
  esqueleto: [
    r`**Reducción a la bola unidad.** Sea $B=B_r(x_0)=\lbrace x:|x-x_0|<r\rbrace$ y $B_1=\lbrace x:|x|<1\rbrace$. Entonces
$$|x-x_0|<r\iff\Big|\frac{x-x_0}{r}\Big|<1\iff \frac{x-x_0}{r}\in B_1\iff x\in x_0+rB_1 ,$$
es decir $B=x_0+r\,B_1$.`,
    r`**Las dos invariancias.** Para todo medible $E\subset\mathbb{R}^d$, todo $h\in\mathbb{R}^d$ y todo $\delta>0$:
$$m(E+h)=m(E),\qquad m(\delta E)=\delta^{d}m(E).$$
La primera porque trasladar un cubo no altera su volumen y $m_*$ se define por ínfimos sobre recubrimientos por cubos, que se trasladan en bloque. La segunda porque dilatar un cubo de lado $\ell$ produce un cubo de lado $\delta\ell$ y volumen $(\delta\ell)^{d}=\delta^{d}\ell^{d}$; el factor $\delta^{d}$ sale fuera del ínfimo. Ambas preservan además la medibilidad, porque traslaciones y dilataciones son homeomorfismos que llevan abiertos en abiertos.`,
    r`**Conclusión.**
$$m(B)=m(x_0+rB_1)\ \overset{\text{traslación}}{=}\ m(rB_1)\ \overset{\text{dilatación}}{=}\ r^{d}\,m(B_1)=v_d\,r^{d}. \qquad\blacksquare$$`,
    r`*Observación 1.* No hace falta calcular $v_d$: la dependencia $r^{d}$ es puramente una consecuencia de las invariancias. (Para el registro, $v_d=\pi^{d/2}/\Gamma(\tfrac d2+1)$, pero eso requiere integración.)

*Observación 2.* El mismo argumento da $m(\overline{B_r})=v_dr^{d}$: la bola cerrada es la intersección decreciente de las $B_{r+1/n}$, de medidas $v_d(r+1/n)^{d}\to v_dr^{d}$. En particular **la esfera $\partial B_r$ tiene medida cero**, hecho que se usa en el Ejercicio 27.`
  ]
},
{
  n: 7, dif: 2, temas: ['invariancia', 's3'],
  titulo: 'Dilataciones anisótropas',
  enunciado: r`Si $\alpha = (\alpha_1,\dots,\alpha_d)$ con $\alpha_i > 0$, y $E \subset \mathbb{R}^d$, define $\alpha E = \{(\alpha_1 x_1,\dots,\alpha_d x_d) : x \in E\}$. Prueba que $\alpha E$ es medible siempre que $E$ lo sea, y que
  $$m(\alpha E) = \alpha_1\cdots\alpha_d\, m(E).$$`,
  pista: r`La aplicación lleva rectángulos en rectángulos multiplicando el volumen por $\alpha_1\cdots\alpha_d$; eso basta para $m_*$, y luego para la medibilidad porque también lleva abiertos en abiertos.`,
  esqueleto: [
    r`**Efecto sobre rectángulos.** Si $R=\prod_{i=1}^{d}[a_i,b_i]$ entonces $\alpha R=\prod_{i=1}^{d}[\alpha_ia_i,\alpha_ib_i]$ es de nuevo un rectángulo, y
$$|\alpha R|=\prod_{i=1}^{d}\alpha_i(b_i-a_i)=c\,|R|,\qquad c:=\alpha_1\cdots\alpha_d .$$
Ojo: $\alpha Q$ **no** es un cubo aunque $Q$ lo sea, salvo que todos los $\alpha_i$ coincidan. Por eso hará falta el Ejercicio 15.`,
    r`**La medida exterior se escala.** Por el Ejercicio 15, $m_*$ puede calcularse con recubrimientos numerables por **rectángulos**. Si $E\subset\bigcup_jR_j$, entonces $\alpha E\subset\bigcup_j\alpha R_j$ y el coste del recubrimiento imagen es $\sum_j|\alpha R_j|=c\sum_j|R_j|$. Tomando ínfimo sobre todos los recubrimientos de $E$:
$$m_*(\alpha E)\ \le\ c\,m_*(E).$$`,
    r`Para la desigualdad opuesta se aplica lo mismo a $\alpha^{-1}=(1/\alpha_1,\dots,1/\alpha_d)$ y al conjunto $\alpha E$, cuyo factor es $c^{-1}$:
$$m_*(E)=m_*\big(\alpha^{-1}(\alpha E)\big)\le c^{-1}m_*(\alpha E)\iff c\,m_*(E)\le m_*(\alpha E).$$
Las dos juntas dan $m_*(\alpha E)=c\,m_*(E)$ para **todo** $E$, medible o no.`,
    r`**Medibilidad.** Sea $E$ medible y $\varepsilon>0$. Por definición hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon/c$. La aplicación $x\mapsto\alpha x$ es un homeomorfismo lineal de $\mathbb{R}^{d}$ (su inversa es $\alpha^{-1}$, también lineal), luego $\alpha\mathcal{O}$ es **abierto** y contiene a $\alpha E$. Por biyectividad,
$$\alpha\mathcal{O}\smallsetminus\alpha E=\alpha(\mathcal{O}\smallsetminus E)\ \Longrightarrow\ m_*(\alpha\mathcal{O}\smallsetminus\alpha E)=c\,m_*(\mathcal{O}\smallsetminus E)<\varepsilon .$$
Como $\varepsilon$ era arbitrario, $\alpha E$ es medible, y por el paso anterior $m(\alpha E)=c\,m(E)$. $\blacksquare$`,
    r`*Observación.* Es el caso diagonal de la fórmula general $m(L(E))=|\det L|\,m(E)$: aquí $L=\operatorname{diag}(\alpha_1,\dots,\alpha_d)$ y $|\det L|=\alpha_1\cdots\alpha_d$. El Ejercicio 8 prueba la parte cualitativa (medibilidad) para $L$ arbitraria; la fórmula con el determinante llega en el Cap. 2.`
  ]
},
{
  n: 8, dif: 3, temas: ['invariancia', 'lineal', 's3'],
  titulo: 'Imagen por una transformación lineal',
  enunciado: r`Sea $L$ una transformación lineal de $\mathbb{R}^d$. Prueba que si $E$ es medible, también lo es $L(E)$:
  **(a)** Si $E$ es compacto, $L(E)$ es compacto; luego si $E$ es un $F_\sigma$, $L(E)$ es un $F_\sigma$.
  **(b)** Como $|L(x)-L(x')| \le M|x-x'|$, $L$ manda un cubo de lado $\ell$ dentro de un cubo de lado $c_d M\ell$ con $c_d = 2\sqrt{d}$. Si $m(E)=0$, hay cubos $\{Q_j\}$ con $E\subset\bigcup Q_j$ y $\sum m(Q_j)<\varepsilon$; entonces $m_*(L(E)) \le c'\varepsilon$, luego $m(L(E))=0$. Concluye con el [[cor-3.5|Corolario 3.5]].`,
  pista: r`Todo medible es un $F_\sigma$ más un conjunto nulo. $L$ preserva ambas cosas.`,
  esqueleto: [
    r`**Cota de Lipschitz.** Toda aplicación lineal en dimensión finita es acotada: con $M=\|L\|=\sup_{|v|=1}|L(v)|<\infty$ se tiene $|L(x)-L(x')|=|L(x-x')|\le M|x-x'|$.

Si $Q$ es un cubo de lado $\ell$, su diámetro es $\sqrt d\,\ell$, luego $L(Q)$ tiene diámetro $\le M\sqrt d\,\ell$ y por tanto está contenido en un cubo $\tilde Q$ de lado $c_dM\ell$ con $c_d=2\sqrt d$. En particular $|\tilde Q|\le(c_dM)^{d}|Q|$.`,
    r`**Los conjuntos nulos van a conjuntos nulos.** Sea $m(E)=0$ y $\varepsilon>0$. Hay cubos $\lbrace Q_j\rbrace$ con $E\subset\bigcup_jQ_j$ y $\sum_j|Q_j|<\varepsilon$. Entonces $L(E)\subset\bigcup_jL(Q_j)\subset\bigcup_j\tilde Q_j$ y, por subaditividad,
$$m_*(L(E))\le\sum_j|\tilde Q_j|\le(c_dM)^{d}\sum_j|Q_j|<(c_dM)^{d}\varepsilon .$$
Como $\varepsilon$ es arbitrario, $m_*(L(E))=0$; y todo conjunto de medida exterior nula es medible por **completitud**. Esto es (b).`,
    r`**Los $F_\sigma$ van a $F_\sigma$.** Sea $F$ cerrado. Escribe $F=\bigcup_{n\ge1}K_n$ con $K_n=F\cap\overline{B_n(0)}$ cerrado y acotado, o sea compacto. $L$ es continua, y la imagen continua de un compacto es compacta, luego cerrada. Así
$$L(F)=\bigcup_{n\ge1}L(K_n)$$
es unión numerable de cerrados: un $F_\sigma$. Como un $F_\sigma$ es unión numerable de cerrados y la imagen conmuta con uniones, la imagen de un $F_\sigma$ es un $F_\sigma$. Esto es (a).

(El rodeo por los compactos es necesario: la imagen de un cerrado por una aplicación continua **no** tiene por qué ser cerrada.)`,
    r`**Conclusión.** Por el [[cor-3.5|Corolario 3.5(ii)]], $E$ es medible si y solo si $E=F\cup Z$ con $F$ un $F_\sigma$ y $m(Z)=0$. Entonces
$$L(E)=L(F)\cup L(Z),$$
donde $L(F)$ es un $F_\sigma$ (medible) y $m(L(Z))=0$ (medible). Unión de dos medibles: $L(E)$ es medible. $\blacksquare$`,
    r`*Observación.* La demostración solo usa que $L$ es **Lipschitz** y continua, no su linealidad, salvo para tener $M<\infty$ globalmente. De hecho el mismo argumento prueba: *toda aplicación Lipschitz de $\mathbb{R}^d$ en $\mathbb{R}^d$ lleva medibles en medibles.* En cambio, una función meramente **continua** puede llevar un medible en un no medible (Ejercicio 21): la condición de Lipschitz es justo lo que impide que un conjunto nulo se "infle".`
  ]
},
{
  n: 9, dif: 3, temas: ['cantor', 'frontera', 's1', 's3'],
  titulo: 'Un abierto cuya clausura tiene frontera gorda',
  enunciado: r`Da un ejemplo de un conjunto abierto $\mathcal{O}$ tal que **la frontera de su clausura tiene medida de Lebesgue positiva**.`,
  pista: r`Considera el conjunto obtenido tomando la unión de los intervalos abiertos que se borran en los pasos **impares** de la construcción de un conjunto tipo Cantor de medida positiva.`,
  esqueleto: [
    r`**Idea.** Hay que evitar la tentación obvia. Si $\hat{\mathcal{C}}$ es un Cantor gordo y se toma $\mathcal{O}=[0,1]\smallsetminus\hat{\mathcal{C}}$, entonces $\mathcal{O}$ es denso en $[0,1]$ (porque $\hat{\mathcal{C}}$ tiene interior vacío), luego $\overline{\mathcal{O}}=[0,1]$ y $\partial\overline{\mathcal{O}}=\lbrace0,1\rbrace$, de medida $0$. **No sirve.** El truco es quedarse con *la mitad* de los huecos.`,
    r`**Construcción.** Sea $\hat{\mathcal{C}}\subset[0,1]$ un conjunto tipo Cantor con $m(\hat{\mathcal{C}})>0$ e interior vacío (Ejercicio 4), y para cada $n\ge1$ sean $\mathcal{H}_n$ los intervalos abiertos borrados en la etapa $n$. Define
$$\mathcal{O}=\bigcup_{n \text{ impar}}\ \bigcup_{J\in\mathcal{H}_n}J ,$$
la unión de los huecos de las etapas **impares**. Es abierto por ser unión de abiertos.`,
    r`**Los huecos pares son disjuntos de $\overline{\mathcal{O}}$.** Si $J$ es un hueco de una etapa **par**, entonces $J\cap\mathcal{O}=\emptyset$: una vez que un intervalo se borra, la construcción ya no vuelve a tocar su interior, así que dentro de $J$ no hay huecos de ninguna otra etapa. Como $J$ es **abierto** y disjunto de $\mathcal{O}$, también es disjunto de $\overline{\mathcal{O}}$ (un abierto que corta a la clausura de un conjunto corta al conjunto).`,
    r`**$\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$.** Sea $x\in\hat{\mathcal{C}}$ y $I_n$ el intervalo de la etapa $n$ que lo contiene, con $|I_n|\to0$. Tomando $n$ **par**, el hueco central de $I_n$ se borra en la etapa $n+1$, que es impar, luego está en $\mathcal{O}$ y dista de $x$ a lo sumo $|I_n|$. Haciendo $n\to\infty$ por los pares, hay puntos de $\mathcal{O}$ arbitrariamente cerca de $x$: $x\in\overline{\mathcal{O}}$.`,
    r`**$\hat{\mathcal{C}}\cap\operatorname{int}(\overline{\mathcal{O}})=\emptyset$.** Sea $x\in\hat{\mathcal{C}}$ y tomemos ahora $n$ **impar**: el hueco central de $I_n$ se borra en la etapa $n+1$, que es par, luego por el paso anterior es disjunto de $\overline{\mathcal{O}}$, y dista de $x$ a lo sumo $|I_n|\to0$.

Así, todo entorno de $x$ contiene puntos que **no** están en $\overline{\mathcal{O}}$, y por tanto $x\notin\operatorname{int}(\overline{\mathcal{O}})$.`,
    r`**Conclusión.** Uniendo los dos pasos,
$$\hat{\mathcal{C}}\ \subset\ \overline{\mathcal{O}}\smallsetminus\operatorname{int}(\overline{\mathcal{O}})\ =\ \partial\overline{\mathcal{O}},$$
y por monotonía $m(\partial\overline{\mathcal{O}})\ge m(\hat{\mathcal{C}})>0$. $\blacksquare$

*Observación.* Para un abierto $\mathcal{O}$ "razonable" se espera $m(\partial\mathcal{O})=0$; los conjuntos con esa propiedad se llaman **Jordan-medibles**. Este ejercicio muestra que la frontera de un abierto puede ser tan gorda como se quiera, y es la razón de que el contenido de Jordan (Ejercicio 14) no baste como teoría de la medida.`
  ]
},
{
  n: 10, dif: 4, temas: ['riemann', 'cantor', 's1', 's4'],
  titulo: 'Un límite decreciente de continuas no Riemann-integrable',
  enunciado: r`Sea $\hat{\mathcal{C}}$ un conjunto tipo Cantor con $m(\hat{\mathcal{C}})>0$ (Ejercicio 4). Sea $F_1$ continua y lineal a trozos en $[0,1]$, con $F_1 = 1$ fuera del primer intervalo borrado, $F_1 = 0$ en su centro, y $0\le F_1\le 1$. Análogamente $F_2$ para los intervalos de la etapa 2, etc. Sea $f_n = F_1 F_2\cdots F_n$. Prueba:
  **(a)** $0\le f_n\le 1$ y $f_n \ge f_{n+1}$, luego $f_n \to f$ puntualmente.
  **(b)** $f$ es discontinua en todo punto de $\hat{\mathcal{C}}$.
  Como $\int f_n$ es decreciente, converge; pero una función acotada es Riemann-integrable si y solo si su conjunto de discontinuidades tiene medida cero. Luego $f$ **no** es Riemann-integrable.`,
  pista: r`Nota que $f(x)=1$ si $x\in\hat{\mathcal{C}}$, y busca una sucesión $x_n\to x$ con $f(x_n)=0$.`,
  esqueleto: [
    r`**Preparativos.** $\hat{\mathcal{C}}$ es un Cantor de medida positiva (Ejercicio 4). $F_k$ es continua, lineal a trozos, $0\le F_k\le1$, vale $1$ fuera de los huecos borrados en la etapa $k$ y vale $0$ en el centro de cada uno de ellos. Sea $f_n=F_1F_2\cdots F_n$, continua por ser producto finito de continuas.`,
    r`**(a) Monotonía y límite.** Como cada $F_k$ toma valores en $[0,1]$, el producto cumple $0\le f_n\le1$, y
$$f_{n+1}=f_n\,F_{n+1}\le f_n\cdot 1=f_n .$$
Una sucesión decreciente y acotada inferiormente converge en cada punto, luego existe $f(x)=\lim_n f_n(x)$ para todo $x\in[0,1]$, con $0\le f\le1$.`,
    r`**$f\equiv1$ sobre $\hat{\mathcal{C}}$.** Si $x\in\hat{\mathcal{C}}$, entonces $x$ no pertenece a ningún hueco borrado, luego $F_k(x)=1$ para todo $k$ y por tanto $f_n(x)=1$ para todo $n$, de donde $f(x)=1$.`,
    r`**(b) Discontinuidad en cada punto de $\hat{\mathcal{C}}$.** Sea $x\in\hat{\mathcal{C}}$ y $I_n$ el intervalo de la etapa $n$ que lo contiene, con $|I_n|\to0$ (Ejercicio 4(b)). Sea $x_n$ el **centro** del hueco que se borra dentro de $I_n$ en la etapa $n+1$. Entonces $F_{n+1}(x_n)=0$, luego $f_m(x_n)=0$ para todo $m\ge n+1$ y por tanto $f(x_n)=0$. Además $|x_n-x|\le|I_n|\to0$.

Así $x_n\to x$ con $f(x_n)=0$ mientras que $f(x)=1$: $f$ es discontinua en $x$. Como $x\in\hat{\mathcal{C}}$ era arbitrario, el conjunto $D$ de discontinuidades de $f$ contiene a $\hat{\mathcal{C}}$.`,
    r`**$f$ no es Riemann-integrable.** $f$ está acotada ($0\le f\le1$) y $m(D)\ge m(\hat{\mathcal{C}})>0$. Por el criterio de Lebesgue (Problema 4), una función acotada en $[0,1]$ es Riemann-integrable si y solo si su conjunto de discontinuidades es nulo. Luego $f$ **no** es Riemann-integrable. $\blacksquare$`,
    r`*La moraleja.* Cada $f_n$ es continua, la sucesión decrece y está acotada, y por tanto $\int_0^1 f_n$ es una sucesión decreciente y acotada de números reales, que **converge**. Pero el límite puntual $f$ ni siquiera es Riemann-integrable: el límite de las integrales existe y la integral del límite no.

La clase de las funciones Riemann-integrables no es cerrada por límites monótonos acotados. La de Lebesgue sí lo es ($f$ es medible, por ser límite puntual de continuas, y acotada), y de ahí salen los teoremas de convergencia del Cap. 2. Este ejercicio es la mejor justificación del capítulo entero.`
  ]
},
{
  n: 11, dif: 2, temas: ['medida', 'digitos', 's2'],
  titulo: 'Números sin el dígito 4',
  enunciado: r`Sea $A\subset[0,1]$ el conjunto de los números cuya expansión decimal **no contiene el dígito 4**. Halla $m(A)$.`,
  pista: r`Es una construcción tipo Cantor con base 10: en cada paso sobreviven 9 de cada 10 subintervalos.`,
  esqueleto: [
    r`**Los bordes ambiguos no importan.** Algunos números tienen dos expansiones decimales (por ejemplo $0{,}4=0{,}3999\ldots$), y son exactamente los de la forma $p/10^{n}$: hay una cantidad **numerable** de ellos, luego forman un conjunto de medida $0$ y no afectan a $m(A)$. Fijamos pues una expansión para cada $x$ y trabajamos con ella.`,
    r`**Las etapas.** Sea $A_k$ el conjunto de los $x\in[0,1]$ cuyos $k$ primeros dígitos decimales son distintos de $4$.

$A_1$ es la unión de los $9$ intervalos $[j/10,(j+1)/10]$ con $j\ne4$, luego $m(A_1)=9/10$. Dentro de cada intervalo superviviente de longitud $10^{-(k-1)}$, la condición sobre el dígito $k$-ésimo elimina de nuevo uno de sus $10$ subintervalos de longitud $10^{-k}$. Por inducción, $A_k$ es unión de $9^{k}$ intervalos cerrados de longitud $10^{-k}$ y
$$m(A_k)=\Big(\frac{9}{10}\Big)^{k}.$$`,
    r`**Paso al límite.** Se tiene $A=\bigcap_{k\ge1}A_k$, y los $A_k$ son cerrados (uniones finitas de intervalos cerrados), luego medibles, y **decrecientes**. Como $m(A_1)=9/10<\infty$, el [[cor-3.3|Corolario 3.3(ii)]] se aplica:
$$m(A)=\lim_{k\to\infty}m(A_k)=\lim_{k\to\infty}\Big(\frac{9}{10}\Big)^{k}=0 . \qquad\blacksquare$$`,
    r`*Observación.* $A$ es un conjunto de Cantor en base $10$: cerrado, perfecto, totalmente disconexo y **no numerable** (a cada sucesión de dígitos en $\lbrace0,1,2,3,5,6,7,8,9\rbrace$ le corresponde un punto distinto, y hay $9^{\mathbb{N}}$ de ellas), pero de medida nula.

Es también el ejemplo estándar de que "casi todo número contiene todos los dígitos": el conjunto de los que omiten **algún** dígito es unión numerable de conjuntos nulos, luego nulo.`
  ]
},
{
  n: 12, dif: 3, temas: ['abiertos', 's1'],
  titulo: 'El Teorema 1.3 falla en dimensión ≥ 2',
  enunciado: r`El [[thm-1.3|Teorema 1.3]] dice que todo abierto de $\mathbb{R}$ es unión disjunta de intervalos abiertos. El análogo en $\mathbb{R}^d$ con $d\ge 2$ es falso. Prueba:
  **(a)** Un disco abierto de $\mathbb{R}^2$ no es unión disjunta de rectángulos abiertos.
  **(b)** Un abierto conexo $\Omega$ es unión disjunta de rectángulos abiertos si y solo si $\Omega$ es él mismo un rectángulo abierto.`,
  pista: r`¿Qué le pasa a la frontera de cualquiera de esos rectángulos?`,
  esqueleto: [
    r`**Qué dice el Teorema 1.3 y por qué es propio de $\mathbb{R}$.** El [[thm-1.3|Teorema 1.3]] afirma que todo abierto de $\mathbb{R}$ es unión numerable disjunta de intervalos abiertos; la demostración toma las **componentes conexas**, que en $\mathbb{R}$ son precisamente intervalos. En $\mathbb{R}^{d}$ con $d\ge2$ las componentes conexas de un abierto pueden ser cualquier cosa (un disco, una corona), no rectángulos, y el argumento se hunde.`,
    r`**Lema clave.** *Sea $\Omega\subset\mathbb{R}^{d}$ abierto y conexo y supongamos $\Omega=\bigsqcup_{j}R_j$ con $R_j$ rectángulos abiertos no vacíos, disjuntos dos a dos. Entonces solo hay un $R_j$, y $\Omega=R_1$.*

En efecto, veamos que $R_1$ es **cerrado en $\Omega$**. Sea $p\in\Omega\cap\overline{R_1}$ y supongamos $p\notin R_1$. Como los $R_j$ cubren $\Omega$, existe $k\ne1$ con $p\in R_k$; y $R_k$ es abierto, luego contiene una bola $B_\varepsilon(p)$. Por otro lado $p\in\overline{R_1}$ implica que **toda** bola centrada en $p$ corta a $R_1$, en particular $B_\varepsilon(p)\cap R_1\ne\emptyset$. Entonces $R_k\cap R_1\ne\emptyset$, contra la disjunción. Luego $p\in R_1$, es decir, $\Omega\cap\overline{R_1}\subset R_1$: $R_1$ es cerrado en $\Omega$.`,
    r`$R_1$ es a la vez abierto y cerrado en $\Omega$, y no vacío. Como $\Omega$ es **conexo**, forzosamente $R_1=\Omega$, y por disjunción no queda sitio para ningún otro $R_j$. Esto prueba el lema.`,
    r`**(b)** Es exactamente el lema, más la implicación trivial: si $\Omega$ es un rectángulo abierto, se descompone en sí mismo. Luego un abierto conexo admite tal descomposición si y solo si él mismo es un rectángulo abierto.`,
    r`**(a)** Un disco abierto $D\subset\mathbb{R}^{2}$ es abierto y conexo. Si fuera unión disjunta de rectángulos abiertos, el lema daría $D=R_1$, un rectángulo abierto. Pero un disco no es un rectángulo: por ejemplo, la frontera de un rectángulo contiene segmentos y la de un disco no contiene ninguno (tres puntos alineados no pueden estar todos en una circunferencia). Contradicción. $\blacksquare$`,
    r`*Observación.* Lo que sí sobrevive en $\mathbb{R}^{d}$ es el [[thm-1.4|Teorema 1.4]]: todo abierto es unión numerable de cubos **casi disjuntos** (interiores disjuntos, fronteras compartidas). Renunciar a la disjunción total a cambio de la disjunción de interiores es exactamente el precio que hay que pagar, y basta para toda la teoría, porque las fronteras son de medida nula.`
  ]
},
{
  n: 13, dif: 4, temas: ['borel', 'gdelta', 's3'],
  titulo: 'Conjuntos $G_\\delta$ y $F_\\sigma$',
  enunciado: r`**(a)** Prueba que un conjunto cerrado es un $G_\delta$ y un conjunto abierto es un $F_\sigma$.
  **(b)** Da un ejemplo de un $F_\sigma$ que no sea un $G_\delta$.
  **(c)** Da un ejemplo de un boreliano que no sea $G_\delta$ ni $F_\sigma$.`,
  pista: r`(a) Si $F$ es cerrado, considera $\mathcal{O}_n = \{x : d(x,F) < 1/n\}$. (b) Es más difícil: toma $F$ un conjunto numerable **denso**.`,
  esqueleto: [
    r`**(a) Todo cerrado es $G_\delta$.** Sea $F$ cerrado y $\mathcal{O}_n=\lbrace x: d(x,F)<1/n\rbrace$, abierto por continuidad de $d(\cdot,F)$. Si $x\in F$ entonces $d(x,F)=0<1/n$ para todo $n$; recíprocamente, si $x\in\bigcap_n\mathcal{O}_n$ entonces $d(x,F)=0$, luego $x\in\overline{F}=F$. Por tanto
$$F=\bigcap_{n\ge1}\mathcal{O}_n$$
es un $G_\delta$.`,
    r`**Todo abierto es $F_\sigma$.** Si $\mathcal{U}$ es abierto, $F=\mathcal{U}^{c}$ es cerrado y por lo anterior $F=\bigcap_n\mathcal{O}_n$; tomando complementos, $\mathcal{U}=\bigcup_n\mathcal{O}_n^{c}$, unión numerable de cerrados. (Directamente: $\mathcal{U}=\bigcup_n\lbrace x: d(x,\mathcal{U}^{c})\ge1/n\rbrace$.)`,
    r`**(b) $\mathbb{Q}$ es $F_\sigma$ pero no $G_\delta$.** Es $F_\sigma$ porque $\mathbb{Q}=\bigcup_{q\in\mathbb{Q}}\lbrace q\rbrace$ es unión numerable de cerrados.

Supón que $\mathbb{Q}=\bigcap_{n}\mathcal{O}_n$ con $\mathcal{O}_n$ abiertos. Cada $\mathcal{O}_n$ contiene a $\mathbb{Q}$, que es denso, luego cada $\mathcal{O}_n$ es **abierto y denso**. Enumerando $\mathbb{Q}=\lbrace q_1,q_2,\ldots\rbrace$, los conjuntos $U_k=\mathbb{R}\smallsetminus\lbrace q_k\rbrace$ también son abiertos y densos. Entonces
$$\Big(\bigcap_n\mathcal{O}_n\Big)\cap\Big(\bigcap_kU_k\Big)=\mathbb{Q}\cap(\mathbb{R}\smallsetminus\mathbb{Q})=\emptyset .$$
Pero es una intersección numerable de abiertos densos en el espacio métrico **completo** $\mathbb{R}$, que por el teorema de **Baire** ha de ser densa, en particular no vacía. Contradicción.`,
    r`**(c) Ni $G_\delta$ ni $F_\sigma$.** Toma
$$A=\big(\mathbb{Q}\cap(0,1)\big)\ \cup\ \big((\mathbb{R}\smallsetminus\mathbb{Q})\cap(2,3)\big),$$
boreliano por construcción.

*No es $G_\delta$:* si lo fuera, $A\cap(0,1)=\mathbb{Q}\cap(0,1)$ sería intersección numerable de abiertos de $(0,1)$, es decir un $G_\delta$ **relativo al espacio completo $(0,1)$**; el argumento de Baire de (b), aplicado en $(0,1)$, lo prohíbe.

*No es $F_\sigma$:* si lo fuera, $A^{c}$ sería $G_\delta$, y $A^{c}\cap(2,3)=\mathbb{Q}\cap(2,3)$ sería $G_\delta$ en $(2,3)$: la misma contradicción. $\blacksquare$`,
    r`*Observación.* Los $G_\delta$ y $F_\sigma$ son solo los dos primeros pisos de la **jerarquía de Borel**, que tiene $\omega_1$ niveles y en la que cada nivel es estrictamente mayor que el anterior. El apartado (c) exhibe el primer conjunto que ya no cabe en ninguno de los dos primeros.`
  ]
},
{
  n: 14, dif: 2, temas: ['jordan', 's2'],
  titulo: 'El contenido de Jordan no sirve',
  enunciado: r`El **contenido exterior de Jordan** $J_*(E)$ de $E\subset\mathbb{R}$ se define como $J_*(E) = \inf \sum_{j=1}^{N}|I_j|$, donde el ínfimo se toma sobre recubrimientos **finitos** $E\subset\bigcup_{j=1}^N I_j$ por intervalos.
  **(a)** Prueba que $J_*(E) = J_*(\overline{E})$ para todo $E$.
  **(b)** Exhibe un subconjunto numerable $E\subset[0,1]$ con $J_*(E)=1$ mientras que $m_*(E)=0$.`,
  pista: r`Un recubrimiento finito por intervalos cerrados de $E$ también recubre $\overline{E}$.`,
  esqueleto: [
    r`**Se puede suponer que los intervalos son cerrados.** Dado un recubrimiento finito $E\subset\bigcup_{j\le N}I_j$, las clausuras $\overline{I_j}$ también lo recubren y $|\overline{I_j}|=|I_j|$, así que el ínfimo no cambia si se exigen intervalos cerrados.`,
    r`**(a) $J_*(E)=J_*(\overline{E})$.** Por monotonía, $E\subset\overline{E}$ da $J_*(E)\le J_*(\overline{E})$.

Recíprocamente, sea $E\subset\bigcup_{j\le N}I_j$ con los $I_j$ cerrados. Una unión **finita** de cerrados es cerrada, luego $\bigcup_{j\le N}I_j$ es un cerrado que contiene a $E$, y por tanto contiene a $\overline{E}$, la menor clausura. Así el mismo recubrimiento sirve para $\overline{E}$ y cuesta lo mismo, de donde $J_*(\overline{E})\le J_*(E)$.

Las dos desigualdades dan la igualdad. **Aquí está toda la gracia:** con recubrimientos numerables la unión ya no tiene por qué ser cerrada, y la propiedad se cae.`,
    r`**El truco del $\varepsilon2^{-j}$.** Si $E=\lbrace x_1,x_2,\ldots\rbrace$ es numerable y $\varepsilon>0$, cubre $x_j$ con $I_j=[x_j-\varepsilon2^{-j-1},\,x_j+\varepsilon2^{-j-1}]$, de longitud $\varepsilon2^{-j}$. Entonces $E\subset\bigcup_jI_j$ y $\sum_j|I_j|=\varepsilon$. Como $\varepsilon$ es arbitrario, $m_*(E)=0$. Nótese que hacen falta **infinitos** intervalos.`,
    r`**(b) El contraejemplo.** Sea $E=\mathbb{Q}\cap[0,1]$, numerable. Por el paso anterior, $m_*(E)=0$. Por otro lado $\overline{E}=[0,1]$, luego por (a)
$$J_*(E)=J_*([0,1])=1,$$
ya que cualquier recubrimiento finito de $[0,1]$ por intervalos tiene longitudes que suman al menos $1$ (por compacidad y aditividad finita). $\blacksquare$`,
    r`*Moraleja.* El contenido exterior de Jordan es ciego a la diferencia entre $\mathbb{Q}\cap[0,1]$ y $[0,1]$: para él ambos "miden" $1$. Pasar de recubrimientos finitos a numerables no es un tecnicismo, es lo que hace que la teoría funcione. El precio es que $m_*$ deja de ser aditiva sobre conjuntos arbitrarios (Ejercicio 33), y ese precio se paga restringiéndose a los medibles.`
  ]
},
{
  n: 15, dif: 2, temas: ['medida-exterior', 's2'],
  titulo: 'Cubos o rectángulos: da igual',
  enunciado: r`Define $m_*^{\mathcal{R}}(E) = \inf\sum_{j=1}^\infty |R_j|$, con el ínfimo sobre recubrimientos numerables $E\subset\bigcup_j R_j$ por **rectángulos** cerrados. Prueba que $m_*(E) = m_*^{\mathcal{R}}(E)$ para todo $E\subset\mathbb{R}^d$.`,
  pista: r`Usa el [[lema-1.1|Lema 1.1]].`,
  esqueleto: [
    r`**Una desigualdad es gratis.** Todo cubo es un rectángulo, luego todo recubrimiento numerable de $E$ por cubos es también un recubrimiento por rectángulos, con idéntico coste. El ínfimo sobre una familia mayor de candidatos es menor o igual:
$$m_*^{\mathcal{R}}(E)\ \le\ m_*(E).$$`,
    r`**Herramientas para la otra.** El [[thm-1.4|Teorema 1.4]] dice que todo abierto de $\mathbb{R}^{d}$ es unión numerable de cubos cerrados **casi disjuntos**. El [[lema-1.1|Lema 1.1]] (con la [[obs-5|Observación 5]]) dice que si unos rectángulos casi disjuntos están contenidos en un rectángulo $R$, la suma de sus volúmenes es $\le|R|$; aplicado a las subfamilias finitas y pasando al límite, vale también para familias numerables.`,
    r`**Engordar un rectángulo cuesta poco.** Si $R=\prod_i[a_i,b_i]$ y $\eta>0$, el rectángulo abierto $R'=\prod_i(a_i-\delta,b_i+\delta)$ contiene a $R$ y $|R'|=\prod_i(b_i-a_i+2\delta)$ es continua en $\delta$ con valor $|R|$ en $\delta=0$; luego para $\delta$ pequeño, $|R'|\le|R|+\eta$.`,
    r`**Montaje.** Sea $E\subset\bigcup_jR_j$ un recubrimiento por rectángulos y $\varepsilon>0$. Para cada $j$ toma $R'_j\supset R_j$ abierto con $|R'_j|\le|R_j|+\varepsilon2^{-j-1}$, y descompón $R'_j=\bigcup_kQ_{j,k}$ en cubos cerrados casi disjuntos (Teorema 1.4). Por el Lema 1.1,
$$\sum_k|Q_{j,k}|\ \le\ |R'_j|\ \le\ |R_j|+\varepsilon2^{-j-1}.$$`,
    r`La familia $\lbrace Q_{j,k}\rbrace_{j,k}$ es numerable (unión numerable de familias numerables), recubre $E$ porque $\bigcup_jR'_j\supset\bigcup_jR_j\supset E$, y su coste total es
$$\sum_{j,k}|Q_{j,k}|\ \le\ \sum_j|R_j|+\varepsilon\sum_j2^{-j-1}\ \le\ \sum_j|R_j|+\varepsilon .$$
Tomando ínfimo sobre los recubrimientos por rectángulos: $m_*(E)\le m_*^{\mathcal{R}}(E)+\varepsilon$ para todo $\varepsilon>0$, luego $m_*(E)\le m_*^{\mathcal{R}}(E)$.

Con la desigualdad del primer paso, $m_*(E)=m_*^{\mathcal{R}}(E)$. $\blacksquare$`,
    r`*Observación.* Es el resultado que legitima calcular $m_*$ con la familia de conjuntos que más convenga en cada caso. Se usa sin decirlo en el Ejercicio 7 (donde las imágenes de cubos son rectángulos, no cubos) y en cualquier cuenta donde aparezcan rectángulos naturales del problema. Con bolas en vez de rectángulos también es cierto, pero eso requiere un lema de recubrimiento tipo Vitali.`
  ]
},
{
  n: 16, dif: 2, temas: ['borel-cantelli', 's3'],
  titulo: 'Lema de Borel–Cantelli',
  enunciado: r`Sea $\{E_k\}_{k=1}^\infty$ una familia numerable de subconjuntos medibles de $\mathbb{R}^d$ con
  $$\sum_{k=1}^\infty m(E_k) < \infty.$$
  Sea $E = \{x : x\in E_k \text{ para infinitos } k\} = \limsup_{k\to\infty} E_k$.
  **(a)** Prueba que $E$ es medible. **(b)** Prueba que $m(E) = 0$.`,
  pista: r`Escribe $E = \bigcap_{n=1}^\infty \bigcup_{k\ge n} E_k$.`,
  esqueleto: [
    r`**Traducir "infinitas veces".** Un punto $x$ pertenece a infinitos $E_k$ si y solo si para todo $n$ existe algún $k\ge n$ con $x\in E_k$, es decir, si y solo si $x\in\bigcup_{k\ge n}E_k$ para todo $n$. Por tanto
$$E=\bigcap_{n\ge1}\ \bigcup_{k\ge n}E_k\ =:\ \limsup_{k\to\infty}E_k .$$`,
    r`**(a) Medibilidad.** Cada $E_k$ es medible. Por la Propiedad 3 de §3, $U_n=\bigcup_{k\ge n}E_k$ es medible por ser unión numerable de medibles. Por la Propiedad 5 (los medibles forman una $\sigma$-álgebra, cerrada por intersecciones numerables vía complementos), $E=\bigcap_{n\ge1}U_n$ es medible. $\blacksquare$`,
    r`**La cola de una serie convergente tiende a cero.** Si $\sum_{k\ge1}a_k=S<\infty$ con $a_k\ge0$, y $S_{n-1}=\sum_{k<n}a_k$ denota la suma parcial, entonces
$$\sum_{k\ge n}a_k=S-S_{n-1}\xrightarrow[n\to\infty]{}0 ,$$
porque $S_{n-1}\to S$ por definición de suma de la serie.`,
    r`**(b) La medida es nula.** Fija $n$. Por la descripción de (a), $E\subset U_n=\bigcup_{k\ge n}E_k$, luego por monotonía y **subaditividad numerable**
$$m(E)\ \le\ m(U_n)\ \le\ \sum_{k\ge n}m(E_k).$$
Esto vale para todo $n$, y por el paso anterior el lado derecho tiende a $0$ cuando $n\to\infty$ (la hipótesis $\sum_km(E_k)<\infty$ es justo lo que hace falta). Por tanto $m(E)=0$. $\blacksquare$`,
    r`*Observación 1.* Solo se ha usado subaditividad numerable, no aditividad: el lema vale para cualquier medida exterior.

*Observación 2.* En lenguaje probabilístico: si los sucesos $E_k$ tienen probabilidades sumables, casi seguramente ocurren solo finitos de ellos. Es la herramienta que convierte "$\sum_k m(E_k)<\infty$" en "para casi todo $x$ existe $N(x)$ tal que $x\notin E_k$ para $k\ge N(x)$", y en esa forma se usa en los Ejercicios 17 y 18 y en el Problema 1. El recíproco (Borel–Cantelli II) necesita independencia y es falso en general.`
  ]
},
{
  n: 17, dif: 3, temas: ['borel-cantelli', 'ctp', 's4'],
  titulo: 'Normalizar una sucesión para que tienda a 0 en c.t.p.',
  enunciado: r`Sea $\{f_n\}$ una sucesión de funciones medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Prueba que existe una sucesión $c_n$ de reales positivos tal que
  $$\frac{f_n(x)}{c_n} \to 0 \quad \text{en casi todo } x.$$`,
  pista: r`Elige $c_n$ tal que $m(\{x : |f_n(x)/c_n| > 1/n\}) < 2^{-n}$, y aplica Borel–Cantelli.`,
  esqueleto: [
    r`**Paso 1: una función finita en c.t.p. es pequeña fuera de poco.** Sea $g$ medible en $[0,1]$ con $|g|<\infty$ en casi todo punto. Los conjuntos $A_c=\lbrace|g|>c\rbrace$ son medibles y decrecen al crecer $c$, con
$$\bigcap_{n\ge1}A_n=\lbrace|g|=\infty\rbrace,$$
de medida $0$ por hipótesis. Todo vive en $[0,1]$, luego $m(A_1)\le1<\infty$ y el [[cor-3.3|Corolario 3.3(ii)]] da $m(A_n)\to0$. Por monotonía en $c$, $m(\lbrace|g|>c\rbrace)\to0$ cuando $c\to\infty$.`,
    r`**Paso 2: elegir $c_n$.** Fija $n$. Por el Paso 1 aplicado a $g=f_n$, existe $c>0$ con
$$m\big(\lbrace x: |f_n(x)|>c\rbrace\big)<2^{-n}.$$
Define $c_n=n\,c>0$. Entonces
$$E_n:=\Big\lbrace x: \Big|\frac{f_n(x)}{c_n}\Big|>\frac1n\Big\rbrace=\lbrace x:|f_n(x)|>c\rbrace,\qquad m(E_n)<2^{-n}.$$
Obsérvese que $n$ está congelado mientras se elige $c_n$: no hay circularidad.`,
    r`**Paso 3: Borel–Cantelli.** $\sum_{n\ge1}m(E_n)<\sum_{n\ge1}2^{-n}=1<\infty$, así que por el Ejercicio 16 el conjunto
$$E=\lbrace x: x\in E_n \text{ para infinitos } n\rbrace$$
tiene medida $0$. Es decir, para casi todo $x\in[0,1]$ existe $N(x)$ tal que $x\notin E_n$ para todo $n\ge N(x)$.`,
    r`**Paso 4: conclusión.** Sea $x$ uno de esos puntos (casi todos) y $N=N(x)$. Para $n\ge N$, la pertenencia $x\notin E_n$ significa exactamente
$$\Big|\frac{f_n(x)}{c_n}\Big|\le\frac1n .$$
Como $1/n\to0$, se concluye $f_n(x)/c_n\to0$. Por tanto $f_n/c_n\to0$ en casi todo punto. $\blacksquare$`,
    r`*Observación.* Los dos parámetros juegan papeles distintos y conviene no confundirlos: $2^{-n}$ tiene que ser **sumable**, para que Borel–Cantelli se aplique; $1/n$ tiene que **tender a $0$**, para que la conclusión sea convergencia a cero. Cualquier par de sucesiones con esas dos propiedades sirve igual.

Nótese además que la hipótesis "$|f_n|<\infty$ en c.t.p." se usa en cada $n$ por separado, y que la medida finita de $[0,1]$ es esencial en el Paso 1: en $\mathbb{R}$ el enunciado también es cierto, pero hay que trocear primero en conjuntos de medida finita.`
  ]
},
{
  n: 18, dif: 3, temas: ['lusin', 's4'],
  titulo: 'Toda función medible es límite c.t.p. de continuas',
  enunciado: r`Prueba: **toda función medible es el límite en casi todo punto de una sucesión de funciones continuas**.`,
  pista: r`Aplica [[thm-4.5|Lusin]] con $\varepsilon = 2^{-n}$, extiende cada restricción continua a todo $\mathbb{R}^d$ (Tietze), y usa Borel–Cantelli.`,
  esqueleto: [
    r`**Reducción.** Basta probarlo sobre un conjunto $E$ de **medida finita** y para $f$ finita en c.t.p.: partiendo $\mathbb{R}^{d}=\bigsqcup_{k\ge1}A_k$ en los anillos $A_k=\lbrace k-1\le|x|<k\rbrace$, que son medibles, disjuntos y de medida finita, se resuelve en cada uno y se pegan las sucesiones (o se toma una diagonal).`,
    r`**Aplicar Lusin.** El [[thm-4.5|Teorema 4.5 (Lusin)]] dice: si $f$ es medible y finita en c.t.p. sobre $E$ con $m(E)<\infty$, para cada $\varepsilon>0$ existe un **cerrado** $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$ tal que la **restricción** $f|_{F_\varepsilon}$ es continua.

Tomando $\varepsilon=2^{-n}$ se obtienen cerrados $F_n\subset E$ con $m(E\smallsetminus F_n)\le2^{-n}$ y $f|_{F_n}$ continua.`,
    r`**Extender con Tietze.** El teorema de extensión de Tietze afirma que si $F\subset\mathbb{R}^{d}$ es cerrado y $h:F\to\mathbb{R}$ es continua, existe $g:\mathbb{R}^{d}\to\mathbb{R}$ continua con $g|_F=h$. Aplicándolo a $h=f|_{F_n}$ se obtiene $g_n$ continua en todo $\mathbb{R}^{d}$ con
$$g_n=f\quad\text{en }F_n .$$
Que $F_n$ sea cerrado es exactamente la hipótesis que Tietze necesita; por eso Lusin se enuncia con cerrados y no con medibles cualesquiera.`,
    r`**Convergencia en casi todo punto.** Sea $Z_n=E\smallsetminus F_n$, con $m(Z_n)\le2^{-n}$, luego $\sum_nm(Z_n)<\infty$. Por Borel–Cantelli (Ejercicio 16), casi todo $x\in E$ pertenece solo a **finitos** $Z_n$; equivalentemente, existe $N(x)$ con $x\in F_n$ para todo $n\ge N(x)$.

Para tal $x$ y todo $n\ge N(x)$ se tiene $g_n(x)=f(x)$, luego trivialmente $g_n(x)\to f(x)$. Es decir, $g_n\to f$ en casi todo punto de $E$. $\blacksquare$`,
    r`*Observación 1.* La convergencia obtenida es fortísima en apariencia (a partir de un índice hay **igualdad**), pero el índice $N(x)$ depende del punto y no está acotado: no hay convergencia uniforme, ni la puede haber si $f$ no es continua.

*Observación 2.* Compárese con el Ejercicio 22: toda medible es *límite* c.t.p. de continuas, pero $\chi_{[0,1]}$ no es *igual* c.t.p. a ninguna continua. Y con el Ejercicio 36, donde toda función equivalente a cierta $f$ es discontinua en todo punto: aun así, esa $f$ es límite c.t.p. de continuas.`
  ]
},
{
  n: 19, dif: 3, temas: ['suma-conjuntos', 's5'],
  titulo: 'Propiedades de $A+B$',
  enunciado: r`**(a)** Si $A$ o $B$ es abierto, entonces $A+B$ es abierto.
  **(b)** Si $A$ y $B$ son cerrados, entonces $A+B$ es medible.
  **(c)** Sin embargo, $A+B$ puede no ser cerrado aunque $A$ y $B$ lo sean.`,
  pista: r`Para (b), prueba que $A+B$ es un $F_\sigma$.`,
  esqueleto: [
    r`**(a) Con un sumando abierto.** Si $A$ es abierto y $B\ne\emptyset$,
$$A+B=\bigcup_{y\in B}(A+y),$$
unión (posiblemente no numerable, da igual) de trasladados de un abierto, que son abiertos. Una unión arbitraria de abiertos es abierta, luego $A+B$ es abierto. No se ha usado nada sobre $B$. $\blacksquare$`,
    r`**Lema: la suma de dos compactos es compacta.** Si $K,L$ son compactos, $K\times L$ es compacto en $\mathbb{R}^{d}\times\mathbb{R}^{d}$ y la suma $s(x,y)=x+y$ es continua, luego
$$K+L=s(K\times L)$$
es imagen continua de un compacto: compacto, y en particular **cerrado**.`,
    r`**(b) Con dos cerrados.** Sean $A,B$ cerrados y define $A_n=A\cap\overline{B_n(0)}$, $B_m=B\cap\overline{B_m(0)}$: son cerrados y acotados, o sea compactos, y $A=\bigcup_nA_n$, $B=\bigcup_mB_m$. Como la suma de conjuntos distribuye sobre uniones,
$$A+B=\bigcup_{n,m\ge1}\big(A_n+B_m\big),$$
unión **numerable** (índices en $\mathbb{N}\times\mathbb{N}$) de compactos, por el lema. Luego $A+B$ es un $F_\sigma$: boreliano y, en particular, medible. $\blacksquare$`,
    r`**(c) Pero puede no ser cerrado.** En $\mathbb{R}$: sean $A=\mathbb{Z}$ y $B=\lbrace n+\tfrac1n : n\ge2\rbrace$. Ambos son cerrados: $\mathbb{Z}$ es discreto y cerrado, y $B$ tampoco tiene puntos de acumulación (sus elementos tienden a infinito). Sin embargo, para cada $n\ge2$,
$$\frac1n=(-n)+\Big(n+\frac1n\Big)\in A+B ,$$
luego $0\in\overline{A+B}$. Pero $0\notin A+B$: una igualdad $0=k+n+\tfrac1n$ con $k\in\mathbb{Z}$ y $n\ge2$ obligaría a que $\tfrac1n$ fuera entero, imposible.`,
    r`En $\mathbb{R}^{2}$ el ejemplo es más visual: $A=\lbrace(x,0):x\in\mathbb{R}\rbrace$ y $B=\lbrace(x,e^{x}):x\in\mathbb{R}\rbrace$ son cerrados y
$$A+B=\lbrace(u,v): v>0\rbrace$$
es el semiplano **abierto**: la suma alcanza toda altura $v>0$ pero nunca $v=0$. $\blacksquare$`,
    r`*Observación.* Lo que este ejercicio garantiza es medibilidad, no clausura. Y ni siquiera la medibilidad es automática en general: existen $A,B$ **medibles** con $A+B$ **no medible**. Por eso el enunciado de [[thm-5.1|Brunn–Minkowski]] incluye la hipótesis explícita de que $A+B$ sea medible. Compárese con el Ejercicio 30, donde de $m(A),m(B)>0$ se deduce que $A+B$ contiene un intervalo (y por tanto no es pequeño).`
  ]
},
{
  n: 20, dif: 3, temas: ['suma-conjuntos', 'cantor', 's5'],
  titulo: 'Dos conjuntos nulos cuya suma es gorda',
  enunciado: r`Prueba que existen cerrados $A$ y $B$ con $m(A)=m(B)=0$ pero $m(A+B)>0$.
  **(a)** En $\mathbb{R}$: toma $A = \mathcal{C}$ (Cantor) y $B = \mathcal{C}/2$; observa que $A+B \supset [0,1]$.
  **(b)** En $\mathbb{R}^2$: si $A = I\times\{0\}$ y $B = \{0\}\times I$ con $I=[0,1]$, entonces $A+B = I\times I$.`,
  pista: r`Usa la caracterización ternaria de $\mathcal{C}$ del Ejercicio 2.`,
  esqueleto: [
    r`**(a) Los dos conjuntos.** Sea $A=\mathcal{C}$ el Cantor estándar y $B=\mathcal{C}/2=\lbrace c/2 : c\in\mathcal{C}\rbrace$. Ambos son cerrados ($B$ es la imagen del compacto $\mathcal{C}$ por una homotecia) y
$$m(\mathcal{C})=0,\qquad m(\mathcal{C}/2)=\tfrac12\,m(\mathcal{C})=0$$
por el Ejercicio 3 y la propiedad de dilatación.`,
    r`**Partir un dígito ternario.** Todo $a\in\lbrace0,1,2\rbrace$ se escribe de forma única como $a=b+c$ con $b\in\lbrace0,2\rbrace$ y $c\in\lbrace0,1\rbrace$:
- $a=0$: $b=0$, $c=0$;
- $a=1$: $b=0$, $c=1$;
- $a=2$: $b=2$, $c=0$.`,
    r`**Dónde cae cada trozo.** Sea $x\in[0,1]$ con expansión ternaria $x=\sum_{k\ge1}a_k3^{-k}$, y sean $b_k,c_k$ como arriba.

El número $\beta=\sum_kb_k3^{-k}$ tiene todos sus dígitos ternarios en $\lbrace0,2\rbrace$, luego $\beta\in\mathcal{C}$ por el Ejercicio 2(a).

El número $\gamma=\sum_kc_k3^{-k}$ cumple $2\gamma=\sum_k(2c_k)3^{-k}$ con $2c_k\in\lbrace0,2\rbrace$, luego $2\gamma\in\mathcal{C}$, es decir $\gamma\in\mathcal{C}/2$.`,
    r`**Conclusión de (a).** Para todo $x\in[0,1]$,
$$x=\sum_k(b_k+c_k)3^{-k}=\beta+\gamma\ \in\ \mathcal{C}+\mathcal{C}/2 ,$$
luego $[0,1]\subset A+B$ y por monotonía $m(A+B)\ge1>0$, mientras que $m(A)=m(B)=0$. $\blacksquare$

(De hecho $A+B\subset[0,\,1+\tfrac12]$, así que $1\le m(A+B)\le\tfrac32$.)`,
    r`**(b) La versión plana.** En $\mathbb{R}^{2}$, con $I=[0,1]$, sean $A=I\times\lbrace0\rbrace$ y $B=\lbrace0\rbrace\times I$, ambos cerrados. Cada uno es un segmento: se recubre con el rectángulo $I\times[-\varepsilon,\varepsilon]$ de área $2\varepsilon$, luego $m_2(A)=m_2(B)=0$. Y como $(x,0)+(0,y)=(x,y)$,
$$A+B=[0,1]^{2},\qquad m_2(A+B)=1>0 . \qquad\blacksquare$$`,
    r`*Observación.* El ejemplo (b) es mucho más barato, pero solo existe en dimensión $\ge2$, donde un conjunto nulo puede ser "grande" en una dirección. La gracia del apartado (a) es que el fenómeno ya ocurre en $\mathbb{R}$, con dos conjuntos **totalmente disconexos y de medida cero** cuya suma contiene un intervalo. Es la primera señal de que la operación $A+B$ no está controlada por la medida de $A$ y $B$, tema que culmina en §5 con Brunn–Minkowski.`
  ]
},
{
  n: 21, dif: 3, temas: ['no-medible', 'cantor-lebesgue', 's4'],
  titulo: 'Una continua que manda un medible en un no medible',
  enunciado: r`Prueba que existe una función continua que aplica un conjunto medible Lebesgue en un conjunto **no medible**.`,
  pista: r`Considera un subconjunto no medible de $[0,1]$ y su imagen inversa en $\mathcal{C}$ por la función $F$ del Ejercicio 2.`,
  esqueleto: [
    r`**La función.** Sea $F:[0,1]\to[0,1]$ la función de Cantor–Lebesgue extendida (Ejercicio 2), continua y creciente, y define
$$G(x)=F(x)+x .$$
$G$ es continua y **estrictamente** creciente: si $x<y$ entonces $F(x)\le F(y)$ y $x<y$, luego $G(x)<G(y)$. Además $G(0)=0$ y $G(1)=2$, y por el teorema del valor intermedio $G$ es sobreyectiva sobre $[0,2]$. Al ser inyectiva y continua sobre un compacto, $G:[0,1]\to[0,2]$ es un **homeomorfismo**.`,
    r`**$G$ engorda el Cantor.** En cada intervalo $(a,b)$ borrado en la construcción de $\mathcal{C}$, la función $F$ es **constante**, luego $G(x)=x+\text{cte}$ allí: $G$ traslada el intervalo sin deformarlo y $|G((a,b))|=|(a,b)|$. Los intervalos borrados son disjuntos y sus longitudes suman $1$, y sus imágenes siguen siendo disjuntas (por inyectividad), luego
$$m\big(G([0,1]\smallsetminus\mathcal{C})\big)=\sum |G((a_j,b_j))| = \sum|(a_j,b_j)| = 1 .$$
Como $G$ es biyectiva de $[0,1]$ en $[0,2]$, el conjunto $G(\mathcal{C})$ es el complemento en $[0,2]$ de un conjunto de medida $1$, de donde
$$m(G(\mathcal{C}))=2-1=1 .$$`,
    r`**Extraer un no medible.** $G(\mathcal{C})$ es medible (es compacto, imagen continua de un compacto) y $m(G(\mathcal{C}))=1>0$. Por el Ejercicio 32(b), **todo** conjunto de medida exterior positiva contiene un subconjunto no medible; sea $V\subset G(\mathcal{C})$ no medible.`,
    r`**Conclusión.** Sea $E=G^{-1}(V)$. Por biyectividad, $E\subset G^{-1}(G(\mathcal{C}))=\mathcal{C}$, y como $m(\mathcal{C})=0$, la monotonía da $m_*(E)=0$. Por **completitud** de la medida de Lebesgue, $E$ es medible (de medida $0$).

Pero $G$ es continua y $G(E)=V$ no es medible. Luego $G$ es una función continua que aplica un conjunto medible en uno no medible. $\blacksquare$`,
    r`*Observación.* Lo que falla es que $G^{-1}$ no es Lipschitz: $G$ estira el conjunto nulo $\mathcal{C}$ hasta medida $1$. Compárese con el Ejercicio 8: una aplicación **Lipschitz** no puede hacer esto, porque manda nulos en nulos, y por eso sí preserva la medibilidad.

En cambio, la **preimagen** por una función continua de un boreliano siempre es boreliana; lo que se rompe aquí es la imagen directa, y la medibilidad Lebesgue (no la de Borel).`
  ]
},
{
  n: 22, dif: 2, temas: ['ctp', 's4'],
  titulo: 'Ninguna continua iguala a $\\chi_{[0,1]}$ en c.t.p.',
  enunciado: r`Sea $\chi_{[0,1]}$ la función característica de $[0,1]$. Prueba que **no existe** ninguna función $f$ continua en todo $\mathbb{R}$ tal que $f(x) = \chi_{[0,1]}(x)$ en casi todo punto.`,
  pista: r`Un conjunto de medida cero no puede contener un intervalo: cerca de $x=0$ hay puntos de ambos lados donde $f$ debe valer $0$ y $1$.`,
  esqueleto: [
    r`**Preliminar: un conjunto nulo no contiene intervalos.** Si $m(Z)=0$ y $\alpha<\beta$, entonces $(\alpha,\beta)\not\subset Z$: si lo estuviera, la monotonía daría $\beta-\alpha\le m(Z)=0$. De hecho
$$m\big((\alpha,\beta)\smallsetminus Z\big)=\beta-\alpha>0,$$
así que $(\alpha,\beta)\smallsetminus Z$ no solo es no vacío: es de medida positiva.`,
    r`**Planteamiento.** Supongamos, por reducción al absurdo, que existe $f$ continua en $\mathbb{R}$ con $f=\chi_{[0,1]}$ salvo en un conjunto $Z$ con $m(Z)=0$.`,
    r`**Aproximación por la izquierda.** Para cada $n\ge1$, aplica el preliminar al intervalo $(-1/n,0)$: existe $x_n\in(-1/n,0)$ con $x_n\notin Z$. Ahí $f(x_n)=\chi_{[0,1]}(x_n)=0$, porque $x_n<0$. Además $x_n\to0$.`,
    r`**Aproximación por la derecha.** Análogamente, para cada $n$ aplica el preliminar a $\big(0,\min(1/n,1)\big)$: existe $y_n$ en ese intervalo con $y_n\notin Z$, luego $f(y_n)=\chi_{[0,1]}(y_n)=1$, porque $0<y_n\le1$. Y $y_n\to0$.`,
    r`**Contradicción.** Por continuidad de $f$ en $0$,
$$f(0)=\lim_{n\to\infty}f(x_n)=0\qquad\text{y}\qquad f(0)=\lim_{n\to\infty}f(y_n)=1 ,$$
de donde $0=1$: absurdo. Por tanto no existe ninguna función continua igual a $\chi_{[0,1]}$ en casi todo punto. $\blacksquare$`,
    r`*Observación.* El mismo argumento prueba algo más general: si $f$ es continua y $g$ tiene un **salto esencial** en un punto $x_0$ —es decir, los conjuntos $\lbrace g\le a\rbrace$ y $\lbrace g\ge b\rbrace$ con $a<b$ tienen medida positiva en todo entorno de $x_0$— entonces $f\ne g$ en un conjunto de medida positiva.

El Ejercicio 36 lleva esto al extremo: construye una $f$ tal que **toda** $g$ equivalente a ella es discontinua en **todos** los puntos, no solo en uno.`
  ]
},
{
  n: 23, dif: 3, temas: ['medibilidad', 's4'],
  titulo: 'Separadamente continua ⟹ medible',
  enunciado: r`Sea $f(x,y)$ una función en $\mathbb{R}^2$ **separadamente continua**: para cada variable fija, $f$ es continua en la otra. Prueba que $f$ es medible en $\mathbb{R}^2$.`,
  pista: r`Aproxima $f$ en la variable $x$ por funciones lineales a trozos $f_n$ de manera que $f_n\to f$ puntualmente.`,
  esqueleto: [
    r`**Paso 1: las rebanadas son medibles.** Para $x_0$ fijo, la función $y\mapsto f(x_0,y)$ es continua por hipótesis, luego medible en $\mathbb{R}$. Escribamos $g_k(y)=f(k/n,\,y)$ para los nodos de la rejilla; cada $g_k$ es medible.`,
    r`**Paso 2: la aproximación.** Para $n\ge1$ define $f_n$ interpolando linealmente en la variable $x$ entre los nodos $k/n$: si $x\in[k/n,(k+1)/n]$ y $t=nx-k\in[0,1]$,
$$f_n(x,y)=(1-t)\,g_k(y)+t\,g_{k+1}(y)=\varphi_k(x)\,g_k(y)+\psi_k(x)\,g_{k+1}(y),$$
con $\varphi_k,\psi_k$ continuas en $x$ (las funciones sombrero de la interpolación lineal).`,
    r`**Paso 3: $f_n$ es medible en $\mathbb{R}^{2}$.** Hay que justificar que $(x,y)\mapsto g_k(y)$ es medible en el plano, y aquí conviene ser cuidadoso, porque "medible $\circ$ continua" **no** es medible en general (Ejercicio 35). Lo que se usa es distinto: para $a\in\mathbb{R}$,
$$\lbrace (x,y): g_k(y)>a\rbrace=\mathbb{R}\times A,\qquad A=g_k^{-1}\big((a,\infty)\big)\subset\mathbb{R}\ \text{medible} .$$
Y si $A\subset\mathbb{R}$ es medible, $\mathbb{R}\times A$ es medible en $\mathbb{R}^{2}$: escribiendo $A=B\cup Z$ con $B$ boreliano y $m(Z)=0$ ([[cor-3.5|Corolario 3.5]]), $\mathbb{R}\times B$ es boreliano y $\mathbb{R}\times Z$ es nulo en $\mathbb{R}^{2}$ (recúbrase $Z$ por intervalos de longitud total $<\varepsilon$ y multiplíquese por $[-N,N]$, haciendo luego $N\to\infty$ por $\sigma$-finitud).`,
    r`Por otra parte $(x,y)\mapsto\varphi_k(x)$ es continua, luego medible. Producto y suma de medibles son medibles, así que $f_n$ es medible en cada franja $S_k=[k/n,(k+1)/n]\times\mathbb{R}$; y como
$$f_n=\sum_{k\in\mathbb{Z}}f_n\,\chi_{S_k}$$
es una suma numerable sobre franjas medibles casi disjuntas, $f_n$ es medible en $\mathbb{R}^{2}$.`,
    r`**Paso 4: convergencia puntual.** Fija $(x,y)$. Los nodos $k/n$ y $(k+1)/n$ que encierran a $x$ distan de $x$ menos de $1/n$. Por la continuidad de $f$ **en la variable $x$** con $y$ fijo,
$$g_k(y)=f(k/n,y)\to f(x,y),\qquad g_{k+1}(y)=f((k+1)/n,y)\to f(x,y).$$
Como $f_n(x,y)$ es una combinación **convexa** de esos dos valores, queda atrapada entre ellos y por tanto $f_n(x,y)\to f(x,y)$.`,
    r`**Conclusión.** $f$ es límite puntual de la sucesión de funciones medibles $\lbrace f_n\rbrace$, luego es medible por la Propiedad 5 de §4. $\blacksquare$

*Observación.* Separadamente continua **no** implica continua: el ejemplo clásico es $f(x,y)=xy/(x^{2}+y^{2})$ con $f(0,0)=0$, continua en cada variable por separado y discontinua en el origen. El ejercicio dice que, aun así, la medibilidad se salva.`
  ]
},
{
  n: 24, dif: 4, temas: ['recubrimientos', 's2'],
  titulo: 'Enumerar los racionales dejando huecos',
  enunciado: r`¿Existe una enumeración $\{r_n\}_{n=1}^\infty$ de los racionales tal que el complemento de
  $$\bigcup_{n=1}^{\infty}\left(r_n - \frac{1}{n},\; r_n + \frac{1}{n}\right)$$
  en $\mathbb{R}$ sea **no vacío**?`,
  pista: r`Fija de antemano un irracional $x$ y exige que ningún intervalo lo cubra. Traduce esa exigencia a una condición sobre el **índice** que recibe cada racional, y construye la enumeración de forma voraz.`,
  esqueleto: [
    r`**La respuesta es sí**, pero hay que resistirse al argumento de medida. Uno querría decir que la unión mide a lo sumo $\sum_n\frac2n$ y por tanto no cubre $\mathbb{R}$; pero $\sum_n\frac2n$ es la **serie armónica**, que diverge, y la cota resulta ser $\infty$: no dice nada. De hecho, con una enumeración cualquiera la unión sí puede ser todo $\mathbb{R}$. El argumento correcto es combinatorio.`,
    r`**Reformulación.** Fija de antemano un irracional $x$ (cualquiera). Que $x$ no quede cubierto significa
$$|x-r_n|\ \ge\ \frac1n\qquad\text{para todo }n\ge1 .$$
Puesto en términos del racional que ocupa cada posición: si al racional $q$ le corresponde el índice $n$, hace falta
$$n\ \ge\ \frac{1}{|x-q|} .$$
Como $x$ es irracional, $|x-q|>0$ para todo $q\in\mathbb{Q}$, así que cada restricción es satisfacible: los racionales **cercanos** a $x$ necesitan índices grandes, y los lejanos pueden ir en cualquier posición.`,
    r`**Construcción voraz.** Fija una enumeración auxiliar $\mathbb{Q}=\lbrace q_1,q_2,q_3,\ldots\rbrace$ y define $\lbrace r_n\rbrace$ por recursión:

> en el paso $n$, sea $r_n=q_j$ donde $j$ es el **menor** índice tal que $q_j$ no ha sido usado todavía y $|x-q_j|\ge1/n$.

Tal $j$ existe siempre: los racionales con $|x-q|\ge1/n$ son infinitos (por ejemplo todos los enteros suficientemente grandes) y en el paso $n$ solo se han usado $n-1$.`,
    r`**Es una enumeración de $\mathbb{Q}$.** *Inyectiva:* por construcción nunca se repite un racional ya usado.

*Sobreyectiva:* fija $q_j$ y sea $N=\lceil 1/|x-q_j|\rceil$. Para todo $n\ge N$ el racional $q_j$ es elegible. Si en el paso $n\ge N$ no se elige $q_j$, es porque se eligió algún $q_i$ con $i<j$ aún sin usar; pero hay a lo sumo $j-1$ índices menores que $j$. Luego, tras a lo sumo $j-1$ pasos a partir de $N$, todos ellos están agotados y $q_j$ es forzosamente elegido. Así todo racional aparece.`,
    r`**Conclusión.** La sucesión $\lbrace r_n\rbrace$ es una enumeración de $\mathbb{Q}$ que satisface $|x-r_n|\ge1/n$ para todo $n$, es decir
$$x\ \notin\ \bigcup_{n\ge1}\Big(r_n-\frac1n,\ r_n+\frac1n\Big).$$
El complemento es, por tanto, no vacío: contiene el irracional $x$ prefijado. $\blacksquare$`,
    r`*Observación 1.* El mismo argumento funciona con cualquier sucesión de radios $\rho_n>0$ que tienda a $0$, sumable o no: lo único que se usa es que $\rho_n\to0$ y que $x$ dista una cantidad positiva de cada racional.

*Observación 2.* Se puede decir bastante más: con una construcción de este tipo se consigue que el complemento tenga incluso **medida infinita**. Lo que no se puede es que el complemento sea no vacío para **toda** enumeración: basta enumerar poniendo primero los racionales de $[-1,1]$ con índices bajos para cubrir toda la recta.`
  ]
},
{
  n: 25, dif: 2, temas: ['medibilidad', 's3'],
  titulo: 'Definición equivalente con cerrados',
  enunciado: r`Una definición alternativa de medibilidad: $E$ es medible si para todo $\varepsilon>0$ existe un conjunto **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Prueba que es equivalente a la del texto.`,
  pista: r`Una dirección es el [[thm-3.4|Teorema 3.4(ii)]]. Para la otra, aplica la nueva definición a $E^c$.`,
  esqueleto: [
    r`**($\Rightarrow$) La definición del texto implica la nueva.** Es exactamente el [[thm-3.4|Teorema 3.4(ii)]]: si $E$ es medible, para todo $\varepsilon>0$ existe un cerrado $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$.`,
    r`**La nueva definición es estable por uniones numerables.** Si cada $E_j$ la cumple y $E=\bigcup_jE_j$, toma cerrados $F_j\subset E_j$ con $m_*(E_j\smallsetminus F_j)<\varepsilon2^{-j-1}$. El conjunto $\bigcup_jF_j$ no tiene por qué ser cerrado, pero
$$m_*\Big(E\smallsetminus\bigcup_jF_j\Big)\le\sum_j m_*(E_j\smallsetminus F_j)<\varepsilon/2 ,$$
y truncando a un $N$ suficientemente grande, $F=\bigcup_{j\le N}F_j$ **sí** es cerrado (unión finita) y cumple $m_*(E\smallsetminus F)<\varepsilon$, sin más que usar la continuidad de la medida exterior sobre la sucesión creciente de las uniones parciales.`,
    r`**La nueva definición pasa al complemento.** Este es el paso delicado, y hay que hacerlo primero para conjuntos **acotados**.

Sea $E$ acotado y $Q$ un cubo cerrado con $E\subset Q$. Aplicando la nueva definición a $E$ se obtiene un cerrado $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Entonces $Q\smallsetminus F$ es un conjunto relativamente abierto en $Q$ que contiene a $Q\smallsetminus E$, y
$$(Q\smallsetminus F)\smallsetminus(Q\smallsetminus E)=E\smallsetminus F$$
tiene medida exterior $<\varepsilon$. Tomando ahora un cerrado dentro de $Q\smallsetminus F$ que lo aproxime por dentro (lo cual es posible porque $Q\smallsetminus F$ es abierto en $Q$, y en un abierto se puede meter un cerrado que deje fuera medida arbitrariamente pequeña, agotándolo con los compactos $\lbrace x\in Q: d(x,F)\ge1/n\rbrace$), se obtiene la nueva definición para $Q\smallsetminus E$.

Para $E$ arbitrario, escribe $E^{c}=\bigcup_k(E^{c}\cap A_k)$ con $A_k$ los anillos $k-1\le|x|<k$: cada trozo es acotado y se aplica lo anterior; luego se junta con el paso previo.`,
    r`**($\Leftarrow$) La nueva definición implica la del texto.** Supón que $E$ cumple la nueva definición. Por el paso anterior, $E^{c}$ también la cumple: para cada $n$ hay un cerrado $F_n\subset E^{c}$ con
$$m_*(E^{c}\smallsetminus F_n)<\tfrac1n .$$
Define $\mathcal{O}_n=F_n^{c}$, que es **abierto**, y como $F_n\subset E^{c}$, tomando complementos $E\subset\mathcal{O}_n$.`,
    r`Además,
$$\mathcal{O}_n\smallsetminus E=\mathcal{O}_n\cap E^{c}=F_n^{c}\cap E^{c}=E^{c}\smallsetminus F_n ,$$
luego $m_*(\mathcal{O}_n\smallsetminus E)<1/n$. Dado $\varepsilon>0$ basta tomar $n>1/\varepsilon$ para tener un abierto $\mathcal{O}_n\supset E$ con $m_*(\mathcal{O}_n\smallsetminus E)<\varepsilon$: la definición del texto. $\blacksquare$`,
    r`*Observación.* La asimetría entre las dos definiciones (aproximar por fuera con abiertos, o por dentro con cerrados) es solo aparente, pero la equivalencia **no** es trivial: el paso al complemento es donde se esconde todo el trabajo, y por eso el Teorema 3.4 se demuestra en el texto en ese orden y no al revés.`
  ]
},
{
  n: 26, dif: 2, temas: ['medibilidad', 's3'],
  titulo: 'Sándwich entre dos medibles de igual medida',
  enunciado: r`Supón $A\subset E\subset B$, donde $A$ y $B$ son medibles de medida finita. Prueba que si $m(A) = m(B)$, entonces $E$ es medible.`,
  pista: r`$E\smallsetminus A \subset B\smallsetminus A$, y $m(B\smallsetminus A)=0$.`,
  esqueleto: [
    r`**Paso 1: el hueco entre $A$ y $B$ es nulo.** $A\subset B$ son medibles y $B\smallsetminus A$ es medible. Como $B=A\sqcup(B\smallsetminus A)$ es unión disjunta,
$$m(B)=m(A)+m(B\smallsetminus A).$$
Al ser $m(B)<\infty$, también $m(A)<\infty$ y se puede **despejar**:
$$m(B\smallsetminus A)=m(B)-m(A)=0 ,$$
usando la hipótesis $m(A)=m(B)$. (La finitud es esencial: sin ella la resta no tiene sentido.)`,
    r`**Paso 2: $E\smallsetminus A$ es nulo.** De $A\subset E\subset B$ se sigue $E\smallsetminus A\subset B\smallsetminus A$, luego por monotonía de la medida exterior
$$m_*(E\smallsetminus A)\le m_*(B\smallsetminus A)=0 .$$`,
    r`**Paso 3: completitud.** Todo conjunto de medida exterior nula es medible (Propiedad 2 de §3). En efecto, si $m_*(Z)=0$ y $\varepsilon>0$, hay un recubrimiento por cubos de coste $<\varepsilon$; engordándolos ligeramente se obtiene un abierto $\mathcal{O}\supset Z$ con $m_*(\mathcal{O})<\varepsilon$, y entonces $m_*(\mathcal{O}\smallsetminus Z)\le m_*(\mathcal{O})<\varepsilon$.

Aplicado a $Z=E\smallsetminus A$: es medible, de medida $0$.`,
    r`**Conclusión.** $E=A\cup(E\smallsetminus A)$ es unión de dos conjuntos medibles, luego medible; y
$$m(E)=m(A)+0=m(A)=m(B). \qquad\blacksquare$$`,
    r`*Observación.* Este es el "principio del sándwich": si un conjunto queda atrapado entre dos medibles que miden lo mismo, es medible. Es la forma más cómoda de la completitud y se usa constantemente, por ejemplo en el [[cor-3.5|Corolario 3.5]] para caracterizar los medibles como $F_\sigma$ más nulo.

Nótese que la hipótesis de medida finita no se puede quitar sin más: con $A=[0,\infty)$, $B=\mathbb{R}$ se tiene $m(A)=m(B)=\infty$ y cualquier $E$ intermedio, incluido uno no medible, cumpliría las hipótesis restantes.`
  ]
},
{
  n: 27, dif: 3, temas: ['valor-intermedio', 's3'],
  titulo: 'Valor intermedio para la medida',
  enunciado: r`Sean $E_1 \subset E_2$ compactos en $\mathbb{R}^d$, con $a = m(E_1)$ y $b = m(E_2)$. Prueba que para todo $c$ con $a<c<b$ existe un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E) = c$.`,
  pista: r`Si $d=1$ y $E$ es un medible de $[0,1]$, considera la función $t\mapsto m(E\cap[0,t])$.`,
  esqueleto: [
    r`**La función candidata.** Para $t\ge0$ define
$$g(t)=m\Big(E_1\cup\big(E_2\cap\overline{B_t(0)}\big)\Big).$$
El conjunto es medible y está contenido en el compacto $E_2$, luego $g(t)\le m(E_2)=b<\infty$. Además $g$ es creciente, porque $\overline{B_t}\subset\overline{B_{t'}}$ para $t\le t'$.`,
    r`**Las esferas son nulas.** $m(\overline{B_t})=m(B_t)=v_dt^{d}$: la bola cerrada es la intersección decreciente de las bolas abiertas $B_{t+1/n}$, de medidas $v_d(t+1/n)^{d}\to v_dt^{d}$ (Ejercicio 6 y Corolario 3.3(ii)). Restando, $m(\partial B_t)=0$.`,
    r`**Continuidad de $g$.** Para $0\le t<t'$, los dos conjuntos difieren solo en la corona:
$$0\le g(t')-g(t)\ \le\ m\big(E_2\cap(\overline{B_{t'}}\smallsetminus\overline{B_t})\big)\ \le\ m(\overline{B_{t'}})-m(\overline{B_t})=v_d\big(t'^{\,d}-t^{d}\big).$$
El lado derecho tiende a $0$ cuando $t'\to t$, luego $g$ es continua (localmente Lipschitz, de hecho).`,
    r`**Valores extremos.** $g(0)=m\big(E_1\cup(E_2\cap\lbrace0\rbrace)\big)=m(E_1)=a$, porque añadir a lo sumo un punto no cambia la medida.

$E_2$ es compacto, luego acotado: existe $T$ con $E_2\subset\overline{B_T(0)}$, y para $t\ge T$,
$$g(t)=m(E_1\cup E_2)=m(E_2)=b ,$$
usando $E_1\subset E_2$.`,
    r`**Teorema del valor intermedio.** $g$ es continua en $[0,T]$ con $g(0)=a<c<b=g(T)$, luego existe $t_0\in(0,T)$ con $g(t_0)=c$. Define
$$E=E_1\cup\big(E_2\cap\overline{B_{t_0}(0)}\big).$$`,
    r`**Verificación.** $m(E)=g(t_0)=c$. Además $E_1\subset E$ por construcción, y $E\subset E_2$ porque $E_1\subset E_2$. Finalmente $E$ es **compacto**: $E_1$ lo es, y $E_2\cap\overline{B_{t_0}}$ es la intersección de un compacto con un cerrado, luego compacta; la unión de dos compactos es compacta. $\blacksquare$`,
    r`*Observación.* El resultado dice que la medida, restringida a los compactos intermedios, no da saltos: toma **todos** los valores entre $m(E_1)$ y $m(E_2)$. La demostración es un ejemplo típico de cómo se convierte una pregunta de teoría de la medida en una de continuidad de una función real, y de por qué es tan útil saber que las esferas son nulas.`
  ]
},
{
  n: 28, dif: 3, temas: ['densidad', 's3'],
  titulo: 'Casi todo un intervalo',
  enunciado: r`Sea $E\subset\mathbb{R}$ con $m_*(E)>0$. Prueba que para todo $0<\alpha<1$ existe un intervalo abierto $I$ tal que
  $$m_*(E\cap I) \ge \alpha\, m_*(I).$$`,
  pista: r`Elige un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge \alpha\, m_*(\mathcal{O})$. Escribe $\mathcal{O}$ como unión numerable de intervalos abiertos disjuntos y muestra que uno de ellos cumple lo pedido.`,
  esqueleto: [
    r`**Reducción al caso de medida finita.** Si $m_*(E)=\infty$, sustituye $E$ por $E\cap[-N,N]$ con $N$ tal que $m_*(E\cap[-N,N])>0$ (existe, porque $E=\bigcup_N E\cap[-N,N]$ y una unión numerable de nulos sería nula). Así podemos suponer $0<m_*(E)<\infty$.`,
    r`**Paso 1: un abierto casi óptimo.** Fija $0<\alpha<1$. Por la [[obs-3|Observación 3]] existe un abierto $\mathcal{O}\supset E$ con $m(\mathcal{O})\le m_*(E)+\varepsilon$ para cualquier $\varepsilon>0$. Eligiendo
$$\varepsilon=m_*(E)\Big(\frac1\alpha-1\Big)>0$$
queda $m(\mathcal{O})\le m_*(E)/\alpha$, es decir
$$m_*(E)\ \ge\ \alpha\,m(\mathcal{O}).$$`,
    r`**Paso 2: descomponer el abierto.** Por el [[thm-1.3|Teorema 1.3]], $\mathcal{O}=\bigsqcup_{j}I_j$ es unión numerable **disjunta** de intervalos abiertos, y por aditividad numerable
$$m(\mathcal{O})=\sum_j|I_j| .$$`,
    r`**Paso 3: repartir $E$.** Como $E\subset\mathcal{O}$, se tiene $E=\bigcup_j(E\cap I_j)$ y por **subaditividad numerable** de la medida exterior
$$m_*(E)\ \le\ \sum_j m_*(E\cap I_j).$$
(No hay igualdad garantizada: $E$ puede no ser medible y $m_*$ solo es subaditiva. Pero la desigualdad va en el sentido bueno.)`,
    r`**Paso 4: el argumento de promedios.** Supón, por reducción al absurdo, que $m_*(E\cap I_j)<\alpha|I_j|$ para **todo** $j$. Sumando y encadenando con los pasos 3, 2 y 1:
$$m_*(E)\ \le\ \sum_j m_*(E\cap I_j)\ <\ \alpha\sum_j|I_j|\ =\ \alpha\,m(\mathcal{O})\ \le\ m_*(E),$$
lo cual es absurdo. (La desigualdad estricta al sumar es legítima porque $m(\mathcal{O})\ge m_*(E)>0$, así que algún $|I_j|>0$ y la suma no es la trivial $0<0$.)

Luego existe $j$ con $m_*(E\cap I_j)\ge\alpha|I_j|=\alpha\,m_*(I_j)$, y $I=I_j$ es el intervalo buscado. $\blacksquare$`,
    r`*Observación.* Es una versión barata y elemental del **teorema de densidad de Lebesgue**, que afirma que casi todo punto de un medible $E$ tiene densidad $1$, es decir, $m(E\cap I)/|I|\to1$ al encoger $I$ alrededor del punto. Aquí no hace falta tanto: basta un intervalo con densidad $\ge\alpha$, y se obtiene sin herramientas de recubrimiento. Es la pieza clave de los Ejercicios 29 y 30.`
  ]
},
{
  n: 29, dif: 4, temas: ['diferencia', 'steinhaus', 's3'],
  titulo: 'El conjunto diferencia contiene un intervalo (Steinhaus)',
  enunciado: r`Sea $E\subset\mathbb{R}$ medible con $m(E)>0$. Prueba que el **conjunto diferencia**
  $$\{z\in\mathbb{R} : z = x-y \text{ para algunos } x,y\in E\}$$
  contiene un intervalo abierto centrado en el origen.`,
  pista: r`Por el Ejercicio 28 hay un intervalo $I$ con $m(E\cap I)\ge (9/10)m(I)$. Llama $E_0 = E\cap I$. Si el conjunto diferencia de $E_0$ no contuviera un intervalo alrededor de $0$, entonces para $a$ arbitrariamente pequeño los conjuntos $E_0$ y $E_0+a$ serían disjuntos. Pero $(E_0\cup(E_0+a))\subset(I\cup(I+a))$ da una contradicción: el miembro izquierdo mide $2m(E_0)$ y el derecho apenas algo más que $m(I)$.`,
  esqueleto: [
    r`**Concentrar el conjunto.** Por el Ejercicio 28 con $\alpha=9/10$, existe un intervalo abierto acotado $I$ tal que, poniendo $E_0=E\cap I$,
$$m(E_0)\ \ge\ \tfrac{9}{10}\,|I| .$$
$E_0$ es medible con $0<m(E_0)\le|I|<\infty$, y su conjunto diferencia está contenido en el de $E$, así que basta probar el enunciado para $E_0$.`,
    r`**Reformular la tesis.** Sea $D=\lbrace x-y : x,y\in E_0\rbrace$. Para $a\in\mathbb{R}$,
$$a\in D\iff \exists\,x,y\in E_0:\ x-y=a\iff E_0\cap(E_0+a)\ne\emptyset .$$
Así que hay que probar que $E_0\cap(E_0+a)\ne\emptyset$ para todo $a$ suficientemente pequeño.`,
    r`**Suposición por reducción al absurdo.** Fijemos $\delta=\tfrac{8}{10}|I|$ y supongamos que existe $a$ con $|a|<\delta$ tal que
$$E_0\cap(E_0+a)=\emptyset .$$`,
    r`**Cota inferior.** Los conjuntos $E_0$ y $E_0+a$ son medibles y disjuntos, luego por aditividad e invariancia por traslación
$$m\big(E_0\cup(E_0+a)\big)=m(E_0)+m(E_0+a)=2\,m(E_0)\ \ge\ \tfrac{18}{10}\,|I| .$$`,
    r`**Cota superior.** $E_0\subset I$ y $E_0+a\subset I+a$. Como $I$ e $I+a$ son intervalos de la misma longitud $|I|$ cuyos centros distan $|a|<\delta<|I|$, se solapan y su unión es un intervalo de longitud $|I|+|a|$. Por monotonía,
$$m\big(E_0\cup(E_0+a)\big)\ \le\ |I|+|a|\ <\ |I|+\delta=|I|+\tfrac{8}{10}|I|=\tfrac{18}{10}|I| .$$`,
    r`**Contradicción y conclusión.** Las dos cotas dan $\tfrac{18}{10}|I|\le m(E_0\cup(E_0+a))<\tfrac{18}{10}|I|$, imposible.

Luego $E_0\cap(E_0+a)\ne\emptyset$ para todo $|a|<\delta$, es decir
$$(-\delta,\delta)\subset D,\qquad \delta=\tfrac{8}{10}\,|I| . \qquad\blacksquare$$`,
    r`*Observación.* El teorema de Steinhaus es sorprendente: de una hipótesis puramente de medida ($m(E)>0$) se deduce una conclusión **topológica y algebraica** (el conjunto diferencia contiene un entorno del origen). Es la herramienta que hace fulminante la demostración de no medibilidad del Ejercicio 31, y el prototipo de una familia de resultados que culminan en el teorema de Weil para grupos topológicos.`
  ]
},
{
  n: 30, dif: 3, temas: ['suma-conjuntos', 's3', 's5'],
  titulo: '$E+F$ contiene un intervalo',
  enunciado: r`Si $E$ y $F$ son medibles con $m(E)>0$ y $m(F)>0$, prueba que
  $$E+F = \{x+y : x\in E,\ y\in F\}$$
  contiene un intervalo.`,
  pista: r`Es la versión general del Ejercicio 29: aplica el mismo argumento de densidad a $E$ y a $-F$.`,
  esqueleto: [
    r`**Reformulación.** Sea $-F=\lbrace-y:y\in F\rbrace$; la reflexión preserva medida y medibilidad, luego $m(-F)=m(F)>0$. Nótese que
$$z\in E+F\iff \exists\,e\in E,\ b\in -F:\ z=e-b\iff E\cap(z+(-F))\ne\emptyset .$$
Así que hay que probar que $E$ y una traslación de $-F$ se cortan, para todo $z$ en algún intervalo.`,
    r`**Lema de recorte (palomar).** *Sea $m(A\cap I)\ge\alpha|I|$ y $0<h\le|I|$, y sea $k=\lfloor|I|/h\rfloor$. Entonces existe un subintervalo $I'\subset I$ de longitud **exactamente** $h$ con $m(A\cap I')\ge(\alpha-\tfrac1k)h$.* En particular, tomando $h$ pequeño (luego $k$ grande) la pérdida de densidad es tan chica como se quiera.

En efecto, parte $I$ en $k=\lfloor|I|/h\rfloor$ intervalos consecutivos de longitud $h$ más un resto $R$ con $|R|<h$. Entonces
$$\sum_{i=1}^{k}m(A\cap I_i)\ \ge\ m(A\cap I)-|R|\ \ge\ \alpha|I|-h\ \ge\ \alpha kh-h=(\alpha k-1)h ,$$
luego algún $i$ cumple $m(A\cap I_i)\ge(\alpha-\tfrac1k)h$. Tomando $h$ pequeño, $k$ es grande y $1/k<\varepsilon$.`,
    r`**Fijar la escala común.** Aplica el Ejercicio 28 con $\alpha=7/8$ a $E$ y a $-F$, obteniendo intervalos $I$ y $J$ con densidad $\ge7/8$. Elige $h>0$ menor que $\min(|I|,|J|)$ y suficientemente pequeño para que el lema de recorte dé, con $\varepsilon=1/8$, subintervalos
$$I'\subset I,\qquad J'\subset J,\qquad |I'|=|J'|=h,$$
tales que, poniendo $A=E\cap I'$ y $B=(-F)\cap J'$,
$$m(A)\ \ge\ \tfrac34 h,\qquad m(B)\ \ge\ \tfrac34 h .$$`,
    r`**El corte forzoso.** Sean $c_{I'}$ y $c_{J'}$ los centros de $I'$ y $J'$, y sea $z$ cualquier número con
$$\big|z-(c_{I'}-c_{J'})\big|\ <\ \frac{h}{2}=:\delta .$$
El conjunto $z+B$ está contenido en el intervalo $z+J'$, de longitud $h$ y centro $z+c_{J'}$, que dista de $c_{I'}$ menos de $\delta$. Por tanto $I'\cup(z+J')$ está contenido en un intervalo de longitud $<h+\delta$.

Si fuera $A\cap(z+B)=\emptyset$, la aditividad y la invariancia por traslación darían
$$\tfrac34h+\tfrac34h\ \le\ m(A)+m(z+B)=m\big(A\cup(z+B)\big)\ \le\ h+\delta=\tfrac32h ,$$
es decir $\tfrac32h\le\tfrac32h$ sin margen; y como la contención en el intervalo de longitud $h+\delta$ es **estricta** en cuanto $z$ no esté en el extremo, la desigualdad es incompatible. Con $\delta<h/2$ estricto se obtiene $\tfrac32h\le h+\delta<\tfrac32h$: contradicción.`,
    r`**Conclusión.** Para todo $z$ con $|z-(c_{I'}-c_{J'})|<\delta$ existe $e\in A\cap(z+B)$, es decir $e\in E$ y $e=z+b$ con $b\in-F$. Entonces $-b\in F$ y
$$z=e-b=e+(-b)\ \in\ E+F .$$
Por tanto $E+F$ contiene el intervalo abierto de centro $c_{I'}-c_{J'}$ y radio $\delta=h/2$. $\blacksquare$`,
    r`*Observación.* El Ejercicio 29 es el caso particular $F=-E$: entonces $E+F$ es el conjunto diferencia y el intervalo sale centrado en el origen. Aquí, con dos conjuntos distintos, el intervalo aparece centrado donde lo dicten las posiciones de las dos "concentraciones", que es lo natural.

Compárese con el Ejercicio 20: allí $m(A)=m(B)=0$ y aun así $A+B$ contenía un intervalo. Medida positiva es suficiente, pero no necesaria.`
  ]
},
{
  n: 31, dif: 3, temas: ['no-medible', 's3'],
  titulo: 'No medibilidad vía el conjunto diferencia',
  enunciado: r`Escribe $x\sim y$ cuando $x-y\in\mathbb{Q}$, y sea $\mathcal{N}^*$ un conjunto con **un elemento de cada clase de equivalencia** de $\sim$ en todo $\mathbb{R}$. Prueba que $\mathcal{N}^*$ es no medible usando el resultado del Ejercicio 29.`,
  pista: r`Si $\mathcal{N}^*$ fuera medible, también lo serían sus trasladados $\mathcal{N}^*_n = \mathcal{N}^*+r_n$ con $\{r_n\}$ una enumeración de $\mathbb{Q}$. ¿Por qué eso implica $m(\mathcal{N}^*)>0$? ¿Puede el conjunto diferencia de $\mathcal{N}^*$ contener un intervalo alrededor del origen?`,
  esqueleto: [
    r`**Los trasladados racionales parten $\mathbb{R}$.** Sea $\mathcal{N}^*$ un conjunto con un representante de cada clase de $\sim$ (su existencia usa el axioma de elección) y sea $\lbrace r_n\rbrace$ una enumeración de $\mathbb{Q}$.

*Cubren:* dado $x\in\mathbb{R}$, sea $v\in\mathcal{N}^*$ el representante de su clase; entonces $x-v\in\mathbb{Q}$, digamos $x-v=r_n$, luego $x\in\mathcal{N}^*+r_n$.

*Disjuntos:* si $x\in(\mathcal{N}^*+r_n)\cap(\mathcal{N}^*+r_m)$, entonces $x-r_n,\,x-r_m\in\mathcal{N}^*$ y su diferencia $r_m-r_n$ es racional, luego son equivalentes; al haber un solo representante por clase, $x-r_n=x-r_m$ y $r_n=r_m$.`,
    r`**Suposición.** Supongamos que $\mathcal{N}^*$ es medible. Entonces cada trasladado $\mathcal{N}^*+r_n$ es medible con la misma medida (invariancia por traslación).`,
    r`**No puede ser nulo.** Por el primer paso y la aditividad numerable,
$$\infty=m(\mathbb{R})=m\Big(\bigsqcup_{n\ge1}(\mathcal{N}^*+r_n)\Big)=\sum_{n\ge1}m(\mathcal{N}^*).$$
Si $m(\mathcal{N}^*)=0$ la suma sería $0\ne\infty$. Luego $m(\mathcal{N}^*)>0$.`,
    r`**Steinhaus.** Al ser $\mathcal{N}^*$ medible con medida positiva, el Ejercicio 29 dice que su conjunto diferencia
$$D=\lbrace x-y : x,y\in\mathcal{N}^*\rbrace$$
contiene un intervalo abierto $(-\delta,\delta)$ con $\delta>0$. Todo intervalo abierto no degenerado contiene racionales distintos de $0$; sea $q\in\mathbb{Q}\cap(-\delta,\delta)$ con $q\ne0$. Entonces $q\in D$.`,
    r`**Contradicción.** $q\in D$ significa $q=x-y$ con $x,y\in\mathcal{N}^*$. Como $q\ne0$, se tiene $x\ne y$; y como $q\in\mathbb{Q}$, se tiene $x\sim y$, o sea, $x$ e $y$ son de la misma clase. Pero $\mathcal{N}^*$ contiene exactamente un representante por clase, luego $x=y$. Absurdo.

Por tanto $\mathcal{N}^*$ **no es medible**. $\blacksquare$`,
    r`*Observación.* Hay dos rutas clásicas a la no medibilidad de un conjunto de Vitali: la del texto, que encaja infinitos trasladados disjuntos de igual medida dentro de un conjunto acotado y llega a $\sum_{k}c\le M$ con $c>0$; y esta, vía Steinhaus. La segunda es más corta pero se apoya en el Ejercicio 29, que a su vez usa el Ejercicio 28; la primera es autocontenida. Nótese que esta versión funciona con representantes de **todo $\mathbb{R}$**, no solo de $[0,1]$, precisamente porque no necesita acotación.`
  ]
},
{
  n: 32, dif: 3, temas: ['no-medible', 's3'],
  titulo: 'Todo conjunto gordo contiene uno no medible',
  enunciado: r`Sea $\mathcal{N}$ el conjunto no medible de $I=[0,1]$ construido al final de §3.
  **(a)** Prueba que si $E\subset\mathcal{N}$ es medible, entonces $m(E)=0$.
  **(b)** Si $G\subset\mathbb{R}$ tiene $m_*(G)>0$, prueba que **algún subconjunto de $G$ es no medible**.`,
  pista: r`Para (a), usa los trasladados de $E$ por los racionales.`,
  esqueleto: [
    r`**(a) Preparativos.** Sea $\mathcal{N}\subset I=[0,1]$ el conjunto de Vitali del texto (un representante por clase de $\mathbb{R}/\mathbb{Q}$ dentro de $[0,1]$) y sea $\lbrace r_k\rbrace$ una enumeración de $\mathbb{Q}\cap[-1,1]$. Sea $E\subset\mathcal{N}$ **medible**.`,
    r`**Los trasladados de $E$ son disjuntos y viven en una caja.** Los $\mathcal{N}+r_k$ son disjuntos dos a dos (mismo argumento que en el Ejercicio 31: un solo representante por clase). Como $E\subset\mathcal{N}$, también $E+r_k\subset\mathcal{N}+r_k$, luego los $E+r_k$ son disjuntos.

Y como $E\subset[0,1]$ y $r_k\in[-1,1]$, se tiene $E+r_k\subset[-1,2]$ para todo $k$.`,
    r`**Conclusión de (a).** Por aditividad numerable, invariancia por traslación y monotonía,
$$\sum_{k\ge1}m(E)=\sum_{k\ge1}m(E+r_k)=m\Big(\bigsqcup_{k}(E+r_k)\Big)\ \le\ m([-1,2])=3 .$$
El lado izquierdo es una serie de **infinitos términos todos iguales** a $m(E)\ge0$: converge (a algo $\le3$) si y solo si $m(E)=0$.

Luego todo subconjunto medible de $\mathcal{N}$ tiene medida $0$. $\blacksquare$ (a)`,
    r`**(b) Trocear un conjunto cualquiera.** Sea $G\subset\mathbb{R}$ con $m_*(G)>0$. Tomando ahora $\lbrace r_k\rbrace$ una enumeración de **todo** $\mathbb{Q}$, los conjuntos $\mathcal{N}_k=\mathcal{N}+r_k$ son disjuntos y cubren $\mathbb{R}$, luego
$$G=\bigsqcup_{k\ge1}\big(G\cap\mathcal{N}_k\big).$$`,
    r`**Conclusión de (b).** Supón que **todos** los $G\cap\mathcal{N}_k$ fueran medibles. Entonces $(G\cap\mathcal{N}_k)-r_k$ sería un subconjunto medible de $\mathcal{N}$, luego de medida $0$ por (a), y por invariancia por traslación $m(G\cap\mathcal{N}_k)=0$ para todo $k$. Por subaditividad numerable,
$$m_*(G)\ \le\ \sum_{k\ge1}m_*(G\cap\mathcal{N}_k)=0 ,$$
contra la hipótesis $m_*(G)>0$.

Luego algún $G\cap\mathcal{N}_k$ es **no medible**, y es un subconjunto de $G$. $\blacksquare$ (b)`,
    r`*Observación.* El apartado (b) es una de las afirmaciones más fuertes del capítulo: **no existe ningún conjunto de medida positiva cuyos subconjuntos sean todos medibles.** Dicho de otro modo, la patología de Vitali no está localizada en un rincón exótico de la recta, sino en todas partes donde haya medida. Se usa en los Ejercicios 21, 33 y 35.`
  ]
},
{
  n: 33, dif: 3, temas: ['no-medible', 'aditividad', 's3'],
  titulo: 'La medida exterior no es aditiva',
  enunciado: r`Sea $\mathcal{N}$ el conjunto no medible del texto. Prueba que $\mathcal{N}^c = I\smallsetminus\mathcal{N}$ satisface $m_*(\mathcal{N}^c) = 1$, y concluye que con $E_1=\mathcal{N}$ y $E_2=\mathcal{N}^c$ se tiene
  $$m_*(E_1)+m_*(E_2) \neq m_*(E_1\cup E_2),$$
  aunque $E_1$ y $E_2$ son **disjuntos**.`,
  pista: r`Para probar $m_*(\mathcal{N}^c)=1$, razona por contradicción y toma un conjunto medible $U$ con $U\subset I$, $\mathcal{N}^c\subset U$ y $m_*(U) < 1-\varepsilon$.`,
  esqueleto: [
    r`**$\mathcal{N}$ no es nulo.** Si $m_*(\mathcal{N})=0$, la completitud de la medida de Lebesgue haría medible a $\mathcal{N}$, contra lo probado en §3. Luego $m_*(\mathcal{N})>0$.`,
    r`**Suposición.** Escribamos $I=[0,1]$ y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$. Supongamos, por reducción al absurdo, que $m_*(\mathcal{N}^{c})<1$.`,
    r`**Envolver el complemento en un medible pequeño.** Por la [[obs-3|Observación 3]] existe un abierto $\mathcal{O}\supset\mathcal{N}^{c}$ con
$$m(\mathcal{O})\le m_*(\mathcal{N}^{c})+\varepsilon<1$$
sin más que tomar $\varepsilon<1-m_*(\mathcal{N}^{c})$. Sea $U=\mathcal{O}\cap I$: es medible, contiene a $\mathcal{N}^{c}$ (que ya estaba en $I$), está contenido en $I$ y $m(U)\le m(\mathcal{O})<1$.`,
    r`**Aparece un trozo gordo dentro de $\mathcal{N}$.** El conjunto $I\smallsetminus U$ es medible y
$$m(I\smallsetminus U)=m(I)-m(U)=1-m(U)>0 .$$
Además, de $\mathcal{N}^{c}\subset U$ se sigue $I\smallsetminus U\subset I\smallsetminus\mathcal{N}^{c}=\mathcal{N}$.

Es decir, $I\smallsetminus U$ es un subconjunto **medible de $\mathcal{N}$ con medida positiva**, lo que contradice el Ejercicio 32(a).`,
    r`**Por tanto $m_*(\mathcal{N}^{c})=1$.** La suposición era falsa, luego $m_*(\mathcal{N}^{c})\ge1$; y como $\mathcal{N}^{c}\subset I$, la monotonía da $m_*(\mathcal{N}^{c})\le1$. Ambas juntas: $m_*(\mathcal{N}^{c})=1$.`,
    r`**La subaditividad es estricta.** Con $E_1=\mathcal{N}$ y $E_2=\mathcal{N}^{c}$, que son **disjuntos** y cuya unión es $I$:
$$m_*(E_1)+m_*(E_2)=m_*(\mathcal{N})+1\ >\ 1\ =\ m_*(I)=m_*(E_1\cup E_2),$$
donde la desigualdad estricta usa $m_*(\mathcal{N})>0$ del primer paso. $\blacksquare$`,
    r`*Observación.* Este ejercicio es el contrapunto exacto del capítulo: la medida exterior está definida para **todos** los conjuntos, pero a cambio solo es subaditiva, y la desigualdad puede ser estricta incluso para conjuntos disjuntos. Restringirse a los medibles es precisamente lo que restaura la aditividad numerable. Nótese además la anomalía: $\mathcal{N}$ y su complemento en $[0,1]$ tienen ambos medida exterior... y la de $\mathcal{N}^{c}$ es $1$, la máxima posible, pese a que le falta $\mathcal{N}$ entero.`
  ]
},
{
  n: 34, dif: 3, temas: ['cantor', 'homeomorfismo', 's1'],
  titulo: 'Un homeomorfismo entre dos conjuntos de Cantor',
  enunciado: r`Sean $\mathcal{C}_1$ y $\mathcal{C}_2$ dos conjuntos de Cantor cualesquiera (construidos como en el Ejercicio 3). Prueba que existe $F:[0,1]\to[0,1]$ con:
  **(i)** $F$ continua y biyectiva; **(ii)** $F$ monótona creciente; **(iii)** $F$ aplica $\mathcal{C}_1$ **sobre** $\mathcal{C}_2$.`,
  pista: r`Copia la construcción de la función de Cantor–Lebesgue estándar.`,
  esqueleto: [
    r`**Estructura común.** Ambos conjuntos se construyen por el mismo árbol binario: en la etapa $k$, $\mathcal{C}_1$ consta de $2^{k}$ intervalos cerrados y $\mathcal{C}_2$ también, ordenados de izquierda a derecha e indexados por las cadenas $\sigma\in\lbrace0,1\rbrace^{k}$ (bit $j$ = ir al hijo izquierdo o derecho en el paso $j$). Escribamos $I_\sigma$ para los de $\mathcal{C}_1$ y $J_\sigma$ para los de $\mathcal{C}_2$. Solo cambian las longitudes: $|I_\sigma|\to0$ y $|J_\sigma|\to0$ uniformemente en $\sigma$ al crecer $k$.`,
    r`**Definición en los huecos.** El complemento de $\mathcal{C}_1$ en $[0,1]$ es la unión numerable disjunta de los huecos borrados, y la indexación empareja el hueco central de $I_\sigma$ con el hueco central de $J_\sigma$. Define $F$ sobre el hueco de $I_\sigma$ como la única aplicación **afín creciente** sobre el hueco de $J_\sigma$ (extremo izquierdo a extremo izquierdo).

Esto define $F$ en $[0,1]\smallsetminus\mathcal{C}_1$, que es denso. No hay conflicto entre etapas: una vez borrado, un hueco no se vuelve a tocar, así que cada punto del complemento recibe una sola definición.`,
    r`**Definición sobre $\mathcal{C}_1$.** Para $x\in\mathcal{C}_1$ sea $\sigma_k(x)$ la cadena de longitud $k$ con $x\in I_{\sigma_k(x)}$. Los intervalos $J_{\sigma_k(x)}$ son cerrados, encajados y con longitudes $\to0$, luego por el principio de encaje su intersección es exactamente un punto; define $F(x)$ como ese punto. Por construcción $F(x)\in\mathcal{C}_2$.`,
    r`**(ii) Monotonía.** La indexación respeta el orden en ambos conjuntos: el hijo $0$ está siempre a la izquierda del hijo $1$, luego $\sigma<\tau$ en orden lexicográfico si y solo si $I_\sigma$ está a la izquierda de $I_\tau$, y lo mismo para los $J$. Como cada trozo afín es creciente y las definiciones en los huecos y en $\mathcal{C}_1$ son compatibles con ese orden, $F$ es **estrictamente creciente** en $[0,1]$: dos puntos distintos se separan en alguna etapa $k$, y sus imágenes caen en intervalos $J$ distintos y ordenados igual.`,
    r`**(iii) Sobre $\mathcal{C}_1\to\mathcal{C}_2$.** Dado $y\in\mathcal{C}_2$, su cadena $\sigma_k(y)$ determina, por el mismo encaje en $\mathcal{C}_1$, un punto $x$ con $F(x)=y$. Luego $F(\mathcal{C}_1)=\mathcal{C}_2$. Y $F$ manda los huecos de $\mathcal{C}_1$ biyectivamente sobre los de $\mathcal{C}_2$.`,
    r`**(i) Continuidad y biyectividad.** $F$ es estrictamente creciente, luego inyectiva. Su imagen contiene $\mathcal{C}_2$ y todos los huecos de $\mathcal{C}_2$, es decir, todo $[0,1]$: es sobreyectiva. Una función **monótona** cuya imagen es un intervalo no puede tener saltos, luego $F$ es continua. Siendo continua y biyectiva de un compacto en un Hausdorff, es un homeomorfismo. $\blacksquare$`,
    r`*Observación.* Todos los conjuntos de Cantor son homeomorfos entre sí —de hecho, homeomorfos a $\lbrace0,1\rbrace^{\mathbb{N}}$—, con independencia de su medida. Por eso un homeomorfismo puede llevar un Cantor de medida $0$ sobre uno de medida positiva: la topología no ve la medida. El Ejercicio 35 explota exactamente esa brecha.`
  ]
},
{
  n: 35, dif: 4, temas: ['no-medible', 'borel', 's4'],
  titulo: 'Composición no medible y un medible que no es boreliano',
  enunciado: r`Da un ejemplo de una función medible $f$ y una función continua $\Phi$ tales que $f\circ\Phi$ **no** sea medible. Usa la construcción para probar que **existe un conjunto medible Lebesgue que no es boreliano**.`,
  pista: r`Sea $\Phi:\mathcal{C}_1\to\mathcal{C}_2$ como en el Ejercicio 34, con $m(\mathcal{C}_1)>0$ y $m(\mathcal{C}_2)=0$. Sea $\mathcal{N}\subset\mathcal{C}_1$ no medible y toma $f = \chi_{\Phi(\mathcal{N})}$.`,
  esqueleto: [
    r`**Las piezas.** Sea $\mathcal{C}_1$ un conjunto tipo Cantor con $m(\mathcal{C}_1)>0$ (Ejercicio 4) y $\mathcal{C}_2=\mathcal{C}$ el Cantor estándar, con $m(\mathcal{C}_2)=0$. Por el Ejercicio 34 existe un homeomorfismo creciente $\Phi:[0,1]\to[0,1]$ con
$$\Phi(\mathcal{C}_1)=\mathcal{C}_2 .$$`,
    r`**Un no medible dentro de $\mathcal{C}_1$.** Como $m(\mathcal{C}_1)>0$, el Ejercicio 32(b) proporciona un conjunto $\mathcal{N}\subset\mathcal{C}_1$ **no medible**.`,
    r`**Su imagen sí es medible.** $\Phi(\mathcal{N})\subset\Phi(\mathcal{C}_1)=\mathcal{C}_2$ y $m(\mathcal{C}_2)=0$, luego por monotonía $m_*(\Phi(\mathcal{N}))=0$ y, por **completitud**, $\Phi(\mathcal{N})$ es medible con medida $0$.

(Obsérvese lo que acaba de ocurrir: un homeomorfismo ha convertido un conjunto no medible en uno medible.)`,
    r`**La composición falla.** Sea $f=\chi_{\Phi(\mathcal{N})}$, medible por ser la característica de un medible. Entonces, usando que $\Phi$ es **inyectiva**,
$$(f\circ\Phi)^{-1}(\lbrace1\rbrace)=\lbrace x:\Phi(x)\in\Phi(\mathcal{N})\rbrace=\Phi^{-1}\big(\Phi(\mathcal{N})\big)=\mathcal{N},$$
que no es medible. Luego $f\circ\Phi$ **no es medible**, pese a que $f$ es medible y $\Phi$ continua. $\blacksquare$ (primera parte)`,
    r`**Un medible que no es boreliano.** Afirmamos que $\Phi(\mathcal{N})$ no es boreliano. Supongamos que lo fuera. La preimagen de un boreliano por una función **continua** es siempre boreliana, luego
$$\Phi^{-1}\big(\Phi(\mathcal{N})\big)=\mathcal{N}$$
sería boreliano y, en particular, medible Lebesgue. Contradicción.

Por tanto $\Phi(\mathcal{N})$ es medible Lebesgue (de medida $0$) y **no** boreliano. $\blacksquare$`,
    r`*Observación 1.* Esto prueba que la inclusión $\mathcal{B}\subsetneq\mathcal{L}$ entre la $\sigma$-álgebra de Borel y la de Lebesgue es **estricta**. La diferencia la crea exactamente la completitud: $\mathcal{L}$ contiene todos los subconjuntos de conjuntos nulos, y $\mathcal{B}$ no.

*Observación 2.* Un recuento de cardinales da otra demostración, no constructiva: $|\mathcal{B}|=2^{\aleph_0}$ mientras que $\mathcal{L}$ contiene todos los subconjuntos de $\mathcal{C}$, que son $2^{2^{\aleph_0}}$. Pero no exhibe ningún ejemplo.

*Observación 3.* La regla que sí funciona es: si $f$ es **boreliana** y $g$ medible Lebesgue, entonces $f\circ g$ es medible. El orden importa.`
  ]
},
{
  n: 36, dif: 4, temas: ['ctp', 'cantor', 's4'],
  titulo: 'Una función discontinua en todo punto, la cambies como la cambies',
  enunciado: r`Este ejercicio da una función medible $f$ en $[0,1]$ tal que **toda** función $g$ equivalente a $f$ (es decir, $g=f$ salvo en un conjunto nulo) es discontinua en **todo** punto.
  **(a)** Construye un medible $E\subset[0,1]$ tal que para todo subintervalo abierto no vacío $I\subset[0,1]$, **ambos** conjuntos $E\cap I$ y $E^c\cap I$ tengan medida positiva.
  **(b)** Prueba que $f = \chi_E$ tiene la propiedad enunciada.`,
  pista: r`Para (a), toma un conjunto tipo Cantor de medida positiva y, dentro de cada intervalo omitido en el primer paso de su construcción, mete otro conjunto tipo Cantor. Repite indefinidamente.`,
  esqueleto: [
    r`**(a) La construcción.** Sea $K_1\subset[0,1]$ un conjunto tipo Cantor de medida positiva e interior vacío (Ejercicio 4). Su complemento en $[0,1]$ es una unión numerable de intervalos abiertos disjuntos. Dentro de **cada** uno de ellos coloca otro conjunto tipo Cantor de medida positiva (reescalando la construcción del Ejercicio 4 al intervalo), y sea $K_2$ la unión de todos ellos. Repite indefinidamente: $K_{n+1}$ vive en los huecos que deja $K_1\cup\cdots\cup K_n$, y cada componente aporta medida positiva. Define
$$E=K_1\cup K_3\cup K_5\cup\cdots=\bigcup_{n \text{ impar}}K_n ,$$
medible por ser unión numerable de cerrados.`,
    r`**(a) Densidad por los dos lados.** Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Como cada $K_n$ tiene interior vacío y los huecos de cada etapa se hacen arbitrariamente pequeños y quedan densos, $I$ contiene por completo algún hueco $H$ de alguna etapa $n$.

Dentro de $H$ la construcción coloca un Cantor gordo de la etapa $n+1$ y, en los huecos de este, otro de la etapa $n+2$. De los índices $n+1$ y $n+2$, uno es impar y el otro par. Por tanto:
$$m(E\cap I)\ \ge\ m(K_{\text{impar}}\cap H)>0,\qquad m(E^{c}\cap I)\ \ge\ m(K_{\text{par}}\cap H)>0 .$$
Esto es (a). $\blacksquare$`,
    r`**(b) Un nulo no se traga un conjunto de medida positiva.** Sea $f=\chi_E$ y sea $g$ cualquier función con $g=f$ salvo en un conjunto $Z$ con $m(Z)=0$. Si $S$ es medible con $m(S)>0$, entonces
$$m(S\smallsetminus Z)\ \ge\ m(S)-m(Z)=m(S)>0 ,$$
luego $S\smallsetminus Z\ne\emptyset$: en $S$ hay puntos donde $g$ coincide con $f$.`,
    r`**(b) Oscilación en todo punto.** Sea $x\in[0,1]$ y sea $I$ cualquier entorno abierto de $x$ dentro de $[0,1]$. Por (a), $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$. Aplicando el paso anterior con $S=E\cap I$ y con $S=E^{c}\cap I$ se obtienen puntos $p,q\in I$ con
$$g(p)=f(p)=1,\qquad g(q)=f(q)=0 .$$`,
    r`Por tanto, para todo $\delta>0$,
$$\sup_{|y-x|,|z-x|<\delta}|g(y)-g(z)|\ \ge\ |g(p)-g(q)|=1 ,$$
luego $\operatorname{osc}(g,x)\ge1>0$. Como una función es continua en $x$ si y solo si su oscilación allí es nula (Problema 4), $g$ es **discontinua en $x$**. Y $x$ era arbitrario. $\blacksquare$`,
    r`*Observación.* Compárese la escala de los enunciados. El Ejercicio 22 exhibe una función ($\chi_{[0,1]}$) que no es igual en c.t.p. a ninguna continua, pero que sí es igual en c.t.p. a una función continua **en casi todo punto**. Aquí, en cambio, ninguna modificación en un conjunto nulo consigue arreglar ni un solo punto: la clase de equivalencia entera de $\chi_E$ está formada por funciones discontinuas en todas partes.

Y sin embargo $\chi_E$ es medible y, por el Ejercicio 18, límite en casi todo punto de funciones continuas. El apartado (a) reaparece como Problema 3.`
  ]
},
{
  n: 37, dif: 2, temas: ['medida-cero', 's3'],
  titulo: 'Una gráfica continua tiene medida cero',
  enunciado: r`Sea $\Gamma$ la curva $y = f(x)$ en $\mathbb{R}^2$, con $f$ continua. Prueba que $m(\Gamma) = 0$.`,
  pista: r`Recubre $\Gamma$ por rectángulos, usando la continuidad **uniforme** de $f$.`,
  esqueleto: [
    r`**Reducción a un compacto.** $\mathbb{R}=\bigcup_{n\in\mathbb{Z}}[n,n+1]$, luego
$$\Gamma=\bigcup_{n\in\mathbb{Z}}\Gamma_n,\qquad \Gamma_n=\lbrace(x,f(x)) : x\in[n,n+1]\rbrace .$$
Es una unión **numerable**, así que por subaditividad basta probar $m(\Gamma_n)=0$ para cada $n$. Trabajemos en un compacto genérico $[a,b]$.`,
    r`**Continuidad uniforme.** $f$ es continua en el compacto $[a,b]$, luego uniformemente continua (Heine–Cantor): dado $\varepsilon>0$ existe $\delta>0$ tal que
$$|x-x'|<\delta\ \Longrightarrow\ |f(x)-f(x')|<\varepsilon ,$$
con un **mismo** $\delta$ válido en todo el intervalo. Esa uniformidad es lo que permite que todos los rectángulos del recubrimiento tengan la misma altura.`,
    r`**Recubrimiento.** Sea $N$ un entero con $(b-a)/N<\delta$ y $x_k=a+k\frac{b-a}{N}$ para $k=0,\dots,N$. Sobre cada $[x_{k-1},x_k]$, de longitud $<\delta$, todos los valores de $f$ distan menos de $\varepsilon$ de $f(x_{k-1})$, luego el trozo de gráfica correspondiente está contenido en el rectángulo
$$R_k=[x_{k-1},x_k]\times\big[f(x_{k-1})-\varepsilon,\ f(x_{k-1})+\varepsilon\big],\qquad |R_k|=\frac{b-a}{N}\cdot2\varepsilon .$$`,
    r`**Conclusión.** Los $R_k$ recubren la gráfica sobre $[a,b]$, luego
$$m_*(\Gamma\cap([a,b]\times\mathbb{R}))\ \le\ \sum_{k=1}^{N}|R_k|=N\cdot\frac{b-a}{N}\cdot2\varepsilon=2\varepsilon(b-a).$$
Obsérvese que **$N$ se cancela**: no importa cuán fino haya que picar. Como $\varepsilon>0$ es arbitrario, la medida exterior es $0$; por completitud el conjunto es medible de medida $0$, y por la reducción inicial $m(\Gamma)=0$. $\blacksquare$`,
    r`*Observación.* La continuidad se usa solo para controlar la oscilación en cada trozo. El resultado es cierto para cualquier $f$ **medible** —la gráfica de una función medible es siempre nula en $\mathbb{R}^{2}$—, pero la demostración general requiere el teorema de Fubini (Cap. 2) o, alternativamente, el teorema de Lusin más este argumento.

Consecuencia útil: las gráficas no aportan medida, de modo que en $\mathbb{R}^{2}$ se pueden ignorar al calcular áreas, igual que se ignoran las fronteras de los rectángulos.`
  ]
},
{
  n: 38, dif: 2, temas: ['desigualdades', 's5'],
  titulo: 'Subaditividad de $t\\mapsto t^\\gamma$',
  enunciado: r`Prueba que $(a+b)^\gamma \ge a^\gamma + b^\gamma$ cuando $\gamma\ge 1$ y $a,b\ge 0$. Prueba también que la desigualdad se invierte cuando $0\le\gamma\le 1$.`,
  pista: r`Integra la desigualdad entre $(a+t)^{\gamma-1}$ y $t^{\gamma-1}$ desde $0$ hasta $b$.`,
  esqueleto: [
    r`**El ingrediente.** Para $s>0$, la función $s\mapsto s^{\gamma-1}$ es **creciente** si $\gamma\ge1$ (exponente $\ge0$) y **decreciente** si $0\le\gamma\le1$ (exponente $\le0$). Como $a+t\ge t$ para $a\ge0$, esto da respectivamente
$$(a+t)^{\gamma-1}\ \ge\ t^{\gamma-1}\qquad\text{o}\qquad (a+t)^{\gamma-1}\ \le\ t^{\gamma-1}.$$`,
    r`**Dos identidades del teorema fundamental del cálculo.** Sea $H(t)=(a+t)^{\gamma}$, de derivada $H'(t)=\gamma(a+t)^{\gamma-1}$. Entonces
$$(a+b)^{\gamma}-a^{\gamma}=H(b)-H(0)=\gamma\int_0^{b}(a+t)^{\gamma-1}\,dt ,$$
y tomando $a=0$,
$$b^{\gamma}=\gamma\int_0^{b}t^{\gamma-1}\,dt .$$
(Para $0<\gamma<1$ la segunda integral es impropia en $t=0$, pero converge porque $\gamma-1>-1$.)`,
    r`**Caso $\gamma\ge1$.** La integral respeta las desigualdades puntuales, luego
$$(a+b)^{\gamma}-a^{\gamma}=\gamma\int_0^{b}(a+t)^{\gamma-1}dt\ \ge\ \gamma\int_0^{b}t^{\gamma-1}dt=b^{\gamma},$$
es decir $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$. $\blacksquare$`,
    r`**Caso $0\le\gamma\le1$.** Con la desigualdad invertida del primer paso, el mismo cálculo da
$$(a+b)^{\gamma}-a^{\gamma}\ \le\ b^{\gamma}\quad\Longrightarrow\quad (a+b)^{\gamma}\le a^{\gamma}+b^{\gamma}. \qquad\blacksquare$$
(Los casos degenerados $a=0$ o $b=0$ son igualdades triviales, y $\gamma=1$ da igualdad siempre.)`,
    r`*Interpretación.* Para $\gamma\le1$ la función $t\mapsto t^{\gamma}$ es **subaditiva**; para $\gamma\ge1$, superaditiva. La razón de fondo es la convexidad: una función convexa que se anula en el origen es superaditiva, y una cóncava que se anula en el origen es subaditiva.

*Dónde se usa.* En §5, con $\gamma=1/d\le1$, para manipular expresiones del tipo $m(\cdot)^{1/d}$ en [[thm-5.1|Brunn–Minkowski]]. Y con $\gamma=d\ge1$ reaparece como la desigualdad de Bernoulli $(1+t)^{d}\ge1+dt$ en el Problema 5.`
  ]
},
{
  n: 39, dif: 3, temas: ['desigualdades', 'am-gm', 's5'],
  titulo: 'Media aritmética ≥ media geométrica',
  enunciado: r`Establece la desigualdad
  $$\frac{x_1+\cdots+x_d}{d} \ \ge\ (x_1\cdots x_d)^{1/d} \tag{10}$$
  para todo $x_j\ge 0$, mediante **inducción hacia atrás**:
  **(a)** La desigualdad es cierta cuando $d$ es potencia de $2$ ($d = 2^k$, $k\ge1$).
  **(b)** Si (10) vale para un entero $d\ge2$, entonces vale para $d-1$.`,
  pista: r`Para (a), si $k\ge2$ escribe $(x_1+\cdots+x_{2^k})/2^k$ como $(A+B)/2$ con $A = (x_1+\cdots+x_{2^{k-1}})/2^{k-1}$, y aplica el caso $d=2$. Para (b), aplica la desigualdad a $x_1=y_1,\dots,x_{d-1}=y_{d-1}$ y $x_d = (y_1+\cdots+y_{d-1})/(d-1)$.`,
  esqueleto: [
    r`**Caso base $d=2$.** Para $x_1,x_2\ge0$,
$$\frac{x_1+x_2}{2}-\sqrt{x_1x_2}=\frac{x_1-2\sqrt{x_1x_2}+x_2}{2}=\frac{\big(\sqrt{x_1}-\sqrt{x_2}\big)^{2}}{2}\ \ge\ 0 ,$$
con igualdad si y solo si $x_1=x_2$. Este caso es el motor de todo lo demás.`,
    r`**Duplicación: de $d$ a $2d$.** Supón (10) cierta para $d$. Dados $x_1,\dots,x_{2d}\ge0$, sean
$$A=\frac{x_1+\cdots+x_d}{d},\qquad B=\frac{x_{d+1}+\cdots+x_{2d}}{d}$$
las medias de las dos mitades; la media total es $(A+B)/2$. Usando el caso $d=2$ y luego la hipótesis de inducción en cada mitad (la raíz cuadrada es creciente, así que se pueden sustituir $A$ y $B$ por cotas inferiores):
$$\frac{A+B}{2}\ \ge\ \sqrt{AB}\ \ge\ \sqrt{(x_1\cdots x_d)^{1/d}\,(x_{d+1}\cdots x_{2d})^{1/d}}=(x_1\cdots x_{2d})^{1/(2d)} .$$`,
    r`**(a) Potencias de $2$.** Inducción sobre $k$: la base $k=1$ es el caso $d=2$, y el paso de $2^{k}$ a $2^{k+1}$ es la duplicación anterior. Luego (10) vale para todo $d=2^{k}$, $k\ge1$. $\blacksquare$ (a)`,
    r`**(b) Bajada de $d$ a $d-1$.** Supón (10) cierta para un $d\ge2$ y sean $y_1,\dots,y_{d-1}\ge0$. Pon
$$A=\frac{y_1+\cdots+y_{d-1}}{d-1}$$
y aplica (10) a los $d$ números $y_1,\dots,y_{d-1},A$. El miembro izquierdo se simplifica porque **añadir el propio promedio no cambia el promedio**:
$$\frac{y_1+\cdots+y_{d-1}+A}{d}=\frac{(d-1)A+A}{d}=A .$$
Luego (10) dice $A\ \ge\ (y_1\cdots y_{d-1}\,A)^{1/d}$.`,
    r`Si $A>0$, eleva a la $d$ y divide por $A$:
$$A^{d}\ \ge\ y_1\cdots y_{d-1}\,A\ \Longrightarrow\ A^{d-1}\ \ge\ y_1\cdots y_{d-1}\ \Longrightarrow\ A\ \ge\ (y_1\cdots y_{d-1})^{1/(d-1)},$$
que es (10) para $d-1$. Si $A=0$, todos los $y_i$ son nulos y (10) es trivial. $\blacksquare$ (b)`,
    r`**Cobertura de todos los $d$.** Dado $d\ge2$ cualquiera, elige $k$ con $2^{k}\ge d$. Por (a), (10) vale para $2^{k}$; aplicando (b) repetidamente $2^{k}-d$ veces se desciende hasta $d$. Como todo entero está por debajo de alguna potencia de $2$, (10) queda probada para todo $d\ge2$. $\blacksquare$`,
    r`*Observación.* Esta técnica —probar primero en una subsucesión y luego bajar— se llama **inducción de Cauchy** o inducción hacia atrás, y es la demostración original de Cauchy de la desigualdad AM–GM (1821).

La versión **ponderada**, $\lambda u+(1-\lambda)v\ge u^{\lambda}v^{1-\lambda}$, se obtiene más rápido por concavidad del logaritmo y es la que hace falta en el Problema 7.`
  ]
}
];
const PROBLEMAS = [
{
  n: 1, dif: 4, temas: ['borel-cantelli', 'diofantico'],
  titulo: 'Aproximación diofántica y medida cero',
  enunciado: r`Dado un irracional $x$, se puede probar (principio del palomar) que existen infinitas fracciones $p/q$ con $p,q$ coprimos tales que $\left|x - \frac{p}{q}\right| \le \frac{1}{q^2}$. Sin embargo, prueba que el conjunto de los $x\in\mathbb{R}$ para los que existen infinitas fracciones $p/q$ con
  $$\left|x-\frac{p}{q}\right| \le \frac{1}{q^3} \qquad\Big(\text{o } \le 1/q^{2+\varepsilon}\Big)$$
  es un conjunto de **medida cero**.`,
  pista: r`Usa el lema de Borel–Cantelli (Ejercicio 16).`,
  esqueleto: [
    r`**Reducción a $[0,1]$.** La condición es invariante por traslaciones enteras: si $|x-p/q|\le q^{-3}$, entonces $|(x+k)-\tfrac{p+kq}{q}|\le q^{-3}$ con $p+kq\in\mathbb{Z}$ y el mismo denominador. Luego, si $A$ denota el conjunto buscado,
$$A=\bigcup_{k\in\mathbb{Z}}\big((A\cap[0,1])+k\big),$$
unión numerable de trasladados, y basta ver que $m(A\cap[0,1])=0$.`,
    r`**Las franjas.** Fijado $q\ge1$: si $x\in[0,1]$ cumple $|x-p/q|\le q^{-3}\le1$, entonces $p/q\in[-1,2]$, o sea $-q\le p\le2q$ (el numerador puede caerse fuera de $[0,1]$, así que restringirlo a $0\le p\le q$ sería insuficiente). Define
$$E_q=\bigcup_{p=-q}^{2q}\Big[\frac{p}{q}-\frac{1}{q^{3}},\ \frac{p}{q}+\frac{1}{q^{3}}\Big],$$
que contiene todos los $x\in[0,1]$ aproximables con denominador exactamente $q$ y error $\le q^{-3}$. Es unión de $3q+1$ intervalos de longitud $2/q^{3}$, luego por subaditividad
$$m(E_q)\ \le\ (3q+1)\cdot\frac{2}{q^{3}}\ \le\ \frac{8}{q^{2}} .$$`,
    r`**La serie converge.**
$$\sum_{q\ge1}m(E_q)\ \le\ \sum_{q\ge1}\frac{8}{q^{2}}=\frac{8\pi^{2}}{6}<\infty .$$
Aquí está la clave del exponente: con $q^{-2}$ en lugar de $q^{-3}$ la cota sería $(3q+1)\cdot\tfrac{2}{q^{2}}\approx\tfrac6q$ y la serie **divergiría**. Coherente, porque con exponente $2$ el conjunto es todo $\mathbb{R}\smallsetminus\mathbb{Q}$ por el principio del palomar (Dirichlet).`,
    r`**Infinitos denominadores.** Si $x\in A\cap[0,1]$, hay infinitas fracciones irreducibles $p/q$ con $|x-p/q|\le q^{-3}$. Para cada $q$ fijo solo hay finitos $p$ con $p/q$ a distancia $\le1$ de $[0,1]$, luego los denominadores que aparecen son **infinitos**, y para cada uno de ellos $x\in E_q$. Por tanto
$$A\cap[0,1]\ \subset\ \limsup_{q\to\infty}E_q .$$`,
    r`**Borel–Cantelli.** Por el paso anterior y el Ejercicio 16, $m(\limsup_qE_q)=0$, luego $m(A\cap[0,1])=0$ y, por la reducción inicial, $m(A)=0$. El mismo argumento con $q^{-(2+\varepsilon)}$ funciona igual, porque $\sum_q(q+1)\,2q^{-(2+\varepsilon)}<\infty$ para todo $\varepsilon>0$. $\blacksquare$`,
    r`*Observación.* Es el primer teorema de la **teoría métrica de números**: casi ningún real es "muy bien aproximable" por racionales. El contraste con Dirichlet es notable: **todo** irracional admite infinitas aproximaciones con error $\le q^{-2}$, pero **casi ninguno** las admite con error $\le q^{-3}$.

Los pocos que sí (los llamados números de Liouville) forman un conjunto de medida $0$ que, sin embargo, es un $G_\delta$ **denso** y por tanto "grande" en el sentido de Baire: otro ejemplo de que medida y categoría no tienen nada que ver.`
  ]
},
{
  n: 2, dif: 4, temas: ['whitney', 's1'],
  titulo: 'Descomposición de Whitney',
  enunciado: r`Todo abierto $\Omega$ se puede escribir como unión de cubos cerrados $\Omega = \bigcup Q_j$ con:
  **(i)** los $Q_j$ tienen interiores disjuntos;
  **(ii)** $d(Q_j,\Omega^c)\approx$ longitud del lado de $Q_j$; es decir, existen constantes $c, C>0$ con
  $$c \le \frac{d(Q_j,\Omega^c)}{\ell(Q_j)} \le C.$$`,
  pista: r`Refina la construcción del [[thm-1.4|Teorema 1.4]]: acepta un cubo diádico cuando su tamaño es comparable a su distancia al complemento, no cuando simplemente cabe.`,
  esqueleto: [
    r`**La malla diádica.** Para cada $k\in\mathbb{Z}$, sea $\mathcal{D}_k$ la familia de cubos
$$Q=\prod_{i=1}^{d}\Big[\frac{m_i}{2^{k}},\frac{m_i+1}{2^{k}}\Big],\qquad m_i\in\mathbb{Z},$$
de lado $\ell(Q)=2^{-k}$ y diámetro $\operatorname{diam}(Q)=\sqrt d\,2^{-k}$. Propiedad esencial: dos cubos diádicos cualesquiera o son casi disjuntos, o uno contiene al otro. Es una estructura de árbol.`,
    r`**El criterio de selección.** El [[thm-1.4|Teorema 1.4]] acepta un cubo cuando simplemente cabe en $\Omega$. Whitney es más exigente: selecciona los cubos diádicos $Q\subset\Omega$ que cumplen
$$\operatorname{diam}(Q)\ \le\ d(Q,\Omega^{c})\ \le\ 4\operatorname{diam}(Q).$$
Es decir, el cubo debe estar a distancia del borde **comparable a su propio tamaño**: ni pegado ni demasiado lejos. Así los cubos son pequeños cerca de $\partial\Omega$ y grandes en el interior.`,
    r`**Todo punto de $\Omega$ está cubierto.** Sea $x\in\Omega$ y $\delta=d(x,\Omega^{c})>0$ (positivo porque $\Omega$ es abierto). Sea $Q_k\in\mathcal{D}_k$ el cubo que contiene a $x$. Como $x\in Q_k$,
$$\delta-\operatorname{diam}(Q_k)\ \le\ d(Q_k,\Omega^{c})\ \le\ \delta .$$
Elige $k$ con $\operatorname{diam}(Q_k)\in(\delta/4,\ \delta/2]$; es posible porque al pasar de $k$ a $k+1$ el diámetro se divide exactamente por $2$, así que alguna escala cae en ese intervalo. Entonces
$$d(Q_k,\Omega^{c})\ \ge\ \delta-\tfrac{\delta}{2}=\tfrac{\delta}{2}\ \ge\ \operatorname{diam}(Q_k),\qquad d(Q_k,\Omega^{c})\ \le\ \delta\ <\ 4\operatorname{diam}(Q_k).$$
Ambas condiciones del criterio. En particular $d(Q_k,\Omega^{c})>0$, luego $Q_k\subset\Omega$.`,
    r`**Quedarse con los maximales.** Todo cubo seleccionado está contenido en uno maximal: la condición $\operatorname{diam}(Q)\le d(Q,\Omega^{c})$ acota el tamaño de los cubos seleccionados que contienen a un punto dado, así que la cadena ascendente de cubos diádicos que lo contienen se corta. Sea $\lbrace Q_j\rbrace$ la familia de los seleccionados maximales; es numerable, por serlo la malla diádica entera.`,
    r`**(i) Interiores disjuntos.** Dos maximales distintos no pueden contenerse el uno al otro, por maximalidad; y por la dicotomía diádica del primer paso, entonces son **casi disjuntos**: sus interiores son disjuntos. Y siguen cubriendo $\Omega$ por el paso anterior, luego $\Omega=\bigcup_jQ_j$.`,
    r`**(ii) La condición de tamaño.** Cada $Q_j$ satisface el criterio de selección, es decir
$$1\ \le\ \frac{d(Q_j,\Omega^{c})}{\operatorname{diam}(Q_j)}\ \le\ 4 .$$
Como $\operatorname{diam}(Q_j)=\sqrt d\,\ell(Q_j)$, esto se reescribe como
$$\sqrt d\ \le\ \frac{d(Q_j,\Omega^{c})}{\ell(Q_j)}\ \le\ 4\sqrt d ,$$
que es (ii) con $c=\sqrt d$ y $C=4\sqrt d$, constantes que solo dependen de la dimensión. $\blacksquare$`,
    r`*Observación.* La descomposición de Whitney es la herramienta básica de la teoría de Calderón–Zygmund y de las extensiones de funciones (el teorema de extensión de Whitney). La idea de "trocear un abierto en piezas cuyo tamaño es proporcional a su distancia al borde" reaparece por todo el análisis armónico. Nótese que las constantes $1$ y $4$ son arbitrarias: cualquier par $c<C$ con $C/c$ suficientemente grande funciona igual.`
  ]
},
{
  n: 3, dif: 4, temas: ['cantor', 'medida'],
  titulo: 'Un conjunto de medida intermedia en todo intervalo',
  enunciado: r`Encuentra un subconjunto medible $C$ de $[0,1]$ tal que para todo subintervalo $I\subset[0,1]$ se cumpla
  $$0 < m(C\cap I) < m(I).$$`,
  pista: r`Es exactamente el conjunto del Ejercicio 36(a).`,
  esqueleto: [
    r`**Qué se pide.** Un medible $C\subset[0,1]$ tal que, para todo subintervalo $I$,
$$0<m(C\cap I)<m(I).$$
La primera desigualdad dice que $C$ tiene peso positivo en toda ventana; la segunda, como $m(C^{c}\cap I)=m(I)-m(C\cap I)$, dice que el complemento también. En particular ni $C$ ni $C^{c}$ pueden contener ningún intervalo.`,
    r`**Por qué un solo Cantor gordo no basta.** Si $C=\hat{\mathcal{C}}$ es un único conjunto tipo Cantor de medida positiva, sus huecos son intervalos **enteramente** disjuntos de $C$: tomando $I$ igual a uno de esos huecos se tiene $m(C\cap I)=0$, y falla la primera desigualdad. Hay que rellenar los huecos.`,
    r`**La construcción.** Es exactamente la del Ejercicio 36(a). Sea $K_1\subset[0,1]$ tipo Cantor de medida positiva e interior vacío; dentro de cada hueco de $K_1$ coloca otro Cantor gordo, obteniendo $K_2$; dentro de cada hueco restante, otro, y así indefinidamente. Define
$$C=\bigcup_{n \text{ impar}}K_n ,$$
medible por ser unión numerable de cerrados.`,
    r`**Verificación.** Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Como cada $K_n$ tiene interior vacío y los huecos se hacen arbitrariamente pequeños y densos, $I$ contiene entero algún hueco $H$ de alguna etapa $n$. Dentro de $H$ hay un Cantor gordo de la etapa $n+1$ y otro de la etapa $n+2$; uno de los dos índices es impar y el otro par, luego
$$m(C\cap I)\ \ge\ m(K_{\text{impar}}\cap H)>0,\qquad m(C^{c}\cap I)\ \ge\ m(K_{\text{par}}\cap H)>0 .$$`,
    r`De la segunda desigualdad, $m(C\cap I)=m(I)-m(C^{c}\cap I)<m(I)$. Juntando ambas,
$$0<m(C\cap I)<m(I)\qquad\text{para todo subintervalo } I. \qquad\blacksquare$$`,
    r`*Observación.* Un conjunto así no tiene **ningún** punto de densidad $0$ ni $1$ obvio a simple vista; de hecho, el teorema de densidad de Lebesgue (Cap. 3) garantiza que casi todo punto de $C$ tiene densidad $1$ y casi todo punto de $C^{c}$ densidad $0$, pese a que ninguna ventana es homogénea. Es un buen antídoto contra la intuición de que "densidad intermedia en todas las escalas" sea posible en casi todo punto.

Este conjunto es también el que hace funcionar el Ejercicio 36(b).`
  ]
},
{
  n: 4, dif: 4, temas: ['riemann', 'oscilacion'],
  titulo: 'Criterio de Lebesgue para la integrabilidad de Riemann',
  enunciado: r`Una función acotada en $[a,b]$ es **Riemann-integrable si y solo si su conjunto de discontinuidades tiene medida de Lebesgue cero**. Esboza la demostración vía la **oscilación**
  $$\operatorname{osc}(f,x) = \lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta} |f(y)-f(z)|.$$`,
  pista: r`$f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$. Los conjuntos $\{x : \operatorname{osc}(f,x)\ge\varepsilon\}$ son cerrados.`,
  esqueleto: [
    r`**Oscilación y continuidad.** Para $\delta>0$ escribe
$$\omega(x,\delta)=\sup\lbrace|f(y)-f(z)| : |y-x|<\delta,\ |z-x|<\delta\rbrace ,$$
que decrece al decrecer $\delta$, de modo que $\operatorname{osc}(f,x)=\lim_{\delta\to0}\omega(x,\delta)$ existe.

*$f$ continua en $x$ $\Rightarrow$ $\operatorname{osc}(f,x)=0$:* dado $\varepsilon>0$ hay $\delta$ con $|f(y)-f(x)|<\varepsilon/2$ si $|y-x|<\delta$, luego $|f(y)-f(z)|<\varepsilon$ y $\omega(x,\delta)\le\varepsilon$.

*$\operatorname{osc}(f,x)=0$ $\Rightarrow$ continua en $x$:* dado $\varepsilon$ hay $\delta$ con $\omega(x,\delta)<\varepsilon$; tomando $z=x$ queda $|f(y)-f(x)|<\varepsilon$ para $|y-x|<\delta$.`,
    r`**Los conjuntos de oscilación grande son cerrados.** Sea $D_\varepsilon=\lbrace x:\operatorname{osc}(f,x)\ge\varepsilon\rbrace$. Si $\operatorname{osc}(f,x)<\varepsilon$, existe $\delta>0$ con $\omega(x,\delta)<\varepsilon$; y para todo $x'$ con $|x'-x|<\delta/2$ se tiene $B_{\delta/2}(x')\subset B_\delta(x)$, luego $\omega(x',\delta/2)\le\omega(x,\delta)<\varepsilon$ y $\operatorname{osc}(f,x')<\varepsilon$. Así el complemento de $D_\varepsilon$ es abierto: $D_\varepsilon$ es cerrado, y dentro de $[a,b]$ es **compacto**.`,
    r`**El conjunto de discontinuidades es medible.** Por el primer paso, $x$ es punto de discontinuidad si y solo si $\operatorname{osc}(f,x)>0$, es decir, $\operatorname{osc}(f,x)\ge1/n$ para algún $n$. Luego
$$D=\bigcup_{n\ge1}D_{1/n}$$
es un $F_\sigma$: boreliano y medible. La pregunta "$m(D)=0$" tiene sentido.`,
    r`**($\Leftarrow$) Si $m(D)=0$, $f$ es Riemann-integrable.** Sea $|f|\le M$ y $\varepsilon,\eta>0$. El conjunto $D_\varepsilon\subset D$ es compacto de medida $0$, luego se recubre con finitos intervalos abiertos $J_1,\dots,J_N$ de longitud total $<\eta$. Sea $K=[a,b]\smallsetminus\bigcup_iJ_i$, compacto; cada $x\in K$ tiene $\operatorname{osc}(f,x)<\varepsilon$, luego un entorno donde la oscilación de $f$ es $<\varepsilon$, y por compacidad existe un $\delta>0$ uniforme (número de Lebesgue del recubrimiento).`,
    r`Toma una partición $P$ de paso $<\delta$ que incluya los extremos de los $J_i$. Los subintervalos contenidos en $K$ contribuyen a lo sumo $\varepsilon(b-a)$ a la diferencia de sumas; los contenidos en $\bigcup_iJ_i$ contribuyen a lo sumo $2M\eta$. Por tanto
$$U(f,P)-L(f,P)\ \le\ \varepsilon(b-a)+2M\eta ,$$
que se hace arbitrariamente pequeño eligiendo primero $\varepsilon$ y luego $\eta$. Por el criterio de Riemann, $f$ es integrable.`,
    r`**($\Rightarrow$) Si $m(D)>0$, $f$ no es Riemann-integrable.** Como $D=\bigcup_nD_{1/n}$ es unión **creciente**, algún $D_{1/n_0}$ tiene medida $\rho>0$.

Sea $P$ una partición cualquiera. Los subintervalos de $P$ cuyo interior corta a $D_{1/n_0}$ cubren $D_{1/n_0}$ salvo los finitos puntos de la partición (de medida $0$), luego su longitud total es $\ge\rho$. En cada uno de ellos hay un punto interior de oscilación $\ge1/n_0$, de donde $\sup f-\inf f\ge1/n_0$ allí. Por tanto
$$U(f,P)-L(f,P)\ \ge\ \frac{\rho}{n_0}\ >\ 0 ,$$
con una cota **independiente de $P$**: el criterio de Riemann falla. $\blacksquare$`,
    r`*Observación.* Este es el criterio que se usa en el Ejercicio 10 para exhibir un límite decreciente de funciones continuas que no es Riemann-integrable. Es también la explicación conceptual de por qué la integral de Riemann es insuficiente: exige un control **topológico** (pocas discontinuidades) donde la teoría de la medida solo pide un control **métrico**.`
  ]
},
{
  n: 5, dif: 5, temas: ['brunn-minkowski', 'isoperimetrica'],
  titulo: 'Isoperimétrica desde Brunn–Minkowski',
  enunciado: r`Usando [[thm-5.1|Brunn–Minkowski]], deduce que entre todos los conjuntos de volumen dado, la bola minimiza el área de superficie. Formalmente, con el contenido de Minkowski
  $$\text{área}(\partial A) = \liminf_{\delta\to0}\frac{m(A+\overline{B_\delta}) - m(A)}{\delta},$$
  prueba que $\text{área}(\partial A) \ge d\, v_d^{1/d}\, m(A)^{(d-1)/d}$.`,
  pista: r`Aplica Brunn–Minkowski a $A$ y $\overline{B_\delta}$, y desarrolla $(1+t)^d \ge 1+dt$.`,
  esqueleto: [
    r`**Brunn–Minkowski aplicado al engorde.** El [[thm-5.1|Teorema 5.1]] afirma que si $A,B$ y $A+B$ son medibles y no vacíos,
$$m(A+B)^{1/d}\ \ge\ m(A)^{1/d}+m(B)^{1/d}.$$
Con $B=\overline{B_\delta}$, y usando $m(\overline{B_\delta})=v_d\delta^{d}$ (Ejercicio 6), luego $m(B)^{1/d}=v_d^{1/d}\delta$:
$$m\big(A+\overline{B_\delta}\big)^{1/d}\ \ge\ m(A)^{1/d}+v_d^{1/d}\,\delta .$$`,
    r`**Desigualdad de Bernoulli.** Para $t\ge0$ y $d\ge1$ entero, el binomio de Newton da
$$(1+t)^{d}=1+dt+\binom{d}{2}t^{2}+\cdots\ \ge\ 1+dt ,$$
pues todos los términos omitidos son no negativos. (Es también el Ejercicio 38 con $\gamma=d$.)`,
    r`**Desarrollar.** Supongamos $m(A)>0$ y escribamos $a=m(A)^{1/d}>0$. Elevando a la $d$ la desigualdad del primer paso y sacando factor común:
$$m\big(A+\overline{B_\delta}\big)\ \ge\ \big(a+v_d^{1/d}\delta\big)^{d}=a^{d}\Big(1+\frac{v_d^{1/d}\delta}{a}\Big)^{d}\ \overset{\text{Bernoulli}}{\ge}\ a^{d}\Big(1+d\,\frac{v_d^{1/d}\delta}{a}\Big),$$
es decir
$$m\big(A+\overline{B_\delta}\big)\ \ge\ m(A)+d\,\delta\,v_d^{1/d}\,m(A)^{(d-1)/d}.$$`,
    r`**Despejar el contenido de Minkowski.** Restando $m(A)$ y dividiendo por $\delta>0$,
$$\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}$$
para **todo** $\delta>0$. El lado derecho no depende de $\delta$, luego sobrevive al tomar $\liminf$:
$$\text{área}(\partial A)=\liminf_{\delta\to0}\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}. \qquad\blacksquare$$
(Si $m(A)=0$ la desigualdad es trivial.)`,
    r`**La bola alcanza la igualdad.** Si $A=B_R$, entonces $m(A)=v_dR^{d}$ y $A+\overline{B_\delta}=B_{R+\delta}$ (salvo la frontera, de medida nula), luego
$$\frac{m(B_{R+\delta})-m(B_R)}{\delta}=v_d\frac{(R+\delta)^{d}-R^{d}}{\delta}\ \xrightarrow[\delta\to0]{}\ d\,v_dR^{d-1},$$
que coincide exactamente con $d\,v_d^{1/d}(v_dR^{d})^{(d-1)/d}=d\,v_dR^{d-1}$.

Es decir: entre todos los conjuntos de volumen dado, **la bola minimiza el área de superficie**, y la desigualdad probada es la forma cuantitativa de esa afirmación. Esa es la desigualdad isoperimétrica.`,
    r`*Observación.* El caso de igualdad en Brunn–Minkowski se da solo cuando $A$ y $B$ son homotéticos (uno es traslación y dilatación del otro), lo que aquí fuerza que $A$ sea una bola. La demostración clásica de la isoperimétrica requería cálculo de variaciones; esta ruta, vía Brunn–Minkowski, es puramente de teoría de la medida y es la razón por la que §5 cierra el capítulo.`
  ]
},
{
  n: 6, dif: 5, temas: ['brunn-minkowski', 'convexos'],
  titulo: 'Concavidad de las secciones de un convexo',
  enunciado: r`Sea $A\subset\mathbb{R}^d$ un convexo abierto y, para cada $t$, sea $A_t = \{x\in\mathbb{R}^{d-1} : (x,t)\in A\}$ su sección horizontal. Prueba que la función
  $$t \longmapsto m_{d-1}(A_t)^{1/(d-1)}$$
  es **cóncava** en el intervalo donde $A_t \ne \emptyset$.`,
  pista: r`Por convexidad, $A_{\lambda t_1 + (1-\lambda)t_2} \supset \lambda A_{t_1} + (1-\lambda)A_{t_2}$. Aplica Brunn–Minkowski en $\mathbb{R}^{d-1}$.`,
  esqueleto: [
    r`**La convexidad, leída por secciones.** Sean $t_1,t_2$ con $A_{t_1},A_{t_2}\ne\emptyset$, $\lambda\in(0,1)$ y $x_1\in A_{t_1}$, $x_2\in A_{t_2}$, es decir $(x_1,t_1)\in A$ y $(x_2,t_2)\in A$. Por convexidad de $A$,
$$\lambda(x_1,t_1)+(1-\lambda)(x_2,t_2)=\big(\lambda x_1+(1-\lambda)x_2,\ \lambda t_1+(1-\lambda)t_2\big)\in A ,$$
y leyendo la primera coordenada, $\lambda x_1+(1-\lambda)x_2\in A_{\lambda t_1+(1-\lambda)t_2}$. Como $x_1,x_2$ eran arbitrarios,
$$\lambda A_{t_1}+(1-\lambda)A_{t_2}\ \subset\ A_{\lambda t_1+(1-\lambda)t_2}.$$`,
    r`**Homogeneidad en $\mathbb{R}^{d-1}$.** Para $E\subset\mathbb{R}^{d-1}$ medible y $\lambda>0$, la propiedad de dilatación (Ejercicio 7 con todos los factores iguales) da $m_{d-1}(\lambda E)=\lambda^{d-1}m_{d-1}(E)$, es decir
$$m_{d-1}(\lambda E)^{\frac{1}{d-1}}=\lambda\,m_{d-1}(E)^{\frac{1}{d-1}} .$$
O sea, $E\mapsto m_{d-1}(E)^{1/(d-1)}$ es **homogénea de grado $1$**: por eso esa potencia es la correcta para que Brunn–Minkowski tenga forma de desigualdad triangular.`,
    r`**Brunn–Minkowski en dimensión $d-1$.** Los $A_t$ son abiertos de $\mathbb{R}^{d-1}$ (secciones de un abierto), luego medibles; y las sumas de abiertos son abiertas (Ejercicio 19(a)), así que las hipótesis de medibilidad se cumplen. Aplicando [[thm-5.1|Brunn–Minkowski]] a $\lambda A_{t_1}$ y $(1-\lambda)A_{t_2}$ y usando la homogeneidad:
$$m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}}\ \ge\ \lambda\,m_{d-1}(A_{t_1})^{\frac1{d-1}}+(1-\lambda)\,m_{d-1}(A_{t_2})^{\frac1{d-1}} .$$`,
    r`**Conclusión.** Por la inclusión del primer paso y la monotonía de la medida,
$$m_{d-1}\big(A_{\lambda t_1+(1-\lambda)t_2}\big)^{\frac1{d-1}}\ \ge\ m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}} .$$
Encadenando con el paso anterior y escribiendo $\varphi(t)=m_{d-1}(A_t)^{1/(d-1)}$:
$$\varphi\big(\lambda t_1+(1-\lambda)t_2\big)\ \ge\ \lambda\,\varphi(t_1)+(1-\lambda)\,\varphi(t_2),$$
que es exactamente la definición de función **cóncava** en el intervalo donde $A_t\ne\emptyset$. $\blacksquare$`,
    r`*Comprobación.* Si $A$ es la bola unidad de $\mathbb{R}^{3}$, entonces $A_t$ es el disco de radio $\sqrt{1-t^{2}}$ y
$$\varphi(t)=\big(\pi(1-t^{2})\big)^{1/2},$$
que es efectivamente cóncava en $(-1,1)$.

*Observación.* El resultado se conoce como el teorema de Brunn sobre secciones, y fue históricamente **anterior** a la desigualdad de Brunn–Minkowski: Brunn lo probó en 1887 para convexos y Minkowski extrajo después la desigualdad general. Aquí se ha recorrido el camino inverso.`
  ]
},
{
  n: 7, dif: 5, temas: ['brunn-minkowski', 'medida'],
  titulo: 'Versión con medida producto',
  enunciado: r`Prueba la variante multiplicativa de [[thm-5.1|Brunn–Minkowski]]: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$,
  $$m\big(\lambda A + (1-\lambda)B\big) \ \ge\ m(A)^{\lambda}\, m(B)^{1-\lambda}.$$`,
  pista: r`Aplica la forma estándar a $\lambda A$ y $(1-\lambda)B$, y luego AM–GM ponderada.`,
  esqueleto: [
    r`**Aplicar la forma estándar.** Por [[thm-5.1|Brunn–Minkowski]] a los conjuntos $\lambda A$ y $(1-\lambda)B$,
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(\lambda A)^{1/d}+m\big((1-\lambda)B\big)^{1/d}.$$
Por la propiedad de dilatación, $m(\lambda A)=\lambda^{d}m(A)$, luego $m(\lambda A)^{1/d}=\lambda\,m(A)^{1/d}$, y análogamente para $B$. Queda
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ \lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}.$$`,
    r`**AM–GM ponderada.** Para $u,v\ge0$ y $0<\lambda<1$ se tiene $\lambda u+(1-\lambda)v\ge u^{\lambda}v^{1-\lambda}$.

Si $u=0$ o $v=0$ el lado derecho es $0$ y es trivial. Para $u,v>0$, la **concavidad del logaritmo** da
$$\log\big(\lambda u+(1-\lambda)v\big)\ \ge\ \lambda\log u+(1-\lambda)\log v=\log\big(u^{\lambda}v^{1-\lambda}\big),$$
y se concluye aplicando la exponencial, que es creciente. (Con $\lambda=1/2$ es el Ejercicio 39 para $d=2$.)`,
    r`**Encadenar.** Tomando $u=m(A)^{1/d}$ y $v=m(B)^{1/d}$ en la desigualdad anterior,
$$\lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}\ \ge\ m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d},$$
y combinando con el primer paso,
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d}.$$`,
    r`**Elevar a la $d$.** La función $s\mapsto s^{d}$ es creciente en $s\ge0$, luego
$$m\big(\lambda A+(1-\lambda)B\big)\ \ge\ m(A)^{\lambda}\,m(B)^{1-\lambda}. \qquad\blacksquare$$`,
    r`*Observación 1: la dimensión desaparece.* En la forma multiplicativa no aparece $d$ por ningún lado. Eso la hace estable al pasar a dimensiones altas o infinitas, y es la versión que se generaliza a la desigualdad de **Prékopa–Leindler** y a la teoría de medidas log-cóncavas.

*Observación 2: aparentemente más débil, en realidad equivalente.* Se ha deducido de la forma aditiva usando AM–GM, que pierde información, así que formalmente es más débil. Sin embargo, Prékopa–Leindler permite recuperar Brunn–Minkowski a partir de la versión multiplicativa mediante una inducción sobre la dimensión: las dos formulaciones resultan ser equivalentes.`
  ]
}
];
const DIFICULTAD = {
  1: { txt: 'Calentamiento', estrellas: '★☆☆☆☆', color: '#3ee0a5' },
  2: { txt: 'Estándar',      estrellas: '★★☆☆☆', color: '#4cc9f0' },
  3: { txt: 'Exigente',      estrellas: '★★★☆☆', color: '#f2c14e' },
  4: { txt: 'Difícil',       estrellas: '★★★★☆', color: '#ff9a3c' },
  5: { txt: 'Problema',      estrellas: '★★★★★', color: '#ff4d6d' }
};
function ejercicio(n) { return EJERCICIOS.find(e => e.n === Number(n)) || null; }
function problema(n) { return PROBLEMAS.find(e => e.n === Number(n)) || null; }

;
/* ============================================================
   content/cards.js — mazo de repetición espaciada.
   Tipos: 'basica' (frente/reverso), 'vf' (verdadero/falso),
          'opcion' (opción múltiple).
   ============================================================ */

var r = String.raw;
const MAZOS = {
  cubos:    { nombre: 'Cubos y abiertos',   ico: '🎲', color: '#4cc9f0', seccion: 's1' },
  cantor:   { nombre: 'Cantor',             ico: '🍰', color: '#00b4d8', seccion: 's1' },
  exterior: { nombre: 'Medida exterior',    ico: '📏', color: '#3ee0a5', seccion: 's2' },
  medibles: { nombre: 'Conjuntos medibles', ico: '🧩', color: '#f2c14e', seccion: 's3' },
  vitali:   { nombre: 'No medibles',        ico: '💎', color: '#ffd97a', seccion: 's3' },
  funciones:{ nombre: 'Funciones medibles', ico: '📈', color: '#8b6cff', seccion: 's4' },
  littlewood:{nombre: 'Littlewood',         ico: '⚔️', color: '#b39dff', seccion: 's4' },
  brunn:    { nombre: 'Brunn–Minkowski',    ico: '💠', color: '#ff4d6d', seccion: 's5' }
};

/* ------------------------------------------------------------ tarjetas escritas a mano */
const CARTAS = [

/* ===================== §1 · Cubos y abiertos ===================== */
{ id: 'c-vol-rect', mazo: 'cubos', tipo: 'basica', dif: 1,
  q: r`¿Cuál es el volumen de un rectángulo cerrado $R = [a_1,b_1]\times\cdots\times[a_d,b_d]$?`,
  a: r`$$|R| = \prod_{j=1}^{d}(b_j - a_j)$$`,
  why: r`Es una **definición**, elegida para que coincida con longitud, área y volumen del cálculo elemental.`,
  refs: ['def-rectangulo'] },

{ id: 'c-casi-disjunta', mazo: 'cubos', tipo: 'basica', dif: 1,
  q: r`¿Qué significa que una unión de rectángulos sea **casi disjunta**?`,
  a: r`Que sus **interiores** son disjuntos dos a dos. Pueden compartir caras.`,
  why: r`Sin esta relajación no se podría partir $[0,2] = [0,1]\cup[1,2]$, porque comparten el punto $1$.`,
  refs: ['def-casi-disjunta'] },

{ id: 'c-lema11', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Lema 1.1.** Si $R = \bigcup_{k=1}^N R_k$ es una unión casi disjunta **finita** de rectángulos, ¿qué se concluye?`,
  a: r`$$|R| = \sum_{k=1}^{N}|R_k|$$`,
  why: r`Se demuestra con la rejilla que se obtiene al extender todos los lados: los conjuntos de índices $J_k$ son **disjuntos** y cubren todo.`,
  refs: ['lema-1.1'] },

{ id: 'c-lema12', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Lema 1.2.** Si $R \subset \bigcup_{k=1}^N R_k$ (recubrimiento finito, sin hipótesis de disjunción), ¿qué se concluye?`,
  a: r`$$|R| \le \sum_{k=1}^{N}|R_k|$$`,
  why: r`Misma rejilla que en el Lema 1.1, pero los $J_k$ ya no son disjuntos: cada pieza se cuenta **al menos** una vez.`,
  refs: ['lema-1.2'] },

{ id: 'c-thm13', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Teorema 1.3.** ¿Cómo es la estructura de un abierto $\mathcal{O}\subset\mathbb{R}$?`,
  a: r`Es una unión **numerable** de intervalos abiertos **disjuntos**, y la descomposición es **única**.`,
  why: r`Se toma $I_x$ = mayor intervalo abierto con $x\in I_x\subset\mathcal{O}$. Numerabilidad: cada $I_x$ contiene un racional distinto.`,
  refs: ['thm-1.3'] },

{ id: 'c-thm13-dim', mazo: 'cubos', tipo: 'vf', dif: 3,
  q: r`Todo abierto de $\mathbb{R}^2$ es unión numerable **disjunta** de rectángulos abiertos.`,
  correcta: false,
  a: r`**Falso.** Un disco abierto no lo es (Ejercicio 12). El Teorema 1.3 es exclusivo de $\mathbb{R}$.`,
  why: r`En $\mathbb{R}^d$ hay que renunciar a "disjunto" y quedarse con **casi disjunto** y cubos **cerrados**: eso es el Teorema 1.4.`,
  refs: ['thm-1.3', 'thm-1.4'] },

{ id: 'c-thm14', mazo: 'cubos', tipo: 'basica', dif: 2,
  q: r`**Teorema 1.4.** ¿Cómo se descompone un abierto $\mathcal{O}\subset\mathbb{R}^d$?`,
  a: r`Como unión **numerable** de cubos **cerrados** **casi disjuntos**.`,
  why: r`Rejilla diádica codiciosa: acepta lo que cabe entero, descarta lo que no toca, bisecta lo dudoso. Todo $x\in\mathcal{O}$ tiene una bola libre, luego acaba capturado.`,
  refs: ['thm-1.4'] },

{ id: 'c-thm14-porque', mazo: 'cubos', tipo: 'opcion', dif: 3,
  q: r`En la demostración del Teorema 1.4, ¿por qué todo $x\in\mathcal{O}$ acaba en algún cubo aceptado?`,
  opciones: [
    r`Porque $\mathcal{O}$ es abierto: hay $B_\varepsilon(x)\subset\mathcal{O}$, y un cubo diádico que contiene a $x$ tiene diámetro $\sqrt{d}\,2^{-k}<\varepsilon$ para $k$ grande`,
    r`Porque $\mathcal{O}$ tiene medida finita`,
    r`Porque los cubos diádicos son numerables`,
    r`Porque $\mathcal{O}$ es conexo`
  ],
  correcta: 0,
  why: r`Es exactamente donde se usa que $\mathcal{O}$ es **abierto**. Con un cerrado el argumento se cae en la frontera.`,
  refs: ['thm-1.4'] },

/* ===================== §1 · Cantor ===================== */
{ id: 'c-cantor-def', mazo: 'cantor', tipo: 'basica', dif: 1,
  q: r`¿Cómo se construye el conjunto de Cantor $\mathcal{C}$ y cuánto mide $C_k$?`,
  a: r`$C_0=[0,1]$ y en cada paso se borra el tercio central abierto de cada intervalo. $C_k$ es unión de $2^k$ intervalos de longitud $3^{-k}$, luego $m(C_k) = (2/3)^k$. Y $\mathcal{C} = \bigcap_k C_k$.`,
  why: r`$m(\mathcal{C}) \le (2/3)^k \to 0$, así que $m(\mathcal{C}) = 0$.`,
  refs: [] },

{ id: 'c-cantor-props', mazo: 'cantor', tipo: 'basica', dif: 2,
  q: r`Cita cuatro propiedades del conjunto de Cantor $\mathcal{C}$.`,
  a: r`**Compacto**, **totalmente disconexo** (no contiene ningún intervalo), **perfecto** (cerrado sin puntos aislados) y **no numerable** — con $m(\mathcal{C})=0$.`,
  why: r`La combinación "no numerable + medida cero" es la que rompe la intuición de que cardinal y tamaño van de la mano.`,
  refs: [] },

{ id: 'c-cantor-ternaria', mazo: 'cantor', tipo: 'basica', dif: 2,
  q: r`Caracteriza $\mathcal{C}$ en términos de expansiones ternarias.`,
  a: r`$x\in\mathcal{C}$ si y solo si $x$ admite una expansión $x = \sum_{k\ge1} a_k 3^{-k}$ con **todo $a_k\in\{0,2\}$** (nunca $1$).`,
  why: r`Borrar el tercio central del paso $k$ es exactamente prohibir el dígito $a_k=1$. De ahí sale la biyección con $\{0,2\}^{\mathbb{N}}$ y la no numerabilidad.`,
  refs: [] },

{ id: 'c-cantor-gordo', mazo: 'cantor', tipo: 'vf', dif: 2,
  q: r`Un conjunto tipo Cantor (cerrado, perfecto, sin intervalos) tiene necesariamente medida cero.`,
  correcta: false,
  a: r`**Falso.** Eligiendo longitudes $\ell_k$ con $\sum_k 2^{k-1}\ell_k < 1$ se obtiene $\hat{\mathcal{C}}$ con $m(\hat{\mathcal{C}}) = 1 - \sum_k 2^{k-1}\ell_k > 0$ (Ejercicio 4).`,
  why: r`Estos "Cantor gordos" son la fuente de los contraejemplos del capítulo: Ejercicios 9, 10, 35 y 36 se apoyan todos en ellos.`,
  refs: [] },

{ id: 'c-cantor-lebesgue', mazo: 'cantor', tipo: 'basica', dif: 3,
  q: r`¿Qué es la función de Cantor–Lebesgue y cuál es su propiedad chocante?`,
  a: r`$F(x)=\sum_k b_k 2^{-k}$ con $b_k = a_k/2$, sobre la expansión ternaria de $x\in\mathcal{C}$; se extiende constante en cada intervalo borrado. Es **continua, creciente y sobreyectiva** de $[0,1]$ en $[0,1]$, pero **crece únicamente sobre un conjunto de medida cero**.`,
  why: r`Sube de $0$ a $1$ teniendo derivada $0$ en casi todo punto. Es el contraejemplo estándar al teorema fundamental del cálculo en versión ingenua.`,
  refs: [] },

/* ===================== §2 · Medida exterior ===================== */
{ id: 'c-def-me', mazo: 'exterior', tipo: 'basica', dif: 1,
  q: r`Define la **medida exterior de Lebesgue** $m_*(E)$.`,
  a: r`$$m_*(E) = \inf \sum_{j=1}^{\infty}|Q_j|,$$ con el ínfimo sobre todos los recubrimientos **numerables** de $E$ por cubos **cerrados** $Q_j$.`,
  why: r`Está definida para **todo** $E\subset\mathbb{R}^d$, con valores en $[0,\infty]$.`,
  refs: ['def-medida-exterior'] },

{ id: 'c-me-finito', mazo: 'exterior', tipo: 'opcion', dif: 3,
  q: r`¿Qué pasa si en la definición de $m_*$ se exigen recubrimientos **finitos** en vez de numerables?`,
  opciones: [
    r`Se obtiene el contenido de Jordan $J_*$, que es distinto: $J_*(\mathbb{Q}\cap[0,1]) = 1$ mientras $m_*=0$`,
    r`Se obtiene exactamente la misma medida`,
    r`Se obtiene una medida mayor solo en conjuntos no acotados`,
    r`No está bien definida`
  ],
  correcta: 0,
  why: r`Es el Ejercicio 14: $J_*(E)=J_*(\overline{E})$, así que el contenido de Jordan no distingue un conjunto de su clausura. Toda la teoría vive en el salto finito $\to$ numerable.`,
  refs: ['def-medida-exterior'] },

{ id: 'c-obs1', mazo: 'exterior', tipo: 'basica', dif: 1,
  q: r`**Observación 1** sobre $m_*$.`,
  a: r`**Monotonía**: si $E_1\subset E_2$ entonces $m_*(E_1)\le m_*(E_2)$.`,
  why: r`Todo recubrimiento de $E_2$ recubre $E_1$: el ínfimo de $E_1$ se toma sobre más candidatos.`,
  refs: ['obs-1'] },

{ id: 'c-obs2', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`**Observación 2** sobre $m_*$.`,
  a: r`**Subaditividad numerable**: $m_*\left(\bigcup_{j=1}^\infty E_j\right) \le \sum_{j=1}^{\infty} m_*(E_j)$.`,
  why: r`Truco del $\varepsilon 2^{-j}$: recubre $E_j$ pagando a lo sumo $m_*(E_j)+\varepsilon 2^{-j}$ y junta todos los recubrimientos.`,
  refs: ['obs-2'] },

{ id: 'c-obs3', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`**Observación 3** sobre $m_*$ (regularidad exterior).`,
  a: r`$$m_*(E) = \inf\{\, m_*(\mathcal{O}) \;:\; E\subset\mathcal{O},\ \mathcal{O} \text{ abierto}\,\}.$$`,
  why: r`Se agranda cada cubo del recubrimiento a un cubo abierto pagando $\varepsilon 2^{-j}$ extra.`,
  refs: ['obs-3'] },

{ id: 'c-obs3-trampa', mazo: 'exterior', tipo: 'vf', dif: 4,
  q: r`Por la Observación 3, para todo $E$ existe un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)\le\varepsilon$.`,
  correcta: false,
  a: r`**Falso, y es el error clásico del capítulo.** La Observación 3 solo da $m_*(\mathcal{O}) \le m_*(E)+\varepsilon$, una desigualdad entre **números**. Que la **diferencia de conjuntos** $\mathcal{O}\smallsetminus E$ sea pequeña es precisamente la **definición de medibilidad**, y no vale para todo $E$.`,
  why: r`Si valiera para todo $E$, todo conjunto sería medible — y el conjunto de Vitali demuestra que eso es falso.`,
  refs: ['obs-3', 'def-medible'] },

{ id: 'c-obs4', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`**Observación 4** sobre $m_*$: ¿cuándo hay aditividad exacta para dos conjuntos?`,
  a: r`Si $E = E_1\cup E_2$ con $d(E_1,E_2) > 0$, entonces $m_*(E) = m_*(E_1)+m_*(E_2)$.`,
  why: r`Con distancia positiva se pueden usar cubos de diámetro menor que $d(E_1,E_2)$, y ninguno toca a los dos conjuntos: el recubrimiento se parte limpiamente.`,
  refs: ['obs-4'] },

{ id: 'c-obs4-trampa', mazo: 'exterior', tipo: 'vf', dif: 2,
  q: r`En la Observación 4 basta con que $E_1$ y $E_2$ sean disjuntos.`,
  correcta: false,
  a: r`**Falso.** Hace falta **distancia positiva**. Los racionales y los irracionales de $[0,1]$ son disjuntos y están a distancia $0$; la conclusión falla en general (Ejercicio 33).`,
  why: r`El argumento necesita cubos más pequeños que la separación. Sin separación no hay tamaño que sirva.`,
  refs: ['obs-4'] },

{ id: 'c-obs5', mazo: 'exterior', tipo: 'basica', dif: 3,
  q: r`**Observación 5** sobre $m_*$.`,
  a: r`Si $E = \bigcup_{j=1}^\infty Q_j$ es unión **numerable casi disjunta de cubos**, entonces $m_*(E)=\sum_j |Q_j|$.`,
  why: r`Junto con el Teorema 1.4 esto dice que la medida exterior de un abierto es la suma de los cubos de cualquiera de sus descomposiciones — y que esa suma no depende de la descomposición.`,
  refs: ['obs-5'] },

{ id: 'c-me-cubo', mazo: 'exterior', tipo: 'opcion', dif: 3,
  q: r`Para probar $m_*(Q) \ge |Q|$ con $Q$ un cubo cerrado, ¿qué herramienta es imprescindible?`,
  opciones: [
    r`La **compacidad** de $Q$, para pasar de un recubrimiento numerable a uno finito y aplicar el Lema 1.2`,
    r`La aditividad numerable, que se prueba en §3`,
    r`El teorema de Egorov`,
    r`El axioma de elección`
  ],
  correcta: 0,
  why: r`Se agranda cada $Q_j$ a un cubo abierto $S_j$ con $|S_j|\le(1+\varepsilon)|Q_j|$, se extrae subrecubrimiento finito por compacidad, se aplica el Lema 1.2 y se hace $\varepsilon\to0$.`,
  refs: ['lema-1.2'] },

{ id: 'c-me-numerable', mazo: 'exterior', tipo: 'basica', dif: 1,
  q: r`¿Cuánto vale $m_*(E)$ si $E$ es numerable?`,
  a: r`$0$. Al $j$-ésimo punto se le asigna un cubo de volumen $\varepsilon 2^{-j}$; el total es $\le\varepsilon$ para todo $\varepsilon$.`,
  why: r`En particular $m_*(\mathbb{Q}^d)=0$. Cuidado: el recíproco es falso — $\mathcal{C}$ tiene medida $0$ y no es numerable.`,
  refs: ['obs-2'] },

/* ===================== §3 · Conjuntos medibles ===================== */
{ id: 'c-def-medible', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`Define **conjunto medible Lebesgue** (definición del texto).`,
  a: r`$E$ es medible si para todo $\varepsilon>0$ existe un **abierto** $\mathcal{O}\supset E$ con $$m_*(\mathcal{O}\smallsetminus E)\le\varepsilon.$$ Entonces $m(E) := m_*(E)$.`,
  why: r`Lo pequeño es la **diferencia de conjuntos**, no la diferencia de números. Esa es toda la diferencia con la Observación 3.`,
  refs: ['def-medible'] },

{ id: 'c-props-sigma', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`Enumera las cinco propiedades que hacen de los medibles una σ-álgebra.`,
  a: r`**1.** Los abiertos son medibles. **2.** Medida exterior nula $\Rightarrow$ medible. **3.** Uniones numerables. **4.** Cerrados y complementos. **5.** Intersecciones numerables.`,
  why: r`Juntas: es una σ-álgebra que contiene a los borelianos y además es **completa** (por la Propiedad 2).`,
  refs: ['prop-3-3', 'prop-3-4'] },

{ id: 'c-completa', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`¿Qué significa que la medida de Lebesgue sea **completa**, y qué propiedad lo garantiza?`,
  a: r`Que **todo subconjunto de un conjunto de medida nula es medible** (y de medida nula). Lo garantiza la Propiedad 2: $m_*(E)=0 \Rightarrow E$ medible.`,
  why: r`La σ-álgebra de Borel **no** es completa. Por eso hay medibles Lebesgue que no son borelianos (Ejercicio 35).`,
  refs: ['prop-3-2'] },

{ id: 'c-lema31', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`**Lema 3.1.** Si $F$ es cerrado, $K$ compacto y son disjuntos, ¿qué se concluye?`,
  a: r`$d(F,K) > 0$.`,
  why: r`Es lo que permite aplicar la Observación 4 en las demostraciones de la Propiedad 4 y del Teorema 3.2.`,
  refs: ['lema-3.1'] },

{ id: 'c-lema31-trampa', mazo: 'medibles', tipo: 'vf', dif: 2,
  q: r`Dos conjuntos cerrados disjuntos de $\mathbb{R}^d$ están siempre a distancia positiva.`,
  correcta: false,
  a: r`**Falso.** En $\mathbb{R}^2$, la hipérbola $\{xy=1\}$ y el eje $\{y=0\}$ son cerrados, disjuntos y a distancia $0$. Hace falta que **uno sea compacto**.`,
  why: r`En la demostración del Lema 3.1 la compacidad se usa para extraer un subrecubrimiento finito y tomar el mínimo de los radios.`,
  refs: ['lema-3.1'] },

{ id: 'c-thm32', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`**Teorema 3.2** (el teorema fundamental del capítulo).`,
  a: r`Si $\{E_j\}$ son medibles y **disjuntos dos a dos**, entonces $$m\left(\bigcup_{j=1}^{\infty}E_j\right) = \sum_{j=1}^{\infty} m(E_j).$$`,
  why: r`Se aproxima cada $E_j$ **desde dentro** por cerrados $F_j$; los $F_j$ acotados son compactos disjuntos, luego a distancia positiva (Lema 3.1), y ahí la Observación 4 da aditividad exacta.`,
  refs: ['thm-3.2'] },

{ id: 'c-thm32-hip', mazo: 'medibles', tipo: 'opcion', dif: 3,
  q: r`¿Qué hipótesis del Teorema 3.2 falla en el contraejemplo del Ejercicio 33 ($E_1=\mathcal{N}$, $E_2=\mathcal{N}^c$)?`,
  opciones: [
    r`La **medibilidad**: los conjuntos son disjuntos, pero $\mathcal{N}$ no es medible`,
    r`La disjunción`,
    r`La numerabilidad de la familia`,
    r`Que la medida sea finita`
  ],
  correcta: 0,
  why: r`$m_*(\mathcal{N}) + m_*(\mathcal{N}^c) > 1 = m_*(\mathcal{N}\cup\mathcal{N}^c)$: sin medibilidad la subaditividad es **estricta**.`,
  refs: ['thm-3.2'] },

{ id: 'c-cor33', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`**Corolario 3.3** (continuidad de la medida).`,
  a: r`**(i)** Si $E_k\nearrow E$, entonces $m(E)=\lim_N m(E_N)$.
  **(ii)** Si $E_k\searrow E$ **y $m(E_k)<\infty$ para algún $k$**, entonces $m(E)=\lim_N m(E_N)$.`,
  why: r`(i) se prueba disjuntando: $G_k=E_k\smallsetminus E_{k-1}$. (ii) se reduce a (i) pasando a $E_1\smallsetminus E_k$.`,
  refs: ['cor-3.3'] },

{ id: 'c-cor33-trampa', mazo: 'medibles', tipo: 'vf', dif: 3,
  q: r`Si $E_k\searrow E$ con todos los $E_k$ medibles, entonces $m(E)=\lim_k m(E_k)$.`,
  correcta: false,
  a: r`**Falso sin la hipótesis de medida finita.** Con $E_k=(k,\infty)\subset\mathbb{R}$: $E_k\searrow\emptyset$, pero $m(E_k)=\infty$ para todo $k$ y $m(\emptyset)=0$.`,
  why: r`En la demostración se cancela $m(E_1)$ al final, y $\infty-\infty$ no se cancela.`,
  refs: ['cor-3.3'] },

{ id: 'c-thm34', mazo: 'medibles', tipo: 'basica', dif: 3,
  q: r`**Teorema 3.4.** Enuncia los cuatro apartados de aproximación.`,
  a: r`Para $E$ medible y $\varepsilon>0$:
  **(i)** abierto $\mathcal{O}\supset E$ con $m(\mathcal{O}\smallsetminus E)\le\varepsilon$;
  **(ii)** cerrado $F\subset E$ con $m(E\smallsetminus F)\le\varepsilon$;
  **(iii)** si $m(E)<\infty$, compacto $K\subset E$ con $m(E\smallsetminus K)\le\varepsilon$;
  **(iv)** si $m(E)<\infty$, cubos $Q_1,\dots,Q_N$ con $m\big(E\triangle\bigcup_{j\le N}Q_j\big)\le\varepsilon$.`,
  why: r`(iv) es el **primer principio de Littlewood**: todo medible de medida finita es casi una unión finita de intervalos.`,
  refs: ['thm-3.4'] },

{ id: 'c-thm34-hip', mazo: 'medibles', tipo: 'opcion', dif: 3,
  q: r`¿Cuáles apartados del Teorema 3.4 necesitan $m(E)<\infty$?`,
  opciones: [
    r`(iii) y (iv)`,
    r`Solo (iv)`,
    r`Todos`,
    r`Ninguno`
  ],
  correcta: 0,
  why: r`Para (iv) es evidente: una unión **finita** de cubos tiene medida finita, así que nunca aproximaría a $\mathbb{R}^d$. Para (iii), un compacto es acotado.`,
  refs: ['thm-3.4'] },

{ id: 'c-gdelta', mazo: 'medibles', tipo: 'basica', dif: 2,
  q: r`¿Qué son un conjunto $G_\delta$ y un conjunto $F_\sigma$?`,
  a: r`$G_\delta$ = intersección **numerable de abiertos**. $F_\sigma$ = unión **numerable de cerrados**.`,
  why: r`Regla mnemotécnica: $G$ de *Gebiet* (abierto) con $\delta$ de *Durchschnitt* (intersección); $F$ de *fermé* (cerrado) con $\sigma$ de *somme* (unión).`,
  refs: ['cor-3.5'] },

{ id: 'c-cor35', mazo: 'medibles', tipo: 'basica', dif: 3,
  q: r`**Corolario 3.5.** Caracteriza la medibilidad vía $G_\delta$ / $F_\sigma$.`,
  a: r`$E$ es medible $\iff$ difiere de un $G_\delta$ en un conjunto de medida nula $\iff$ difiere de un $F_\sigma$ en un conjunto de medida nula.`,
  why: r`Es decir: la σ-álgebra de Lebesgue es exactamente **la de Borel completada**. Medible = boreliano $\pm$ nulo, ni un conjunto más.`,
  refs: ['cor-3.5'] },

{ id: 'c-invariancia', mazo: 'medibles', tipo: 'basica', dif: 1,
  q: r`¿Cómo se comporta $m$ frente a traslaciones, dilataciones y reflexiones?`,
  a: r`$m(E+h)=m(E)$, $\quad m(\delta E)=\delta^d m(E)$, $\quad m(-E)=m(E)$.`,
  why: r`Todas salen de que estas transformaciones llevan cubos en cubos escalando el volumen por el factor correspondiente. La invariancia por traslación es la que mata al conjunto de Vitali.`,
  refs: [] },

{ id: 'c-borel-lebesgue', mazo: 'medibles', tipo: 'vf', dif: 3,
  q: r`Todo conjunto medible Lebesgue es boreliano.`,
  correcta: false,
  a: r`**Falso.** Todo boreliano es medible Lebesgue, pero no al revés: el Ejercicio 35 construye un medible Lebesgue que no es boreliano, usando un homeomorfismo entre un Cantor gordo y uno nulo.`,
  why: r`La razón estructural: Lebesgue es **completa** (Propiedad 2) y Borel no. Hay $2^{\mathfrak{c}}$ medibles Lebesgue y solo $\mathfrak{c}$ borelianos.`,
  refs: ['cor-3.5', 'prop-3-2'] },

/* ===================== §3 · No medibles ===================== */
{ id: 'c-vitali-def', mazo: 'vitali', tipo: 'basica', dif: 2,
  q: r`¿Cómo se construye el conjunto de Vitali $\mathcal{N}$?`,
  a: r`En $[0,1]$ se define $x\sim y \iff x-y\in\mathbb{Q}$. Por el **axioma de elección**, $\mathcal{N}$ toma exactamente **un elemento de cada clase de equivalencia**.`,
  why: r`No hay receta explícita: el axioma de elección lo produce sin describirlo. Esa opacidad es lo que le permite ser patológico.`,
  refs: ['def-vitali'] },

{ id: 'c-vitali-demo', mazo: 'vitali', tipo: 'basica', dif: 3,
  q: r`Esboza la demostración de que $\mathcal{N}$ no es medible.`,
  a: r`Los trasladados $\mathcal{N}_k = \mathcal{N}+r_k$ por los racionales $r_k\in[-1,1]$ son **disjuntos** y cumplen $[0,1]\subset\bigcup_k\mathcal{N}_k\subset[-1,2]$. Si $\mathcal{N}$ fuera medible, la aditividad numerable daría $1\le\sum_{k=1}^{\infty}m(\mathcal{N})\le 3$ — imposible: la serie vale $0$ o $\infty$.`,
  why: r`Los tres ingredientes son insustituibles: axioma de elección, invariancia por traslación y aditividad **numerable**.`,
  refs: ['thm-3.6'] },

{ id: 'c-vitali-ingredientes', mazo: 'vitali', tipo: 'opcion', dif: 3,
  q: r`¿Cuál de estas propiedades **no** se usa en la demostración del Teorema 3.6?`,
  opciones: [
    r`La regularidad exterior (Observación 3)`,
    r`La invariancia por traslación de $m$`,
    r`La aditividad numerable (Teorema 3.2)`,
    r`El axioma de elección`
  ],
  correcta: 0,
  why: r`Solo hacen falta: elección (para construir $\mathcal{N}$), traslación (para que todos los $\mathcal{N}_k$ midan lo mismo) y aditividad numerable (para sumar). Cualquier medida con esas tres propiedades no puede medirlo todo.`,
  refs: ['thm-3.6'] },

{ id: 'c-subconjuntos-N', mazo: 'vitali', tipo: 'basica', dif: 3,
  q: r`¿Qué dice el Ejercicio 32 sobre los conjuntos no medibles?`,
  a: r`**(a)** Todo subconjunto **medible** de $\mathcal{N}$ tiene medida $0$. **(b)** Todo conjunto $G$ con $m_*(G)>0$ **contiene** un subconjunto no medible.`,
  why: r`Es decir: los no medibles están por todas partes. Lo raro no es encontrarlos, es evitarlos.`,
  refs: ['thm-3.6'] },

{ id: 'c-me-no-aditiva', mazo: 'vitali', tipo: 'basica', dif: 3,
  q: r`Da un par de conjuntos **disjuntos** con $m_*(E_1)+m_*(E_2) \ne m_*(E_1\cup E_2)$.`,
  a: r`$E_1=\mathcal{N}$ y $E_2 = [0,1]\smallsetminus\mathcal{N}$. Se prueba que $m_*(E_2)=1$ y $m_*(E_1)>0$, luego la suma es $>1 = m_*([0,1])$ (Ejercicio 33).`,
  why: r`Este es **el** motivo de existir de §3: $m_*$ no es aditiva, y no se puede arreglar. La solución es restringir el dominio a los medibles.`,
  refs: ['thm-3.6', 'obs-2'] },

/* ===================== §4 · Funciones medibles ===================== */
{ id: 'c-def-fmedible', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`Define **función medible** $f:E\to[-\infty,\infty]$.`,
  a: r`Para todo $a\in\mathbb{R}$, el conjunto $\{x\in E : f(x)<a\}$ es medible.`,
  why: r`Es equivalente a pedirlo con $\le$, $>$ o $\ge$, o a que $f^{-1}(\mathcal{O})$ sea medible para todo abierto $\mathcal{O}$. Solo se exige regularidad de los **conjuntos de nivel**, ninguna en $f$.`,
  refs: ['def-funcion-medible'] },

{ id: 'c-simple-vs-step', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`Distingue función **escalonada** de función **simple**.`,
  a: r`Ambas son $\sum_{k=1}^N a_k\chi_{E_k}$ con suma finita. En la **escalonada** los $E_k$ son **rectángulos**; en la **simple** son medibles cualesquiera de medida finita.`,
  why: r`Simple $\supsetneq$ escalonada: $\chi_{\mathcal{C}}$ es simple pero no escalonada. Por eso el Teorema 4.3 solo consigue convergencia en c.t.p.`,
  refs: [] },

{ id: 'c-cierre-limites', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`¿Cuál es la propiedad de cierre que hace tan útiles a las funciones medibles?`,
  a: r`Si $f_n$ son medibles y $f_n\to f$ **puntualmente**, entonces $f$ es medible. También $\sup_n f_n$, $\inf_n f_n$, $\limsup$ y $\liminf$ son medibles.`,
  why: r`Las funciones **continuas no** tienen esta propiedad. Es la razón estructural de que la integral de Lebesgue tenga buenos teoremas de convergencia.`,
  refs: [] },

{ id: 'c-sup-medible', mazo: 'funciones', tipo: 'opcion', dif: 3,
  q: r`¿Por qué $\sup_n f_n$ es medible cuando cada $f_n$ lo es?`,
  opciones: [
    r`Porque $\{\sup_n f_n > a\} = \bigcup_n \{f_n > a\}$, unión numerable de medibles`,
    r`Porque el supremo de funciones continuas es continuo`,
    r`Por el teorema de Egorov`,
    r`Porque $\sup_n f_n$ es siempre acotada`
  ],
  correcta: 0,
  why: r`Ojo al detalle: con $\ge$ en vez de $>$ la identidad **falla** (el sup podría alcanzarse solo en el límite). Hay que usar la desigualdad estricta.`,
  refs: [] },

{ id: 'c-thm41', mazo: 'funciones', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.1.** ¿Cómo se aproxima $f\ge0$ medible?`,
  a: r`Por una sucesión **creciente** de funciones **simples** no negativas: $\varphi_k\le\varphi_{k+1}$ y $\varphi_k(x)\to f(x)$ **para todo $x$**.`,
  why: r`Truncar (en el cubo $Q_k$ y en el valor $k$) y rebanar el eje de valores en escalones $2^{-k}$ **redondeando hacia abajo**. Redondear hacia abajo es lo que hace crecer la sucesión.`,
  refs: ['thm-4.1'] },

{ id: 'c-thm41-vs-43', mazo: 'funciones', tipo: 'opcion', dif: 4,
  q: r`¿Por qué el Teorema 4.1 da convergencia en **todo** punto pero el 4.3 solo en **casi todo** punto?`,
  opciones: [
    r`Porque las simples pueden usar conjuntos medibles cualesquiera, mientras que las escalonadas están limitadas a rectángulos y no pueden seguir la geometría de un conjunto como $\mathcal{C}$`,
    r`Porque el 4.3 no supone $f\ge0$`,
    r`Porque el 4.3 usa el axioma de elección`,
    r`Porque en el 4.3 la sucesión no es creciente`
  ],
  correcta: 0,
  why: r`Los conjuntos de nivel de $\varphi_k$ se definen como preimágenes de $f$, así que se ajustan exactamente. Los rectángulos son rígidos.`,
  refs: ['thm-4.1', 'thm-4.3'] },

{ id: 'c-thm42', mazo: 'funciones', tipo: 'basica', dif: 2,
  q: r`**Teorema 4.2.** ¿Y si $f$ tiene signo cualquiera?`,
  a: r`Existen simples $\varphi_k$ con $|\varphi_k|\le|\varphi_{k+1}|$ y $\varphi_k\to f$ en todo punto; en particular $|\varphi_k|\le|f|$.`,
  why: r`Descomponer $f = f^+ - f^-$ con $f^\pm\ge0$ medibles y aplicar el Teorema 4.1 a cada parte.`,
  refs: ['thm-4.2'] },

{ id: 'c-thm43', mazo: 'funciones', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.3.** ¿Qué se consigue con funciones **escalonadas**?`,
  a: r`Existen escalonadas $\psi_k$ con $\psi_k(x)\to f(x)$ **en casi todo punto**.`,
  why: r`Reduce a $\chi_E$ con $m(E)<\infty$ y usa el Teorema 3.4(iv): $E$ es casi una unión finita de cubos.`,
  refs: ['thm-4.3'] },

/* ===================== §4 · Littlewood ===================== */
{ id: 'c-littlewood', mazo: 'littlewood', tipo: 'basica', dif: 2,
  q: r`Enuncia los **tres principios de Littlewood** y di dónde se formalizan.`,
  a: r`**1.** Todo medible es casi una unión finita de intervalos → Teorema 3.4(iv).
  **2.** Toda función medible es casi continua → Lusin (4.5).
  **3.** Toda sucesión convergente de medibles es casi uniformemente convergente → Egorov (4.4).`,
  why: r`En los tres, "casi" significa "salvo un conjunto de medida $\le\varepsilon$", no "salvo un conjunto nulo".`,
  refs: ['thm-3.4', 'thm-4.4', 'thm-4.5'] },

{ id: 'c-egorov', mazo: 'littlewood', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.4 (Egorov).** Enuncia hipótesis y conclusión.`,
  a: r`Si $f_k\to f$ en c.t.p. sobre $E$ medible con **$m(E)<\infty$**, entonces para todo $\varepsilon>0$ existe un **cerrado** $A_\varepsilon\subset E$ con $m(E\smallsetminus A_\varepsilon)\le\varepsilon$ y $f_k\to f$ **uniformemente** en $A_\varepsilon$.`,
  why: r`Se define $E_k^n=\{|f_j-f|<1/n \ \forall j>k\}$, que crece a $E$; por el Corolario 3.3 se elige $k_n$ que deje fuera menos de $2^{-n}$, y se intersecan.`,
  refs: ['thm-4.4'] },

{ id: 'c-egorov-hip', mazo: 'littlewood', tipo: 'vf', dif: 3,
  q: r`Egorov vale igual si $m(E)=\infty$.`,
  correcta: false,
  a: r`**Falso.** Contraejemplo en $\mathbb{R}$: $f_k=\chi_{[k,k+1]}\to 0$ puntualmente, pero la "joroba" viaja a infinito y en ningún conjunto de complemento pequeño la convergencia es uniforme.`,
  why: r`La finitud se usa al aplicar el Corolario 3.3 a los $E_k^n$: sin ella, $m(E\smallsetminus E_k^n)$ no tiene por qué tender a $0$.`,
  refs: ['thm-4.4', 'cor-3.3'] },

{ id: 'c-egorov-cero', mazo: 'littlewood', tipo: 'vf', dif: 3,
  q: r`En Egorov se puede mejorar la conclusión a $m(E\smallsetminus A)=0$.`,
  correcta: false,
  a: r`**Falso.** Con $f_k = x^k$ en $[0,1]$, la convergencia a $\chi_{\{1\}}$ nunca es uniforme en un conjunto de complemento nulo: hace falta quitar un entorno de $1$, que tiene medida positiva.`,
  why: r`Por eso el principio dice "casi uniformemente" con $\varepsilon$, no "uniformemente salvo un nulo".`,
  refs: ['thm-4.4'] },

{ id: 'c-lusin', mazo: 'littlewood', tipo: 'basica', dif: 3,
  q: r`**Teorema 4.5 (Lusin).** Enuncia hipótesis y conclusión.`,
  a: r`Si $f$ es medible y **de valores finitos** en $E$ con $m(E)<\infty$, entonces para todo $\varepsilon>0$ existe un **cerrado** $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$ y **$f|_{F_\varepsilon}$ continua**.`,
  why: r`Escalonadas ($\to$ Teorema 4.3) + quitar los bordes de sus rectángulos + Egorov para que la convergencia sea uniforme. Límite uniforme de continuas es continua.`,
  refs: ['thm-4.5'] },

{ id: 'c-lusin-trampa', mazo: 'littlewood', tipo: 'vf', dif: 4,
  q: r`Lusin dice que $f$ es continua **en los puntos** de $F_\varepsilon$.`,
  correcta: false,
  a: r`**Falso.** Dice que **la restricción** $f|_{F_\varepsilon}$ es continua, que es más débil. Ejemplo: $\chi_{\mathbb{Q}}$ restringida a los irracionales es idénticamente $0$ (continua), pero $\chi_{\mathbb{Q}}$ no es continua en ningún punto de $\mathbb{R}$.`,
  why: r`La restricción solo ve los puntos de $F_\varepsilon$; los puntos de alrededor, donde $f$ salta, quedan fuera del dominio.`,
  refs: ['thm-4.5'] },

{ id: 'c-lusin-orden', mazo: 'littlewood', tipo: 'opcion', dif: 4,
  q: r`En la cadena de dependencias, ¿qué orden es el correcto?`,
  opciones: [
    r`Teorema 3.4 → Teorema 4.3 → Egorov → Lusin`,
    r`Lusin → Egorov → Teorema 4.3`,
    r`Egorov → Teorema 3.4 → Lusin`,
    r`Teorema 4.1 → Lusin → Egorov`
  ],
  correcta: 0,
  why: r`Lusin usa 4.3 (escalonadas) **y** Egorov (uniformidad); Egorov usa el Corolario 3.3 y el Teorema 3.4(ii); y 4.3 usa el Teorema 3.4(iv).`,
  refs: ['thm-4.3', 'thm-4.4', 'thm-4.5'] },

/* ===================== §5 · Brunn–Minkowski ===================== */
{ id: 'c-bm', mazo: 'brunn', tipo: 'basica', dif: 3,
  q: r`**Teorema 5.1 (Brunn–Minkowski).** Enuncia hipótesis y conclusión.`,
  a: r`Si $A$, $B$ y **$A+B$** son medibles en $\mathbb{R}^d$, entonces $$m(A+B)^{1/d} \ge m(A)^{1/d} + m(B)^{1/d}.$$`,
  why: r`La hipótesis "$A+B$ medible" no se puede quitar: la suma de dos medibles puede no serlo. Con $A$, $B$ abiertos o compactos es automática.`,
  refs: ['thm-5.1'] },

{ id: 'c-bm-exponente', mazo: 'brunn', tipo: 'opcion', dif: 3,
  q: r`¿Por qué aparece el exponente $1/d$ en Brunn–Minkowski?`,
  opciones: [
    r`Porque $m(\delta E)=\delta^d m(E)$, así que $m^{1/d}$ es homogénea de grado $1$: se comporta como una longitud`,
    r`Porque hay $d$ coordenadas que sumar`,
    r`Porque es lo que sale de la desigualdad de Cauchy–Schwarz`,
    r`Porque garantiza que ambos lados sean finitos`
  ],
  correcta: 0,
  why: r`Con ese exponente, $E\mapsto m(E)^{1/d}$ resulta **cóncava** respecto de la suma de Minkowski, exactamente como lo sería una norma.`,
  refs: ['thm-5.1'] },

{ id: 'c-bm-escalera', mazo: 'brunn', tipo: 'basica', dif: 4,
  q: r`¿Cuáles son los peldaños de la demostración de Brunn–Minkowski?`,
  a: r`**1.** Rectángulos (es AM–GM puro, Ejercicio 39). **2.** Uniones finitas de rectángulos casi disjuntos (inducción cortando por un hiperplano de coordenada). **3.** Abiertos (Teorema 1.4). **4.** Compactos. **5.** Medibles (Teorema 3.4(iii)).`,
  why: r`Es el patrón típico del capítulo: probarlo en lo simple y subir por los teoremas de aproximación.`,
  refs: ['thm-5.1'] },

{ id: 'c-suma-nulos', mazo: 'brunn', tipo: 'vf', dif: 3,
  q: r`Si $m(A)=m(B)=0$, entonces $m(A+B)=0$.`,
  correcta: false,
  a: r`**Falso.** Con $A=\mathcal{C}$ y $B=\mathcal{C}/2$ se tiene $A+B\supset[0,1]$, luego $m(A+B)\ge1$ (Ejercicio 20).`,
  why: r`La descomposición ternaria $a_k = b_k + c_k$ con $b_k\in\{0,2\}$, $c_k\in\{0,1\}$ lo hace explícito. La suma de conjuntos no respeta los conjuntos nulos.`,
  refs: ['def-suma-conjuntos'] },

{ id: 'c-suma-medible', mazo: 'brunn', tipo: 'vf', dif: 3,
  q: r`Si $A$ y $B$ son cerrados, entonces $A+B$ es cerrado.`,
  correcta: false,
  a: r`**Falso**, pero $A+B$ sí es un $F_\sigma$ y por tanto **medible** (Ejercicio 19). Contraejemplo en $\mathbb{R}$: $A=\mathbb{Z}$ y $B=\{n+1/n : n\ge2\}$.`,
  why: r`$A+B=\bigcup_{n,m}(A_n+B_m)$ con $A_n$, $B_m$ compactos, y la suma de compactos es compacta.`,
  refs: ['def-suma-conjuntos'] },

{ id: 'c-isoperimetrica', mazo: 'brunn', tipo: 'basica', dif: 3,
  q: r`¿Qué consecuencia geométrica famosa se deduce de Brunn–Minkowski?`,
  a: r`La **desigualdad isoperimétrica**: entre todos los conjuntos de volumen dado, la **bola** minimiza el área de superficie.`,
  why: r`Se aplica BM a $A$ y $\overline{B_\delta}$, se usa $(1+t)^d\ge1+dt$ y se hace $\delta\to0$. La igualdad corresponde al caso homotético.`,
  refs: ['thm-5.1'] },

/* ===================== Síntesis / transversales ===================== */
{ id: 'c-cadena', mazo: 'medibles', tipo: 'opcion', dif: 4,
  q: r`¿Cuál es la dependencia lógica correcta para el Teorema 3.2 (aditividad numerable)?`,
  opciones: [
    r`Definición de medible → cerrado $F_j\subset E_j$ → Lema 3.1 (distancia positiva) → Observación 4 (aditividad) → límite`,
    r`Teorema 1.3 → Observación 5 → Corolario 3.3`,
    r`Egorov → Teorema 3.4 → Observación 2`,
    r`Corolario 3.5 → Propiedad 2 → Observación 1`
  ],
  correcta: 0,
  why: r`Toda la gracia está en aproximar **desde dentro** por cerrados: los cerrados acotados son compactos, los compactos disjuntos están a distancia positiva, y ahí sí hay aditividad exacta.`,
  refs: ['thm-3.2'] },

{ id: 'c-medida-cero-num', mazo: 'exterior', tipo: 'vf', dif: 2,
  q: r`Un conjunto de medida cero es necesariamente numerable.`,
  correcta: false,
  a: r`**Falso.** El conjunto de Cantor tiene medida $0$ y el cardinal del continuo.`,
  why: r`La implicación cierta es la otra: numerable $\Rightarrow$ medida $0$. El recíproco falla estrepitosamente.`,
  refs: [] },

{ id: 'c-eps2j', mazo: 'exterior', tipo: 'basica', dif: 2,
  q: r`¿Qué es el "truco del $\varepsilon 2^{-j}$" y dónde aparece?`,
  a: r`Repartir un presupuesto total $\varepsilon$ entre infinitos objetos dando $\varepsilon 2^{-j}$ al $j$-ésimo, porque $\sum_j \varepsilon2^{-j}=\varepsilon$.`,
  why: r`Aparece en: $m_*$ de un numerable, Observación 2, Observación 3, Observación 5, Propiedad 3, Teorema 3.2, Egorov… Es **el** truco del capítulo.`,
  refs: ['obs-2', 'obs-3', 'thm-3.2'] },

{ id: 'c-dentro-fuera', mazo: 'medibles', tipo: 'basica', dif: 3,
  q: r`En este capítulo, ¿cuándo se aproxima **desde fuera** (abiertos) y cuándo **desde dentro** (cerrados/compactos)?`,
  a: r`**Desde fuera** para *definir* (medida exterior, definición de medibilidad, Observación 3). **Desde dentro** para *demostrar aditividad*, porque los cerrados acotados son compactos y los compactos disjuntos están a distancia positiva.`,
  why: r`Ese cambio de dirección es el motor del Teorema 3.2 y reaparece en Egorov, Lusin y Brunn–Minkowski.`,
  refs: ['thm-3.2', 'thm-3.4'] }
];

/* ------------------------------------------------------------ tarjetas automáticas */

const MAZO_POR_SECCION = { s1: 'cubos', s2: 'exterior', s3: 'medibles', s4: 'funciones', s5: 'brunn' };

/**
 * Deriva tarjetas del propio contenido, de tres formas:
 *  · directa  — «¿Qué dice X?» → enunciado (solo si nadie lo pregunta ya a mano)
 *  · inversa  — enunciado → «¿qué resultado es?» (reconocerlo al verlo)
 *  · idea     — «¿cuál es la idea de la demostración?» → idea
 * Las tres son patrones distintos de recuerdo, no repeticiones.
 */
function cartasAutomaticas() {
  // Un teorema "ya se pregunta directamente" si alguna tarjeta básica escrita
  // a mano lo tiene como primera referencia.
  const preguntadosDirecto = new Set(
    CARTAS.filter(c => c.tipo === 'basica' && (c.refs || []).length)
          .map(c => c.refs[0])
  );

  const out = [];

  for (const sec of SECCIONES) {
    const mazo = MAZO_POR_SECCION[sec.id] || 'medibles';

    for (const b of sec.bloques) {
      if (b.t !== 'thm' || !b.id || !b.enunciado) continue;
      const etiqueta = etiquetaRef(b.id);

      if (!preguntadosDirecto.has(b.id)) {
        out.push({
          id: 'auto-' + b.id, mazo, tipo: 'basica', dif: 2, auto: true,
          q: `¿Qué dice el **${etiqueta}**?`,
          a: b.enunciado,
          why: b.idea || '',
          refs: [b.id]
        });
      }

      // Inversa: reconocer el resultado a partir del enunciado.
      if (b.nombre) {
        out.push({
          id: 'inv-' + b.id, mazo, tipo: 'basica', dif: 3, auto: true,
          q: `¿Qué resultado del capítulo es este?\n\n${b.enunciado}`,
          a: `**${etiqueta}**`,
          why: b.trampa || b.idea || '',
          refs: [b.id]
        });
      }

      // Idea de la demostración.
      if (b.idea) {
        out.push({
          id: 'idea-' + b.id, mazo, tipo: 'basica', dif: 3, auto: true,
          q: `¿Cuál es **la idea de la demostración** del ${etiqueta}?`,
          a: b.idea,
          why: (b.demo || []).length ? `La demostración completa tiene ${b.demo.length} pasos; ábrela en la sección para repasarlos.` : '',
          refs: [b.id]
        });
      }
    }
  }
  return out;
}

/** Normaliza: toda tarjeta debe tener respuesta visible al revelar. */
function normalizar(c) {
  if (c.tipo === 'opcion' && !c.a) {
    return Object.assign({}, c, { a: `**${'ABCD'[c.correcta]}.** ${c.opciones[c.correcta]}` });
  }
  if (c.tipo === 'vf' && !c.a) {
    return Object.assign({}, c, { a: c.correcta ? '**Verdadero.**' : '**Falso.**' });
  }
  return c;
}

/** Mazo completo, listo para el motor de SRS. */
const TODAS = (() => {
  const lista = CARTAS.concat(cartasAutomaticas()).map(normalizar);
  const vistos = new Set();
  return lista.filter(c => {
    if (vistos.has(c.id)) { console.warn('Tarjeta duplicada:', c.id); return false; }
    vistos.add(c.id);
    return true;
  });
})();
const POR_ID = new Map(TODAS.map(c => [c.id, c]));
function cartasDeMazo(mazo) {
  return mazo && mazo !== 'todos' ? TODAS.filter(c => c.mazo === mazo) : TODAS.slice();
}

;
/* ============================================================
   store.js — estado persistente (localStorage) + eventos
   Una sola clave versionada para todo el progreso.
   ============================================================ */

const KEY = 'casino-medida:v1';

/* La moneda del juego. Solo se gana resolviendo ejercicios y escalones:
   no hay ingresos por repasar, leer ni por la ruleta. */
const MONEDA = {
  simbolo: '¥',
  ico: '💴',
  nombre: 'yen',
  /** 1250 -> "¥1.250" */
  fmt(n) { return this.simbolo + Math.round(n).toLocaleString('es'); }
};
const RANGOS = [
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
const S = cargar();

let pendiente = null;
function guardar() {
  if (pendiente) return;
  pendiente = setTimeout(() => {
    pendiente = null;
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { console.warn('No se pudo guardar', e); }
  }, 120);
}

/* ------------------------------------------------------------ eventos */

const oyentes = new Map();
function on(evento, fn) {
  if (!oyentes.has(evento)) oyentes.set(evento, new Set());
  oyentes.get(evento).add(fn);
  return () => oyentes.get(evento).delete(fn);
}
function emitir(evento, dato) {
  const set = oyentes.get(evento);
  if (set) for (const fn of set) { try { fn(dato); } catch (e) { console.error(e); } }
}

/* ------------------------------------------------------------ fechas */
function hoyISO(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function diasEntre(aISO, bISO) {
  const a = new Date(aISO + 'T00:00:00');
  const b = new Date(bISO + 'T00:00:00');
  return Math.round((b - a) / 86400000);
}

/** Arranca el día: resetea contadores diarios y actualiza la racha. */
function iniciarDia() {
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
function marcarActividad() {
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
function sumarFichas(n, motivo = '') {
  if (!n) return;
  S.fichas = Math.max(0, S.fichas + n);
  if (n > 0) S.hoy.fichas += n;
  emitir('fichas', { total: S.fichas, delta: n, motivo });
  guardar();
}
function gastarFichas(n) {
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
function marcarEscalon(id) {
  const nuevo = !S.pagados[id];
  S.minis[id] = true;
  S.pagados[id] = true;
  guardar();
  return nuevo;
}

/** Quita la marca. No devuelve nada de lo cobrado — ni lo vuelve a cobrar. */
function desmarcarEscalon(id) {
  delete S.minis[id];
  guardar();
}
function rangoDe(xp) {
  let i = 0;
  for (let k = 0; k < RANGOS.length; k++) if (xp >= RANGOS[k].xp) i = k;
  const actual = RANGOS[i];
  const sig = RANGOS[i + 1] || null;
  const base = actual.xp;
  const techo = sig ? sig.xp : actual.xp;
  const pct = sig ? Math.min(100, ((xp - base) / (techo - base)) * 100) : 100;
  return { nivel: i + 1, ...actual, siguiente: sig, pct, faltan: sig ? techo - xp : 0 };
}
function sumarXP(n) {
  if (!n) return;
  const antes = rangoDe(S.xp).nivel;
  S.xp += n;
  const despues = rangoDe(S.xp);
  emitir('xp', { total: S.xp, delta: n });
  if (despues.nivel > antes) emitir('subida-nivel', despues);
  guardar();
}

/* ------------------------------------------------------------ import/export */
function exportar() {
  return JSON.stringify(S, null, 2);
}
function importar(json) {
  const datos = JSON.parse(json);
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) throw new Error('JSON inválido');
  // Mismo camino que al cargar de localStorage: una copia vieja se migra igual
  // que una partida vieja, en vez de entrar tal cual y dejar huecos.
  Object.keys(S).forEach(k => delete S[k]);
  Object.assign(S, normalizarEstado(datos));
  guardar();
  emitir('importado');
}
function reiniciar() {
  Object.keys(S).forEach(k => delete S[k]);
  Object.assign(S, estadoInicial());
  guardar();
  emitir('importado');
}

;
/* ============================================================
   srs.js — repetición espaciada (SM-2 reducido)
   Calificaciones: 0 Otra vez · 1 Difícil · 2 Bien · 3 Fácil
   ============================================================ */


const MIN = 60 * 1000;
const DIA = 24 * 60 * MIN;
const GRADOS = [
  { g: 0, txt: 'Otra vez', tecla: '1', color: '#ff4d6d', fichas: 0,  xp: 1 },
  { g: 1, txt: 'Difícil',  tecla: '2', color: '#ff9a3c', fichas: 5,  xp: 4 },
  { g: 2, txt: 'Bien',     tecla: '3', color: '#3ee0a5', fichas: 10, xp: 8 },
  { g: 3, txt: 'Fácil',    tecla: '4', color: '#4cc9f0', fichas: 15, xp: 10 }
];

function estadoNuevo() {
  return { ef: 2.5, int: 0, due: 0, reps: 0, lapses: 0, vistas: 0 };
}
function estadoDe(id) {
  return S.srs[id] || null;
}

/** Aplica SM-2 reducido y devuelve el nuevo estado. */
function calificar(id, grado) {
  const prev = S.srs[id] || estadoNuevo();
  const e = Object.assign({}, prev);
  e.vistas += 1;

  if (grado === 0) {
    e.lapses += 1;
    e.reps = 0;
    e.ef = Math.max(1.3, e.ef - 0.2);
    e.int = 0;
    e.due = Date.now() + 8 * MIN;   // vuelve dentro de la misma sesión
  } else {
    e.reps += 1;
    // Ajuste del factor de facilidad
    const q = grado === 1 ? 3 : grado === 2 ? 4 : 5;
    e.ef = Math.max(1.3, e.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

    if (e.reps === 1)      e.int = grado === 1 ? 0.5 : grado === 2 ? 1 : 3;
    else if (e.reps === 2) e.int = grado === 1 ? 1.5 : grado === 2 ? 4 : 7;
    else {
      const factor = grado === 1 ? 1.2 : grado === 3 ? e.ef * 1.3 : e.ef;
      e.int = Math.round(e.int * factor * 10) / 10;
    }
    e.int = Math.min(e.int, 365);
    e.due = Date.now() + e.int * DIA;
  }

  S.srs[id] = e;
  guardar();
  return e;
}

/* ------------------------------------------------------------ selección de la cola */
function esNueva(id) { return !S.srs[id]; }
function estaVencida(id, ahora = Date.now()) {
  const e = S.srs[id];
  return !!e && e.due <= ahora;
}

/** Tarjeta "madura": intervalo de 21 días o más. */
function esMadura(id) {
  const e = S.srs[id];
  return !!e && e.int >= 21;
}
function contadores(mazo = 'todos') {
  const ahora = Date.now();
  const lista = cartasDeMazo(mazo);
  let nuevas = 0, vencidas = 0, maduras = 0, aprendiendo = 0;
  for (const c of lista) {
    const e = S.srs[c.id];
    if (!e) nuevas++;
    else {
      if (e.due <= ahora) vencidas++;
      if (e.int >= 21) maduras++;
      else if (e.reps > 0) aprendiendo++;
    }
  }
  return { total: lista.length, nuevas, vencidas, maduras, aprendiendo };
}

/** Progreso 0..1 de un mazo o sección: fracción de tarjetas ya vistas y no falladas. */
function progreso(mazo = 'todos') {
  const lista = cartasDeMazo(mazo);
  if (!lista.length) return 0;
  let suma = 0;
  for (const c of lista) {
    const e = S.srs[c.id];
    if (!e) continue;
    suma += Math.min(1, e.int / 21);
  }
  return suma / lista.length;
}

function barajar(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Construye la cola de una sesión: primero las vencidas (más atrasadas
 * primero), luego tarjetas nuevas hasta el tope diario.
 */
function construirCola(mazo = 'todos', limite = 24) {
  const ahora = Date.now();
  const lista = cartasDeMazo(mazo);

  const vencidas = lista
    .filter(c => S.srs[c.id] && S.srs[c.id].due <= ahora)
    .sort((a, b) => S.srs[a.id].due - S.srs[b.id].due);

  const cupoNuevas = Math.max(0, S.ajustes.nuevasPorDia - S.hoy.nuevas);
  const nuevas = barajar(lista.filter(c => !S.srs[c.id])).slice(0, cupoNuevas);

  // Intercalar: bloques de 3 vencidas por 1 nueva, para que la sesión no
  // sea un muro de material nuevo ni una lista aburrida de repasos.
  const cola = [];
  let i = 0, j = 0;
  while ((i < vencidas.length || j < nuevas.length) && cola.length < limite) {
    for (let k = 0; k < 3 && i < vencidas.length && cola.length < limite; k++) cola.push(vencidas[i++]);
    if (j < nuevas.length && cola.length < limite) cola.push(nuevas[j++]);
  }
  return cola;
}

/** Si no hay nada vencido, permite un repaso libre (no altera la agenda). */
function colaLibre(mazo = 'todos', limite = 15) {
  return barajar(cartasDeMazo(mazo)).slice(0, limite);
}

;
/* ============================================================
   psico.js — la capa de enganche

   PLAN. Los casinos retienen con un puñado de mecanismos bien
   estudiados. Aquí están implementados, pero apuntados a que la
   acción reforzada sea *resolver matemáticas*, no gastar dinero.
   Cada técnica lleva su nombre real y una nota de para qué sirve.

   El catálogo TECNICAS de abajo es el plan, y además se muestra
   dentro de la app (Ajustes → "Cómo te engancha esto"), porque un
   sistema así solo es honesto si el usuario puede verlo entero y
   apagarlo. El interruptor es S.ajustes.psico.

   Lo que NO se ha copiado del casino, a propósito:
     · Pérdidas. Aquí nunca se resta dinero por fallar: castigar el
       error hace que estudies menos, no más.
     · Cuentas atrás agresivas ni "última oportunidad": la urgencia
       fabricada empuja a repetir sin pensar, que es lo contrario
       de lo que sirve para aprender.
     · Cajas de botín compradas con dinero real. Obvio.
   ============================================================ */
const TECNICAS = [
  { id: 'razon-variable', nombre: 'Refuerzo de razón variable',
    casino: 'La tragamonedas paga cantidades impredecibles. Lo imprevisible engancha mucho más que lo fijo.',
    aqui: 'Cada escalón y cada ejercicio pagan una cantidad base multiplicada por una tirada al azar: casi siempre ×1, a veces ×2 o ×3, rara vez ×10.' },
  { id: 'pity', nombre: 'Protección de mala racha (pity timer)',
    casino: 'Los juegos garantizan un premio gordo si llevas mucho sin ganar, para que no abandones.',
    aqui: 'Si pasas 40 acciones sin premio gordo, el siguiente está garantizado. Nunca te vas de vacío mucho rato.' },
  { id: 'casi', nombre: 'Efecto de casi-premio',
    casino: 'Ver dos sietes y fallar el tercero activa el circuito de recompensa casi como ganar.',
    aqui: 'El medidor de multiplicador se para a veces justo al lado del ×10, y te lo dice. Es la técnica más manipuladora de todas y por eso es la única que no da ninguna ventaja real.' },
  { id: 'bono-diario', nombre: 'Bono por volver, escalado',
    casino: 'El casino online regala fichas por conectarte, más cada día seguido, para crear el hábito.',
    aqui: 'La primera acción de cada día paga un bono que sube con los días seguidos, hasta ¥1.500. Si faltas, vuelve al principio.' },
  { id: 'aversion', nombre: 'Aversión a la pérdida (la racha)',
    casino: 'Duele más perder una racha que ilusiona ganarla. Por eso se enseña siempre en pantalla.',
    aqui: 'La llama de días seguidos está en el HUD, y hay congeladores para no perderla. El miedo a romperla es el motor.' },
  { id: 'zeigarnik', nombre: 'Efecto Zeigarnik (lo inacabado)',
    casino: 'Una partida a medias tira de ti hasta que la cierras.',
    aqui: 'El panel "A medias" enseña los ejercicios con la escalera empezada y sin terminar. Cerrar un bucle abierto pica.' },
  { id: 'dotado', nombre: 'Progreso dotado',
    casino: 'La tarjeta de 10 sellos con 2 ya puestos se completa mucho más que la de 8 vacía.',
    aqui: 'Las misiones del día nacen con el primer paso ya regalado.' },
  { id: 'gradiente', nombre: 'Gradiente de meta',
    casino: 'Cuanto más cerca ves el premio, más aceleras.',
    aqui: 'Cuando te faltan pocos escalones para cerrar una escalera o pocos puntos para la siguiente nota, la app te lo dice con el número exacto.' },
  { id: 'sensorial', nombre: 'Refuerzo sensorial inmediato',
    casino: 'Luz y sonido en cada micro-victoria, sin esperar.',
    aqui: 'Monedas volando, destello de pantalla, el contador del HUD subiendo cifra a cifra y un sonido cuyo tono sube con la racha.' },
  { id: 'anclaje', nombre: 'Anclaje de precios',
    casino: 'La ficha carísima del fondo hace que las demás parezcan razonables.',
    aqui: 'La Suite VIP a ¥12.000 existe sobre todo para que Medianoche a ¥1.500 parezca barata.' }
];

/* ------------------------------------------------------------ ¿activo? */
function activo() {
  return S.ajustes.psico !== false;
}

/* ------------------------------------------------------------ 1 + 2. recompensa variable */

/** Tabla de multiplicadores. `p` son pesos, no probabilidades exactas. */
const RULETA = [
  { mult: 1,  p: 68, etq: '',            tono: '' },
  { mult: 2,  p: 18, etq: 'doble',       tono: 'mint' },
  { mult: 3,  p: 9,  etq: 'triple',      tono: 'mint' },
  { mult: 5,  p: 4,  etq: '¡x5!',        tono: 'gold' },
  { mult: 10, p: 1,  etq: 'PREMIO GORDO', tono: 'gold' }
];

const PITY = 40;   // acciones sin premio gordo tras las que se garantiza

function sortearMult() {
  const total = RULETA.reduce((a, r) => a + r.p, 0);
  let r = Math.random() * total;
  for (const fila of RULETA) {
    r -= fila.p;
    if (r <= 0) return fila;
  }
  return RULETA[0];
}

/**
 * Tira el multiplicador de una recompensa.
 * Devuelve { mult, etq, tono, gordo, casi } — `casi` marca el casi-premio.
 */
function tirarPremio() {
  if (!activo()) return { mult: 1, etq: '', tono: '', gordo: false, casi: false };

  S.psico.desdeGordo = (S.psico.desdeGordo || 0) + 1;

  // Pity timer: tras PITY acciones secas, el gordo está garantizado
  let fila;
  if (S.psico.desdeGordo >= PITY) {
    fila = RULETA[RULETA.length - 1];
  } else {
    fila = sortearMult();
  }

  const gordo = fila.mult >= 10;
  if (gordo) {
    S.psico.desdeGordo = 0;
    S.psico.totalGordos = (S.psico.totalGordos || 0) + 1;
  }

  // Casi-premio: cuando sale ×5 (el escalón justo por debajo del gordo)
  const casi = !gordo && fila.mult === 5;

  guardar();
  return { mult: fila.mult, etq: fila.etq, tono: fila.tono, gordo, casi };
}

/** Cuántas acciones faltan para el gordo garantizado. */
function faltanParaGordo() {
  return Math.max(0, PITY - (S.psico.desdeGordo || 0));
}

/* ------------------------------------------------------------ 4. bono diario */

const ESCALA_BONO = [100, 200, 350, 550, 800, 1100, 1500];
function bonoPendiente() {
  return activo() && S.psico.ultimoBono !== hoyISO();
}

/**
 * En qué peldaño de la escalera caería el bono de hoy. Sube si vienes de ayer
 * y se reinicia si te saltaste un día. `cobrarBono` e `importeBono` tienen que
 * leerlo del mismo sitio: si no, el panel promete una cifra y paga otra.
 */
function peldanoDeHoy() {
  const ayer = new Date(Date.now() - 86400000);
  const seguido = S.psico.ultimoBono === hoyISO(ayer);
  return seguido
    ? Math.min((S.psico.diasBono || 0) + 1, ESCALA_BONO.length - 1)
    : 0;
}

/** Lo que se va a cobrar hoy — el importe de verdad, no el de la última vez. */
function importeBono() {
  return ESCALA_BONO[peldanoDeHoy()];
}

/**
 * Cobra el bono del día. Devuelve {importe, dias} o null si ya estaba cobrado.
 */
function cobrarBono() {
  if (!bonoPendiente()) return null;

  S.psico.diasBono = peldanoDeHoy();
  const importe = ESCALA_BONO[S.psico.diasBono];
  S.psico.ultimoBono = hoyISO();
  guardar();
  sumarFichas(importe, 'bono-diario');
  emitir('bono-diario', { importe, dias: S.psico.diasBono + 1 });
  return { importe, dias: S.psico.diasBono + 1 };
}

/* ------------------------------------------------------------ 5. misiones del día */

const PLANTILLAS = [
  { id: 'escalones', ico: '🪜', meta: 6,  premio: 400,
    txt: n => `Completa ${n} escalones`,        mide: p => p.escalones },
  { id: 'ejercicio', ico: '✍️', meta: 2,  premio: 600,
    txt: n => `Resuelve ${n} ejercicios`,       mide: p => p.ejercicios },
  { id: 'gambler',   ico: '🎰', meta: 10, premio: 350,
    txt: n => `${n} tiradas en el Full Gambler`, mide: p => p.tiradas },
  { id: 'escalera',  ico: '🏁', meta: 1,  premio: 500,
    txt: n => `Cierra ${n} escalera entera`,    mide: p => p.escaleras }
];

/** Progreso del día, contado por quien llama a `apuntar()`. */
function progresoHoy() {
  const m = S.psico.misiones;
  return m.progreso || { escalones: 0, ejercicios: 0, tiradas: 0, escaleras: 0 };
}

/** Genera (o recupera) las misiones de hoy. Tres, elegidas al azar. */
function misionesDeHoy() {
  if (!activo()) return [];
  const hoy = hoyISO();
  const m = S.psico.misiones;

  if (m.fecha !== hoy) {
    const baraja = PLANTILLAS.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    S.psico.misiones = {
      fecha: hoy,
      progreso: { escalones: 0, ejercicios: 0, tiradas: 0, escaleras: 0 },
      lista: baraja.map(p => ({
        id: p.id,
        meta: p.meta,
        // Progreso dotado: el primer paso viene regalado si la meta lo permite
        regalo: p.meta > 1 ? 1 : 0,
        cobrada: false
      }))
    };
    guardar();
  }

  const prog = progresoHoy();
  return S.psico.misiones.lista.map(x => {
    const pl = PLANTILLAS.find(p => p.id === x.id);
    const hecho = Math.min(x.meta, pl.mide(prog) + x.regalo);
    return {
      id: x.id, ico: pl.ico, texto: pl.txt(x.meta), premio: pl.premio,
      meta: x.meta, hecho, regalo: x.regalo,
      lista: hecho >= x.meta, cobrada: x.cobrada
    };
  });
}

/** Suma progreso a las misiones. `que` ∈ escalones|ejercicios|tiradas|escaleras */
function apuntar(que, n = 1) {
  if (!activo()) return;
  misionesDeHoy();                       // asegura que existan las de hoy
  const p = S.psico.misiones.progreso;
  p[que] = (p[que] || 0) + n;
  guardar();
  emitir('misiones');
}

/** Cobra el premio de una misión terminada. Devuelve el importe o 0. */
function cobrarMision(id) {
  const x = (S.psico.misiones.lista || []).find(y => y.id === id);
  if (!x || x.cobrada) return 0;
  const vista = misionesDeHoy().find(y => y.id === id);
  if (!vista || !vista.lista) return 0;
  x.cobrada = true;
  guardar();
  sumarFichas(vista.premio, 'mision');
  emitir('misiones');
  return vista.premio;
}

/* ------------------------------------------------------------ 6. asuntos a medias */

/**
 * Ejercicios con la escalera empezada y sin cerrar, ordenados por lo poco
 * que les falta: primero los que están a un paso (gradiente de meta).
 */
function aMedias(MINIS, minisDe, limite = 4) {
  const salida = [];
  for (const k of Object.keys(MINIS)) {
    if (S.ejercicios[k] === 'resuelto') continue;
    const ms = minisDe(k);
    const hechos = ms.filter(m => S.minis[m.id]).length;
    if (hechos > 0 && hechos < ms.length) {
      salida.push({ k, hechos, total: ms.length, faltan: ms.length - hechos });
    }
  }
  return salida.sort((a, b) => a.faltan - b.faltan).slice(0, limite);
}

;
/* ============================================================
   fx.js — efectos visuales: confeti, lluvia de monedas,
   números flotantes, sacudidas, toasts.
   ============================================================ */

const capa = () => document.getElementById('fxlayer');
const contenedorToasts = () => document.getElementById('toasts');

const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------ toasts */
function toast(texto, { icono = '✨', tono = '', ms = 2600 } = {}) {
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
function flotante(texto, origen, { color = 'var(--gold)', tam = 20 } = {}) {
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
function monedasVolando(origen, cantidad = 8, destino = null) {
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
function lluviaMonedas(cantidad = 60, ms = 3200) {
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
function confeti(cantidad = 90, origenY = 0.32) {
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
function sacudir(el, fuerte = false) {
  if (!el || reducido) return;
  el.classList.remove('fx-shake', 'fx-shake-fuerte');
  void el.offsetWidth;
  el.classList.add(fuerte ? 'fx-shake-fuerte' : 'fx-shake');
  setTimeout(() => el.classList.remove('fx-shake', 'fx-shake-fuerte'), 700);
}
function destello(color = 'rgba(242,193,78,.22)', ms = 420) {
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
function pulsar(el) {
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
function onda(el, ev) {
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
function chispas(el, n = 10, color = 'var(--gold)') {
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
function aro(el, color = 'var(--mint)') {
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
function anuncio(texto, sub = '', { ms = 1500, tono = 'gold' } = {}) {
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
function marcoDorado(ms = 2200) {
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
function contarHasta(el, desde, hasta, { ms = 700, fmt = n => Math.round(n) } = {}) {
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
function panelPremio({ mult, etq, tono, gordo, casi, importe, fmtImporte }) {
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

;
/* ============================================================
   audio.js — casino sintetizado con Web Audio API.
   Cero archivos: todo son osciladores, ruido y envolventes.
   ============================================================ */

let ctx = null;
let master = null;
let compresor = null;
let arrancado = false;

function crear() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();

  compresor = ctx.createDynamicsCompressor();
  compresor.threshold.value = -14;
  compresor.knee.value = 22;
  compresor.ratio.value = 9;
  compresor.attack.value = 0.003;
  compresor.release.value = 0.22;

  master = ctx.createGain();
  master.gain.value = S.ajustes.sonido ? S.ajustes.volumen : 0;

  master.connect(compresor);
  compresor.connect(ctx.destination);
  return ctx;
}

/** Debe llamarse desde un gesto del usuario (política de autoplay). */
function despertar() {
  crear();
  if (ctx && ctx.state === 'suspended') ctx.resume();
  arrancado = true;
}
function silenciado() { return !S.ajustes.sonido; }
function alternarSilencio() {
  S.ajustes.sonido = !S.ajustes.sonido;
  if (master) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(S.ajustes.sonido ? S.ajustes.volumen : 0, t, 0.03);
  }
  guardar();
  if (S.ajustes.sonido) despertar();
  return S.ajustes.sonido;
}
function ponerVolumen(v) {
  S.ajustes.volumen = Math.max(0, Math.min(1, v));
  if (master && S.ajustes.sonido) {
    master.gain.setTargetAtTime(S.ajustes.volumen, ctx.currentTime, 0.03);
  }
  guardar();
}

/* ------------------------------------------------------------ primitivas */

/* Marca de tiempo del último sonido emitido. La usa la capa global de
   interfaz (main.js) para no doblar el sonido cuando la vista ya sonó. */
let ultimo = 0;

function ok() {
  if (!S.ajustes.sonido) return false;
  crear();
  if (!ctx) return false;
  if (ctx.state === 'suspended' && arrancado) ctx.resume();
  if (ctx.state === 'suspended') return false;
  ultimo = Date.now();
  return true;
}

/** Milisegundos desde el último sonido. */
function desdeUltimo() { return Date.now() - ultimo; }

/** ¿Suena la interfaz (clicks, roces, navegación)? Independiente del resto. */
function uiSuena() { return S.ajustes.sonido && S.ajustes.sonidoUI !== false; }

function okUI() { return uiSuena() && ok(); }

function ahora(off = 0) { return ctx.currentTime + off; }

/** Tono con envolvente ADSR simplificada. */
function tono({ freq, freq2, tipo = 'sine', t0 = 0, dur = 0.2, gain = 0.2,
                ataque = 0.005, dest = null, detune = 0 }) {
  const t = ahora(t0);
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = tipo;
  osc.frequency.setValueAtTime(freq, t);
  if (freq2 != null) osc.frequency.exponentialRampToValueAtTime(Math.max(1, freq2), t + dur);
  if (detune) osc.detune.setValueAtTime(detune, t);

  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + ataque);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  osc.connect(g);
  g.connect(dest || master);
  osc.start(t);
  osc.stop(t + dur + 0.05);
  return osc;
}

let bufferRuido = null;
function ruidoBuffer() {
  if (bufferRuido) return bufferRuido;
  const n = ctx.sampleRate * 1.2;
  bufferRuido = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = bufferRuido.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return bufferRuido;
}

/** Golpe de ruido filtrado — sirve para fichas, clicks y whooshes. */
function ruido({ t0 = 0, dur = 0.08, gain = 0.15, freq = 2000, q = 1.2,
                 tipo = 'bandpass', barrido = null }) {
  const t = ahora(t0);
  const src = ctx.createBufferSource();
  src.buffer = ruidoBuffer();
  src.loop = true;

  const filtro = ctx.createBiquadFilter();
  filtro.type = tipo;
  filtro.frequency.setValueAtTime(freq, t);
  if (barrido) filtro.frequency.exponentialRampToValueAtTime(Math.max(60, barrido), t + dur);
  filtro.Q.value = q;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

  src.connect(filtro); filtro.connect(g); g.connect(master);
  src.start(t);
  src.stop(t + dur + 0.05);
}

const SEMI = f => Math.pow(2, f / 12);

/* ------------------------------------------------------------ sonidos */

/** Moneda clásica de máquina: dos tonos brillantes encadenados. */
function moneda(pitch = 0, vol = 1) {
  if (!ok()) return;
  const k = SEMI(pitch);
  tono({ freq: 988 * k, tipo: 'square', dur: 0.07, gain: 0.10 * vol });
  tono({ freq: 1319 * k, tipo: 'square', t0: 0.055, dur: 0.16, gain: 0.11 * vol });
  ruido({ t0: 0, dur: 0.03, gain: 0.05 * vol, freq: 5200, q: 2 });
}

/** Ficha de plástico chocando contra la pila. */
function ficha(vol = 1) {
  if (!ok()) return;
  ruido({ dur: 0.045, gain: 0.13 * vol, freq: 1800 + Math.random() * 900, q: 3.2 });
  tono({ freq: 420 + Math.random() * 120, tipo: 'triangle', dur: 0.05, gain: 0.05 * vol });
}

/** Pila de fichas: varias fichas seguidas. */
function pilaFichas(n = 5) {
  if (!ok()) return;
  for (let i = 0; i < n; i++) {
    setTimeout(() => ficha(0.85), i * 42 + Math.random() * 14);
  }
}

/** Campana de racha: sube un tono por escalón. */
function racha(nivel = 1) {
  if (!ok()) return;
  const base = 660 * SEMI(Math.min(nivel, 14) * 2);
  tono({ freq: base, tipo: 'sine', dur: 0.5, gain: 0.16 });
  tono({ freq: base * 2, tipo: 'sine', dur: 0.36, gain: 0.07 });
  tono({ freq: base * 3.01, tipo: 'sine', dur: 0.22, gain: 0.035 });
  ruido({ dur: 0.05, gain: 0.04, freq: 6500, q: 1 });
}

/** Acierto suave (revelar respuesta correcta). */
function acierto() {
  if (!ok()) return;
  tono({ freq: 784, tipo: 'sine', dur: 0.12, gain: 0.11 });
  tono({ freq: 1175, tipo: 'sine', t0: 0.08, dur: 0.2, gain: 0.09 });
}

/** Fallo: sierra que cae. Corto, no humillante. */
function fallo() {
  if (!ok()) return;
  tono({ freq: 220, freq2: 104, tipo: 'sawtooth', dur: 0.3, gain: 0.10 });
  tono({ freq: 110, freq2: 55, tipo: 'square', dur: 0.26, gain: 0.045 });
}

/** Voltear tarjeta. */
function voltear() {
  if (!ok()) return;
  ruido({ dur: 0.14, gain: 0.07, freq: 900, barrido: 3400, q: .8, tipo: 'bandpass' });
}

/**
 * Click de interfaz. Es el sonido más repetido de toda la app, así que tiene
 * dos capas: el chasquido del contacto y un cuerpo cortísimo que le da peso.
 * Un botón que suena a plástico hueco se deja de pulsar; uno que hace "tock"
 * invita a seguir. Lleva algo de azar en el tono para que 200 clicks seguidos
 * no suenen a metrónomo.
 */
function click() {
  if (!okUI()) return;
  const d = 1 + (Math.random() - 0.5) * 0.06;
  ruido({ dur: 0.018, gain: 0.055, freq: 2600 * d, q: 2 });
  tono({ freq: 640 * d, freq2: 380, tipo: 'triangle', dur: 0.045, gain: 0.035 });
}

/** Botón de acción principal (dorado o grande): el mismo tock, con cuerpo. */
function botonGrande() {
  if (!okUI()) return;
  ruido({ dur: 0.022, gain: 0.07, freq: 2200, q: 1.8 });
  tono({ freq: 420, freq2: 210, tipo: 'triangle', dur: 0.11, gain: 0.075 });
  tono({ freq: 1260, tipo: 'sine', t0: 0.012, dur: 0.07, gain: 0.03 });
}

/** Tick minúsculo: filtros, pestañas, pasos de un deslizador. */
function tick(vol = 1) {
  if (!okUI()) return;
  ruido({ dur: 0.012, gain: 0.04 * vol, freq: 3400 + Math.random() * 800, q: 3 });
}

/* El roce del ratón por encima de un botón. Es lo que hacen las máquinas de
   casino con las luces: responder ANTES de que decidas. Va casi inaudible. */
let ultimoRoce = 0;
function roce() {
  if (!uiSuena()) return;
  const t = Date.now();
  if (t - ultimoRoce < 90) return;      // sin esto, pasar el ratón es metralla
  ultimoRoce = t;
  if (!ok()) return;
  ruido({ dur: 0.014, gain: 0.016, freq: 5200, q: 1.4 });
}

/** Interruptor: dos alturas según encienda o apague. */
function alternar(encendido) {
  if (!okUI()) return;
  ruido({ dur: 0.02, gain: 0.05, freq: 2400, q: 2.4 });
  tono({ freq: encendido ? 520 : 400, freq2: encendido ? 780 : 260,
         tipo: 'triangle', dur: 0.09, gain: 0.06 });
}

/** Desplegar / plegar un panel: barrido de aire en el sentido del gesto. */
function desplegar(abre = true) {
  if (!okUI()) return;
  ruido({ dur: 0.2, gain: 0.05, freq: abre ? 500 : 2600,
          barrido: abre ? 2800 : 400, q: 0.8 });
  tono({ freq: abre ? 300 : 520, freq2: abre ? 520 : 300,
         tipo: 'sine', dur: 0.14, gain: 0.035 });
}

/** Cambio de página: barrido corto, muy por debajo del resto. */
function navegar() {
  if (!okUI()) return;
  ruido({ dur: 0.16, gain: 0.035, freq: 700, barrido: 2600, q: 0.7 });
}

/** Marcar algo como hecho: campanita de dos notas, brevísima. */
function marcar() {
  if (!ok()) return;
  tono({ freq: 1046.5, tipo: 'sine', dur: 0.07, gain: 0.09 });
  tono({ freq: 1568, tipo: 'sine', t0: 0.05, dur: 0.16, gain: 0.075 });
  ruido({ dur: 0.03, gain: 0.035, freq: 6000, q: 1.6 });
}

/** Desmarcar: la misma campanita, al revés y apagada. */
function desmarcar() {
  if (!ok()) return;
  tono({ freq: 700, freq2: 420, tipo: 'triangle', dur: 0.14, gain: 0.05 });
}

/** Acción no disponible (botón deshabilitado): zumbido corto y seco. */
function bloqueado() {
  if (!okUI()) return;
  tono({ freq: 150, tipo: 'square', dur: 0.06, gain: 0.045 });
  tono({ freq: 148, tipo: 'square', t0: 0.075, dur: 0.06, gain: 0.04 });
}

/** Deslizador: el tono sigue al valor, así que se oye hacia dónde vas. `p`∈[0,1]. */
function deslizador(p) {
  if (!okUI()) return;
  const f = 420 * Math.pow(2, Math.max(0, Math.min(1, p)) * 1.6);
  tono({ freq: f, tipo: 'sine', dur: 0.035, gain: 0.03 });
  ruido({ dur: 0.008, gain: 0.02, freq: 4000, q: 3 });
}

/** Redoble de tensión: ruido que sube justo antes de un resultado. */
function tambor(dur = 0.9) {
  if (!ok()) return;
  let t = 0, i = 0;
  while (t < dur) {
    ruido({ t0: t, dur: 0.02, gain: 0.02 + 0.05 * (t / dur), freq: 260, q: 1.1, tipo: 'lowpass' });
    t += Math.max(0.022, 0.075 - i * 0.004);
    i++;
  }
  tono({ freq: 60, freq2: 120, tipo: 'sine', dur, gain: 0.035 });
}

/** Sirena de sala: dos barridos encadenados. Solo para premios gordos. */
function sirena() {
  if (!ok()) return;
  tono({ freq: 660, freq2: 1320, tipo: 'sine', dur: 0.34, gain: 0.055 });
  tono({ freq: 1320, freq2: 660, tipo: 'sine', t0: 0.36, dur: 0.34, gain: 0.055 });
  tono({ freq: 660, freq2: 1320, tipo: 'sine', t0: 0.72, dur: 0.34, gain: 0.045 });
}

/** Campana grande con armónicos inarmónicos: suena a metal, no a pitido. */
function campanaGorda() {
  if (!ok()) return;
  const f = 523.25;
  [[1, 0.13, 1.6], [2.76, 0.05, 1.1], [5.4, 0.03, 0.7], [8.9, 0.015, 0.45]]
    .forEach(([r, g, d]) => tono({ freq: f * r, tipo: 'sine', dur: d, gain: g }));
  ruido({ dur: 0.06, gain: 0.05, freq: 4000, q: 1 });
}

/** Aplauso sintetizado: ruido rosado con muchos ataques desordenados. */
function aplauso(dur = 1.4) {
  if (!ok()) return;
  const n = Math.round(dur * 36);
  for (let i = 0; i < n; i++) {
    const t = Math.random() * dur;
    const caida = 1 - t / dur;
    ruido({ t0: t, dur: 0.03 + Math.random() * 0.03,
            gain: (0.012 + Math.random() * 0.02) * (0.4 + caida),
            freq: 1200 + Math.random() * 2600, q: 0.9 });
  }
}

/** Ticks del contador mientras el dinero sube en pantalla. */
function contando(n = 10, ms = 700) {
  if (!ok()) return;
  const paso = ms / 1000 / n;
  for (let i = 0; i < n; i++) {
    ruido({ t0: i * paso, dur: 0.01, gain: 0.028, freq: 3000 + i * 60, q: 3.5 });
  }
}

/** Caja registradora: compra en la tienda. */
function caja() {
  if (!ok()) return;
  tono({ freq: 1568, tipo: 'sine', dur: 0.09, gain: 0.12 });
  tono({ freq: 2093, tipo: 'sine', t0: 0.06, dur: 0.28, gain: 0.10 });
  ruido({ t0: 0.02, dur: 0.16, gain: 0.06, freq: 900, barrido: 300, q: 1 });
  pilaFichas(4);
}

/** Subida de nivel: arpegio mayor ascendente + brillo. */
function subidaNivel() {
  if (!ok()) return;
  const notas = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notas.forEach((f, i) => {
    tono({ freq: f, tipo: 'triangle', t0: i * 0.085, dur: 0.42, gain: 0.13 });
    tono({ freq: f * 2, tipo: 'sine', t0: i * 0.085, dur: 0.3, gain: 0.045 });
  });
  ruido({ t0: 0.34, dur: 0.5, gain: 0.05, freq: 400, barrido: 7000, q: .7 });
}

/** Rodillos girando: tren de clicks que acelera y frena. */
function girarRodillos(dur = 1.6) {
  if (!ok()) return;
  let t = 0;
  let intervalo = 0.028;
  while (t < dur) {
    ruido({ t0: t, dur: 0.016, gain: 0.055, freq: 1400 + Math.random() * 600, q: 3 });
    // acelera al principio, frena al final
    const p = t / dur;
    intervalo = 0.022 + (p > 0.6 ? (p - 0.6) * 0.16 : 0);
    t += intervalo;
  }
  tono({ freq: 90, tipo: 'sine', dur: dur, gain: 0.03 });
}

/** Parada de un rodillo: click + golpe grave. */
function pararRodillo(i = 0) {
  if (!ok()) return;
  ruido({ dur: 0.04, gain: 0.13, freq: 1100, q: 2.5 });
  tono({ freq: 150 - i * 14, freq2: 70, tipo: 'sine', dur: 0.17, gain: 0.13 });
}

/** JACKPOT: fanfarria + cascada larga de monedas. */
function jackpot() {
  if (!ok()) return;
  // Fanfarria
  const acorde = [523.25, 659.25, 783.99, 1046.5];
  acorde.forEach((f, i) => {
    tono({ freq: f, tipo: 'square', t0: i * 0.06, dur: 1.1, gain: 0.075 });
    tono({ freq: f, tipo: 'triangle', t0: i * 0.06, dur: 1.1, gain: 0.05, detune: 8 });
  });
  // Sirena de casino
  tono({ freq: 880, freq2: 1760, tipo: 'sine', t0: 0.1, dur: 0.35, gain: 0.06 });
  tono({ freq: 1760, freq2: 880, tipo: 'sine', t0: 0.45, dur: 0.35, gain: 0.06 });
  // Lluvia de monedas
  for (let i = 0; i < 34; i++) {
    setTimeout(() => moneda(Math.round(Math.random() * 10 - 2), 0.55), 260 + i * 62);
  }
  // Campana final
  setTimeout(() => racha(9), 2500);
}

/** Sesión completada. */
function fanfarriaCorta() {
  if (!ok()) return;
  [659.25, 783.99, 1046.5].forEach((f, i) =>
    tono({ freq: f, tipo: 'triangle', t0: i * 0.1, dur: 0.5, gain: 0.12 })
  );
}

/** Logro desbloqueado. */
function logro() {
  if (!ok()) return;
  tono({ freq: 1046.5, tipo: 'sine', dur: 0.18, gain: 0.13 });
  tono({ freq: 1396.9, tipo: 'sine', t0: 0.12, dur: 0.2, gain: 0.12 });
  tono({ freq: 2093, tipo: 'sine', t0: 0.26, dur: 0.45, gain: 0.10 });
  ruido({ t0: 0.26, dur: 0.4, gain: 0.04, freq: 3000, barrido: 9000, q: .6 });
}

/** Carta repartida sobre el fieltro. */
function repartir() {
  if (!ok()) return;
  ruido({ dur: 0.09, gain: 0.06, freq: 2800, barrido: 700, q: .9 });
}
const sonidos = {
  moneda, ficha, pilaFichas, racha, acierto, fallo, voltear, click, caja,
  subidaNivel, girarRodillos, pararRodillo, jackpot, fanfarriaCorta, logro, repartir,
  botonGrande, tick, roce, alternar, desplegar, navegar, marcar, desmarcar,
  bloqueado, deslizador, tambor, sirena, campanaGorda, aplauso, contando
};

/* ------------------------------------------------------------ capa de enganche */

/** Medidor de premio recorriendo la escala: clicks que frenan. */
function escalaPremio(pasos = 5) {
  if (!ok()) return;
  let t = 0;
  for (let i = 0; i < pasos + 4; i++) {
    tono({ freq: 660 * SEMI(i), tipo: 'square', t0: t, dur: 0.045, gain: 0.055 });
    t += 0.06 + Math.pow(i, 2) * 0.0016;
  }
}

/** Casi-premio: el sonido sube y se corta de golpe. Frustra, y por eso engancha. */
function casiPremio() {
  if (!ok()) return;
  const t = 0;
  tono({ freq: 440, freq2: 1400, tipo: 'sawtooth', t0: t, dur: 0.5, gain: 0.07 });
  ruido({ t0: 0.44, dur: 0.1, gain: 0.07, freq: 2600, barrido: 200, q: 1.4 });
  tono({ freq: 196, tipo: 'sine', t0: 0.5, dur: 0.32, gain: 0.09 });
}

/** Bono diario: campanita ascendente, corta y limpia. */
function bonoDiario() {
  if (!ok()) return;
  [784, 988, 1175, 1568].forEach((f, i) => {
    tono({ freq: f, tipo: 'sine', t0: i * 0.07, dur: 0.5, gain: 0.1 });
  });
  pilaFichas(6);
}

/** Misión cumplida: dos notas resueltas, sin estridencia. */
function mision() {
  if (!ok()) return;
  tono({ freq: 659.25, tipo: 'triangle', dur: 0.16, gain: 0.11 });
  tono({ freq: 987.77, tipo: 'triangle', t0: 0.12, dur: 0.4, gain: 0.11 });
  ruido({ t0: 0.1, dur: 0.22, gain: 0.04, freq: 3000, barrido: 800, q: 1 });
}

;
/* ============================================================
   logros.js — 24 logros anclados al contenido real del capítulo
   ============================================================ */






function resueltos(...ns) {
  return ns.every(n => S.ejercicios[n] === 'resuelto');
}

function mazoMaduro(mazo) {
  const l = cartasDeMazo(mazo);
  return l.length > 0 && l.every(c => esMadura(c.id));
}
const LOGROS = [
  { id: 'primera-medida',  ico: '🎬', nombre: 'Primera medida',
    desc: 'Completa tu primera sesión de repaso.',
    test: () => S.stats.sesiones >= 1, premio: 25 },

  { id: 'diez-tarjetas', ico: '🃏', nombre: 'Reparte cartas',
    desc: 'Califica 10 tarjetas.',
    test: () => S.stats.totalRepasos >= 10, premio: 25 },

  { id: 'cien-tarjetas', ico: '🃏', nombre: 'Crupier',
    desc: 'Califica 100 tarjetas en total.',
    test: () => S.stats.totalRepasos >= 100, premio: 100 },

  { id: 'quinientas', ico: '🏆', nombre: 'La casa siempre gana',
    desc: 'Califica 500 tarjetas en total.',
    test: () => S.stats.totalRepasos >= 500, premio: 400 },

  { id: 'racha-3', ico: '🔥', nombre: 'Se calienta la mesa',
    desc: 'Estudia 3 días seguidos.',
    test: () => S.racha.dias >= 3, premio: 40 },

  { id: 'racha-7', ico: '🔥', nombre: 'Semana perfecta',
    desc: 'Estudia 7 días seguidos.',
    test: () => S.racha.dias >= 7, premio: 120 },

  { id: 'racha-30', ico: '💫', nombre: 'Un mes de Lebesgue',
    desc: 'Estudia 30 días seguidos.',
    test: () => S.racha.dias >= 30, premio: 700 },

  { id: 'multiplicador-5', ico: '💫', nombre: 'Multiplicador máximo',
    desc: 'Alcanza el multiplicador ×5 en una sesión.',
    test: () => S.stats.mejorMultiplicador >= 5, premio: 90 },

  { id: 'sesion-perfecta', ico: '🏆', nombre: 'Sesión perfecta',
    desc: 'Termina una sesión de 10+ tarjetas sin un solo fallo.',
    test: () => S.stats.jackpots >= 1, premio: 100 },

  { id: 'cinco-jackpots', ico: '🎰', nombre: 'La máquina te quiere',
    desc: 'Consigue 5 jackpots de sesión.',
    test: () => S.stats.jackpots >= 5, premio: 300 },

  { id: 'primer-giro', ico: '🎰', nombre: 'Primer giro',
    desc: 'Gira la Ruleta de Lebesgue.',
    test: () => S.stats.girosSlot >= 1, premio: 15 },

  { id: 'triple-igual', ico: '🎰', nombre: 'Triple igual',
    desc: 'Saca tres símbolos iguales en la tragamonedas.',
    test: () => (S.stats.triples || 0) >= 1, premio: 150 },

  // --- Contenido -------------------------------------------------
  { id: 'lector-s1', ico: '🎲', nombre: 'Cimientos',
    desc: 'Lee la sección §1 Preliminares entera.',
    test: () => !!S.leidas.s1, premio: 30 },

  { id: 'lector-todo', ico: '📖', nombre: 'Capítulo leído',
    desc: 'Lee las cinco secciones de teoría.',
    test: () => ['s1', 's2', 's3', 's4', 's5'].every(s => S.leidas[s]), premio: 250 },

  { id: 'cantor-completo', ico: '🍰', nombre: 'Cantor completo',
    desc: 'Madura todas las tarjetas del mazo Cantor.',
    test: () => mazoMaduro('cantor'), premio: 180 },

  { id: 'exterior-completo', ico: '📏', nombre: 'Las cinco observaciones',
    desc: 'Madura todas las tarjetas del mazo Medida exterior.',
    test: () => mazoMaduro('exterior'), premio: 200 },

  { id: 'medibles-completo', ico: '🧩', nombre: 'Dueño de la σ-álgebra',
    desc: 'Madura todas las tarjetas del mazo Conjuntos medibles.',
    test: () => mazoMaduro('medibles'), premio: 260 },

  { id: 'littlewood', ico: '⚔️', nombre: 'Los tres principios',
    desc: 'Madura todas las tarjetas del mazo Littlewood.',
    test: () => mazoMaduro('littlewood'), premio: 220 },

  { id: 'no-medible', ico: '💎', nombre: 'No medible',
    desc: 'Resuelve los ejercicios 31, 32 y 33.',
    test: () => resueltos(31, 32, 33), premio: 200 },

  { id: 'cantor-ejercicios', ico: '🪜', nombre: 'La escalera del diablo',
    desc: 'Resuelve los ejercicios 1, 2, 3 y 4.',
    test: () => resueltos(1, 2, 3, 4), premio: 180 },

  { id: 'diez-ejercicios', ico: '✍️', nombre: 'Manos a la obra',
    desc: 'Marca 10 ejercicios como resueltos.',
    test: () => EJERCICIOS.filter(e => S.ejercicios[e.n] === 'resuelto').length >= 10, premio: 120 },

  { id: 'todos-ejercicios', ico: '🏆', nombre: 'Los 39',
    desc: 'Resuelve los 39 ejercicios del capítulo.',
    test: () => EJERCICIOS.every(e => S.ejercicios[e.n] === 'resuelto'), premio: 1000 },

  { id: 'diadico', ico: '🔬', nombre: 'Diádico',
    desc: 'Llega al nivel 6 en la visualización del Teorema 1.4.',
    test: () => (S.stats.nivelCubos || 0) >= 6, premio: 60 },

  { id: 'maestro', ico: '👑', nombre: 'Maestro de Lebesgue',
    desc: 'Alcanza el rango de Maestro de Lebesgue.',
    test: () => rangoDe(S.xp).nivel >= 7, premio: 500 }
];
const POR_ID_LOGROS = new Map(LOGROS.map(l => [l.id, l]));
function desbloqueado(id) { return !!S.logros[id]; }
function conseguidos() {
  return LOGROS.filter(l => S.logros[l.id]);
}

/** Revisa todos los logros; anuncia y paga los nuevos. */
function revisar() {
  const nuevos = [];
  for (const l of LOGROS) {
    if (S.logros[l.id]) continue;
    let ok = false;
    try { ok = !!l.test(); } catch (e) { ok = false; }
    if (ok) {
      S.logros[l.id] = Date.now();
      // Por sumarFichas, no a mano: así el premio cuenta en el marcador del día.
      sumarFichas(l.premio, 'logro');
      nuevos.push(l);
    }
  }
  if (nuevos.length) {
    guardar();
    nuevos.forEach((l, i) => setTimeout(() => {
      audio.logro();
      confeti(40, 0.25);
      toast(`<b>${l.nombre}</b> · +${l.premio} 🪙`, { icono: l.ico, tono: 'gold', ms: 3600 });
      emitir('logro', l);
    }, i * 900));
  }
  return nuevos;
}

;
/* ============================================================
   miniejercicios.js — la "escalera" de cada ejercicio del Cap. 1

   Para cada ejercicio (clave '1'…'39') y cada problema (clave
   'p1'…'p7') hay una lista de escalones. Cada escalón es un trozo
   pequeño y autocontenido del enunciado grande: se resuelve en dos
   o tres líneas, y encadenados reconstruyen el ejercicio entero.

   Formato de un escalón:
     { id: '7.2',            // clave estable: se guarda el progreso con ella
       t:  'Título corto',   // qué se practica
       ctx:'el montaje',     // notación y objetivo, AUTOCONTENIDO
       q:  'enunciado',      // la pregunta, con LaTeX
       sol:'respuesta' }     // la respuesta, completa pero breve

   Los escalones van SIEMPRE en orden de dificultad creciente y el
   último deja al lector a un paso del enunciado original.

   Sobre `ctx` — importa. En la escalera el escalón se lee en orden y
   el contexto se arrastra solo, pero el Full Gambler los saca sueltos
   y barajados: allí una pregunta que diga "con $I_n$ como arriba" no
   se puede responder. Por eso CADA escalón lleva su montaje: toda la
   notación que use `q`, más lo ya establecido en los escalones
   previos de su misma escalera. Regla al escribir uno nuevo: si al
   taparlo todo menos `ctx` y `q` la pregunta deja de tener sentido,
   al `ctx` le falta algo.
   ============================================================ */
var r = String.raw;
const MINIS = {

/* ---------------------------------------------------------- 1 */
'1': [
  { id: '1.1', t: 'La forma de $C_k$',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Tras $k$ pasos de la construcción de Cantor queda $C_k$. ¿De cuántos intervalos cerrados consta y qué longitud tiene cada uno? ¿Cuánto mide $C_k$ en total?`,
    sol: r`$C_k$ consta de $2^k$ intervalos cerrados disjuntos, cada uno de longitud $3^{-k}$. En total mide $2^k\cdot 3^{-k} = (2/3)^k$.

Cada paso parte cada intervalo en dos hijos de un tercio de la longitud del padre: de ahí el $2^k$ y el $3^{-k}$.` },

  { id: '1.2', t: 'Dos puntos lejanos no caben en el mismo intervalo',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Sean $x,y \in \mathcal{C}$ con $x \ne y$. Si eliges $k$ tal que $3^{-k} < |x-y|$, ¿pueden $x$ e $y$ estar en el **mismo** intervalo de $C_k$?`,
    sol: r`No. Cada intervalo de $C_k$ tiene longitud $3^{-k}$, así que dos puntos suyos distan a lo sumo $3^{-k}$. Como $|x-y| > 3^{-k}$, están en intervalos **distintos** de $C_k$.

Tal $k$ siempre existe: $3^{-k}\to 0$.` },

  { id: '1.3', t: 'Entre dos intervalos de $C_k$ hay basura borrada',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Si $I$ y $J$ son dos intervalos distintos de $C_k$, con $I$ a la izquierda de $J$, ¿qué hay en el hueco que los separa? ¿Está ese hueco dentro de $\mathcal{C}$?`,
    sol: r`Entre $I$ y $J$ hay **al menos un** intervalo abierto que fue borrado en algún paso $j\le k$: si no lo hubiera, $I$ y $J$ serían el mismo intervalo de $C_k$.

(Cuidado: el hueco entre $I$ y $J$ no tiene por qué ser *solo* material borrado — si $I$ y $J$ no son contiguos, entre medias hay más componentes de $C_k$. Pero eso da igual: basta con que haya un trozo borrado.)

Ningún punto borrado vuelve, así que ese trozo es disjunto de $\mathcal{C}$: contiene puntos $z\notin\mathcal{C}$ con $x<z<y$. Junto con el escalón anterior, esto ya es la disconexión total.` },

  { id: '1.4', t: '$\\mathcal{C}$ es cerrado',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Justifica en una línea por qué $\mathcal{C} = \bigcap_{k\ge0} C_k$ es cerrado. ¿Es compacto?`,
    sol: r`Cada $C_k$ es unión **finita** de intervalos cerrados, luego cerrado; y una intersección arbitraria de cerrados es cerrada. Así $\mathcal{C}$ es cerrado.

Además $\mathcal{C}\subset[0,1]$ es acotado, luego es compacto (Heine–Borel). Ser cerrado es la mitad de "perfecto"; falta que no tenga puntos aislados.` },

  { id: '1.5', t: 'Los extremos nunca se borran',
    ctx: r`**Cantor ternario.** $C_0=[0,1]$ y $C_k$ se obtiene borrando el tercio central *abierto* de cada intervalo de $C_{k-1}$; el conjunto de Cantor es $\mathcal{C}=\bigcap_{k\ge0}C_k$.`,
    q: r`Sea $x\in\mathcal{C}$ y sea $I$ el intervalo de $C_k$ que lo contiene. Prueba que hay un punto $y_k\in\mathcal{C}$ con $y_k\ne x$ y $|x-y_k|\le 3^{-k}$.`,
    sol: r`Los dos extremos de $I$ pertenecen a $\mathcal{C}$: en cada paso solo se borra el **tercio central abierto**, que nunca contiene a los extremos, así que sobreviven para siempre.

Como $x\in I$ y $I$ tiene dos extremos distintos, al menos uno de ellos, llámalo $y_k$, cumple $y_k\ne x$. Y ambos están en $I$, de longitud $3^{-k}$, luego $|x-y_k|\le 3^{-k}$.

Haciendo $k\to\infty$: $y_k\to x$ con $y_k\in\mathcal{C}\smallsetminus\lbrace x\rbrace$, o sea, $x$ no es aislado.` }
],

/* ---------------------------------------------------------- 2 */
'2': [
  { id: '2.1', t: 'Borrar el tercio central = prohibir el dígito 1',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`Escribe $x\in[0,1]$ como $x=\sum_{k\ge1} a_k 3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$. ¿Qué condición sobre $a_1$ describe el intervalo borrado $(1/3,2/3)$?`,
    sol: r`$x\in(1/3,2/3)$ si y solo si **toda** expansión ternaria de $x$ tiene $a_1=1$.

Los bordes son la excepción: $1/3 = 0{,}1000\ldots_3 = 0{,}0222\ldots_3$ y $2/3 = 0{,}2000\ldots_3$, así que ambos admiten una expansión sin dígito $1$ y sobreviven.

Moraleja: "sobrevivir al paso 1" = "poder elegir $a_1\in\lbrace0,2\rbrace$".` },

  { id: '2.2', t: 'La inducción',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$. Del escalón previo: $x$ sobrevive a la primera etapa exactamente cuando admite una expansión con $a_1\in\lbrace0,2\rbrace$.`,
    q: r`Sabiendo que $x$ sobrevive a la etapa $1$ exactamente cuando admite $a_1\in\lbrace0,2\rbrace$, ¿qué caracteriza a los puntos de $C_k$ en términos de $a_1,\dots,a_k$? Deduce la caracterización de $\mathcal{C}$.`,
    sol: r`$x\in C_k$ si y solo si admite una expansión ternaria con $a_1,\dots,a_k\in\lbrace0,2\rbrace$: dentro de cada intervalo de $C_{k-1}$ la construcción repite a escala $3^{-(k-1)}$ el paso 1, que prohíbe el dígito $1$ en la posición $k$.

Como $\mathcal{C}=\bigcap_k C_k$, se obtiene: $x\in\mathcal{C}$ si y solo si $x$ admite una expansión con **todos** los $a_k\in\lbrace0,2\rbrace$. Eso es (a).` },

  { id: '2.3', t: 'Por qué $F$ está bien definida',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`$F(x)=\sum_k b_k 2^{-k}$ con $b_k=a_k/2$. El único problema es que algún $x\in\mathcal{C}$ tenga **dos** expansiones con dígitos en $\lbrace0,2\rbrace$. Comprueba que en ese caso el valor de $F$ coincide.`,
    sol: r`Los únicos $x$ con dos expansiones admisibles son los extremos de los intervalos borrados, del tipo
$$x = 0{,}a_1\ldots a_{n-1}2000\ldots_3 = 0{,}a_1\ldots a_{n-1}0222\ldots_3 .$$
Al dividir los dígitos por $2$ quedan las dos expansiones binarias
$$0{,}b_1\ldots b_{n-1}1000\ldots_2 \quad\text{y}\quad 0{,}b_1\ldots b_{n-1}0111\ldots_2,$$
que representan el **mismo** número real (es la ambigüedad binaria de siempre: $0{,}1000\ldots_2 = 0{,}0111\ldots_2$).

Luego $F$ no depende de la expansión elegida. Y $F(0)=0$, $F(1)=F(0{,}222\ldots_3)=0{,}111\ldots_2=1$.` },

  { id: '2.4', t: 'Sobreyectividad',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`Dado $y\in[0,1]$, construye explícitamente $x\in\mathcal{C}$ con $F(x)=y$.`,
    sol: r`Escribe $y$ en binario, $y=\sum_k b_k 2^{-k}$ con $b_k\in\lbrace0,1\rbrace$, y define
$$x=\sum_k (2b_k)\,3^{-k}.$$
Los dígitos ternarios de $x$ son $2b_k\in\lbrace0,2\rbrace$, luego $x\in\mathcal{C}$ por el escalón 2.2, y por definición $F(x)=\sum_k b_k 2^{-k}=y$. Eso es (c).` },

  { id: '2.5', t: 'Por qué se puede extender constante en los huecos',
    ctx: r`**Cantor en base 3.** Todo $x\in[0,1]$ se escribe $x=\sum_{k\ge1}a_k3^{-k}$ con $a_k\in\lbrace0,1,2\rbrace$, expansión que no siempre es única. La **función de Cantor–Lebesgue** es $F(x)=\sum_{k\ge1}b_k2^{-k}$ con $b_k=a_k/2$, definida sobre $\mathcal{C}$.`,
    q: r`Sea $(a,b)$ uno de los intervalos borrados. Comprueba que $F(a)=F(b)$, y explica por qué eso permite definir $F$ en todo $[0,1]$ de forma continua.`,
    sol: r`Si $(a,b)$ se borra en el paso $n$ dentro del intervalo con prefijo $a_1\ldots a_{n-1}$, entonces
$$a = 0{,}a_1\ldots a_{n-1}0222\ldots_3,\qquad b = 0{,}a_1\ldots a_{n-1}2000\ldots_3 .$$
Aplicando $F$: $F(a)=0{,}b_1\ldots b_{n-1}0111\ldots_2$ y $F(b)=0{,}b_1\ldots b_{n-1}1000\ldots_2$, que son el mismo número. Luego $F(a)=F(b)$.

Definiendo $F$ **constante** igual a ese valor común en todo $[a,b]$, la extensión es monótona creciente y no tiene saltos; una función monótona de $[0,1]$ en $[0,1]$ que además es sobreyectiva no puede tener saltos, luego es continua. Eso es (d).` }
],

/* ---------------------------------------------------------- 3 */
'3': [
  { id: '3.1', t: 'El primer paso',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$.`,
    q: r`En $\mathcal{C}_\xi$ se borra de $[0,1]$ el intervalo abierto central de longitud $\xi$. ¿Cuánto mide lo que queda y de cuántos intervalos consta?`,
    sol: r`Quedan $2$ intervalos cerrados y su longitud total es $1-\xi$. Por simetría cada uno mide $(1-\xi)/2$.` },

  { id: '3.2', t: 'La recurrencia',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$.`,
    q: r`Si tras la etapa $k-1$ queda un conjunto $C^{(\xi)}_{k-1}$ de longitud total $L_{k-1}$, y en la etapa $k$ se borra de **cada** intervalo su parte central de longitud relativa $\xi$, ¿cuánto vale $L_k$? Resuelve la recurrencia.`,
    sol: r`De cada intervalo sobrevive la fracción $1-\xi$ de su longitud, luego $L_k=(1-\xi)L_{k-1}$.

Con $L_0=1$: $L_k=(1-\xi)^k$. Además en la etapa $k$ hay $2^k$ intervalos, cada uno de longitud $(1-\xi)^k/2^k$.` },

  { id: '3.3', t: 'La medida exterior se va a cero',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$. Ya establecido: $\mathcal{C}_\xi\subset C^{(\xi)}_k$ y $C^{(\xi)}_k$ es unión **finita** de intervalos de longitud total $(1-\xi)^{k}$.`,
    q: r`Usando solo que $\mathcal{C}_\xi\subset C^{(\xi)}_k$ y que $C^{(\xi)}_k$ mide $(1-\xi)^{k}$, concluye que $m_*(\mathcal{C}_\xi)=0$. ¿Qué propiedad de $m_*$ basta? (Ojo: aquí no hace falta aditividad numerable.)`,
    sol: r`Para cada $k$ se tiene $\mathcal{C}_\xi \subset C^{(\xi)}_k$, y $C^{(\xi)}_k$ es una unión **finita** de intervalos de longitud total $(1-\xi)^k$. Por monotonía y subaditividad finita,
$$m_*(\mathcal{C}_\xi)\ \le\ m_*(C^{(\xi)}_k)\ \le\ (1-\xi)^k .$$
Como $0<\xi<1$, $(1-\xi)^k\to0$, y la desigualdad vale para **todo** $k$: $m_*(\mathcal{C}_\xi)=0$. Eso es (b).` },

  { id: '3.4', t: 'Lo borrado suma 1',
    ctx: r`**Cantor de disección constante.** Fijado $0<\xi<1$, en cada etapa se borra de cada intervalo su subintervalo abierto **central** de longitud relativa $\xi$. $C^{(\xi)}_k$ es lo que queda tras $k$ etapas y $\mathcal{C}_\xi=\bigcap_k C^{(\xi)}_k$. Ya establecido: tras $k$ etapas sobrevive longitud $(1-\xi)^{k}$, y en la etapa $k$ se borran $2^{k-1}$ intervalos.`,
    q: r`El complemento de $\mathcal{C}_\xi$ en $[0,1]$ es la unión de todos los intervalos abiertos borrados. Calcula su longitud total y concluye (a).`,
    sol: r`En la etapa $k$ se borran $2^{k-1}$ intervalos, cada uno de longitud $\xi\,(1-\xi)^{k-1}/2^{k-1}$; la etapa $k$ borra pues $\xi(1-\xi)^{k-1}$. Sumando:
$$\sum_{k\ge1}\xi(1-\xi)^{k-1}=\frac{\xi}{1-(1-\xi)}=1.$$
Alternativamente y sin sumar la serie: lo borrado hasta la etapa $k$ mide $1-(1-\xi)^k\to1$. Eso es (a).` }
],

/* ---------------------------------------------------------- 4 */
'4': [
  { id: '4.1', t: 'Elegir longitudes que funcionen',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva.`,
    q: r`Hay que elegir $\ell_k>0$ con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Da una elección explícita y calcula la suma.`,
    sol: r`Toma $\ell_k=\varepsilon\,4^{-k}$ con $0<\varepsilon<1$. Entonces
$$\sum_{k\ge1}2^{k-1}\varepsilon\,4^{-k}=\frac{\varepsilon}{2}\sum_{k\ge1}\Big(\frac12\Big)^{k}=\frac{\varepsilon}{2}<1 .$$
Con $\varepsilon=1/2$, por ejemplo, lo borrado suma $1/4$ y sobra $3/4$.` },

  { id: '4.2', t: 'La medida del conjunto gordo',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva. Ya establecido: se pueden elegir los $\ell_k$ con $\sum_k 2^{k-1}\ell_k<1$.`,
    q: r`El complemento de $\hat{\mathcal{C}}$ en $[0,1]$ es la unión **disjunta** de todos los intervalos borrados. Usa la aditividad numerable para calcular $m(\hat{\mathcal{C}})$.`,
    sol: r`Los intervalos borrados son abiertos y disjuntos dos a dos, y en la etapa $k$ hay $2^{k-1}$ de longitud $\ell_k$. Por aditividad numerable ([[thm-3.2]]),
$$m\big([0,1]\smallsetminus\hat{\mathcal{C}}\big)=\sum_{k\ge1}2^{k-1}\ell_k .$$
$\hat{\mathcal{C}}$ es cerrado, luego medible, y como todo vive en $[0,1]$ (medida finita),
$$m(\hat{\mathcal{C}})=1-\sum_{k\ge1}2^{k-1}\ell_k>0 .$$
Eso es (a). Compara con el Ejercicio 3: la diferencia es que allí lo borrado sumaba exactamente $1$.` },

  { id: '4.3', t: 'Los intervalos que quedan se encogen',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva.`,
    q: r`Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ el intervalo de la etapa $n$ que lo contiene. ¿Por qué $|I_n|\to0$?`,
    sol: r`Cada intervalo de la etapa $n$ nace partiendo un intervalo de la etapa $n-1$ en dos hijos, tras quitarle un trozo central. Luego cada hijo mide **a lo sumo la mitad** que su padre:
$$|I_n|\ \le\ \tfrac12|I_{n-1}|\ \le\ \cdots\ \le\ 2^{-n}|I_0|=2^{-n}\ \xrightarrow[n\to\infty]{}\ 0 .$$
(También vale el recuento global —en la etapa $n$ hay $2^{n}$ intervalos de longitud total $\le1$— pero solo porque en esta construcción todos los intervalos de una misma etapa miden igual; el argumento del padre y el hijo no necesita esa simetría.)` },

  { id: '4.4', t: 'Puntos de fuera acercándose',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva. Ya establecido: si $x\in\hat{\mathcal{C}}$ y $I_n$ es la componente de la etapa $n$ que lo contiene, entonces $|I_n|\to0$.`,
    q: r`Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ la componente de la etapa $n$ que lo contiene, con $|I_n|\to0$. Localiza puntos $x_n\notin\hat{\mathcal{C}}$ con $x_n\to x$. Eso es (b).`,
    sol: r`En el centro de $I_n$ se borra, en la etapa $n+1$, un intervalo abierto $J_n\subset I_n$ de longitud $\ell_{n+1}$. Toma $x_n$ = el centro de $J_n$.

Entonces $x_n\notin\hat{\mathcal{C}}$ (está borrado) y $x_n, x\in I_n$, luego $|x_n-x|\le|I_n|\to0$. Y $J_n$ es el subintervalo del complemento con $|J_n|=\ell_{n+1}\to0$.` },

  { id: '4.5', t: 'Perfecto y con interior vacío',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva. Ya establecido (b): todo $x\in\hat{\mathcal{C}}$ es límite de puntos $x_n\notin\hat{\mathcal{C}}$.`,
    q: r`Deduce de (b) que $\hat{\mathcal{C}}$ no contiene ningún intervalo abierto y que no tiene puntos aislados. Eso es (c).`,
    sol: r`**Interior vacío:** por (b), todo $x\in\hat{\mathcal{C}}$ tiene puntos del complemento arbitrariamente cerca; luego ningún entorno de $x$ está contenido en $\hat{\mathcal{C}}$, es decir, $\hat{\mathcal{C}}$ no contiene intervalos abiertos.

**Sin puntos aislados:** los extremos de los intervalos borrados están en $\hat{\mathcal{C}}$ (no se borran nunca). Los extremos de $J_n$ distan de $x$ a lo sumo $|I_n|\to0$ y son distintos de $x$ (porque $x\notin J_n$). Como $\hat{\mathcal{C}}$ es además cerrado, es perfecto.

Nota lo raro del bicho: mide $>0$ pero no contiene ni un intervalo.` },

  { id: '4.6', t: 'No numerable',
    ctx: r`**Cantor gordo.** En la etapa $k$ se borran los $2^{k-1}$ intervalos abiertos centrales de longitud $\ell_k$, con $\sum_{k\ge1}2^{k-1}\ell_k<1$. Lo que queda, $\hat{\mathcal{C}}\subset[0,1]$, es cerrado y de medida positiva.`,
    q: r`¿Por qué $\hat{\mathcal{C}}$ es no numerable? Da el argumento de codificación.`,
    sol: r`En cada etapa, cada intervalo se parte en dos hijos, izquierdo y derecho. A cada sucesión $(\epsilon_1,\epsilon_2,\ldots)\in\lbrace L,R\rbrace^{\mathbb{N}}$ le corresponde una cadena de intervalos cerrados encajados cuyas longitudes tienden a $0$; por el principio de los intervalos encajados, la intersección es **un** punto de $\hat{\mathcal{C}}$.

Sucesiones distintas dan puntos distintos (se separan en la primera etapa en que difieren). Así hay una inyección de $\lbrace L,R\rbrace^{\mathbb{N}}$, que tiene el cardinal del continuo, en $\hat{\mathcal{C}}$. Eso es (d).

(Atajo alternativo: $m(\hat{\mathcal{C}})>0$ y todo conjunto numerable es nulo.)` }
],

/* ---------------------------------------------------------- 5 */
'5': [
  { id: '5.1', t: 'Los $\\mathcal{O}_n$ decrecen',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Con $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$, comprueba que $\mathcal{O}_n$ es abierto y que $\mathcal{O}_1\supset\mathcal{O}_2\supset\cdots$`,
    sol: r`La función $x\mapsto d(x,E)$ es $1$-Lipschitz, luego continua, y $\mathcal{O}_n$ es la preimagen del abierto $[0,1/n)$: abierto.

Y si $d(x,E)<1/(n+1)$ entonces $d(x,E)<1/n$, luego $\mathcal{O}_{n+1}\subset\mathcal{O}_n$.` },

  { id: '5.2', t: 'La intersección es la clausura',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Prueba que $\bigcap_{n\ge1}\mathcal{O}_n=\overline{E}$. ¿Qué vale entonces cuando $E$ es cerrado?`,
    sol: r`$x\in\bigcap_n\mathcal{O}_n$ significa $d(x,E)<1/n$ para todo $n$, es decir $d(x,E)=0$, que es exactamente $x\in\overline{E}$.

Si $E$ es cerrado, $\overline{E}=E$ y la intersección es $E$.` },

  { id: '5.3', t: 'Dónde entra la hipótesis de medida finita',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Enuncia el [[cor-3.3|Corolario 3.3(ii)]] y di qué hipótesis extra pide, además de $\mathcal{O}_n\searrow E$.`,
    sol: r`Si $E_1\supset E_2\supset\cdots$ son medibles y **$m(E_1)<\infty$**, entonces $m\big(\bigcap_n E_n\big)=\lim_n m(E_n)$.

La hipótesis de finitud es imprescindible: sin ella el resultado es falso (ver el escalón 5.5). Aquí se aplica con $E_n=\mathcal{O}_n$.` },

  { id: '5.4', t: 'El caso compacto',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es. Ya establecido: los $\mathcal{O}_n$ son abiertos y decrecientes, $\bigcap_n\mathcal{O}_n=\overline{E}$, y el Corolario 3.3(ii) exige además que algún $m(\mathcal{O}_{n_0})$ sea finito.`,
    q: r`Junta las tres piezas —$\mathcal{O}_n$ abiertos y decrecientes, $\bigcap_n\mathcal{O}_n=\overline{E}$, y la hipótesis de medida finita del Corolario 3.3(ii)— para probar (a): si $E$ es compacto, $m(E)=\lim_n m(\mathcal{O}_n)$.`,
    sol: r`$E$ compacto $\Rightarrow$ $E$ cerrado y acotado. Cerrado da $\bigcap_n\mathcal{O}_n=E$ (5.2); acotado da que $\mathcal{O}_1$ está contenido en un entorno acotado de $E$, luego $m(\mathcal{O}_1)<\infty$.

Los $\mathcal{O}_n$ son abiertos (medibles) y decrecen, así que el [[cor-3.3|Corolario 3.3(ii)]] se aplica y da $\lim_n m(\mathcal{O}_n)=m\big(\bigcap_n\mathcal{O}_n\big)=m(E)$.` },

  { id: '5.5', t: 'Los dos contraejemplos',
    ctx: r`**Entornos de un conjunto.** $E\subset\mathbb{R}^d$ y $\mathcal{O}_n=\lbrace x: d(x,E)<1/n\rbrace$. Se quiere probar que $m(E)=\lim_n m(\mathcal{O}_n)$ cuando $E$ es compacto, y que falla si no lo es.`,
    q: r`Encuentra: (i) un cerrado **no acotado** donde falle; (ii) un abierto **acotado** donde falle. Identifica en cada caso qué hipótesis de (a) se rompe.`,
    sol: r`**(i) Cerrado no acotado.** $E=\mathbb{Z}\subset\mathbb{R}$: es cerrado y $m(E)=0$, pero $\mathcal{O}_n=\bigcup_{k\in\mathbb{Z}}(k-1/n,k+1/n)$ tiene medida $\infty$ para todo $n$. Falla la **medida finita**.

**(ii) Abierto acotado.** Enumera $\mathbb{Q}\cap[0,1]=\lbrace q_j\rbrace$ y toma $E=\bigcup_j (q_j-\varepsilon 2^{-j-2},\,q_j+\varepsilon 2^{-j-2})\cap(0,1)$, que es abierto con $m(E)\le\varepsilon<1$. Como $E$ es denso en $[0,1]$, $\overline{E}=[0,1]$ y $m(\mathcal{O}_n)\to m([0,1])=1\ne m(E)$. Falla que $E$ sea **cerrado**: la intersección da $\overline{E}$, no $E$.` }
],

/* ---------------------------------------------------------- 6 */
'6': [
  { id: '6.1', t: 'Escribir la bola con la unidad',
    ctx: r`**Medida de una bola.** $B=B_r(x_0)$ es la bola abierta de radio $r$ en $\mathbb{R}^d$, $B_1=\lbrace x:|x|<1\rbrace$ es la unidad y $v_d=m(B_1)$. Objetivo: $m(B)=v_dr^d$.`,
    q: r`Sea $B=B_r(x_0)=\lbrace x:|x-x_0|<r\rbrace$ y $B_1=\lbrace x:|x|<1\rbrace$. Escribe $B$ en términos de $B_1$ usando una traslación y una dilatación.`,
    sol: r`$B_r(x_0)=x_0+r\,B_1$, porque $|x-x_0|<r \iff \big|\tfrac{x-x_0}{r}\big|<1 \iff \tfrac{x-x_0}{r}\in B_1 \iff x\in x_0+rB_1$.` },

  { id: '6.2', t: 'Las dos invariancias que hacen falta',
    ctx: r`**Medida de una bola.** $B=B_r(x_0)$ es la bola abierta de radio $r$ en $\mathbb{R}^d$, $B_1=\lbrace x:|x|<1\rbrace$ es la unidad y $v_d=m(B_1)$. Objetivo: $m(B)=v_dr^d$.`,
    q: r`Enuncia las dos propiedades de la medida de Lebesgue en $\mathbb{R}^d$ que vas a usar: invariancia por traslación y comportamiento bajo dilataciones.`,
    sol: r`Para todo medible $E\subset\mathbb{R}^d$, todo $h\in\mathbb{R}^d$ y todo $\delta>0$:
$$m(E+h)=m(E),\qquad m(\delta E)=\delta^{d}\,m(E).$$
La primera porque trasladar un cubo no cambia su volumen (y $m_*$ se define por recubrimientos con cubos); la segunda porque dilatar un cubo de lado $\ell$ da un cubo de lado $\delta\ell$, y $(\delta\ell)^d=\delta^d\ell^d$.

Las dos preservan además la **medibilidad**, porque traslaciones y dilataciones son homeomorfismos: llevan abiertos en abiertos, que es lo que pide la definición de conjunto medible.` },

  { id: '6.3', t: 'Rematar',
    ctx: r`**Medida de una bola.** $B=B_r(x_0)$ es la bola abierta de radio $r$ en $\mathbb{R}^d$, $B_1=\lbrace x:|x|<1\rbrace$ es la unidad y $v_d=m(B_1)$. Objetivo: $m(B)=v_dr^d$. Ya establecido: $B_r(x_0)=x_0+r\,B_1$; y $m$ es invariante por traslaciones con $m(\lambda E)=\lambda^{d}m(E)$.`,
    q: r`Combina $B_r(x_0)=x_0+r\,B_1$ con la invariancia por traslación y el comportamiento bajo dilataciones para obtener $m(B)=v_d r^d$, con $v_d=m(B_1)$.`,
    sol: r`$$m(B)=m(x_0+rB_1)\overset{\text{trasl.}}{=}m(rB_1)\overset{\text{dilat.}}{=}r^{d}m(B_1)=v_d\,r^{d}.$$
Observa que no hace falta calcular $v_d$: la homogeneidad en $r$ sale gratis de las invariancias.` }
],

/* ---------------------------------------------------------- 7 */
'7': [
  { id: '7.1', t: 'Qué le hace $\\alpha$ a un rectángulo',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$.`,
    q: r`Sea $R=[a_1,b_1]\times\cdots\times[a_d,b_d]$ y $\alpha=(\alpha_1,\dots,\alpha_d)$ con $\alpha_i>0$. Describe $\alpha R$ y calcula $|\alpha R|$.`,
    sol: r`$\alpha R=[\alpha_1a_1,\alpha_1b_1]\times\cdots\times[\alpha_da_d,\alpha_db_d]$: sigue siendo un rectángulo, con el lado $i$-ésimo multiplicado por $\alpha_i$. Luego
$$|\alpha R|=\prod_{i=1}^{d}\alpha_i(b_i-a_i)=\alpha_1\cdots\alpha_d\,|R| .$$
Ojo: $\alpha Q$ **no** es un cubo aunque $Q$ lo sea, salvo que todos los $\alpha_i$ sean iguales. Por eso hace falta el Ejercicio 15.` },

  { id: '7.2', t: 'Recubrimientos de ida y de vuelta',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$.`,
    q: r`Si $E\subset\bigcup_j R_j$, comprueba que $\alpha E\subset\bigcup_j \alpha R_j$, y que la correspondencia $R\mapsto \alpha R$ es una biyección entre recubrimientos de $E$ y de $\alpha E$.`,
    sol: r`Si $x\in E$ está en $R_j$, entonces $\alpha x\in\alpha R_j$: luego $\alpha E\subset\bigcup_j\alpha R_j$.

Y la aplicación $x\mapsto\alpha x$ es biyectiva con inversa $x\mapsto\alpha^{-1}x$, $\alpha^{-1}=(1/\alpha_1,\dots,1/\alpha_d)$, así que todo recubrimiento de $\alpha E$ por rectángulos viene de uno de $E$. Las dos direcciones son simétricas.` },

  { id: '7.3', t: 'La igualdad para $m_*$',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$. Ya establecido: $|\alpha R|=\alpha_1\cdots\alpha_d\,|R|$, y $R\mapsto\alpha R$ biyecta los recubrimientos de $E$ por rectángulos con los de $\alpha E$.`,
    q: r`Usando el Ejercicio 15 ($m_*$ se puede calcular con rectángulos), que $|\alpha R|=\alpha_1\cdots\alpha_d|R|$ y que $R\mapsto\alpha R$ biyecta recubrimientos, prueba que $m_*(\alpha E)=\alpha_1\cdots\alpha_d\, m_*(E)$ para todo $E\subset\mathbb{R}^d$.`,
    sol: r`Sea $c=\alpha_1\cdots\alpha_d$. Dado un recubrimiento $E\subset\bigcup_j R_j$ por rectángulos, $\lbrace\alpha R_j\rbrace$ recubre $\alpha E$ y cuesta $\sum_j|\alpha R_j| = c\sum_j|R_j|$. Tomando ínfimos y usando el Ejercicio 15,
$$m_*(\alpha E)\le c\, m_*(E).$$
Aplicando lo mismo a $\alpha^{-1}$ y al conjunto $\alpha E$: $m_*(E)=m_*(\alpha^{-1}(\alpha E))\le c^{-1}m_*(\alpha E)$, o sea $c\,m_*(E)\le m_*(\alpha E)$. Las dos desigualdades dan la igualdad.` },

  { id: '7.4', t: 'De $m_*$ a la medibilidad',
    ctx: r`**Dilatación anisótropa.** Con $\alpha=(\alpha_1,\dots,\alpha_d)$ y $\alpha_i>0$ se define $\alpha E=\lbrace(\alpha_1x_1,\dots,\alpha_dx_d):x\in E\rbrace$. Objetivo: $\alpha E$ es medible si $E$ lo es, y $m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$. Ya establecido: $m_*(\alpha E)=\alpha_1\cdots\alpha_d\,m_*(E)$ para **todo** $E$, medible o no.`,
    q: r`Falta ver que $\alpha E$ es medible cuando $E$ lo es. ¿Por qué basta observar que $x\mapsto\alpha x$ es un homeomorfismo?`,
    sol: r`$E$ medible significa: para todo $\varepsilon>0$ hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$.

Dado $\varepsilon>0$, elige $\mathcal{O}\supset E$ abierto con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon/c$. Entonces $\alpha\mathcal{O}$ es **abierto** (la aplicación es un homeomorfismo), contiene a $\alpha E$, y
$$\alpha\mathcal{O}\smallsetminus\alpha E=\alpha(\mathcal{O}\smallsetminus E)\ \Rightarrow\ m_*(\alpha\mathcal{O}\smallsetminus\alpha E)=c\,m_*(\mathcal{O}\smallsetminus E)<\varepsilon .$$
Luego $\alpha E$ es medible, y por 7.3 su medida es $c\,m(E)$.` }
],

/* ---------------------------------------------------------- 8 */
'8': [
  { id: '8.1', t: 'La cota de Lipschitz',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea.`,
    q: r`Sea $L:\mathbb{R}^d\to\mathbb{R}^d$ lineal. ¿Por qué existe $M$ con $|L(x)-L(x')|\le M|x-x'|$? Deduce dónde cabe la imagen de un cubo de lado $\ell$.`,
    sol: r`$L$ es lineal en dimensión finita, luego acotada: con $M=\|L\|$ se tiene $|L(v)|\le M|v|$, y por linealidad $|L(x)-L(x')|=|L(x-x')|\le M|x-x'|$.

Un cubo $Q$ de lado $\ell$ tiene diámetro $\sqrt d\,\ell$, luego $L(Q)$ tiene diámetro $\le M\sqrt d\,\ell$ y cabe en un cubo de lado $c_d M\ell$ con $c_d=2\sqrt d$. Por tanto $|L(Q)|\le (c_dM)^d|Q|$ en el sentido de que $L(Q)$ está dentro de un cubo de ese volumen.` },

  { id: '8.2', t: 'Los nulos van a nulos',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea. Ya establecido: $|L(x)-L(x')|\le M|x-x'|$, luego $L$ mete un cubo de lado $\ell$ dentro de un cubo de lado $c_dM\ell$.`,
    q: r`Prueba que si $m(E)=0$ entonces $m(L(E))=0$.`,
    sol: r`Dado $\varepsilon>0$, hay cubos $\lbrace Q_j\rbrace$ con $E\subset\bigcup_j Q_j$ y $\sum_j|Q_j|<\varepsilon$. Entonces $L(E)\subset\bigcup_j L(Q_j)$ y, por 8.1, cada $L(Q_j)$ cabe en un cubo $\tilde Q_j$ con $|\tilde Q_j|\le (c_dM)^d|Q_j|$. Por subaditividad,
$$m_*(L(E))\le\sum_j|\tilde Q_j|\le (c_dM)^d\varepsilon .$$
Como $\varepsilon$ es arbitrario, $m_*(L(E))=0$, y todo conjunto de medida exterior nula es medible (completitud).` },

  { id: '8.3', t: 'Los cerrados van a $F_\\sigma$',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea.`,
    q: r`Prueba que si $F$ es cerrado, $L(F)$ es un $F_\sigma$. (Cuidado: la imagen continua de un cerrado **no** tiene por qué ser cerrada.)`,
    sol: r`Escribe $F=\bigcup_{n\ge1}\big(F\cap\overline{B_n(0)}\big)$: cada $K_n=F\cap\overline{B_n(0)}$ es cerrado y acotado, o sea **compacto**.

$L$ es continua y la imagen continua de un compacto es compacta, luego cerrada. Así
$$L(F)=\bigcup_{n\ge1}L(K_n)$$
es unión numerable de cerrados: un $F_\sigma$. En particular es boreliano y medible.

Por la misma descomposición, la imagen de un $F_\sigma$ es un $F_\sigma$.` },

  { id: '8.4', t: 'Montar la estructura de un medible',
    ctx: r`**Imagen por una lineal.** $L:\mathbb{R}^d\to\mathbb{R}^d$ es una transformación lineal y se quiere probar que $L(E)$ es medible siempre que $E$ lo sea. Ya establecido: $L$ manda conjuntos nulos en nulos y cerrados en $F_\sigma$.`,
    q: r`Enuncia el [[cor-3.5|Corolario 3.5(ii)]] y úsalo, junto con «$L$ manda nulos en nulos» y «$L$ manda cerrados en $F_\sigma$», para concluir que $L(E)$ es medible.`,
    sol: r`**Corolario 3.5(ii):** $E$ es medible si y solo si $E=F\cup Z$ con $F$ un $F_\sigma$ y $m(Z)=0$.

Entonces $L(E)=L(F)\cup L(Z)$. Por 8.3, $L(F)$ es un $F_\sigma$ (medible); por 8.2, $m(L(Z))=0$ (medible). Unión de dos medibles: $L(E)$ es medible. ∎

(La fórmula $m(L(E))=|\det L|\,m(E)$ es más fina y se ve en el Cap. 2.)` }
],

/* ---------------------------------------------------------- 9 */
'9': [
  { id: '9.1', t: 'Qué es la frontera de una clausura',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$.`,
    q: r`Si $\mathcal{O}$ es abierto, escribe $\partial\overline{\mathcal{O}}$ en términos de $\overline{\mathcal{O}}$ y su interior. ¿Cuándo es "gorda"?`,
    sol: r`$\partial\overline{\mathcal{O}}=\overline{\mathcal{O}}\smallsetminus\operatorname{int}(\overline{\mathcal{O}})$, porque $\overline{\mathcal{O}}$ es cerrado y por tanto coincide con su clausura.

Será gorda si $\overline{\mathcal{O}}$ contiene un conjunto de medida positiva que **no** toca el interior. La estrategia: fabricar $\mathcal{O}$ cuya clausura se trague un Cantor gordo $\hat{\mathcal{C}}$, que tiene interior vacío.` },

  { id: '9.2', t: 'La construcción',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor de medida positiva (Ejercicio 4) y $\mathcal{O}$ es la unión de los intervalos borrados en las etapas **impares**.`,
    q: r`Sea $\hat{\mathcal{C}}\subset[0,1]$ un Cantor de medida positiva (Ejercicio 4). Define $\mathcal{O}$ como la unión de los intervalos borrados en las etapas **impares**. ¿Por qué es abierto y por qué no es todo el complemento?`,
    sol: r`Es unión de intervalos abiertos, luego abierto.

No es todo el complemento porque nos quedamos solo con las etapas $1,3,5,\ldots$; los intervalos de las etapas pares quedan fuera de $\mathcal{O}$. Esa asimetría es la que impedirá que $\overline{\mathcal{O}}$ tenga interior donde no queremos.` },

  { id: '9.3', t: 'Los huecos pares no tocan la clausura',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}$ es un Cantor de medida positiva y $\mathcal{O}$ es la unión de sus intervalos borrados de etapa **impar**.`,
    q: r`Sea $J$ un hueco borrado en una etapa **par**. Prueba que $J\cap\overline{\mathcal{O}}=\emptyset$. (Este es el paso que hace falta luego para el interior.)`,
    sol: r`Primero, $J\cap\mathcal{O}=\emptyset$: una vez que un intervalo se borra, la construcción no vuelve a tocar su interior, así que dentro de $J$ no hay huecos de ninguna otra etapa —ni pares ni impares—, y $\mathcal{O}$ está hecho solo de huecos.

Ahora bien, $J$ es **abierto**. Y un abierto disjunto de un conjunto es también disjunto de su clausura: si $J$ cortara a $\overline{\mathcal{O}}$ en un punto $p$, entonces $J$ sería un entorno de $p$, luego cortaría a $\mathcal{O}$, contradicción.

Por tanto $J\cap\overline{\mathcal{O}}=\emptyset$.` },

  { id: '9.4', t: '$\\hat{\\mathcal{C}}$ queda dentro de la clausura',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}$ es un Cantor de medida positiva y $\mathcal{O}$ es la unión de sus intervalos borrados de etapa **impar**. Ya establecido: si $x\in\hat{\mathcal{C}}$, la componente $I_n$ de la etapa $n$ que lo contiene cumple $|I_n|\to0$.`,
    q: r`Prueba que $\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$.`,
    sol: r`Sea $x\in\hat{\mathcal{C}}$ y sea $I_n$ el intervalo de la etapa $n$ que lo contiene, con $|I_n|\to0$ (escalón 4.3). Dentro de $I_n$, en la etapa $n+1$, se borra un intervalo central; eligiendo $n$ **par** ese intervalo pertenece a una etapa impar, luego está en $\mathcal{O}$.

Así hay puntos de $\mathcal{O}$ a distancia $\le|I_n|\to0$ de $x$: $x\in\overline{\mathcal{O}}$.` },

  { id: '9.5', t: 'Rematar con el interior vacío',
    ctx: r`**Frontera gorda.** Se busca un abierto $\mathcal{O}\subset\mathbb{R}$ cuya clausura tenga frontera de medida positiva, es decir $m(\partial\overline{\mathcal{O}})>0$. **La construcción:** $\hat{\mathcal{C}}$ es un Cantor de medida positiva y $\mathcal{O}$ es la unión de sus intervalos borrados de etapa **impar**. Ya establecido: los huecos de etapa **par** no cortan a $\overline{\mathcal{O}}$, y $\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$.`,
    q: r`Sabiendo que los huecos de etapa **par** son disjuntos de $\overline{\mathcal{O}}$ y que $\hat{\mathcal{C}}\subset\overline{\mathcal{O}}$, prueba que ningún $x\in\hat{\mathcal{C}}$ está en $\operatorname{int}(\overline{\mathcal{O}})$, y concluye $m(\partial\overline{\mathcal{O}})>0$.`,
    sol: r`Sea $x\in\hat{\mathcal{C}}$. Por 9.4 ya sabemos que $x\in\overline{\mathcal{O}}$.

Veamos que $x\notin\operatorname{int}(\overline{\mathcal{O}})$. Repite el argumento de 9.4 pero con $n$ **impar**: el hueco central de $I_n$ se borra en la etapa $n+1$, que es **par**, luego por 9.3 es disjunto de $\overline{\mathcal{O}}$; y dista de $x$ a lo sumo $|I_n|\to0$. Así, todo entorno de $x$ contiene puntos que **no** están en $\overline{\mathcal{O}}$, y por tanto $x$ no es interior.

Uniendo ambas cosas,
$$\hat{\mathcal{C}}\ \subset\ \overline{\mathcal{O}}\smallsetminus\operatorname{int}(\overline{\mathcal{O}})\ =\ \partial\overline{\mathcal{O}},$$
y por monotonía $m(\partial\overline{\mathcal{O}})\ \ge\ m(\hat{\mathcal{C}})>0$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 10 */
'10': [
  { id: '10.1', t: 'La sucesión decrece',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$.`,
    q: r`Con $f_n=F_1F_2\cdots F_n$ y $0\le F_k\le1$, prueba que $0\le f_n\le 1$ y $f_{n+1}\le f_n$. ¿Qué garantiza eso?`,
    sol: r`Un producto de números de $[0,1]$ está en $[0,1]$, luego $0\le f_n\le1$. Y
$$f_{n+1}=f_n\,F_{n+1}\le f_n\cdot 1=f_n .$$
Una sucesión decreciente y acotada inferiormente converge en **cada** punto: existe $f(x)=\lim_n f_n(x)$. Eso es (a).` },

  { id: '10.2', t: '$f$ vale 1 sobre el Cantor gordo',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$. Ya establecido: $f_n$ decrece y $0\le f_n\le1$, luego el límite puntual $f$ existe.`,
    q: r`Si $x\in\hat{\mathcal{C}}$, ¿cuánto vale $F_k(x)$ para cada $k$? ¿Y $f(x)$?`,
    sol: r`$F_k$ vale $1$ **fuera** de los intervalos borrados en la etapa $k$. Si $x\in\hat{\mathcal{C}}$, $x$ no fue borrado en ninguna etapa, luego $F_k(x)=1$ para todo $k$.

Por tanto $f_n(x)=1$ para todo $n$ y $f(x)=1$.` },

  { id: '10.3', t: 'Ceros arbitrariamente cerca',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$. Ya establecido: $f=1$ sobre $\hat{\mathcal{C}}$.`,
    q: r`Encuentra puntos $x_n\to x$ (con $x\in\hat{\mathcal{C}}$) donde $f(x_n)=0$.`,
    sol: r`Toma $x_n$ = el **centro** del intervalo borrado en la etapa $n+1$ dentro de $I_n$, el intervalo de la etapa $n$ que contiene a $x$ (escalón 4.4). Ahí $F_{n+1}(x_n)=0$ por construcción, luego $f_m(x_n)=0$ para todo $m\ge n+1$ y $f(x_n)=0$.

Y $|x_n-x|\le|I_n|\to0$.` },

  { id: '10.4', t: 'Discontinua en todo $\\hat{\\mathcal{C}}$, y la moraleja',
    ctx: r`**Límite decreciente de continuas.** $\hat{\mathcal{C}}\subset[0,1]$ es un Cantor con $m(\hat{\mathcal{C}})>0$. Cada $F_k$ es continua y lineal a trozos, vale $1$ fuera de los intervalos borrados en la etapa $k$ y $0$ en sus centros, con $0\le F_k\le1$. Se define $f_n=F_1F_2\cdots F_n$ y $f=\lim_n f_n$. Ya establecido: $f=1$ en $\hat{\mathcal{C}}$ y hay puntos $x_n\to x$ con $f(x_n)=0$, para todo $x\in\hat{\mathcal{C}}$.`,
    q: r`Concluye (b) y explica por qué $f$ no es Riemann-integrable pese a ser límite decreciente de continuas.`,
    sol: r`**(b)** En todo entorno de $x\in\hat{\mathcal{C}}$ hay puntos con $f=0$ (escalón 10.3) mientras que $f(x)=1$ (escalón 10.2). Luego $f$ es discontinua en $x$, para **todo** $x\in\hat{\mathcal{C}}$.

**No Riemann-integrable.** El conjunto de discontinuidades contiene a $\hat{\mathcal{C}}$, de medida positiva. Por el criterio de Lebesgue (Problema 4), una función acotada es Riemann-integrable si y solo si sus discontinuidades forman un conjunto nulo. Luego $f$ no lo es.

La moraleja: la clase de las Riemann-integrables **no es cerrada** por límites monótonos acotados. La de Lebesgue sí, y de ahí el teorema de convergencia monótona del Cap. 2.` }
],

/* ---------------------------------------------------------- 11 */
'11': [
  { id: '11.1', t: 'El primer dígito',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$.`,
    q: r`Sea $A_1\subset[0,1]$ el conjunto de los $x$ cuyo **primer** dígito decimal no es $4$. Descríbelo y calcula $m(A_1)$.`,
    sol: r`$A_1$ es la unión de los $9$ intervalos $[j/10,(j+1)/10]$ con $j\in\lbrace0,1,2,3,5,6,7,8,9\rbrace$ (se cae $[4/10,5/10]$).

$m(A_1)=9\cdot\tfrac1{10}=\tfrac9{10}$.` },

  { id: '11.2', t: 'La recurrencia decimal',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$.`,
    q: r`Sea $A_k$ el conjunto de los $x$ cuyos $k$ primeros dígitos no son $4$. Halla $m(A_k)$.`,
    sol: r`Dentro de cada intervalo superviviente de longitud $10^{-(k-1)}$ se repite el paso 1 a escala: sobreviven $9$ de sus $10$ subintervalos. Luego $A_k$ consta de $9^k$ intervalos de longitud $10^{-k}$ y
$$m(A_k)=\Big(\frac{9}{10}\Big)^{k}.$$` },

  { id: '11.3', t: 'Los bordes ambiguos no molestan',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$.`,
    q: r`Algunos $x$ tienen dos expansiones decimales (por ejemplo $0{,}4=0{,}3999\ldots$). ¿Por qué eso no afecta al valor de $m(A)$?`,
    sol: r`Los números con dos expansiones decimales son exactamente los racionales de la forma $p/10^{n}$, y de esos hay una cantidad **numerable**: forman un conjunto $Z$ con $m(Z)=0$ (escalón 14.3).

El problema real es que "$A$" ni siquiera está bien definido hasta decidir qué expansión se usa: las dos versiones posibles de $A$ difieren en un subconjunto de $Z$. Pero como $m(Z)=0$, ambas tienen la **misma medida**, así que la ambigüedad no afecta a la respuesta. (Lo mismo pasaba en el Ejercicio 2 con las expansiones ternarias.)` },

  { id: '11.4', t: 'Pasar al límite',
    ctx: r`**Sin el dígito 4.** $A\subset[0,1]$ es el conjunto de los $x$ cuya expansión decimal no contiene ningún $4$. Se pide $m(A)$. Ya establecido: si $A_k$ son los $x$ sin ningún $4$ entre los $k$ primeros dígitos, $m(A_k)=(9/10)^{k}$.`,
    q: r`Escribe $A$ como intersección de los $A_k$ y aplica el corolario adecuado para obtener $m(A)$.`,
    sol: r`$A=\bigcap_{k\ge1}A_k$, y los $A_k$ son cerrados (uniones finitas de intervalos cerrados), luego medibles, y **decrecen**: $A_1\supset A_2\supset\cdots$

Como $m(A_1)=9/10<\infty$, el [[cor-3.3|Corolario 3.3(ii)]] da
$$m(A)=\lim_{k\to\infty}m(A_k)=\lim_{k\to\infty}\Big(\frac{9}{10}\Big)^{k}=0 .$$
Es un Cantor en base $10$: no numerable, pero de medida cero.` }
],

/* ---------------------------------------------------------- 12 */
'12': [
  { id: '12.1', t: 'Qué dice el Teorema 1.3 y por qué es especial de $\\mathbb{R}$',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos.`,
    q: r`Enuncia el [[thm-1.3|Teorema 1.3]]. ¿Qué propiedad de $\mathbb{R}$ usa su demostración y falla en $\mathbb{R}^2$?`,
    sol: r`**Teorema 1.3.** Todo abierto $\mathcal{O}\subset\mathbb{R}$ es unión **numerable y disjunta** de intervalos abiertos.

La demostración usa las componentes conexas de $\mathcal{O}$: en $\mathbb{R}$ los conexos son exactamente los intervalos, así que las componentes ya son intervalos abiertos. En $\mathbb{R}^2$ los conexos abiertos son cualquier cosa (un disco, una corona…), no rectángulos, y ahí muere el argumento.` },

  { id: '12.2', t: 'Un punto frontera atrapado dentro',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos.`,
    q: r`Supón $D=\bigsqcup_j R_j$ (disco abierto, rectángulos abiertos disjuntos). Prueba que existe $p\in D$ con $p\in\partial R_1$.`,
    sol: r`$R_1\subsetneq D$: un rectángulo abierto nunca es un disco abierto. Toma $q\in R_1$ y $q'\in D\smallsetminus R_1$; como $D$ es conexo por caminos, une $q$ con $q'$ por un camino dentro de $D$.

El camino empieza dentro de $R_1$ y acaba fuera, luego corta a $\partial R_1$ en algún $p$, y ese $p$ está en $D$.` },

  { id: '12.3', t: 'La contradicción',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos. Ya establecido: si el disco abierto fuera $D=\bigsqcup_j R_j$, existiría un punto $p\in D$ perteneciente a $\partial R_1$.`,
    q: r`Sea $p\in D$ un punto que está en $\partial R_1$. Deriva la contradicción con que los $R_j$ sean disjuntos.`,
    sol: r`$p\in D=\bigsqcup_j R_j$, y $p\notin R_1$ (porque $R_1$ es abierto y $p\in\partial R_1$). Luego $p\in R_k$ para algún $k\ne1$.

$R_k$ es abierto, así que contiene una bola $B_\varepsilon(p)$. Y $p\in\partial R_1$ significa que **toda** bola centrada en $p$ corta a $R_1$. Luego $B_\varepsilon(p)\cap R_1\ne\emptyset$, es decir $R_k\cap R_1\ne\emptyset$: contradice la disjunción. Eso es (a).` },

  { id: '12.4', t: 'El caso conexo general',
    ctx: r`**El Teorema 1.3 en el plano.** En $\mathbb{R}$, todo abierto es unión disjunta numerable de intervalos abiertos. Aquí se prueba que el análogo falla en $\mathbb{R}^2$: un disco abierto **no** es unión disjunta de rectángulos abiertos. Ya establecido (a): un disco abierto no es unión disjunta de rectángulos abiertos, por el argumento del punto frontera atrapado.`,
    q: r`Adapta el argumento para probar (b): un abierto **conexo** $\Omega$ es unión disjunta de rectángulos abiertos si y solo si es él mismo un rectángulo abierto.`,
    sol: r`($\Leftarrow$) Trivial: $\Omega$ se descompone en sí mismo.

($\Rightarrow$) Supón $\Omega=\bigsqcup_j R_j$ con más de un $R_j$. El argumento de 12.2–12.3 no usó que $D$ fuera un disco, solo que era abierto y conexo y que $R_1\ne\Omega$: da la misma contradicción.

Dicho de otro modo: cada $R_j$ resulta ser abierto **y cerrado** en $\Omega$ (los puntos de $\partial R_j\cap\Omega$ tendrían que estar en otro $R_k$, imposible). Por conexión solo puede haber uno, luego $\Omega=R_1$.` }
],

/* ---------------------------------------------------------- 13 */
'13': [
  { id: '13.1', t: 'Todo cerrado es $G_\\delta$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados.`,
    q: r`Sea $F$ cerrado y $\mathcal{O}_n=\lbrace x: d(x,F)<1/n\rbrace$. Prueba que $F=\bigcap_n\mathcal{O}_n$.`,
    sol: r`Cada $\mathcal{O}_n$ es abierto (preimagen de $[0,1/n)$ por la función continua $d(\cdot,F)$).

$\subset$: si $x\in F$, $d(x,F)=0<1/n$ para todo $n$.
$\supset$: si $x\in\bigcap_n\mathcal{O}_n$ entonces $d(x,F)=0$, luego $x\in\overline{F}=F$ por ser $F$ cerrado.

Así $F$ es intersección numerable de abiertos: un $G_\delta$.` },

  { id: '13.2', t: 'Todo abierto es $F_\\sigma$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados. Ya establecido: todo cerrado es un $G_\delta$.`,
    q: r`Deduce por complementación que todo abierto es un $F_\sigma$. Eso completa (a).`,
    sol: r`Sea $\mathcal{U}$ abierto. Entonces $F=\mathcal{U}^{c}$ es cerrado, y por 13.1 $F=\bigcap_n\mathcal{O}_n$ con $\mathcal{O}_n$ abiertos.

Tomando complementos, $\mathcal{U}=F^{c}=\bigcup_n\mathcal{O}_n^{c}$, unión numerable de cerrados: un $F_\sigma$.

(Directo, sin pasar por 13.1: $\mathcal{U}=\bigcup_n\lbrace x: d(x,\mathcal{U}^{c})\ge 1/n\rbrace$.)` },

  { id: '13.3', t: '$\\mathbb{Q}$ es un $F_\\sigma$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados.`,
    q: r`Comprueba que $\mathbb{Q}$ es un $F_\sigma$. ¿Y por qué **no** es un abierto ni un cerrado?`,
    sol: r`$\mathbb{Q}=\bigcup_{q\in\mathbb{Q}}\lbrace q\rbrace$ es unión numerable de conjuntos unipuntuales, que son cerrados: es un $F_\sigma$.

No es abierto (todo intervalo contiene irracionales) ni cerrado ($\overline{\mathbb{Q}}=\mathbb{R}\ne\mathbb{Q}$).` },

  { id: '13.4', t: 'Baire mata la posibilidad de que sea $G_\\delta$',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados. Ya establecido: $\mathbb{Q}$ es un $F_\sigma$ (unión numerable de puntos).`,
    q: r`Supón $\mathbb{Q}=\bigcap_n\mathcal{O}_n$ con $\mathcal{O}_n$ abiertos. Prueba que cada $\mathcal{O}_n$ es **denso** y llega a una contradicción con el teorema de Baire. Eso da (b).`,
    sol: r`Cada $\mathcal{O}_n\supset\mathbb{Q}$, que es denso, luego $\mathcal{O}_n$ es abierto denso.

Enumera $\mathbb{Q}=\lbrace q_1,q_2,\ldots\rbrace$ y considera $U_k=\mathbb{R}\smallsetminus\lbrace q_k\rbrace$, también abierto y denso. Entonces
$$\Big(\bigcap_n\mathcal{O}_n\Big)\cap\Big(\bigcap_k U_k\Big)=\mathbb{Q}\cap(\mathbb{R}\smallsetminus\mathbb{Q})=\emptyset .$$
Pero es una intersección **numerable de abiertos densos** en el espacio métrico completo $\mathbb{R}$, que por el teorema de Baire tiene que ser densa, en particular no vacía. Contradicción: $\mathbb{Q}$ es $F_\sigma$ y no $G_\delta$.` },

  { id: '13.5', t: 'Ni lo uno ni lo otro',
    ctx: r`**Jerarquía de Borel.** Un $G_\delta$ es una intersección numerable de abiertos; un $F_\sigma$, una unión numerable de cerrados. Ya establecido: $\mathbb{Q}$ es un $F_\sigma$ que no es $G_\delta$, y los irracionales son un $G_\delta$ que no es $F_\sigma$.`,
    q: r`Construye un boreliano que no sea $G_\delta$ ni $F_\sigma$. Eso es (c).`,
    sol: r`Toma
$$A=\big(\mathbb{Q}\cap(0,1)\big)\ \cup\ \big((\mathbb{R}\smallsetminus\mathbb{Q})\cap(2,3)\big).$$
Es boreliano (operaciones numerables sobre abiertos y cerrados).

**No es $G_\delta$:** si lo fuera, $A\cap(0,1)=\mathbb{Q}\cap(0,1)$ sería $G_\delta$ en $(0,1)$, y el argumento de Baire de 13.4 (aplicado en el espacio completo $(0,1)$) lo prohíbe.

**No es $F_\sigma$:** si lo fuera, su complemento sería $G_\delta$, y $A^{c}\cap(2,3)=\mathbb{Q}\cap(2,3)$ sería $G_\delta$: misma contradicción.` }
],

/* ---------------------------------------------------------- 14 */
'14': [
  { id: '14.1', t: 'Cerrar los intervalos es gratis',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**.`,
    q: r`En la definición de $J_*(E)$ con recubrimientos **finitos**, ¿cambia el ínfimo si exiges que los $I_j$ sean cerrados?`,
    sol: r`No. Dado un recubrimiento finito por intervalos cualesquiera $I_1,\dots,I_N$, sus clausuras $\overline{I_j}$ también lo recubren y $|\overline{I_j}|=|I_j|$, luego el coste es idéntico.

Al revés, todo recubrimiento por cerrados es un recubrimiento. Así que los dos ínfimos coinciden y podemos suponer siempre intervalos cerrados.` },

  { id: '14.2', t: 'Jordan no distingue $E$ de su clausura',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**. Ya establecido: exigir que los intervalos del recubrimiento finito sean cerrados no cambia el ínfimo.`,
    q: r`Prueba que $J_*(E)=J_*(\overline{E})$. Eso es (a).`,
    sol: r`$\ge$ no: por monotonía, $E\subset\overline{E}$ da $J_*(E)\le J_*(\overline{E})$.

$\le$: sea $E\subset\bigcup_{j\le N}I_j$ con $I_j$ **cerrados** (lícito por 14.1). Una unión **finita** de cerrados es cerrada, luego $\bigcup_{j\le N}I_j$ es un cerrado que contiene a $E$, y por tanto contiene a $\overline{E}$. Así el mismo recubrimiento sirve para $\overline{E}$ al mismo coste: $J_*(\overline{E})\le J_*(E)$.

**Aquí está todo el asunto:** con recubrimientos numerables la unión ya no es cerrada, y la propiedad se cae.` },

  { id: '14.3', t: 'El truco del $\\varepsilon 2^{-j}$',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**.`,
    q: r`Prueba que todo conjunto numerable $E=\lbrace x_1,x_2,\ldots\rbrace\subset\mathbb{R}$ tiene $m_*(E)=0$.`,
    sol: r`Dado $\varepsilon>0$, cubre $x_j$ con el intervalo $I_j=[x_j-\varepsilon2^{-j-1},\,x_j+\varepsilon2^{-j-1}]$, de longitud $\varepsilon2^{-j}$. Entonces $E\subset\bigcup_j I_j$ y
$$\sum_{j\ge1}|I_j|=\varepsilon\sum_{j\ge1}2^{-j}=\varepsilon .$$
Como $\varepsilon$ es arbitrario, $m_*(E)=0$. **Esto necesita infinitos intervalos**: con finitos no se puede.` },

  { id: '14.4', t: 'El contraejemplo y la moraleja',
    ctx: r`**Contenido de Jordan.** $J_*(E)=\inf\sum_{j=1}^{N}|I_j|$, con el ínfimo sobre recubrimientos **finitos** $E\subset\bigcup_{j\le N}I_j$ por intervalos. La medida exterior $m_*$ es lo mismo pero permitiendo recubrimientos **numerables**. Ya establecido: $J_*(E)=J_*(\overline{E})$, y todo conjunto numerable tiene $m_*=0$.`,
    q: r`Exhibe $E\subset[0,1]$ numerable con $J_*(E)=1$ y $m_*(E)=0$. Eso es (b).`,
    sol: r`$E=\mathbb{Q}\cap[0,1]$.

- $m_*(E)=0$ por 14.3 (es numerable).
- $\overline{E}=[0,1]$, luego por 14.2 $J_*(E)=J_*([0,1])=1$.

  (Que $J_*([0,1])=1$ es la parte que hay que justificar: si $[0,1]\subset\bigcup_{j\le N}I_j$, la **subaditividad finita** de $m_*$ da $1=m_*([0,1])\le\sum_{j\le N}|I_j|$, luego el ínfimo es $\ge1$; y el recubrimiento trivial $I_1=[0,1]$ muestra que es $\le1$.)

**Moraleja:** pasar de recubrimientos finitos a numerables no es un tecnicismo, es lo que separa una teoría inservible (Jordan no ve la diferencia entre $\mathbb{Q}\cap[0,1]$ y $[0,1]$) de la de Lebesgue.` }
],

/* ---------------------------------------------------------- 15 */
'15': [
  { id: '15.1', t: 'La desigualdad fácil',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa.`,
    q: r`Prueba que $m_*^{\mathcal{R}}(E)\le m_*(E)$ para todo $E$.`,
    sol: r`Todo cubo **es** un rectángulo. Luego todo recubrimiento numerable de $E$ por cubos es también un recubrimiento por rectángulos, con el mismo coste.

El ínfimo sobre una familia **más grande** de candidatos es menor o igual: $m_*^{\mathcal{R}}(E)\le m_*(E)$.` },

  { id: '15.2', t: 'De cerrado a abierto sin pagar casi nada',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa.`,
    q: r`Dado un rectángulo cerrado $R$ y $\eta>0$, encuentra un rectángulo **abierto** $R'\supset R$ con $|R'|\le|R|+\eta$.`,
    sol: r`Agranda cada lado un poquito: si $R=\prod_i[a_i,b_i]$, toma $R'=\prod_i(a_i-\delta,\,b_i+\delta)$.

$|R'|=\prod_i(b_i-a_i+2\delta)$ es una función continua de $\delta$ que en $\delta=0$ vale $|R|$; luego eligiendo $\delta$ suficientemente pequeño, $|R'|\le|R|+\eta$.` },

  { id: '15.3', t: 'Picar un abierto en cubos',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa. Ya establecido: $m_*^{\mathcal{R}}(E)\le m_*(E)$, porque todo cubo es un rectángulo.`,
    q: r`Enuncia el [[thm-1.4|Teorema 1.4]] y el [[lema-1.1|Lema 1.1]], y explica cómo se combinan para acotar la suma de volúmenes de los cubos dentro de un rectángulo.`,
    sol: r`**Teorema 1.4.** Todo abierto $\mathcal{U}\subset\mathbb{R}^d$ es unión numerable de cubos cerrados **casi disjuntos** (interiores disjuntos).

**Lema 1.1.** Si un rectángulo $R$ es unión finita de rectángulos casi disjuntos $R_1,\dots,R_N$, entonces $|R|=\sum_k|R_k|$; y si los $R_k$ son casi disjuntos y están **dentro** de $R$, entonces $\sum_k|R_k|\le|R|$.

Combinados: si $R'$ es abierto y $R'=\bigcup_k Q_k$ con cubos casi disjuntos, toda subfamilia finita cumple $\sum_{k\le N}|Q_k|\le|R'|$; haciendo $N\to\infty$, $\sum_k|Q_k|\le|R'|$.` },

  { id: '15.4', t: 'Montar la desigualdad que falta',
    ctx: r`**Cubos frente a rectángulos.** $m_*$ se define con recubrimientos numerables por **cubos** cerrados y $m_*^{\mathcal{R}}$ con recubrimientos numerables por **rectángulos** cerrados. Objetivo: son la misma cosa. Ya establecido: todo rectángulo cerrado cabe en uno abierto que cuesta $\eta$ más, y el Teorema 1.4 pica un abierto en cubos de interiores disjuntos.`,
    q: r`Dado un recubrimiento $E\subset\bigcup_j R_j$ por rectángulos y $\varepsilon>0$, fabrica un recubrimiento de $E$ por **cubos** que cueste $\le\sum_j|R_j|+\varepsilon$.`,
    sol: r`Para cada $j$, por 15.2 toma un rectángulo abierto $R'_j\supset R_j$ con $|R'_j|\le|R_j|+\varepsilon2^{-j-1}$. Por el Teorema 1.4, $R'_j=\bigcup_k Q_{j,k}$ con cubos casi disjuntos, y por 15.3
$$\sum_k|Q_{j,k}|\le|R'_j|\le|R_j|+\varepsilon2^{-j-1}.$$
La familia $\lbrace Q_{j,k}\rbrace_{j,k}$ es numerable y recubre $E$, con coste
$$\sum_{j,k}|Q_{j,k}|\ \le\ \sum_j|R_j|+\varepsilon .$$
Luego $m_*(E)\le m_*^{\mathcal{R}}(E)+\varepsilon$ para todo $\varepsilon$, y con 15.1 se concluye $m_*=m_*^{\mathcal{R}}$.` }
],

/* ---------------------------------------------------------- 16 */
'16': [
  { id: '16.1', t: 'Escribir "infinitas veces" con uniones e intersecciones',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$.`,
    q: r`Traduce $E=\lbrace x: x\in E_k$ para infinitos $k\rbrace$ a una fórmula con $\bigcap$ y $\bigcup$.`,
    sol: r`$$E=\bigcap_{n\ge1}\ \bigcup_{k\ge n}E_k .$$
En efecto: $x$ está en infinitos $E_k$ $\iff$ para **todo** $n$ existe $k\ge n$ con $x\in E_k$ $\iff$ para todo $n$, $x\in\bigcup_{k\ge n}E_k$.

Por eso se llama $\limsup_k E_k$.` },

  { id: '16.2', t: 'Medibilidad',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$. Ya establecido: $E=\bigcap_{n\ge1}\bigcup_{k\ge n}E_k$.`,
    q: r`Deduce que $E$ es medible. ¿Qué propiedades de la $\sigma$-álgebra usas?`,
    sol: r`Cada $E_k$ es medible. Por la **Propiedad 3** (unión numerable de medibles es medible), $U_n=\bigcup_{k\ge n}E_k$ es medible. Por la **Propiedad 5** (intersección numerable de medibles es medible, vía complementos), $E=\bigcap_n U_n$ es medible. Eso es (a).` },

  { id: '16.3', t: 'La cola de una serie convergente',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$.`,
    q: r`Si $\sum_{k\ge1}a_k<\infty$ con $a_k\ge0$, ¿qué le pasa a $\sum_{k\ge n}a_k$ cuando $n\to\infty$? Justifícalo.`,
    sol: r`Tiende a $0$. Sea $S=\sum_{k\ge1}a_k<\infty$ y $S_{n-1}=\sum_{k<n}a_k$ la suma parcial. Entonces
$$\sum_{k\ge n}a_k=S-S_{n-1}\xrightarrow[n\to\infty]{}S-S=0 ,$$
porque $S_{n-1}\to S$ por definición de suma de la serie.` },

  { id: '16.4', t: 'Rematar Borel–Cantelli',
    ctx: r`**Borel–Cantelli.** $\lbrace E_k\rbrace_{k\ge1}$ son medibles en $\mathbb{R}^d$ con $\sum_k m(E_k)<\infty$, y $E=\limsup_k E_k$ es el conjunto de los $x$ que pertenecen a **infinitos** $E_k$. Ya establecido: $E=\bigcap_{n\ge1}\bigcup_{k\ge n}E_k$, y la cola $\sum_{k\ge n}m(E_k)\to0$.`,
    q: r`Junta $E=\bigcap_n\bigcup_{k\ge n}E_k$ con «la cola de una serie convergente tiende a $0$» y la subaditividad numerable para probar $m(E)=0$.`,
    sol: r`Para cada $n$ fijo, $E\subset\bigcup_{k\ge n}E_k$ (por 16.1, $E$ es la intersección de esos conjuntos). Por monotonía y subaditividad numerable,
$$m(E)\ \le\ m\Big(\bigcup_{k\ge n}E_k\Big)\ \le\ \sum_{k\ge n}m(E_k).$$
Esto vale para **todo** $n$, y por 16.3 el lado derecho tiende a $0$. Luego $m(E)=0$. Eso es (b). $\blacksquare$

Guárdalo bien: se usa en los Ejercicios 17, 18 y en el Problema 1.` }
],

/* ---------------------------------------------------------- 17 */
'17': [
  { id: '17.1', t: 'Una función finita c.t.p. es pequeña fuera de poco',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto.`,
    q: r`Sea $g$ medible en $[0,1]$ con $|g|<\infty$ en c.t.p. Prueba que $m(\lbrace x:|g(x)|>c\rbrace)\to0$ cuando $c\to\infty$.`,
    sol: r`Los conjuntos $A_c=\lbrace|g|>c\rbrace$ son medibles y **decrecen** al crecer $c$; basta mirar $c=1,2,3,\ldots$ Su intersección es
$$\bigcap_{n\ge1}\lbrace|g|>n\rbrace=\lbrace|g|=\infty\rbrace,$$
que tiene medida $0$ por hipótesis. Todo vive en $[0,1]$, luego $m(A_1)\le1<\infty$ y el [[cor-3.3|Corolario 3.3(ii)]] da
$$\lim_{n\to\infty}m(A_n)=m(\lbrace|g|=\infty\rbrace)=0 .$$` },

  { id: '17.2', t: 'Elegir la constante de normalización',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto. Ya establecido: si $g$ es medible y finita c.t.p. en $[0,1]$, entonces $m(\lbrace|g|>c\rbrace)\to0$ cuando $c\to\infty$.`,
    q: r`Aplica 17.1 a cada $f_n$ para elegir $c_n>0$ con $m(E_n)<2^{-n}$, donde $E_n=\lbrace x: |f_n(x)/c_n|>1/n\rbrace$.`,
    sol: r`$E_n=\lbrace x:|f_n(x)|>c_n/n\rbrace$. Por 17.1 aplicado a $g=f_n$, la medida de $\lbrace|f_n|>c\rbrace$ tiende a $0$ cuando $c\to\infty$.

Luego existe un umbral $c$ con $m(\lbrace|f_n|>c\rbrace)<2^{-n}$; basta tomar $c_n=n\,c$. El índice $n$ está fijo mientras se elige $c_n$: no hay circularidad.` },

  { id: '17.3', t: 'Aplicar Borel–Cantelli',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto. Ya elegidos los $c_n$ de modo que $m(E_n)<2^{-n}$, donde $E_n=\lbrace x:|f_n(x)/c_n|>1/n\rbrace$.`,
    q: r`Con esos $E_n=\lbrace x:|f_n(x)/c_n|>1/n\rbrace$, que cumplen $m(E_n)<2^{-n}$, ¿qué dice el Ejercicio 16 (Borel–Cantelli) sobre casi todo $x$?`,
    sol: r`$\sum_n m(E_n)<\sum_n 2^{-n}=1<\infty$, así que por Borel–Cantelli el conjunto de los $x$ que están en **infinitos** $E_n$ tiene medida $0$.

Es decir: para casi todo $x$ existe $N(x)$ tal que $x\notin E_n$ para todo $n\ge N(x)$.` },

  { id: '17.4', t: 'Rematar la convergencia',
    ctx: r`**Normalizar una sucesión.** $\lbrace f_n\rbrace$ son medibles en $[0,1]$ con $|f_n(x)|<\infty$ en casi todo punto. Se buscan constantes $c_n>0$ tales que $f_n/c_n\to0$ en casi todo punto. Ya establecido: $m(E_n)<2^{-n}$ con $E_n=\lbrace x:|f_n(x)/c_n|>1/n\rbrace$, y por Borel–Cantelli casi todo $x$ pertenece solo a **finitos** $E_n$.`,
    q: r`Deduce que $f_n(x)/c_n\to0$ en casi todo punto.`,
    sol: r`Sea $x$ uno de esos puntos (casi todos) y sea $N=N(x)$. Para $n\ge N$, $x\notin E_n$ significa exactamente
$$\Big|\frac{f_n(x)}{c_n}\Big|\le\frac1n .$$
El lado derecho tiende a $0$, luego $f_n(x)/c_n\to0$. $\blacksquare$

El truco de fondo: $2^{-n}$ es sumable (para Borel–Cantelli) y $1/n$ tiende a $0$ (para la conclusión); son dos papeles distintos.` }
],

/* ---------------------------------------------------------- 18 */
'18': [
  { id: '18.1', t: 'Qué dice exactamente Lusin',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto.`,
    q: r`Enuncia el [[thm-4.5|Teorema 4.5 (Lusin)]]. Cuidado con el matiz: ¿dice que $f$ es continua en $F_\varepsilon$, o que $f|_{F_\varepsilon}$ es continua?`,
    sol: r`**Lusin.** Si $f$ es medible y finita en c.t.p. sobre un conjunto $E$ de medida finita, entonces para todo $\varepsilon>0$ existe un **cerrado** $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$ tal que $f|_{F_\varepsilon}$ es continua.

El matiz importa: se afirma que la **restricción** es continua, no que $f$ lo sea en esos puntos como función en $E$. Ejemplo: $\chi_{\mathbb{Q}}$ es discontinua en todo punto, pero su restricción a los irracionales es constante.` },

  { id: '18.2', t: 'Reducir a medida finita',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto. Ya establecido: Lusin da, para $E$ de medida finita y $\varepsilon>0$, un cerrado $F_\varepsilon\subset E$ con $m(E\smallsetminus F_\varepsilon)<\varepsilon$ tal que $f|_{F_\varepsilon}$ es continua.`,
    q: r`Lusin pide $m(E)<\infty$. ¿Cómo se trata una $f$ medible en todo $\mathbb{R}^d$?`,
    sol: r`Parte $\mathbb{R}^d$ en los anillos $A_k=\lbrace x: k-1\le|x|<k\rbrace$, $k\ge1$: son medibles, disjuntos, de medida **finita** y cubren $\mathbb{R}^d$.

Se resuelve el problema en cada $A_k$ y se pegan las soluciones. (Alternativamente basta probarlo en cada bola $B_k(0)$ y usar un argumento diagonal.)` },

  { id: '18.3', t: 'De continua-en-un-cerrado a continua-en-todo',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto. Ya establecido: Lusin se aplica trozo a trozo y da cerrados $F_n$ con $f|_{F_n}$ continua y $m(F_n^{c}\cap E)$ pequeño.`,
    q: r`Lusin da $f|_{F_n}$ continua con $F_n$ cerrado. ¿Qué teorema permite fabricar una $g_n$ continua en **todo** $\mathbb{R}^d$ que coincida con $f$ en $F_n$?`,
    sol: r`El **teorema de extensión de Tietze**: si $F\subset\mathbb{R}^d$ es cerrado y $h:F\to\mathbb{R}$ es continua, existe $g:\mathbb{R}^d\to\mathbb{R}$ continua con $g|_F=h$ (y se puede pedir $\sup|g|=\sup|h|$).

Que $F_n$ sea **cerrado** es justo la hipótesis que hace falta; por eso Lusin se enuncia con cerrados y no con medibles cualesquiera.` },

  { id: '18.4', t: 'Montar la convergencia c.t.p.',
    ctx: r`**Medible = límite c.t.p. de continuas.** $f$ es medible en $\mathbb{R}^d$ y se busca una sucesión de funciones **continuas** $g_n$ con $g_n\to f$ en casi todo punto. Ya establecido: para cada $n$ hay un cerrado $F_n$ con $m(E\smallsetminus F_n)$ pequeño y una $g_n$ **continua en todo $\mathbb{R}^d$** (Tietze) que coincide con $f$ en $F_n$.`,
    q: r`Toma $\varepsilon=2^{-n}$ en Lusin y usa Borel–Cantelli para probar que $g_n\to f$ en casi todo punto.`,
    sol: r`Por Lusin con $\varepsilon=2^{-n}$ hay cerrados $F_n\subset E$ con $m(E\smallsetminus F_n)\le2^{-n}$ y $f|_{F_n}$ continua; por Tietze hay $g_n$ continua en $\mathbb{R}^d$ con $g_n=f$ en $F_n$.

Sea $Z_n=E\smallsetminus F_n$. Como $\sum_n m(Z_n)\le\sum_n2^{-n}<\infty$, Borel–Cantelli dice que casi todo $x\in E$ está en **finitos** $Z_n$; es decir, existe $N(x)$ con $x\in F_n$ para todo $n\ge N(x)$.

Para tal $x$: $g_n(x)=f(x)$ si $n\ge N(x)$, luego trivialmente $g_n(x)\to f(x)$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 19 */
'19': [
  { id: '19.1', t: 'Sumar un abierto',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$.`,
    q: r`Prueba que si $A$ es abierto, $A+B$ es abierto, sea cual sea $B\ne\emptyset$. Eso es (a).`,
    sol: r`$$A+B=\bigcup_{y\in B}(A+y).$$
Cada traslación $A+y$ de un abierto es abierta, y una unión **arbitraria** (no hace falta que sea numerable) de abiertos es abierta.

Nota que aquí no se usa nada de $B$: puede ser feísimo.` },

  { id: '19.2', t: 'La suma de dos compactos es compacta',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$.`,
    q: r`Si $K$ y $L$ son compactos, prueba que $K+L$ es compacto.`,
    sol: r`$K\times L$ es compacto en $\mathbb{R}^d\times\mathbb{R}^d$ (producto de compactos) y la suma $s(x,y)=x+y$ es continua.

$K+L=s(K\times L)$ es imagen continua de un compacto, luego compacto. En particular **cerrado**.` },

  { id: '19.3', t: 'Trocear cerrados en compactos',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$. Ya establecido: la suma de dos compactos es compacta.`,
    q: r`Sean $A,B$ cerrados. Escribe $A+B$ como unión numerable de compactos y concluye que es medible. Eso es (b).`,
    sol: r`Pon $A_n=A\cap\overline{B_n(0)}$ y $B_m=B\cap\overline{B_m(0)}$: son cerrados y acotados, o sea compactos, y $A=\bigcup_nA_n$, $B=\bigcup_mB_m$.

Entonces
$$A+B=\bigcup_{n,m\ge1}(A_n+B_m),$$
unión **numerable** (índices en $\mathbb{N}\times\mathbb{N}$) de compactos por 19.2. Luego $A+B$ es un $F_\sigma$: boreliano, y por tanto medible.` },

  { id: '19.4', t: 'Cerrado + cerrado puede no ser cerrado',
    ctx: r`**Suma de conjuntos.** En $\mathbb{R}^d$, $A+B=\lbrace a+b:\ a\in A,\ b\in B\rbrace$.`,
    q: r`Da dos cerrados de $\mathbb{R}$ (o de $\mathbb{R}^2$) cuya suma no sea cerrada. Eso es (c).`,
    sol: r`**En $\mathbb{R}$:** $A=\mathbb{Z}$ y $B=\lbrace n+\tfrac1n : n\ge2\rbrace$, ambos cerrados (sin puntos de acumulación). Entonces $\tfrac1n = -n + (n+\tfrac1n)\in A+B$ para todo $n\ge2$, luego $0\in\overline{A+B}$. Pero $0\notin A+B$: $0=k+n+\tfrac1n$ obligaría a $\tfrac1n$ entero, imposible para $n\ge2$.

**En $\mathbb{R}^2$:** $A=\lbrace(x,0)\rbrace$ y $B=\lbrace(x,e^{x})\rbrace$ son cerrados y $A+B=\lbrace(u,v):v>0\rbrace$, el semiplano **abierto**.

Lo que sí sobrevive: la suma es medible (19.3). Compárese con el Ejercicio 30.` }
],

/* ---------------------------------------------------------- 20 */
'20': [
  { id: '20.1', t: 'Cantor es nulo, y su mitad también',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es.`,
    q: r`Recuerda por qué $m(\mathcal{C})=0$ y deduce $m(\mathcal{C}/2)=0$, donde $\mathcal{C}/2=\lbrace c/2 : c\in\mathcal{C}\rbrace$.`,
    sol: r`$\mathcal{C}\subset C_k$ con $m(C_k)=(2/3)^k\to0$, luego $m(\mathcal{C})=0$ (Ejercicio 3 con $\xi=1/3$).

Por la propiedad de dilatación en $\mathbb{R}$, $m(\delta E)=\delta\,m(E)$, así que $m(\mathcal{C}/2)=\tfrac12\cdot0=0$. Ambos son cerrados (imagen de un cerrado por una homotecia).` },

  { id: '20.2', t: 'Partir un dígito ternario en dos',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es.`,
    q: r`Sea $a\in\lbrace0,1,2\rbrace$. Encuentra $b\in\lbrace0,2\rbrace$ y $c\in\lbrace0,1\rbrace$ con $a=b+c$. ¿Es única la elección?`,
    sol: r`- $a=0$: $b=0$, $c=0$
- $a=1$: $b=0$, $c=1$
- $a=2$: $b=2$, $c=0$

Sí es única con esas restricciones: $b+c=1$ solo admite $b=0,c=1$ (porque $b\ne1$), y $b+c=2$ solo $b=2,c=0$ (porque $c\le1$).` },

  { id: '20.3', t: 'Dónde cae cada trozo',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es. Ya establecido: todo dígito $a\in\lbrace0,1,2\rbrace$ se parte como $a=b+c$ con $b\in\lbrace0,2\rbrace$ y $c\in\lbrace0,1\rbrace$.`,
    q: r`Partiendo cada dígito $a_k$ de $x=\sum_k a_k3^{-k}$ como $a_k=b_k+c_k$ con $b_k\in\lbrace0,2\rbrace$ y $c_k\in\lbrace0,1\rbrace$, ¿dónde viven $\sum_k b_k3^{-k}$ y $\sum_k c_k3^{-k}$?`,
    sol: r`$\sum_k b_k3^{-k}$ tiene todos sus dígitos ternarios en $\lbrace0,2\rbrace$, luego está en $\mathcal{C}$ (Ejercicio 2a).

Para el otro: $2\sum_k c_k3^{-k}=\sum_k (2c_k)3^{-k}$ y $2c_k\in\lbrace0,2\rbrace$, luego $2\sum_kc_k3^{-k}\in\mathcal{C}$, es decir
$$\sum_k c_k 3^{-k}\in \tfrac12\mathcal{C}=\mathcal{C}/2 .$$` },

  { id: '20.4', t: 'La suma se traga el intervalo',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es. Ya establecido: cada $x=\sum_k a_k3^{-k}$ se parte en $\sum_k b_k3^{-k}$, que está en $\mathcal{C}$, y $\sum_k c_k3^{-k}$, que está en $\mathcal{C}/2$.`,
    q: r`Concluye que $[0,1]\subset\mathcal{C}+\mathcal{C}/2$ y remata (a).`,
    sol: r`Sea $x\in[0,1]$ y $x=\sum_k a_k3^{-k}$ una expansión ternaria. Por 20.2 y 20.3,
$$x=\underbrace{\sum_k b_k3^{-k}}_{\in\,\mathcal{C}}+\underbrace{\sum_k c_k3^{-k}}_{\in\,\mathcal{C}/2}\ \in\ \mathcal{C}+\mathcal{C}/2 .$$
Luego $m(\mathcal{C}+\mathcal{C}/2)\ge m([0,1])=1>0$, mientras que $m(\mathcal{C})=m(\mathcal{C}/2)=0$ por 20.1. Con $A=\mathcal{C}$, $B=\mathcal{C}/2$ (ambos cerrados) queda probado (a).` },

  { id: '20.5', t: 'La versión plana',
    ctx: r`**Dos nulos que suman gordo.** $\mathcal{C}$ es el Cantor ternario y $\mathcal{C}/2=\lbrace c/2: c\in\mathcal{C}\rbrace$; los dos son nulos y se quiere ver que su suma no lo es.`,
    q: r`En $\mathbb{R}^2$, calcula $m_2(I\times\lbrace0\rbrace)$ y $(I\times\lbrace0\rbrace)+(\lbrace0\rbrace\times I)$ con $I=[0,1]$. Eso es (b).`,
    sol: r`$I\times\lbrace0\rbrace$ es un segmento: se recubre con rectángulos $I\times[-\varepsilon,\varepsilon]$ de área $2\varepsilon\to0$, luego $m_2(I\times\lbrace0\rbrace)=0$. Igual para $\lbrace0\rbrace\times I$.

Y $(x,0)+(0,y)=(x,y)$, luego la suma es exactamente $[0,1]^2$, de medida $1$.

Este ejemplo es mucho más barato que (a), pero solo funciona en dimensión $\ge2$: la gracia del apartado (a) es que ocurre ya en $\mathbb{R}$.` }
],

/* ---------------------------------------------------------- 21 */
'21': [
  { id: '21.1', t: '$G(x)=F(x)+x$ es un homeomorfismo',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible.`,
    q: r`Con $F$ la función de Cantor–Lebesgue extendida a $[0,1]$, prueba que $G(x)=F(x)+x$ es continua, estrictamente creciente y biyectiva de $[0,1]$ en $[0,2]$.`,
    sol: r`$F$ es continua y **creciente** (no estrictamente), y $x\mapsto x$ es continua y estrictamente creciente. La suma es continua y estrictamente creciente: si $x<y$, $F(x)\le F(y)$ y $x<y$, luego $G(x)<G(y)$.

$G(0)=0$, $G(1)=1+1=2$, y por el valor intermedio $G$ es sobreyectiva sobre $[0,2]$. Estrictamente creciente $\Rightarrow$ inyectiva. Una biyección continua de un compacto en un Hausdorff es homeomorfismo.` },

  { id: '21.2', t: 'La imagen de Cantor engorda',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible. Ya establecido: $G$ es un homeomorfismo creciente de $[0,1]$ sobre $[0,2]$.`,
    q: r`Prueba que $m(G(\mathcal{C}))=1$. (Mira qué le hace $G$ a cada intervalo borrado.)`,
    sol: r`En un intervalo borrado $(a,b)$, $F$ es **constante**, luego $G(x)=x+\text{cte}$ ahí: $G$ lo traslada sin estirar, y $|G((a,b))|=|(a,b)|$.

Los intervalos borrados suman longitud $1$, así que su imagen —que sigue siendo una unión disjunta de intervalos— también suma $1$:
$$m\big(G([0,1]\smallsetminus\mathcal{C})\big)=1 .$$
Como $G$ es una biyección de $[0,1]$ en $[0,2]$, $G(\mathcal{C})$ es el complemento de eso en $[0,2]$, luego
$$m(G(\mathcal{C}))=2-1=1 .$$` },

  { id: '21.3', t: 'Dentro de medida positiva siempre hay basura',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible. Ya establecido: $G$ es un homeomorfismo de $[0,1]$ en $[0,2]$ y $m(G(\mathcal{C}))=1$.`,
    q: r`Cita el resultado que garantiza que $G(\mathcal{C})$ contiene un subconjunto **no medible**.`,
    sol: r`El Ejercicio 32(b): **todo** conjunto $G\subset\mathbb{R}$ con $m_*(G)>0$ contiene un subconjunto no medible.

Como $m(G(\mathcal{C}))=1>0$, existe $V\subset G(\mathcal{C})$ no medible.` },

  { id: '21.4', t: 'Rematar',
    ctx: r`**La escalera del diablo, enderezada.** $F$ es la función de Cantor–Lebesgue extendida a $[0,1]$ (continua, creciente, constante en cada hueco de $\mathcal{C}$) y $G(x)=F(x)+x$. Objetivo: una continua que manda un medible en un no medible. Ya establecido: $G$ es un homeomorfismo de $[0,1]$ en $[0,2]$, $m(G(\mathcal{C}))=1$, y por el Ejercicio 32(b) existe $V\subset G(\mathcal{C})$ no medible.`,
    q: r`Sea $V\subset G(\mathcal{C})$ no medible. Prueba que $E=G^{-1}(V)$ es medible y que $G(E)=V$ no lo es.`,
    sol: r`$E=G^{-1}(V)\subset G^{-1}(G(\mathcal{C}))=\mathcal{C}$ (usando que $G$ es biyectiva).

Como $m(\mathcal{C})=0$, la monotonía da $m_*(E)=0$, y **todo conjunto de medida exterior nula es medible** (completitud de la medida de Lebesgue). Luego $E$ es medible, de medida $0$.

Pero $G$ es continua y $G(E)=V$ no es medible. $\blacksquare$

La lección: las funciones continuas **no** preservan la medibilidad hacia adelante. Lo que sí se preserva es la preimagen de borelianos.` }
],

/* ---------------------------------------------------------- 22 */
'22': [
  { id: '22.1', t: 'Un conjunto nulo no se traga un intervalo',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$.`,
    q: r`Sea $Z$ con $m(Z)=0$ y sea $(\alpha,\beta)$ un intervalo con $\alpha<\beta$. Prueba que $(\alpha,\beta)\smallsetminus Z\ne\emptyset$.`,
    sol: r`Si fuera $(\alpha,\beta)\subset Z$, la monotonía daría $\beta-\alpha=m((\alpha,\beta))\le m(Z)=0$, luego $\beta\le\alpha$: contradicción.

De hecho $m((\alpha,\beta)\smallsetminus Z)=\beta-\alpha>0$, así que no solo es no vacío: es gordo.` },

  { id: '22.2', t: 'Aproximarse por la izquierda',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$. Ya establecido: un conjunto nulo no puede contener ningún intervalo, luego $(\alpha,\beta)\smallsetminus Z\ne\emptyset$ siempre.`,
    q: r`Supón que $f$ es continua y $f=\chi_{[0,1]}$ salvo en un nulo $Z$. Encuentra $x_n\to0^{-}$ con $f(x_n)=0$.`,
    sol: r`Para cada $n$, aplica 22.1 al intervalo $(-1/n,0)$: existe $x_n\in(-1/n,0)$ con $x_n\notin Z$.

Ahí $f(x_n)=\chi_{[0,1]}(x_n)=0$, porque $x_n<0$. Y $x_n\to0$ por construcción.` },

  { id: '22.3', t: 'Aproximarse por la derecha',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$. Ya establecido: un conjunto nulo no contiene intervalos, y hay $x_n\to0^{-}$ con $f(x_n)=0$.`,
    q: r`Igual pero por la derecha: encuentra $y_n\to0^{+}$ con $f(y_n)=1$.`,
    sol: r`Aplica 22.1 a $(0,\min(1/n,1))$: existe $y_n$ en ese intervalo con $y_n\notin Z$, luego $f(y_n)=\chi_{[0,1]}(y_n)=1$ porque $0<y_n\le1$.

Y $y_n\to0$.` },

  { id: '22.4', t: 'La contradicción',
    ctx: r`**Ninguna continua vale $\chi_{[0,1]}$ c.t.p.** Se razona por reducción al absurdo: se supone que existen una $f$ continua en todo $\mathbb{R}$ y un conjunto nulo $Z$ tales que $f=\chi_{[0,1]}$ fuera de $Z$. Ya establecido: hay $x_n\to0^{-}$ con $f(x_n)=0$ y $y_n\to0^{+}$ con $f(y_n)=1$.`,
    q: r`Concluye que no existe tal $f$ continua.`,
    sol: r`Por continuidad de $f$ en $0$ y $x_n\to0$: $f(0)=\lim_n f(x_n)=0$.
Por continuidad de $f$ en $0$ y $y_n\to0$: $f(0)=\lim_n f(y_n)=1$.

Luego $0=1$: absurdo. No existe ninguna $f$ continua igual a $\chi_{[0,1]}$ en casi todo punto. $\blacksquare$

Compara con el Ejercicio 18 (toda medible **sí** es límite c.t.p. de continuas): ser límite de continuas es mucho más débil que ser igual a una continua.` }
],

/* ---------------------------------------------------------- 23 */
'23': [
  { id: '23.1', t: 'Continua ⟹ medible',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano.`,
    q: r`Para $x_0$ fijo, ¿por qué la función $y\mapsto f(x_0,y)$ es medible en $\mathbb{R}$?`,
    sol: r`Por hipótesis es **continua**, y toda función continua es medible: $\lbrace y : f(x_0,y)>a\rbrace$ es la preimagen del abierto $(a,\infty)$, luego abierto, luego medible.` },

  { id: '23.2', t: 'Congelar $x$ en una rejilla e interpolar',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano.`,
    q: r`Define $f_n(x,y)$ interpolando linealmente en $x$ entre los valores $f(k/n,y)$ y $f((k+1)/n,y)$ para $k/n\le x\le (k+1)/n$. Escribe la fórmula.`,
    sol: r`Para $x\in[k/n,(k+1)/n]$, con $t=nx-k\in[0,1]$:
$$f_n(x,y)=(1-t)\,f\!\Big(\frac{k}{n},y\Big)+t\,f\!\Big(\frac{k+1}{n},y\Big).$$
Es la poligonal en $x$ que pasa por los nodos de la rejilla. Depende de $y$ solo a través de los dos valores $f(k/n,y)$ y $f((k+1)/n,y)$.` },

  { id: '23.3', t: 'Cada $f_n$ es medible en el plano',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano. Ya definida $f_n$: interpolación **lineal en $x$** entre los valores $f(k/n,y)$ y $f((k+1)/n,y)$ sobre la banda $k/n\le x\le(k+1)/n$.`,
    q: r`Justifica que $f_n$ es medible como función de $(x,y)\in\mathbb{R}^2$.`,
    sol: r`En cada franja $S_k=[k/n,(k+1)/n]\times\mathbb{R}$, $f_n$ es
$$f_n(x,y)=\varphi_k(x)\,g_k(y)+\psi_k(x)\,g_{k+1}(y),$$
producto y suma de funciones **continuas en $x$** ($\varphi_k,\psi_k$) y **medibles en $y$** ($g_k(y)=f(k/n,y)$, medibles por 23.1).

**Cuidado con el paso fácil.** Sería tentador decir que $(x,y)\mapsto g_k(y)$ es medible "por composición con la proyección, que es continua". Eso **no** vale: el Ejercicio 35 construye una medible compuesta con una continua que no es medible. Hay que hacerlo a mano:
$$\lbrace (x,y): g_k(y)>a\rbrace=\mathbb{R}\times A,\qquad A=g_k^{-1}\big((a,\infty)\big)\ \text{medible en }\mathbb{R},$$
y $\mathbb{R}\times A$ **sí** es medible en $\mathbb{R}^{2}$: escribiendo $A=B\cup Z$ con $B$ boreliano y $m(Z)=0$ ([[cor-3.5|Corolario 3.5]]), $\mathbb{R}\times B$ es boreliano y $\mathbb{R}\times Z$ es nulo (recubre $Z$ con intervalos de longitud total $<\varepsilon$, multiplica por $[-N,N]$ y haz $N\to\infty$).

En cambio $(x,y)\mapsto\varphi_k(x)$ sí es continua, luego medible sin más. Producto y suma de medibles son medibles, y $f_n=\sum_k f_n\chi_{S_k}$ es una suma numerable sobre franjas medibles casi disjuntas: medible.` },

  { id: '23.4', t: 'Pasar al límite',
    ctx: r`**Separadamente continua.** $f:\mathbb{R}^2\to\mathbb{R}$ es continua en cada variable cuando se fija la otra. Objetivo: $f$ es medible en el plano. Ya establecido: cada $f_n$ (la interpolación lineal en $x$ sobre la rejilla $k/n$) es medible en $\mathbb{R}^2$.`,
    q: r`Prueba que $f_n(x,y)\to f(x,y)$ en todo punto y concluye.`,
    sol: r`Fija $(x,y)$. Los nodos $k/n$ y $(k+1)/n$ que rodean a $x$ distan de $x$ menos de $1/n$. Por la continuidad de $f$ **en la variable $x$** (con $y$ fijo), $f(k/n,y)\to f(x,y)$ y $f((k+1)/n,y)\to f(x,y)$.

$f_n(x,y)$ es una combinación convexa de esos dos valores, luego queda atrapada entre ellos y también tiende a $f(x,y)$.

Por la Propiedad 5 de §4 (el límite puntual de funciones medibles es medible), $f$ es medible. $\blacksquare$

Curiosidad: separadamente continua **no** implica continua — piensa en $xy/(x^2+y^2)$ — pero sí implica medible.` }
],

/* ---------------------------------------------------------- 24 */
'24': [
  { id: '24.1', t: 'Por qué el argumento fácil de medida NO funciona',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$.`,
    q: r`Uno querría decir: "la unión mide a lo sumo $\sum_n \tfrac2n<\infty$, luego no cubre $\mathbb{R}$". ¿Qué falla?`,
    sol: r`Que $\sum_{n\ge1}\tfrac2n=\infty$: la serie armónica diverge. La cota de subaditividad es infinita y no dice **nada**.

De hecho, con una enumeración mala la unión sí cubre todo $\mathbb{R}$ (los racionales son densos y los intervalos, aunque cortos, son infinitos). El ejercicio pide construir una enumeración **buena**, y hará falta un argumento combinatorio, no de medida.` },

  { id: '24.2', t: 'Traducir "x no está cubierto" a una condición sobre índices',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$.`,
    q: r`Fija un irracional $x$. Escribe qué condición debe cumplir el índice $n$ asignado a cada racional $q$ para que $x$ no quede cubierto.`,
    sol: r`$x$ está cubierto por el intervalo $n$-ésimo si $|x-r_n|<1/n$. Luego $x$ **no** queda cubierto si y solo si
$$|x-r_n|\ \ge\ \frac1n\qquad\text{para todo }n .$$
Puesto del revés: si al racional $q$ le toca el índice $n$, hace falta
$$n\ \ge\ \frac{1}{|x-q|} .$$
Es decir: **los racionales cercanos a $x$ necesitan índices grandes**, y los lejanos pueden ir en cualquier sitio. Como $x$ es irracional, $|x-q|>0$ para todo racional $q$, así que ninguna restricción es imposible.` },

  { id: '24.3', t: 'La construcción voraz',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$. Ya establecido: fijado un irracional $x$, este se salva si y solo si el índice $n$ asignado a cada racional $q$ cumple $|x-q|\ge1/n$.`,
    q: r`Fija una enumeración auxiliar $\mathbb{Q}=\lbrace q_1,q_2,q_3,\ldots\rbrace$. Construye la enumeración buena $\lbrace r_n\rbrace$ paso a paso.`,
    sol: r`En el paso $n$, define
$$r_n=q_j,\quad\text{donde }j\text{ es el menor índice tal que }q_j\text{ no se ha usado aún y }|x-q_j|\ge\frac1n .$$
Tal $j$ existe siempre: solo hay finitos racionales usados, y los racionales con $|x-q|\ge1/n$ son infinitos (por ejemplo todos los enteros grandes).

Por construcción, $|x-r_n|\ge 1/n$ para todo $n$, que es justo la condición de 24.2.` },

  { id: '24.4', t: 'Comprobar que es una enumeración de verdad',
    ctx: r`**Enumerar $\mathbb{Q}$ dejando huecos.** Se busca una enumeración $\lbrace r_n\rbrace$ de los racionales tal que $\bigcup_{n\ge1}\big(r_n-\tfrac1n,\ r_n+\tfrac1n\big)$ **no** cubra todo $\mathbb{R}$. Ya construida la enumeración voraz: en el paso $n$ se toma el primer racional aún sin usar con $|x-q|\ge1/n$.`,
    q: r`Falta ver que $\lbrace r_n\rbrace$ recorre **todos** los racionales (si no, no es una enumeración de $\mathbb{Q}$). Pruébalo y concluye.`,
    sol: r`Inyectiva: por construcción nunca se repite un racional ya usado.

Sobreyectiva: fija $q_j$ y sea $N=\lceil 1/|x-q_j|\rceil$. Para todo $n\ge N$, $q_j$ es **elegible**. Si en el paso $n$ no se elige $q_j$, es porque se eligió algún $q_i$ con $i<j$ aún sin usar; pero hay a lo sumo $j-1$ de esos. Luego tras a lo sumo $j-1$ pasos más allá de $N$, ya no queda ninguno y se elige $q_j$.

Así $\lbrace r_n\rbrace$ es una enumeración de $\mathbb{Q}$ con $|x-r_n|\ge1/n$ para todo $n$, es decir
$$x\ \notin\ \bigcup_{n\ge1}\Big(r_n-\frac1n,\ r_n+\frac1n\Big).$$
**La respuesta es sí**, y el complemento contiene el irracional $x$ que hayas prefijado. $\blacksquare$` }
],

/* ---------------------------------------------------------- 25 */
'25': [
  { id: '25.1', t: 'La dirección regalada',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes.`,
    q: r`Enuncia el [[thm-3.4|Teorema 3.4(ii)]] y úsalo para la implicación "medible (texto) $\Rightarrow$ medible (nueva definición)".`,
    sol: r`**Teorema 3.4(ii).** Si $E$ es medible, para todo $\varepsilon>0$ existe un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$.

Eso es literalmente la nueva definición, así que esta dirección no requiere trabajo: $(\Rightarrow)$ hecho.` },

  { id: '25.2', t: 'Complementar un cerrado da un abierto que envuelve',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes.`,
    q: r`Supón la nueva definición aplicada a $E^{c}$: hay cerrados $F_n\subset E^{c}$ con $m_*(E^{c}\smallsetminus F_n)<1/n$. Define $\mathcal{O}_n=F_n^{c}$ y di qué propiedades tiene.`,
    sol: r`$\mathcal{O}_n=F_n^{c}$ es **abierto** (complemento de cerrado).

Y $F_n\subset E^{c}$ implica, tomando complementos, $E\subset F_n^{c}=\mathcal{O}_n$. O sea: $\mathcal{O}_n$ es un abierto que contiene a $E$, justo el tipo de objeto que pide la definición del texto.` },

  { id: '25.3', t: 'La identidad conjuntista clave',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes. Ya establecido: aplicando la definición con cerrados a $E^{c}$ se obtienen cerrados $F_n\subset E^{c}$ con $m_*(E^{c}\smallsetminus F_n)<1/n$, y $\mathcal{O}_n=F_n^{c}$ es abierto con $E\subset\mathcal{O}_n$.`,
    q: r`Comprueba que $\mathcal{O}_n\smallsetminus E=E^{c}\smallsetminus F_n$, y concluye la implicación que falta.`,
    sol: r`$$\mathcal{O}_n\smallsetminus E=\mathcal{O}_n\cap E^{c}=F_n^{c}\cap E^{c}=E^{c}\smallsetminus F_n .$$
Luego $m_*(\mathcal{O}_n\smallsetminus E)=m_*(E^{c}\smallsetminus F_n)<1/n$.

Dado $\varepsilon>0$, elige $n>1/\varepsilon$: hay un abierto $\mathcal{O}_n\supset E$ con $m_*(\mathcal{O}_n\smallsetminus E)<\varepsilon$. Esa es exactamente la definición del texto. $(\Leftarrow)$ hecho.` },

  { id: '25.4', t: 'El detalle que casi todo el mundo se salta',
    ctx: r`**Definición alternativa de medibilidad.** La del texto: para todo $\varepsilon>0$ hay un **abierto** $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon$. La nueva: para todo $\varepsilon>0$ hay un **cerrado** $F\subset E$ con $m_*(E\smallsetminus F)<\varepsilon$. Objetivo: son equivalentes. Ya establecido: la implicación que falta se probó aplicando la definición con **cerrados** a $E^{c}$, no a $E$.`,
    q: r`La implicación «nueva $\Rightarrow$ texto» se probó aplicando la **nueva** definición a $E^{c}$, pero la hipótesis solo la garantiza para $E$. ¿Cómo se arregla?`,
    sol: r`Hay que probar que la nueva definición es cerrada por complementos, y se hace primero para $E$ acotado:

1. Si $E$ es acotado, mete $E$ en un cubo grande $Q$. Aplicando la nueva definición a $E$ se obtiene $F\subset E$ cerrado con $m_*(E\smallsetminus F)<\varepsilon$; entonces $Q\smallsetminus F$ es (relativamente) abierto y sirve para aproximar $E^{c}\cap Q$ por dentro con un cerrado, usando que en un cubo se puede pasar de "aproximar por fuera con abiertos" a "por dentro con cerrados".
2. Para $E$ general, escribe $E=\bigcup_k (E\cap A_k)$ con $A_k$ los anillos $k-1\le|x|<k$: cada trozo es acotado, y una unión numerable de conjuntos que cumplen la nueva definición vuelve a cumplirla (junta los cerrados con $\varepsilon2^{-k}$).

Sin este paso el razonamiento sería circular. Es la parte fea del ejercicio y conviene no barrerla bajo la alfombra.` }
],

/* ---------------------------------------------------------- 26 */
'26': [
  { id: '26.1', t: 'Restar medidas finitas',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible.`,
    q: r`Sean $A\subset B$ medibles con $m(B)<\infty$. Prueba que $m(B\smallsetminus A)=m(B)-m(A)$. ¿Dónde se usa la finitud?`,
    sol: r`$B=A\sqcup(B\smallsetminus A)$ es unión disjunta de medibles, luego por aditividad
$$m(B)=m(A)+m(B\smallsetminus A).$$
Como $m(B)<\infty$, también $m(A)<\infty$ y se puede **despejar**: $m(B\smallsetminus A)=m(B)-m(A)$.

Sin finitud la resta no tiene sentido ($\infty-\infty$): con $A=[0,\infty)$, $B=\mathbb{R}$ la fórmula sería $\infty=\infty-\infty$.` },

  { id: '26.2', t: 'El hueco es nulo',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible. Ya establecido: para medibles $A\subset B$ con $m(B)<\infty$ se tiene $m(B\smallsetminus A)=m(B)-m(A)$.`,
    q: r`Con la hipótesis $m(A)=m(B)$, ¿cuánto vale $m(B\smallsetminus A)$? ¿Y $m_*(E\smallsetminus A)$?`,
    sol: r`Por 26.1, $m(B\smallsetminus A)=m(B)-m(A)=0$.

Y como $A\subset E\subset B$, se tiene $E\smallsetminus A\subset B\smallsetminus A$. Por **monotonía** de la medida exterior,
$$m_*(E\smallsetminus A)\le m_*(B\smallsetminus A)=0 ,$$
luego $m_*(E\smallsetminus A)=0$.` },

  { id: '26.3', t: 'Completitud',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible.`,
    q: r`Enuncia la propiedad de la medida de Lebesgue que convierte "$m_*(Z)=0$" en "$Z$ es medible".`,
    sol: r`**Propiedad 2 (§3) / completitud.** Todo conjunto $Z$ con $m_*(Z)=0$ es medible (y $m(Z)=0$).

Razón: dado $\varepsilon>0$, por definición de $m_*$ hay un recubrimiento por cubos de coste $<\varepsilon$; agrandándolos ligeramente se obtiene un abierto $\mathcal{O}\supset Z$ con $m_*(\mathcal{O})<\varepsilon$, y entonces $m_*(\mathcal{O}\smallsetminus Z)\le m_*(\mathcal{O})<\varepsilon$.

Es la razón de fondo por la que la $\sigma$-álgebra de Lebesgue es estrictamente mayor que la de Borel (Ejercicio 35).` },

  { id: '26.4', t: 'Rematar el sándwich',
    ctx: r`**Sándwich.** $A\subset E\subset B$ con $A$ y $B$ medibles de medida **finita** y $m(A)=m(B)$. Objetivo: $E$ es medible. Ya establecido: $m_*(E\smallsetminus A)=0$, y todo conjunto de medida exterior nula es medible (completitud).`,
    q: r`Escribe $E$ como unión de dos medibles y concluye.`,
    sol: r`$$E=A\ \cup\ (E\smallsetminus A).$$
$A$ es medible por hipótesis; $E\smallsetminus A$ es medible por 26.2 + 26.3 (tiene medida exterior $0$).

Una unión de dos medibles es medible, luego $E$ lo es. Además $m(E)=m(A)+0=m(A)=m(B)$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 27 */
'27': [
  { id: '27.1', t: 'La función candidata',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$.`,
    q: r`Define $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$ para $t\ge0$. Comprueba que está bien definida y que es creciente.`,
    sol: r`El conjunto es medible (unión e intersección de medibles) y está dentro de $E_2$, compacto, luego $g(t)\le m(E_2)=b<\infty$.

Creciente: si $t\le t'$, entonces $\overline{B_t}\subset\overline{B_{t'}}$, luego el conjunto crece y por monotonía $g(t)\le g(t')$.` },

  { id: '27.2', t: 'Las esferas no miden nada',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$. Ya definida la candidata $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$, creciente y finita para $t\ge0$.`,
    q: r`Prueba que $m(\partial B_t(0))=0$ en $\mathbb{R}^d$, y úsalo para acotar $g(t')-g(t)$.`,
    sol: r`$\partial B_t=\overline{B_t}\smallsetminus B_t$ y $m(\overline{B_t})=m(B_t)=v_dt^{d}$ (Ejercicio 6; la bola cerrada es límite decreciente de bolas abiertas $B_{t+1/n}$ de medida $v_d(t+1/n)^d\to v_dt^d$). Restando, $m(\partial B_t)=0$.

Para $t<t'$:
$$0\le g(t')-g(t)\le m\big(E_2\cap(\overline{B_{t'}}\smallsetminus \overline{B_t})\big)\le m(\overline{B_{t'}})-m(\overline{B_t})=v_d(t'^{d}-t^{d}).$$` },

  { id: '27.3', t: 'Continuidad y valores extremos',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$. Ya definida $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$, y ya acotado $0\le g(t')-g(t)\le v_d(t'^{d}-t^{d})$ para $t<t'$.`,
    q: r`Deduce que $g$ es continua, y calcula $g(0)$ y $\lim_{t\to\infty}g(t)$.`,
    sol: r`La cota de 27.2 es $v_d|t'^d-t^d|$, que tiende a $0$ cuando $t'\to t$: $g$ es continua (de hecho localmente Lipschitz).

$g(0)=m\big(E_1\cup(E_2\cap\lbrace0\rbrace)\big)=m(E_1)=a$ (añadir un punto no cambia la medida).

$E_2$ es compacto, luego acotado: para $t$ grande, $E_2\subset\overline{B_t}$ y $g(t)=m(E_1\cup E_2)=m(E_2)=b$, usando $E_1\subset E_2$.` },

  { id: '27.4', t: 'Valor intermedio y compacidad',
    ctx: r`**Valor intermedio para la medida.** $E_1\subset E_2$ son compactos de $\mathbb{R}^d$, $a=m(E_1)$, $b=m(E_2)$ y $a<c<b$. Se busca un compacto $E$ con $E_1\subset E\subset E_2$ y $m(E)=c$. Ya establecido: $g(t)=m\big(E_1\cup(E_2\cap\overline{B_t(0)})\big)$ es **continua**, con $g(0)=a$ y $g(t)=b$ para $t$ grande.`,
    q: r`Aplica el teorema del valor intermedio y comprueba que el conjunto que sale es **compacto** y está encajado entre $E_1$ y $E_2$.`,
    sol: r`$g$ es continua con $g(0)=a<c<b=g(t)$ para $t$ grande, luego por el TVI existe $t_0$ con $g(t_0)=c$.

Toma $E=E_1\cup(E_2\cap\overline{B_{t_0}(0)})$. Entonces:
- $m(E)=g(t_0)=c$.
- $E_1\subset E$ por construcción, y $E\subset E_2$ porque $E_1\subset E_2$.
- $E$ es unión de dos compactos ($E_1$, y $E_2\cap\overline{B_{t_0}}$ = intersección de un compacto con un cerrado), luego compacto. $\blacksquare$` }
],

/* ---------------------------------------------------------- 28 */
'28': [
  { id: '28.1', t: 'Aproximar por fuera perdiendo poco',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$.`,
    q: r`Enuncia la [[obs-3|Observación 3]] y úsala para encontrar un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge\alpha\, m(\mathcal{O})$, dado $0<\alpha<1$.`,
    sol: r`**Observación 3.** Para todo $E$ y todo $\varepsilon>0$ existe un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O})\le m_*(E)+\varepsilon$.

Supongamos primero $m_*(E)<\infty$. Toma $\varepsilon$ con $m_*(E)+\varepsilon\le m_*(E)/\alpha$, es decir $\varepsilon\le m_*(E)\big(\tfrac1\alpha-1\big)$, que es $>0$ porque $m_*(E)>0$ y $\alpha<1$. Entonces
$$m(\mathcal{O})\le \frac{m_*(E)}{\alpha}\iff m_*(E)\ge\alpha\,m(\mathcal{O}).$$
(Si $m_*(E)=\infty$, sustituye $E$ por $E\cap[-N,N]$ con $N$ grande para tener medida finita positiva.)` },

  { id: '28.2', t: 'Descomponer el abierto',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$. Ya establecido: existe un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge\alpha\,m(\mathcal{O})$.`,
    q: r`Aplica el [[thm-1.3|Teorema 1.3]] a $\mathcal{O}$ y escribe $m(\mathcal{O})$ como una suma.`,
    sol: r`$\mathcal{O}=\bigsqcup_{j}I_j$, unión numerable **disjunta** de intervalos abiertos.

Por aditividad numerable, $m(\mathcal{O})=\sum_j|I_j|$.` },

  { id: '28.3', t: 'Repartir $E$ entre los intervalos',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$. Ya establecido: hay un abierto $\mathcal{O}\supset E$ con $m_*(E)\ge\alpha\,m(\mathcal{O})$, y $\mathcal{O}=\bigsqcup_j I_j$ es unión disjunta de intervalos abiertos.`,
    q: r`Prueba que $m_*(E)\le\sum_j m_*(E\cap I_j)$. ¿Por qué no hay igualdad garantizada?`,
    sol: r`$E\subset\mathcal{O}=\bigcup_jI_j$, luego $E=\bigcup_j(E\cap I_j)$ y por **subaditividad numerable** de $m_*$,
$$m_*(E)\le\sum_j m_*(E\cap I_j).$$
No hay igualdad garantizada porque $E$ puede no ser medible, y $m_*$ solo es subaditiva (Ejercicio 33 da un ejemplo con desigualdad estricta). Pero para este ejercicio la desigualdad en este sentido es justo la que hace falta.` },

  { id: '28.4', t: 'El argumento por promedios',
    ctx: r`**Casi todo un intervalo.** $E\subset\mathbb{R}$ tiene $m_*(E)>0$ y se fija $0<\alpha<1$. Se busca un intervalo abierto $I$ con $m_*(E\cap I)\ge\alpha\,|I|$. Ya establecido: $m_*(E)\ge\alpha\,m(\mathcal{O})$ con $\mathcal{O}=\bigsqcup_j I_j$, $m(\mathcal{O})=\sum_j|I_j|$ y $m_*(E)\le\sum_j m_*(E\cap I_j)$.`,
    q: r`Combina todo y razona por contradicción: si ningún $I_j$ sirviera, ¿qué pasaría al sumar?`,
    sol: r`Supón que $m_*(E\cap I_j)<\alpha|I_j|$ para **todo** $j$. Sumando y usando 28.3 y 28.2:
$$m_*(E)\ \le\ \sum_j m_*(E\cap I_j)\ <\ \alpha\sum_j|I_j|\ =\ \alpha\,m(\mathcal{O}).$$
Pero 28.1 dice $m_*(E)\ge\alpha\,m(\mathcal{O})$: contradicción.

Luego existe algún $j$ con $m_*(E\cap I_j)\ge\alpha|I_j|=\alpha\,m_*(I_j)$. $\blacksquare$

(Detalle: la desigualdad estricta al sumar necesita que algún $|I_j|>0$, cierto porque $m(\mathcal{O})\ge m_*(E)>0$.)

Este es un sustituto barato del **teorema de densidad de Lebesgue**, que se verá en el Cap. 3.` }
],

/* ---------------------------------------------------------- 29 */
'29': [
  { id: '29.1', t: 'Concentrar el conjunto',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$.`,
    q: r`Aplica el Ejercicio 28 con $\alpha=9/10$ a un $E$ medible con $m(E)>0$. Llama $E_0$ al trozo concentrado.`,
    sol: r`Por el Ejercicio 28 existe un intervalo abierto **acotado** $I$ con
$$m(E_0)\ \ge\ \tfrac9{10}\,|I|,\qquad E_0:=E\cap I .$$
$E_0$ es medible (intersección de medibles) y $0<m(E_0)\le|I|<\infty$. Además el conjunto diferencia de $E_0$ está contenido en el de $E$, así que basta trabajar con $E_0$.` },

  { id: '29.2', t: 'Negar la tesis',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$. Ya establecido: por el Ejercicio 28 hay un intervalo $I$ tal que $E_0=E\cap I$ cumple $m(E_0)\ge\tfrac{9}{10}|I|$.`,
    q: r`Escribe qué significa exactamente que el conjunto diferencia de $E_0$ **no** contenga ningún intervalo $(-\delta,\delta)$.`,
    sol: r`El conjunto diferencia es $D=\lbrace x-y : x,y\in E_0\rbrace$. Observa que
$$a\in D\iff \exists\,x,y\in E_0 \text{ con } x-y=a \iff E_0\cap(E_0+a)\ne\emptyset .$$
Luego "$D$ no contiene $(-\delta,\delta)$" significa: existe $a$ con $|a|<\delta$ tal que
$$E_0\cap(E_0+a)=\emptyset .$$
Y si esto vale para **todo** $\delta>0$, tenemos tales $a$ arbitrariamente pequeños.` },

  { id: '29.3', t: 'Medir la unión disjunta',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$. Ya establecido: $E_0=E\cap I$ con $m(E_0)\ge\tfrac{9}{10}|I|$, y se supone por absurdo que existe $a$ con $|a|<\delta$ y $a\notin D$.`,
    q: r`Con $E_0\cap(E_0+a)=\emptyset$, calcula $m\big(E_0\cup(E_0+a)\big)$.`,
    sol: r`Son disjuntos y medibles, luego por aditividad y por invariancia por traslación
$$m\big(E_0\cup(E_0+a)\big)=m(E_0)+m(E_0+a)=2\,m(E_0)\ \ge\ \tfrac{18}{10}\,|I| .$$` },

  { id: '29.4', t: 'La cota de arriba y la contradicción',
    ctx: r`**Steinhaus.** $E\subset\mathbb{R}$ es medible con $m(E)>0$ y su **conjunto diferencia** es $D=\lbrace x-y:\ x,y\in E\rbrace$. Objetivo: $D$ contiene un intervalo $(-\delta,\delta)$. Ya establecido: $E_0=E\cap I$ con $m(E_0)\ge\tfrac{9}{10}|I|$; suponiendo $a\notin D$ con $|a|<\delta$ resulta $E_0\cap(E_0+a)=\emptyset$ y por tanto $m\big(E_0\cup(E_0+a)\big)=2m(E_0)$.`,
    q: r`Acota $m\big(E_0\cup(E_0+a)\big)$ **por arriba** usando que $E_0\subset I$ y que $E_0+a$ está a distancia $<\delta$ de $I$; elige entonces $\delta$ en función de $|I|$ para llegar al absurdo.`,
    sol: r`$E_0\subset I$ y $E_0+a\subset I+a$, luego
$$E_0\cup(E_0+a)\subset I\cup(I+a)\subset \text{un intervalo de longitud }|I|+|a| ,$$
(porque $I$ e $I+a$ son intervalos de la misma longitud que se solapan cuando $|a|<|I|$). Por monotonía,
$$m\big(E_0\cup(E_0+a)\big)\le |I|+|a| < |I|+\delta .$$
Juntando con 29.3: $\tfrac{18}{10}|I|<|I|+\delta$, es decir $\delta>\tfrac{8}{10}|I|$.

Basta elegir desde el principio $\delta\le\tfrac{8}{10}|I|$ para tener la contradicción. Luego $D\supset(-\delta,\delta)$ con $\delta=\tfrac{8}{10}|I|$. $\blacksquare$` }
],

/* ---------------------------------------------------------- 30 */
'30': [
  { id: '30.1', t: 'Cambiar $F$ de signo',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$.`,
    q: r`Prueba que $m(-F)=m(F)$, donde $-F=\lbrace-y:y\in F\rbrace$, y explica por qué conviene trabajar con $-F$.`,
    sol: r`La reflexión $y\mapsto-y$ es la dilatación de factor $-1$; lleva intervalos en intervalos de la misma longitud, luego preserva $m_*$ y la medibilidad: $m(-F)=m(F)>0$.

Conviene porque $z\in E+F$ significa $z=x+y$ con $x\in E,y\in F$, es decir
$$x=z-y\in E\cap\big(z-F\big)\quad\text{con } z-F=z+(-F).$$
Así el problema se convierte en: **¿cortan $E$ y una traslación de $-F$?** — exactamente la forma del Ejercicio 29.` },

  { id: '30.2', t: 'Recortar a una longitud prefijada (palomar)',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$.`,
    q: r`Sea $m(A\cap I)\ge\alpha|I|$ y sea $h>0$ **dado de antemano**, con $h\le|I|$. Encuentra un subintervalo $I'\subset I$ de longitud **exactamente** $h$ y densidad casi $\alpha$. ¿Cuánta densidad se pierde?`,
    sol: r`Parte $I$ en $k=\lfloor|I|/h\rfloor$ intervalos consecutivos $I_1,\dots,I_k$ de longitud exactamente $h$, más un resto $R$ con $|R|<h$. Entonces
$$\sum_{i=1}^{k}m(A\cap I_i)\ \ge\ m(A\cap I)-|R|\ \ge\ \alpha|I|-h\ \ge\ \alpha kh-h=(\alpha k-1)h .$$
Si todos cumplieran $m(A\cap I_i)<(\alpha-\tfrac1k)h$, la suma sería $<(\alpha k-1)h$: contradicción. Luego algún $I_i$ cumple
$$m(A\cap I_i)\ \ge\ \Big(\alpha-\frac1k\Big)h .$$

**Se pierde $1/k$ de densidad**, y $k=\lfloor|I|/h\rfloor$ es grande cuando $h$ es pequeño. Por eso hay que partir con margen: en 30.4 se arranca con $\alpha=7/8$ del Ejercicio 28 y se aterriza en $3/4$.

**Por qué no basta el palomar ingenuo.** Partir $I$ en $k$ trozos *iguales* conserva la densidad exacta $\alpha$, pero solo produce longitudes $|I|/k$: no se puede exigir un valor prefijado $h$, y menos aún **el mismo** $h$ para dos intervalos $I$ y $J$ sin relación entre sí. La versión con resto sí lo consigue, a cambio de esa pérdida de $1/k$.` },

  { id: '30.3', t: 'Dos conjuntos densos en intervalos casi concéntricos se cortan',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$. Ya establecido: se puede recortar cualquier intervalo denso en $A$ a un subintervalo de longitud **exactamente** $h$ perdiendo poca densidad.`,
    q: r`Sean $A\subset I$ y $B'\subset I'$ con $|I|=|I'|=h$, $m(A)\ge\tfrac34h$ y $m(B')\ge\tfrac34h$, y supón que los centros de $I$ e $I'$ distan menos de $\delta<h/2$. Prueba que $A\cap B'\ne\emptyset$.`,
    sol: r`$I$ e $I'$ tienen la misma longitud $h$ y sus centros distan $<\delta$, luego $I\cup I'$ está contenido en un intervalo de longitud $<h+\delta$. Como $A\cup B'\subset I\cup I'$, la monotonía da
$$m(A\cup B')\ <\ h+\delta .$$
Si $A$ y $B'$ fueran **disjuntos**, la aditividad daría
$$m(A\cup B')=m(A)+m(B')\ \ge\ \tfrac34h+\tfrac34h=\tfrac32h .$$
Combinando, $\tfrac32h<h+\delta$, es decir $\delta>h/2$, contra la hipótesis $\delta<h/2$. Luego $A\cap B'\ne\emptyset$.` },

  { id: '30.4', t: 'Rematar: un entorno entero dentro de $E+F$',
    ctx: r`**$E+F$ contiene un intervalo.** $E,F\subset\mathbb{R}$ son medibles con $m(E)>0$ y $m(F)>0$, y $E+F=\lbrace x+y:\ x\in E,\ y\in F\rbrace$. Ya establecido: $m(-F)=m(F)$ y $z\in E+F\iff E\cap\big(z+(-F)\big)\ne\emptyset$; se puede recortar a subintervalos de longitud exactamente $h$ con densidad $\ge3/4$; y dos conjuntos de densidad $\ge3/4$ en intervalos casi concéntricos de longitud $h$ se cortan.`,
    q: r`Junta las tres piezas del montaje para probar que $E+F$ contiene un intervalo abierto. **Ojo al signo:** conviene escribir la condición como $E\cap(z+(-F))\ne\emptyset$.`,
    sol: r`Por 30.1, $z\in E+F$ si y solo si existen $e\in E$ y $b\in-F$ con $z=e-b$, es decir, si y solo si
$$E\cap\big(z+(-F)\big)\ne\emptyset .$$

Aplica el Ejercicio 28 con $\alpha=7/8$ a $E$ y a $-F$, y recorta con 30.2 hasta obtener subintervalos $I'$ y $J'$ de la **misma** longitud $h$ tales que $A=E\cap I'$ y $B=(-F)\cap J'$ cumplen $m(A)\ge\tfrac34h$ y $m(B)\ge\tfrac34h$. Sean $c_{I'}$ y $c_{J'}$ sus centros.

Fija $z$ con $|z-(c_{I'}-c_{J'})|<\delta:=h/2$. El conjunto $z+B$ está contenido en el intervalo $z+J'$, de longitud $h$ y centro $z+c_{J'}$, que dista de $c_{I'}$ menos de $\delta$; y $m(z+B)=m(B)\ge\tfrac34h$ por invariancia por traslación.

Por 30.3 aplicado a $A$ y $z+B$, existe $e\in A\cap(z+B)$. Entonces $e\in E$ y $e=z+b$ con $b\in-F$, luego $-b\in F$ y
$$z=e-b=e+(-b)\ \in\ E+F .$$

Como esto vale para **todo** $z$ del intervalo abierto de centro $c_{I'}-c_{J'}$ y radio $h/2$, ese intervalo entero está dentro de $E+F$. $\blacksquare$

(El Ejercicio 29 es el caso $F=-E$: ahí $E+F$ es el conjunto diferencia y el intervalo sale centrado en $0$.)` }
],

/* ---------------------------------------------------------- 31 */
'31': [
  { id: '31.1', t: 'Los trasladados racionales parten $\\mathbb{R}$',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible.`,
    q: r`Sea $\mathcal{N}^*$ un conjunto de representantes de $\mathbb{R}/\mathbb{Q}$ y $\lbrace r_n\rbrace$ una enumeración de $\mathbb{Q}$. Prueba que los $\mathcal{N}^*+r_n$ son disjuntos y cubren $\mathbb{R}$.`,
    sol: r`**Cubren:** dado $x\in\mathbb{R}$, sea $v$ el representante de su clase; entonces $x-v\in\mathbb{Q}$, digamos $x-v=r_n$, luego $x\in\mathcal{N}^*+r_n$.

**Disjuntos:** si $x\in(\mathcal{N}^*+r_n)\cap(\mathcal{N}^*+r_m)$, entonces $x-r_n$ y $x-r_m$ están ambos en $\mathcal{N}^*$ y difieren en el racional $r_m-r_n$: son equivalentes. Como $\mathcal{N}^*$ tiene **un solo** representante por clase, $x-r_n=x-r_m$, luego $r_n=r_m$.

(La existencia de $\mathcal{N}^*$ usa el axioma de elección.)` },

  { id: '31.2', t: 'No puede ser nulo',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible. Ya establecido: con $\lbrace r_n\rbrace$ una enumeración de $\mathbb{Q}$, los trasladados $\mathcal{N}^*+r_n$ son disjuntos y cubren $\mathbb{R}$.`,
    q: r`Suponiendo $\mathcal{N}^*$ medible, prueba que $m(\mathcal{N}^*)>0$.`,
    sol: r`Si $\mathcal{N}^*$ es medible, cada trasladado $\mathcal{N}^*+r_n$ lo es y tiene la misma medida (invariancia por traslación). Por 31.1 y aditividad numerable,
$$\infty=m(\mathbb{R})=\sum_{n\ge1}m(\mathcal{N}^*+r_n)=\sum_{n\ge1}m(\mathcal{N}^*).$$
Si $m(\mathcal{N}^*)=0$ la suma valdría $0\ne\infty$. Luego $m(\mathcal{N}^*)>0$.` },

  { id: '31.3', t: 'Meter a Steinhaus',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible. Ya establecido: los trasladados racionales de $\mathcal{N}^*$ son disjuntos y cubren $\mathbb{R}$; si $\mathcal{N}^*$ fuera medible, tendría medida positiva.`,
    q: r`Aplica el Ejercicio 29 a $\mathcal{N}^*$ y di qué contiene su conjunto diferencia. ¿Contiene racionales no nulos?`,
    sol: r`Por 31.2, $m(\mathcal{N}^*)>0$, así que el Ejercicio 29 dice que el conjunto diferencia
$$D=\lbrace x-y : x,y\in\mathcal{N}^*\rbrace$$
contiene un intervalo abierto $(-\delta,\delta)$ centrado en $0$.

Por densidad de $\mathbb{Q}$ en $\mathbb{R}$, el intervalo $(0,\delta)$ —no vacío— contiene algún racional $q$, que es no nulo. Luego existe $q\in\mathbb{Q}\smallsetminus\lbrace0\rbrace$ con $q\in D$.` },

  { id: '31.4', t: 'La contradicción final',
    ctx: r`**Vitali por el conjunto diferencia.** $x\sim y$ cuando $x-y\in\mathbb{Q}$, y $\mathcal{N}^*$ contiene **un** representante de cada clase de $\sim$ en todo $\mathbb{R}$. Objetivo: $\mathcal{N}^*$ no es medible. Ya establecido: si $\mathcal{N}^*$ fuera medible tendría $m(\mathcal{N}^*)>0$, y entonces el Ejercicio 29 daría $(-\delta,\delta)\subset D$ para su conjunto diferencia $D$.`,
    q: r`Traduce «existe $q\in D\cap\mathbb{Q}$ con $q\ne0$», donde $D$ es el conjunto diferencia de $\mathcal{N}^*$, y choca con la definición de $\mathcal{N}^*$ como conjunto de representantes.`,
    sol: r`$q\in D$ significa $q=x-y$ con $x,y\in\mathcal{N}^*$. Como $q\ne0$, se tiene $x\ne y$. Y como $q\in\mathbb{Q}$, se tiene $x\sim y$: son de la **misma clase**.

Pero $\mathcal{N}^*$ contiene exactamente un elemento de cada clase, así que $x=y$. Contradicción.

Por tanto $\mathcal{N}^*$ **no es medible**. $\blacksquare$

Compara con la construcción del texto: allí la contradicción sale de encajar infinitos trasladados disjuntos en un conjunto acotado; aquí, de Steinhaus. Dos caminos al mismo sitio.` }
],

/* ---------------------------------------------------------- 32 */
'32': [
  { id: '32.1', t: 'Trasladados dentro de una caja',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$.`,
    q: r`Sea $\mathcal{N}\subset[0,1]$ el no medible del texto y $E\subset\mathcal{N}$ medible. Sea $\lbrace r_k\rbrace$ una enumeración de $\mathbb{Q}\cap[-1,1]$. Prueba que los $E+r_k$ son disjuntos y están todos en $[-1,2]$.`,
    sol: r`**Disjuntos:** los $\mathcal{N}+r_k$ son disjuntos (mismo argumento que en 31.1: $\mathcal{N}$ tiene un representante por clase). Como $E\subset\mathcal{N}$, también $E+r_k\subset\mathcal{N}+r_k$, luego los $E+r_k$ son disjuntos.

**Acotados:** $E\subset[0,1]$ y $r_k\in[-1,1]$, luego $E+r_k\subset[-1,2]$.` },

  { id: '32.2', t: 'Infinitos sumandos iguales',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$. Ya establecido: con $\lbrace r_k\rbrace$ una enumeración de $\mathbb{Q}\cap[-1,1]$ y $E\subset\mathcal{N}$ medible, los trasladados $E+r_k$ son disjuntos y todos caben en $[-1,2]$.`,
    q: r`Usa la aditividad numerable para concluir $m(E)=0$. Eso es (a).`,
    sol: r`Por 32.1 y aditividad numerable, más monotonía:
$$\sum_{k\ge1}m(E)=\sum_{k\ge1}m(E+r_k)=m\Big(\bigsqcup_k(E+r_k)\Big)\le m([-1,2])=3 .$$
La serie $\sum_k m(E)$ tiene **todos los términos iguales** y hay infinitos: converge (a algo $\le3$) solo si el término vale $0$.

Luego $m(E)=0$. $\blacksquare$ (a)

Es decir: $\mathcal{N}$ no solo es no medible, sino que **todo** medible dentro de él es nulo. $\mathcal{N}$ no tiene "trozos gordos medibles".` },

  { id: '32.3', t: 'Trocear un conjunto cualquiera',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$. Ya establecido (a): todo subconjunto medible de $\mathcal{N}$ tiene medida $0$.`,
    q: r`Sea $G\subset\mathbb{R}$ con $m_*(G)>0$. Escribe $G$ como unión numerable usando los trasladados de $\mathcal{N}$.`,
    sol: r`Los conjuntos $\mathcal{N}_k=\mathcal{N}+r_k$, con $\lbrace r_k\rbrace$ recorriendo **todo** $\mathbb{Q}$, son disjuntos y cubren $\mathbb{R}$ (31.1 aplicado a $\mathcal{N}$ como sistema de representantes de $\mathbb{R}/\mathbb{Q}$). Luego
$$G=\bigcup_{k\ge1}\big(G\cap\mathcal{N}_k\big),$$
unión numerable disjunta.` },

  { id: '32.4', t: 'Alguno tiene que ser no medible',
    ctx: r`**Dentro de todo gordo hay un no medible.** $\mathcal{N}\subset I=[0,1]$ es el conjunto no medible de §3: un representante de cada clase de $x\sim y\iff x-y\in\mathbb{Q}$, elegido dentro de $[0,1]$. Ya establecido (a): todo subconjunto medible de $\mathcal{N}$ tiene medida $0$; y $G=\bigcup_k (G\cap\mathcal{N}_k)$ con $\mathcal{N}_k=\mathcal{N}+r_k$.`,
    q: r`Razona por contradicción suponiendo que todos los $G\cap\mathcal{N}_k$ son medibles. Eso da (b).`,
    sol: r`Si $G\cap\mathcal{N}_k$ es medible, entonces $(G\cap\mathcal{N}_k)-r_k$ es un medible contenido en $\mathcal{N}$, luego por (a) tiene medida $0$; por invariancia por traslación, $m(G\cap\mathcal{N}_k)=0$.

Si eso pasara para **todo** $k$, la subaditividad numerable daría
$$m_*(G)\le\sum_{k\ge1}m_*(G\cap\mathcal{N}_k)=0 ,$$
contra $m_*(G)>0$.

Luego algún $G\cap\mathcal{N}_k$ es **no medible**, y es un subconjunto de $G$. $\blacksquare$ (b)

Consecuencia brutal: **ningún** conjunto de medida positiva es "seguro". Se usa en los Ejercicios 21 y 35.` }
],

/* ---------------------------------------------------------- 33 */
'33': [
  { id: '33.1', t: '$\\mathcal{N}$ no es nulo',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**.`,
    q: r`Prueba que $m_*(\mathcal{N})>0$.`,
    sol: r`Si fuera $m_*(\mathcal{N})=0$, por completitud (escalón 26.3) $\mathcal{N}$ sería **medible**, contra lo probado en §3.

Luego $m_*(\mathcal{N})>0$. (No podemos decir cuánto: $\mathcal{N}$ no tiene medida.)` },

  { id: '33.2', t: 'Envolver el complemento',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**. Ya establecido: $m_*(\mathcal{N})>0$, porque un conjunto de medida exterior nula sería medible por completitud.`,
    q: r`Supón, por reducción al absurdo, que $m_*(\mathcal{N}^{c})<1$ (donde $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$, $I=[0,1]$). Construye un **medible** $U$ con $\mathcal{N}^{c}\subset U\subset I$ y $m(U)<1$.`,
    sol: r`Por la [[obs-3|Observación 3]] hay un abierto $\mathcal{O}\supset\mathcal{N}^{c}$ con
$$m(\mathcal{O})\le m_*(\mathcal{N}^{c})+\varepsilon<1$$
eligiendo $\varepsilon<1-m_*(\mathcal{N}^{c})$.

Toma $U=\mathcal{O}\cap I$: es medible (intersección de un abierto con un cerrado), contiene a $\mathcal{N}^{c}$ (que ya estaba en $I$), está en $I$, y $m(U)\le m(\mathcal{O})<1$.` },

  { id: '33.3', t: 'Aparece un trozo gordo dentro de $\\mathcal{N}$',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**. Ya establecido: suponiendo $m_*(\mathcal{N}^{c})<1$, existe un **medible** $U$ con $\mathcal{N}^{c}\subset U\subset I$ y $m(U)<1$.`,
    q: r`Mira $I\smallsetminus U$: ¿es medible? ¿dónde está? ¿cuánto mide? Llega a la contradicción.`,
    sol: r`$I\smallsetminus U$ es medible (diferencia de medibles) y
$$m(I\smallsetminus U)=m(I)-m(U)=1-m(U)>0 .$$
Y como $\mathcal{N}^{c}\subset U$, se tiene $I\smallsetminus U\subset I\smallsetminus\mathcal{N}^{c}=\mathcal{N}$.

Así $I\smallsetminus U$ es un subconjunto **medible de $\mathcal{N}$ con medida positiva**, lo que contradice el Ejercicio 32(a).

Luego la suposición era falsa: $m_*(\mathcal{N}^{c})\ge1$. Y como $\mathcal{N}^{c}\subset I$, la monotonía da $m_*(\mathcal{N}^{c})\le1$. Por tanto $m_*(\mathcal{N}^{c})=1$.` },

  { id: '33.4', t: 'La subaditividad es estricta',
    ctx: r`**La medida exterior no es aditiva.** $\mathcal{N}\subset I=[0,1]$ es el no medible de §3 y $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$ es su complemento **dentro de $I$**. Ya establecido: $m_*(\mathcal{N})>0$ y $m_*(\mathcal{N}^{c})=1$, mientras que $\mathcal{N}\sqcup\mathcal{N}^{c}=I$.`,
    q: r`Con $E_1=\mathcal{N}$ y $E_2=\mathcal{N}^{c}$, compara $m_*(E_1)+m_*(E_2)$ con $m_*(E_1\cup E_2)$.`,
    sol: r`$E_1$ y $E_2$ son **disjuntos** y $E_1\cup E_2=I$, luego $m_*(E_1\cup E_2)=1$.

Pero por 33.1 y 33.3,
$$m_*(E_1)+m_*(E_2)=m_*(\mathcal{N})+1>1=m_*(E_1\cup E_2).$$
Es decir, la medida exterior **no es aditiva** ni siquiera sobre conjuntos disjuntos: la desigualdad de subaditividad es estricta. $\blacksquare$

Y esa es precisamente la razón de ser de toda la §3: restringirse a los medibles es lo que devuelve la aditividad.` }
],

/* ---------------------------------------------------------- 34 */
'34': [
  { id: '34.1', t: 'El árbol binario común',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$.`,
    q: r`Tanto $\mathcal{C}_1$ como $\mathcal{C}_2$ se construyen quitando intervalos centrales. Describe la indexación común de sus intervalos en la etapa $k$.`,
    sol: r`En la etapa $k$ cada uno consta de $2^{k}$ intervalos cerrados, ordenados de izquierda a derecha e indexados por cadenas $\sigma\in\lbrace0,1\rbrace^{k}$: el bit $j$-ésimo dice si en el paso $j$ se fue al hijo izquierdo ($0$) o derecho ($1$).

Llamemos $I_\sigma\subset\mathcal{C}_1$-etapa y $J_\sigma\subset\mathcal{C}_2$-etapa a los intervalos correspondientes. **La combinatoria es idéntica**; solo cambian las longitudes.` },

  { id: '34.2', t: 'Definir $F$ afín trozo a trozo',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$. Ya establecido: en la etapa $k$, los $2^{k}$ intervalos de $\mathcal{C}_1$ y los de $\mathcal{C}_2$ se indexan por la **misma** cadena $\sigma\in\lbrace0,1\rbrace^{k}$; se les llama $I_\sigma$ y $J_\sigma$.`,
    q: r`Define $F$ sobre los intervalos borrados. ¿Por qué es ahí donde conviene definirla, y no sobre $\mathcal{C}_1$?`,
    sol: r`El complemento de $\mathcal{C}_1$ en $[0,1]$ es una unión numerable de intervalos abiertos, y lo mismo para $\mathcal{C}_2$; la indexación de 34.1 los empareja: el hueco central de $I_\sigma$ con el hueco central de $J_\sigma$.

Define $F$ en el hueco de $I_\sigma$ como la **aplicación afín creciente** sobre el hueco de $J_\sigma$ (manda extremo izquierdo en extremo izquierdo). Esto define $F$ en $[0,1]\smallsetminus\mathcal{C}_1$, que es denso.

Sobre $\mathcal{C}_1$ no hay nada que elegir: se extiende por continuidad / monotonía (escalón 34.4). Es más cómodo así porque los huecos son intervalos, donde "afín" tiene sentido.` },

  { id: '34.3', t: 'Compatibilidad y monotonía',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$. Ya establecido: la indexación común $I_\sigma\leftrightarrow J_\sigma$, y $F$ definida como la aplicación **afín creciente** del hueco central de $I_\sigma$ sobre el de $J_\sigma$.`,
    q: r`Comprueba que las definiciones de las distintas etapas no se contradicen y que $F$ respeta el orden.`,
    sol: r`Los huecos de distintas etapas son **disjuntos** (una vez borrado, un intervalo no se vuelve a tocar), así que cada punto del complemento recibe una única definición: no hay conflicto.

Orden: la indexación $\sigma$ respeta el orden de izquierda a derecha en ambos conjuntos (el hijo $0$ va siempre a la izquierda del hijo $1$). Luego $\sigma<\tau$ en el orden lexicográfico $\iff$ $I_\sigma$ está a la izquierda de $I_\tau$ $\iff$ $J_\sigma$ está a la izquierda de $J_\tau$. Como además cada trozo afín es creciente, $F$ es creciente en todo su dominio.` },

  { id: '34.4', t: 'Extender, y comprobar (i)–(iii)',
    ctx: r`**Homeomorfismo entre dos Cantores.** $\mathcal{C}_1,\mathcal{C}_2\subset[0,1]$ son dos conjuntos de Cantor construidos como en el Ejercicio 3, con razones de disección posiblemente distintas. Se busca $F:[0,1]\to[0,1]$ continua, creciente y biyectiva con $F(\mathcal{C}_1)=\mathcal{C}_2$. Ya establecido: $F$ está definida y es creciente y coherente sobre $[0,1]\smallsetminus\mathcal{C}_1$, que es denso.`,
    q: r`Extiende $F$ a $\mathcal{C}_1$ y verifica que es continua, biyectiva, creciente y que $F(\mathcal{C}_1)=\mathcal{C}_2$.`,
    sol: r`**Extensión.** Para $x\in\mathcal{C}_1$, sea $\sigma_k(x)$ la cadena de longitud $k$ con $x\in I_{\sigma_k}$. Los $J_{\sigma_k(x)}$ son cerrados encajados con longitudes $\to0$, luego su intersección es un único punto: define $F(x)$ como ese punto. Por construcción $F(x)\in\mathcal{C}_2$.

**(iii) Sobre.** Dado $y\in\mathcal{C}_2$, su cadena $\sigma_k(y)$ determina un $x\in\mathcal{C}_1$ con $F(x)=y$. Luego $F(\mathcal{C}_1)=\mathcal{C}_2$.

**(ii) Creciente.** Ya en 34.3 para el complemento; en $\mathcal{C}_1$ se hereda pasando al límite, y es estricta porque puntos distintos se separan en alguna etapa.

**(i) Continua y biyectiva.** Una función **monótona** de $[0,1]$ en $[0,1]$ con $F(0)=0$, $F(1)=1$ y cuya imagen es todo $[0,1]$ (contiene $\mathcal{C}_2$ y todos los huecos) no puede tener saltos, luego es continua; la monotonía estricta da la inyectividad. $\blacksquare$

**Ojo al contraste con el Ejercicio 2:** allí $F$ era constante en los huecos (no inyectiva); aquí es afín y estrictamente creciente. La diferencia: allí se iba de $\mathcal{C}$ a $[0,1]$, aquí de un Cantor a otro Cantor.` }
],

/* ---------------------------------------------------------- 35 */
'35': [
  { id: '35.1', t: 'Elegir las piezas',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores.`,
    q: r`Escoge $\mathcal{C}_1$, $\mathcal{C}_2$ y $\Phi$ con las medidas adecuadas. ¿Qué necesitas de cada uno?`,
    sol: r`- $\mathcal{C}_1$: un Cantor de **medida positiva** (Ejercicio 4). Sirve para que contenga un no medible.
- $\mathcal{C}_2=\mathcal{C}$: el Cantor estándar, de **medida $0$**. Sirve para que todo subconjunto suyo sea medible.
- $\Phi:[0,1]\to[0,1]$: el homeomorfismo creciente del Ejercicio 34, con $\Phi(\mathcal{C}_1)=\mathcal{C}_2$.

La gracia es que $\Phi$ es continua y biyectiva pero **destroza la medida**: manda un conjunto gordo en uno nulo.` },

  { id: '35.2', t: 'Fabricar el no medible y su imagen',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores. Ya elegidas las piezas: $\mathcal{C}_1$ un Cantor de **medida positiva**, $\mathcal{C}_2=\mathcal{C}$ el Cantor estándar (**nulo**), y $\Phi:[0,1]\to[0,1]$ el homeomorfismo creciente del Ejercicio 34 con $\Phi(\mathcal{C}_1)=\mathcal{C}_2$.`,
    q: r`Encuentra $\mathcal{N}\subset\mathcal{C}_1$ no medible y decide si $\Phi(\mathcal{N})$ es medible.`,
    sol: r`Como $m(\mathcal{C}_1)>0$, el Ejercicio 32(b) da un $\mathcal{N}\subset\mathcal{C}_1$ **no medible**.

Su imagen $\Phi(\mathcal{N})\subset\Phi(\mathcal{C}_1)=\mathcal{C}_2$, y $m(\mathcal{C}_2)=0$, luego $m_*(\Phi(\mathcal{N}))=0$ por monotonía. Por completitud, $\Phi(\mathcal{N})$ **sí es medible** (de medida $0$).

Nota lo que acaba de pasar: un homeomorfismo ha convertido un conjunto no medible en uno medible.` },

  { id: '35.3', t: 'La composición se rompe',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores. Ya establecido: $\Phi$ es un homeomorfismo con $\Phi(\mathcal{C}_1)=\mathcal{C}_2$ nulo, $\mathcal{N}\subset\mathcal{C}_1$ es no medible y $\Phi(\mathcal{N})$ **sí** es medible, de medida $0$.`,
    q: r`Sea $f=\chi_{\Phi(\mathcal{N})}$. Comprueba que $f$ es medible y calcula $(f\circ\Phi)^{-1}(\lbrace1\rbrace)$.`,
    sol: r`$f$ es la característica de un conjunto medible, luego es **medible**.

$$(f\circ\Phi)^{-1}(\lbrace1\rbrace)=\lbrace x: f(\Phi(x))=1\rbrace=\lbrace x:\Phi(x)\in\Phi(\mathcal{N})\rbrace=\Phi^{-1}\big(\Phi(\mathcal{N})\big)=\mathcal{N},$$
donde la última igualdad usa que $\Phi$ es **inyectiva**.

$\mathcal{N}$ no es medible, luego $f\circ\Phi$ **no es medible**, pese a que $f$ es medible y $\Phi$ continua. $\blacksquare$ (primera parte)

Moraleja: "medible ∘ continua" no es medible. Lo que sí funciona es "continua ∘ medible", y "boreliana ∘ medible".` },

  { id: '35.4', t: 'Un medible que no es boreliano',
    ctx: r`**La composición se rompe.** Se buscan $f$ medible y $\Phi$ continua con $f\circ\Phi$ **no** medible, y de paso un conjunto medible Lebesgue que no sea boreliano. La herramienta es el homeomorfismo del Ejercicio 34 entre dos Cantores. Ya establecido: $\Phi$ es un homeomorfismo, $\mathcal{N}\subset\mathcal{C}_1$ no es medible, $\Phi(\mathcal{N})$ es medible de medida $0$ y $\Phi^{-1}(\Phi(\mathcal{N}))=\mathcal{N}$.`,
    q: r`Prueba que $\Phi(\mathcal{N})$ es medible Lebesgue pero **no** boreliano.`,
    sol: r`Ya sabemos que $\Phi(\mathcal{N})$ es medible (35.2). Supón que fuera boreliano.

$\Phi$ es continua, y la **preimagen de un boreliano por una función continua es boreliana**. Luego $\Phi^{-1}(\Phi(\mathcal{N}))=\mathcal{N}$ sería boreliano, y por tanto medible Lebesgue.

Pero $\mathcal{N}$ no es medible: contradicción. Así que $\Phi(\mathcal{N})$ es medible Lebesgue y **no** boreliano. $\blacksquare$

Esto demuestra que la inclusión $\mathcal{B}\subsetneq\mathcal{L}$ es **estricta**: la $\sigma$-álgebra de Lebesgue es genuinamente más grande que la de Borel, y la diferencia la crea exactamente la completitud (escalón 26.3).` }
],

/* ---------------------------------------------------------- 36 */
'36': [
  { id: '36.1', t: 'Un Cantor gordo dentro de cada hueco',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$.`,
    q: r`Describe la construcción recursiva: $K_1$ tipo Cantor gordo en $[0,1]$, luego uno dentro de cada intervalo borrado, y así sucesivamente. ¿Qué es $E$?`,
    sol: r`Etapa 1: $K_1\subset[0,1]$ tipo Cantor de medida positiva e interior vacío (Ejercicio 4). Su complemento en $[0,1]$ es una unión numerable de intervalos abiertos.

Etapa 2: dentro de **cada** uno de esos intervalos, mete otro Cantor gordo (de medida positiva relativa a ese intervalo). Llama $K_2$ a su unión. Etapa 3: repite dentro de los huecos que quedan. Etc.

Define
$$E=K_1\cup K_3\cup K_5\cup\cdots\qquad(\text{las etapas impares}).$$
$E$ es medible (unión numerable de cerrados).` },

  { id: '36.2', t: 'Densidad por los dos lados',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$. Ya construido $E$: se mete un Cantor gordo $K_1$ en $[0,1]$, luego otro dentro de cada intervalo borrado, y así indefinidamente; $E$ es la unión de todos ellos.`,
    q: r`Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Prueba que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$. Eso es (a).`,
    sol: r`$I$ es abierto no vacío. Como cada $K_n$ tiene interior vacío, $I$ no está contenido en ningún $K_n$; y como los huecos de cada etapa se van haciendo arbitrariamente pequeños y densos, $I$ contiene algún hueco entero de alguna etapa $n$.

Dentro de ese hueco, la construcción coloca un Cantor gordo de la etapa $n+1$ **y** (dentro de sus propios huecos) uno de la etapa $n+2$. Uno de esos dos índices es impar y el otro par.

- El de índice impar está en $E$ y tiene medida positiva $\Rightarrow m(E\cap I)>0$.
- El de índice par está en $E^{c}$ y tiene medida positiva $\Rightarrow m(E^{c}\cap I)>0$. $\blacksquare$ (a)` },

  { id: '36.3', t: 'Un nulo no se traga un conjunto gordo',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$. Ya establecido (a): $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para todo subintervalo abierto no vacío $I\subset[0,1]$.`,
    q: r`Sea $g=f$ salvo en un nulo $Z$, con $f=\chi_E$. Si $m(E\cap I)>0$, prueba que existe un punto de $I$ donde $g$ vale $1$.`,
    sol: r`$m\big((E\cap I)\smallsetminus Z\big)\ge m(E\cap I)-m(Z)=m(E\cap I)>0$, luego $(E\cap I)\smallsetminus Z\ne\emptyset$.

Toma $p$ en ese conjunto: $p\in E$ (luego $f(p)=1$) y $p\notin Z$ (luego $g(p)=f(p)$). Así $g(p)=1$.

Simétricamente, usando $m(E^{c}\cap I)>0$, hay $q\in I$ con $g(q)=0$.` },

  { id: '36.4', t: 'Discontinua en todo punto',
    ctx: r`**Discontinua la cambies como la cambies.** Primero se construye un medible $E\subset[0,1]$ tal que $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para **todo** subintervalo abierto no vacío $I$; luego se estudia $f=\chi_E$. Ya establecido (a): $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ en todo subintervalo abierto; y toda $g$ equivalente a $\chi_E$ toma el valor $1$ y el valor $0$ dentro de cualquier intervalo.`,
    q: r`Concluye (b): toda $g$ equivalente a $f=\chi_E$ es discontinua en **todo** punto de $[0,1]$.`,
    sol: r`Sea $x\in[0,1]$ y sea $I$ cualquier entorno abierto de $x$. Por 36.2, $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$; por 36.3 hay $p,q\in I$ con $g(p)=1$ y $g(q)=0$.

Luego la oscilación de $g$ en todo entorno de $x$ es $\ge1$:
$$\operatorname{osc}(g,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|g(y)-g(z)|\ \ge\ 1>0 .$$
Una función es continua en $x$ si y solo si $\operatorname{osc}(g,x)=0$, así que $g$ es discontinua en $x$. Y $x$ era arbitrario. $\blacksquare$

Contraste con el Ejercicio 18: toda medible es **límite** c.t.p. de continuas, pero puede no ser **igual** c.t.p. a ninguna función con un solo punto de continuidad.` }
],

/* ---------------------------------------------------------- 37 */
'37': [
  { id: '37.1', t: 'Reducir a un compacto',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano.`,
    q: r`¿Por qué basta probar que $m(\Gamma\cap([a,b]\times\mathbb{R}))=0$ para cada intervalo compacto $[a,b]$?`,
    sol: r`$\mathbb{R}=\bigcup_{n\in\mathbb{Z}}[n,n+1]$, luego
$$\Gamma=\bigcup_{n\in\mathbb{Z}}\Gamma_n,\qquad \Gamma_n=\lbrace(x,f(x)) : x\in[n,n+1]\rbrace .$$
Es una unión **numerable**. Si cada $m(\Gamma_n)=0$, la subaditividad numerable da $m(\Gamma)\le\sum_n 0=0$.` },

  { id: '37.2', t: 'Continuidad uniforme',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano.`,
    q: r`Enuncia el teorema que da la continuidad uniforme de $f$ en $[a,b]$ y escribe qué proporciona.`,
    sol: r`**Teorema de Heine–Cantor.** Una función continua sobre un compacto es uniformemente continua.

Proporciona: para todo $\varepsilon>0$ existe $\delta>0$ tal que
$$|x-x'|<\delta\ \Longrightarrow\ |f(x)-f(x')|<\varepsilon ,$$
con un **mismo** $\delta$ válido en todo $[a,b]$. Esa uniformidad es exactamente lo que permitirá que todos los rectángulos tengan la misma altura.` },

  { id: '37.3', t: 'Recubrir la gráfica con rectángulos bajitos',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano. Ya establecido: basta trabajar sobre $[a,b]$ compacto, donde $f$ es **uniformemente** continua: dado $\varepsilon>0$ hay $\delta>0$ con $|f(s)-f(t)|<\varepsilon$ si $|s-t|<\delta$.`,
    q: r`Parte $[a,b]$ en $N$ trozos de longitud $<\delta$ y construye un rectángulo que contenga el trozo de gráfica sobre cada uno.`,
    sol: r`Sea $N>(b-a)/\delta$ y $x_k=a+k\frac{b-a}{N}$, de modo que cada $[x_{k-1},x_k]$ tiene longitud $\frac{b-a}{N}<\delta$.

Sobre $[x_{k-1},x_k]$, por 37.2, todos los valores de $f$ distan menos de $\varepsilon$ de $f(x_{k-1})$. Luego el trozo de gráfica cabe en
$$R_k=[x_{k-1},x_k]\times[f(x_{k-1})-\varepsilon,\ f(x_{k-1})+\varepsilon],$$
un rectángulo de área $\frac{b-a}{N}\cdot2\varepsilon$.` },

  { id: '37.4', t: 'Sumar y concluir',
    ctx: r`**La gráfica de una continua es nula.** $f:\mathbb{R}\to\mathbb{R}$ es continua y $\Gamma=\lbrace(x,f(x)):x\in\mathbb{R}\rbrace\subset\mathbb{R}^2$ es su gráfica. Objetivo: $m(\Gamma)=0$ en el plano. Ya establecido: partiendo $[a,b]$ en $N$ trozos de longitud $<\delta$, el trozo de gráfica sobre cada uno cabe en un rectángulo de base $(b-a)/N$ y altura $2\varepsilon$.`,
    q: r`Suma las áreas y termina.`,
    sol: r`$$m_*(\Gamma_n)\ \le\ \sum_{k=1}^{N}|R_k|\ =\ N\cdot\frac{b-a}{N}\cdot2\varepsilon\ =\ 2\varepsilon(b-a).$$
Nota que $N$ **se cancela**: por eso no importa cuán fino haya que picar. Como $\varepsilon>0$ es arbitrario, $m_*(\Gamma_n)=0$, luego $\Gamma_n$ es medible de medida $0$ (completitud), y por 37.1, $m(\Gamma)=0$. $\blacksquare$

La continuidad es esencial: la gráfica de una función medible cualquiera también es nula, pero eso ya requiere Fubini (Cap. 2).` }
],

/* ---------------------------------------------------------- 38 */
'38': [
  { id: '38.1', t: 'Monotonía de la potencia',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$.`,
    q: r`Para $\gamma\ge1$ y $t>0$, compara $(a+t)^{\gamma-1}$ con $t^{\gamma-1}$ (con $a\ge0$). ¿Y si $0\le\gamma\le1$?`,
    sol: r`Si $\gamma\ge1$, el exponente $\gamma-1\ge0$ y $s\mapsto s^{\gamma-1}$ es **creciente** en $s>0$. Como $a+t\ge t$:
$$(a+t)^{\gamma-1}\ \ge\ t^{\gamma-1}.$$
Si $0\le\gamma\le1$, el exponente $\gamma-1\le0$ y la función es **decreciente**, luego la desigualdad se invierte:
$$(a+t)^{\gamma-1}\ \le\ t^{\gamma-1}.$$` },

  { id: '38.2', t: 'La identidad del teorema fundamental',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$.`,
    q: r`Comprueba que $(a+b)^{\gamma}-a^{\gamma}=\gamma\displaystyle\int_0^{b}(a+t)^{\gamma-1}\,dt$ y que $b^{\gamma}=\gamma\displaystyle\int_0^{b}t^{\gamma-1}\,dt$.`,
    sol: r`Sea $H(t)=(a+t)^{\gamma}$. Entonces $H'(t)=\gamma(a+t)^{\gamma-1}$, y por el teorema fundamental del cálculo
$$\int_0^{b}\gamma(a+t)^{\gamma-1}dt=H(b)-H(0)=(a+b)^{\gamma}-a^{\gamma}.$$
Con $a=0$ queda la segunda: $\int_0^b\gamma t^{\gamma-1}dt=b^{\gamma}-0=b^{\gamma}$.

(Para $0<\gamma<1$ la integral es impropia en $t=0$ pero converge, porque $\gamma-1>-1$.)` },

  { id: '38.3', t: 'Integrar la desigualdad',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$. Ya establecido: para $\gamma\ge1$ y $a\ge0$ se tiene $(a+t)^{\gamma-1}\ge t^{\gamma-1}$; y $(a+b)^{\gamma}-a^{\gamma}=\gamma\int_0^{b}(a+t)^{\gamma-1}dt$, $b^{\gamma}=\gamma\int_0^{b}t^{\gamma-1}dt$.`,
    q: r`Junta la monotonía de $t\mapsto(a+t)^{\gamma-1}$ con las dos identidades integrales para cerrar el caso $\gamma\ge1$.`,
    sol: r`La integral respeta las desigualdades puntuales. Por 38.1, $(a+t)^{\gamma-1}\ge t^{\gamma-1}$ en $t\in(0,b]$, luego
$$(a+b)^{\gamma}-a^{\gamma}=\gamma\int_0^{b}(a+t)^{\gamma-1}dt\ \ge\ \gamma\int_0^{b}t^{\gamma-1}dt=b^{\gamma}.$$
Reordenando: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$. $\blacksquare$` },

  { id: '38.4', t: 'El caso subaditivo',
    ctx: r`**Subaditividad de la potencia.** Objetivo: $(a+b)^{\gamma}\ge a^{\gamma}+b^{\gamma}$ cuando $\gamma\ge1$ y $a,b\ge0$, y la desigualdad contraria cuando $0\le\gamma\le1$. Ya establecido el caso $\gamma\ge1$ integrando $(a+t)^{\gamma-1}\ge t^{\gamma-1}$ entre $0$ y $b$.`,
    q: r`Repite el argumento para $0\le\gamma\le1$ y di qué significa geométricamente.`,
    sol: r`Con $\gamma\in[0,1]$, por 38.1 la desigualdad de 38.1 se invierte, luego también la integrada:
$$(a+b)^{\gamma}-a^{\gamma}\ \le\ b^{\gamma}\quad\Longrightarrow\quad (a+b)^{\gamma}\le a^{\gamma}+b^{\gamma}.$$

**Significado:** para $\gamma\le1$ la función $t\mapsto t^{\gamma}$ es **subaditiva** (es cóncava con $0$ en el origen); para $\gamma\ge1$ es superaditiva (convexa con $0$ en el origen). Los casos límite $\gamma=1$ dan igualdad.

En §5 se usa con $\gamma=1/d\le1$ para manipular $m(\cdot)^{1/d}$ en Brunn–Minkowski.` }
],

/* ---------------------------------------------------------- 39 */
'39': [
  { id: '39.1', t: 'El caso $d=2$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$.`,
    q: r`Prueba $\frac{x_1+x_2}{2}\ge\sqrt{x_1x_2}$ para $x_1,x_2\ge0$.`,
    sol: r`$$\frac{x_1+x_2}{2}-\sqrt{x_1x_2}=\frac{x_1-2\sqrt{x_1x_2}+x_2}{2}=\frac{(\sqrt{x_1}-\sqrt{x_2})^{2}}{2}\ \ge\ 0 .$$
Con igualdad si y solo si $x_1=x_2$. Este caso es el motor de todo lo demás.` },

  { id: '39.2', t: 'Duplicar: de $d$ a $2d$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido el caso $d=2$: $\tfrac{x_1+x_2}{2}\ge\sqrt{x_1x_2}$.`,
    q: r`Suponiendo (10) cierta para $d$, pruébala para $2d$ agrupando los términos en dos mitades.`,
    sol: r`Sean $A=\frac{x_1+\cdots+x_d}{d}$ y $B=\frac{x_{d+1}+\cdots+x_{2d}}{d}$ las medias de cada mitad. La media total es $\frac{A+B}{2}$.

Aplicando 39.1 y luego la hipótesis de inducción a cada mitad:
$$\frac{A+B}{2}\ \ge\ \sqrt{AB}\ \ge\ \sqrt{(x_1\cdots x_d)^{1/d}\,(x_{d+1}\cdots x_{2d})^{1/d}}=(x_1\cdots x_{2d})^{1/(2d)} .$$
(La raíz cuadrada es creciente, por eso se pueden sustituir $A$ y $B$ por cotas inferiores.)` },

  { id: '39.3', t: 'Todas las potencias de 2',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido: (10) para $d=2$, y que de $d$ se pasa a $2d$ agrupando los términos en dos mitades.`,
    q: r`Concluye (a): partiendo del caso $d=2$ y del paso «de $d$ a $2d$», la desigualdad (10) vale para $d=2^{k}$, todo $k\ge1$.`,
    sol: r`Inducción sobre $k$. Base $k=1$: es 39.1. Paso: si vale para $d=2^{k}$, por 39.2 vale para $2d=2^{k+1}$.

Luego (10) es cierta para todo $d$ potencia de $2$. $\blacksquare$ (a)` },

  { id: '39.4', t: 'Bajar un escalón: de $d$ a $d-1$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido (a): (10) vale para todo $d$ potencia de $2$.`,
    q: r`Supón (10) para $d$. Dados $y_1,\dots,y_{d-1}\ge0$, aplica (10) a los $d$ números $y_1,\dots,y_{d-1},A$ con $A=\frac{y_1+\cdots+y_{d-1}}{d-1}$ y simplifica el lado izquierdo.`,
    sol: r`El lado izquierdo de (10) para esos $d$ números es
$$\frac{y_1+\cdots+y_{d-1}+A}{d}=\frac{(d-1)A+A}{d}=\frac{dA}{d}=A .$$
(usando $y_1+\cdots+y_{d-1}=(d-1)A$). Así (10) dice
$$A\ \ge\ (y_1\cdots y_{d-1}\,A)^{1/d}.$$
El truco está en que **el promedio no cambia al añadir el propio promedio**.` },

  { id: '39.5', t: 'Despejar y cubrir todos los $d$',
    ctx: r`**Media aritmética ≥ media geométrica.** (10) es la desigualdad $\dfrac{x_1+\cdots+x_d}{d}\ \ge\ (x_1\cdots x_d)^{1/d}$ para $x_j\ge0$. Se demuestra por **inducción hacia atrás**: primero para $d=2^{k}$, luego bajando de $d$ a $d-1$. Ya establecido: aplicando (10) en dimensión $d$ a los números $y_1,\dots,y_{d-1},A$ con $A$ la media de los $y_i$, el lado izquierdo se simplifica a $A$.`,
    q: r`Termina (b) despejando, y explica por qué (a)+(b) dan (10) para **todo** $d\ge2$.`,
    sol: r`Eleva a la $d$: $A^{d}\ge y_1\cdots y_{d-1}\,A$. Si $A>0$, divide por $A$:
$$A^{d-1}\ge y_1\cdots y_{d-1}\iff A\ge (y_1\cdots y_{d-1})^{1/(d-1)},$$
que es (10) para $d-1$. (Si $A=0$ entonces todos los $y_i$ son $0$ y (10) es trivial.) $\blacksquare$ (b)

**Cobertura.** Dado cualquier $d\ge2$, elige $k$ con $2^{k}\ge d$. Por (a), (10) vale para $2^{k}$; aplicando (b) repetidamente $2^{k}-d$ veces se baja hasta $d$. Como todo $d$ está por debajo de alguna potencia de $2$, quedan cubiertos todos. $\blacksquare$

A esto se le llama **inducción de Cauchy** o inducción hacia atrás.` }
],

/* ---------------------------------------------------------- P1 */
'p1': [
  { id: 'p1.1', t: 'Bastaría con $[0,1]$',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$.`,
    q: r`Sea $A$ el conjunto de los $x\in\mathbb{R}$ aproximables infinitas veces con error $\le q^{-3}$. ¿Por qué basta probar $m(A\cap[0,1])=0$?`,
    sol: r`La condición es **invariante por traslaciones enteras**: si $|x-p/q|\le q^{-3}$ entonces $|(x+k)-\tfrac{p+kq}{q}|\le q^{-3}$, y $p+kq$ sigue siendo entero con el mismo denominador.

Luego $A=\bigcup_{k\in\mathbb{Z}}\big((A\cap[0,1])+k\big)$, unión numerable de trasladados. Si $m(A\cap[0,1])=0$, la subaditividad numerable da $m(A)=0$.` },

  { id: 'p1.2', t: 'La franja del denominador $q$',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$. Ya establecido: basta con probar $m(A\cap[0,1])=0$, porque $\mathbb{R}$ es unión numerable de trasladados de $[0,1]$.`,
    q: r`Queremos un conjunto $E_q$ que contenga a todos los $x\in[0,1]$ aproximables con denominador $q$ y error $\le q^{-3}$. **¿Entre qué límites se mueve $p$?** Define $E_q$ y acota $m(E_q)$.`,
    sol: r`Si $x\in[0,1]$ y $|x-p/q|\le q^{-3}\le1$, entonces $p/q\in[-1,2]$, es decir $-q\le p\le 2q$. **No basta con $0\le p\le q$**: la fracción que aproxima puede caerse ligeramente fuera de $[0,1]$. Define pues
$$E_q=\bigcup_{p=-q}^{2q}\Big[\frac{p}{q}-\frac{1}{q^{3}},\ \frac{p}{q}+\frac{1}{q^{3}}\Big],$$
unión de $3q+1$ intervalos de longitud $2/q^{3}$. Por subaditividad,
$$m(E_q)\ \le\ (3q+1)\cdot\frac{2}{q^{3}}\ =\ \frac{6q+2}{q^{3}}\ \le\ \frac{8}{q^{2}}\qquad(q\ge1).$$
La constante da igual; lo único que importa es que sea $O(q^{-2})$.` },

  { id: 'p1.3', t: 'La serie converge (y por eso $3$ y no $2$)',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$. Ya establecido: $E_q$ es la unión de los intervalos de radio $q^{-3}$ centrados en las fracciones $p/q$ con $-q\le p\le 2q$, y $m(E_q)\le 8/q^{2}$.`,
    q: r`Comprueba que $\sum_q m(E_q)<\infty$. ¿Qué pasaría con el exponente $2$ en lugar de $3$?`,
    sol: r`$$\sum_{q\ge1}m(E_q)\ \le\ \sum_{q\ge1}\frac{8}{q^{2}}\ =\ \frac{8\pi^{2}}{6}<\infty .$$

Con exponente $2$ la cota sería $(3q+1)\cdot\frac2{q^{2}}\approx\frac6q$ y $\sum_q\frac6q=\infty$: la serie diverge y Borel–Cantelli no dice nada. Coherente, porque con exponente $2$ el conjunto es **todo** $\mathbb{R}\smallsetminus\mathbb{Q}$ (Dirichlet). El salto de $q^{-2}$ a $q^{-3}$ es exactamente lo que convierte "todos" en "casi ninguno".` },

  { id: 'p1.4', t: 'Rematar con Borel–Cantelli',
    ctx: r`**Aproximación diofántica.** $A$ es el conjunto de los $x\in\mathbb{R}$ para los que existen **infinitas** fracciones $p/q$ (con $p,q$ coprimos, $q\ge1$) tales que $|x-p/q|\le q^{-3}$. Objetivo: $m(A)=0$. Ya establecido: $m(E_q)\le 8/q^{2}$ y $\sum_q m(E_q)<\infty$, donde $E_q$ recoge los $x\in[0,1]$ aproximables con denominador $q$ y error $\le q^{-3}$.`,
    q: r`Prueba que $A\cap[0,1]\subset\limsup_q E_q$ y concluye.`,
    sol: r`Si $x\in A\cap[0,1]$, hay infinitas fracciones $p/q$ (irreducibles) con $|x-p/q|\le q^{-3}$. Para $q$ fijo solo hay finitos $p$ con $p/q$ cerca de $[0,1]$, luego los denominadores $q$ que aparecen son **infinitos**. Para cada uno de ellos, $x\in E_q$.

Así $x$ pertenece a infinitos $E_q$, es decir $x\in\limsup_q E_q$.

Por p1.3 y Borel–Cantelli (Ejercicio 16), $m(\limsup_q E_q)=0$, luego $m(A\cap[0,1])=0$ y por p1.1, $m(A)=0$. $\blacksquare$

Es el primer teorema de la **teoría métrica de números**: casi ningún real es "muy bien aproximable".` }
],

/* ---------------------------------------------------------- P2 */
'p2': [
  { id: 'p2.1', t: 'La malla diádica',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro.`,
    q: r`Describe la familia de cubos diádicos de $\mathbb{R}^d$ y su propiedad de anidamiento.`,
    sol: r`Para cada $k\in\mathbb{Z}$, la malla $\mathcal{D}_k$ está formada por los cubos
$$Q=\prod_{i=1}^{d}\big[\tfrac{m_i}{2^{k}},\tfrac{m_i+1}{2^{k}}\big],\qquad m_i\in\mathbb{Z},$$
de lado $2^{-k}$ y diámetro $\sqrt d\,2^{-k}$.

**Anidamiento:** dos cubos diádicos cualesquiera o son casi disjuntos, o uno contiene al otro. Cada cubo de $\mathcal{D}_k$ se parte en $2^{d}$ hijos de $\mathcal{D}_{k+1}$. Esta estructura de árbol es lo que hará funcionar la selección.` },

  { id: 'p2.2', t: 'El criterio de selección',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro.`,
    q: r`El [[thm-1.4|Teorema 1.4]] acepta un cubo cuando simplemente **cabe** en $\Omega$. Escribe el criterio más exigente de Whitney y di qué gana.`,
    sol: r`Whitney selecciona los cubos diádicos $Q\subset\Omega$ que cumplen
$$\operatorname{diam}(Q)\ \le\ d(Q,\Omega^{c})\ \le\ 4\operatorname{diam}(Q).$$
Es decir: el cubo debe estar a distancia del borde **comparable a su propio tamaño**, ni pegado ni demasiado lejos.

Lo que gana: la condición (ii) del enunciado sale por construcción, con $c=1$ y $C=4$. Los cubos son pequeños cerca de $\partial\Omega$ y grandes en el centro, que es justo lo que hace útil la descomposición.` },

  { id: 'p2.3', t: 'Todo punto queda cubierto',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro. Ya fijado el criterio de Whitney: se selecciona un cubo diádico $Q\subset\Omega$ cuando $\operatorname{diam}(Q)\le d(Q,\Omega^{c})\le4\operatorname{diam}(Q)$.`,
    q: r`Sea $x\in\Omega$ con $\delta=d(x,\Omega^{c})>0$. Encuentra una escala $k$ tal que el cubo diádico de $\mathcal{D}_k$ que contiene a $x$ cumple el criterio.`,
    sol: r`Sea $Q_k\in\mathcal{D}_k$ el cubo que contiene a $x$, con $\operatorname{diam}(Q_k)=\sqrt d\,2^{-k}$. Como $x\in Q_k$,
$$\delta-\operatorname{diam}(Q_k)\ \le\ d(Q_k,\Omega^{c})\ \le\ \delta .$$
Elige $k$ tal que $\operatorname{diam}(Q_k)\in(\delta/4,\ \delta/2]$ (posible: al pasar de $k$ a $k+1$ el diámetro se divide por $2$, así que alguna escala cae en ese intervalo). Entonces
$$d(Q_k,\Omega^{c})\ \ge\ \delta-\tfrac\delta2=\tfrac\delta2\ \ge\ \operatorname{diam}(Q_k),$$
$$d(Q_k,\Omega^{c})\ \le\ \delta\ <\ 4\operatorname{diam}(Q_k).$$
Ambas desigualdades del criterio. En particular $Q_k\subset\Omega$ (su distancia al complemento es positiva) y $x\in Q_k$: **todo punto de $\Omega$ está en algún cubo seleccionado**.` },

  { id: 'p2.4', t: 'Quedarse con los maximales',
    ctx: r`**Descomposición de Whitney.** $\Omega\subsetneq\mathbb{R}^d$ es abierto y se busca escribirlo como $\Omega=\bigcup_j Q_j$, cubos cerrados de interiores disjuntos con $c\le d(Q_j,\Omega^{c})/\ell(Q_j)\le C$: pequeños cerca del borde, grandes en el centro. Ya establecido: todo punto de $\Omega$ pertenece a algún cubo diádico que cumple el criterio de Whitney $\operatorname{diam}(Q)\le d(Q,\Omega^{c})\le4\operatorname{diam}(Q)$.`,
    q: r`La familia seleccionada puede tener cubos contenidos en otros. Arregla eso y comprueba (i) y (ii).`,
    sol: r`**Existen los maximales.** Fija un cubo seleccionado $Q$ y sea $x\in Q$. Todo cubo diádico que contenga a $Q$ contiene a $x$, y los cubos diádicos que contienen a un punto forman una **cadena** creciente, una por escala. Si $Q'\supset Q$ está seleccionado, el criterio de p2.2 da
$$\operatorname{diam}(Q')\ \le\ d(Q',\Omega^{c})\ \le\ d(Q,\Omega^{c})\ \le\ 4\operatorname{diam}(Q),$$
así que $\operatorname{diam}(Q')\le4\operatorname{diam}(Q)$: solo hay **finitas** escalas posibles por encima de $Q$. Luego la cadena de cubos seleccionados que contienen a $Q$ es finita y tiene un elemento maximal. Quédate solo con los maximales $\lbrace Q_j\rbrace$.

**(i)** Dos maximales distintos no pueden contenerse (maximalidad), luego por el anidamiento diádico (p2.1) son casi disjuntos: interiores disjuntos.

**(ii)** Cada $Q_j$ sigue cumpliendo el criterio de p2.2, que es exactamente
$$1\ \le\ \frac{d(Q_j,\Omega^{c})}{\operatorname{diam}(Q_j)}\ \le\ 4 ,$$
y $\operatorname{diam}(Q_j)=\sqrt d\,\ell(Q_j)$, así que la misma cota vale para $d(Q_j,\Omega^c)/\ell(Q_j)$ con $c=\sqrt d$ y $C=4\sqrt d$.

Y siguen cubriendo $\Omega$ por p2.3. $\blacksquare$

Es la herramienta básica de la teoría de Calderón–Zygmund.` }
],

/* ---------------------------------------------------------- P3 */
'p3': [
  { id: 'p3.1', t: 'Qué se pide exactamente',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$.`,
    q: r`Traduce "$0<m(C\cap I)<m(I)$ para todo subintervalo $I$" a una frase sobre $C$ y $C^{c}$.`,
    sol: r`$m(C\cap I)>0$ dice que $C$ tiene **peso positivo en todas partes**.
$m(C\cap I)<m(I)$ equivale a $m(C^{c}\cap I)=m(I)-m(C\cap I)>0$: el complemento también.

Es decir: $C$ y $C^{c}$ tienen ambos medida positiva en **todo** subintervalo. Ni $C$ ni su complemento pueden ser despreciables en ninguna ventana, por pequeña que sea.

Observa que esto prohíbe que $C$ contenga un intervalo y que $C^c$ contenga un intervalo.` },

  { id: 'p3.2', t: 'Ya está construido',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$.`,
    q: r`¿Qué ejercicio del capítulo construye exactamente un conjunto con esa propiedad? Describe la construcción en una frase.`,
    sol: r`El **Ejercicio 36(a)**: se toma un Cantor gordo $K_1\subset[0,1]$, dentro de cada intervalo borrado se mete otro Cantor gordo, y así indefinidamente; $C$ es la unión de los conjuntos de las etapas **impares**.

Los escalones 36.1 y 36.2 contienen la construcción y la verificación completas.` },

  { id: 'p3.3', t: 'Por qué un solo Cantor gordo no basta',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$. Ya establecido: se pide que $C$ y $C^{c}$ tengan **ambos** medida positiva en cada subintervalo.`,
    q: r`Si tomas $C=\hat{\mathcal{C}}$ (un único Cantor gordo), ¿qué condición falla?`,
    sol: r`Falla $m(C\cap I)>0$. $\hat{\mathcal{C}}$ tiene interior vacío, y sus huecos son intervalos **enteramente** fuera del conjunto: si $I$ es uno de esos huecos (o un subintervalo suyo), entonces
$$m(\hat{\mathcal{C}}\cap I)=0 .$$
Por eso hay que **rellenar recursivamente los huecos** con más Cantores gordos: para que ninguna ventana quede vacía. Y hay que quedarse solo con las etapas impares para que el complemento tampoco quede vacío en ninguna ventana.` },

  { id: 'p3.4', t: 'La verificación',
    ctx: r`**Medida intermedia en todo intervalo.** Se busca un medible $C\subset[0,1]$ con $0<m(C\cap I)<m(I)$ para **todo** subintervalo $I\subset[0,1]$. Ya establecido: el conjunto pedido es el $E$ del Ejercicio 36, hecho encajando Cantores gordos dentro de cada hueco, y allí se probó $m(E\cap I)>0$ y $m(E^{c}\cap I)>0$ para todo subintervalo abierto $I$.`,
    q: r`Comprueba las dos desigualdades $0<m(C\cap I)<m(I)$ usando lo probado en el Ejercicio 36(a).`,
    sol: r`Sea $I\subset[0,1]$ un subintervalo abierto no vacío. Por el escalón 36.2:

- $m(C\cap I)>0$, porque $I$ contiene un hueco entero de alguna etapa $n$, y dentro se colocó un Cantor gordo de etapa impar, de medida positiva.
- $m(C^{c}\cap I)>0$, por el mismo argumento con la etapa par.

De la segunda, $m(C\cap I)=m(I)-m(C^{c}\cap I)<m(I)$. Juntas dan
$$0<m(C\cap I)<m(I). \qquad\blacksquare$$` }
],

/* ---------------------------------------------------------- P4 */
'p4': [
  { id: 'p4.1', t: 'Oscilación y continuidad',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$.`,
    q: r`Prueba que $f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$.`,
    sol: r`Escribe $\omega(x,\delta)=\sup\lbrace|f(y)-f(z)| : |y-x|<\delta,\ |z-x|<\delta\rbrace$, de modo que $\operatorname{osc}(f,x)=\lim_{\delta\to0}\omega(x,\delta)$ (el límite existe porque $\omega$ decrece al decrecer $\delta$).

($\Rightarrow$) Si $f$ es continua en $x$: dado $\varepsilon>0$ hay $\delta$ con $|f(y)-f(x)|<\varepsilon/2$ para $|y-x|<\delta$; entonces $|f(y)-f(z)|<\varepsilon$ y $\omega(x,\delta)\le\varepsilon$. Luego $\operatorname{osc}(f,x)=0$.

($\Leftarrow$) Si $\operatorname{osc}(f,x)=0$: dado $\varepsilon$ hay $\delta$ con $\omega(x,\delta)<\varepsilon$; tomando $z=x$ queda $|f(y)-f(x)|<\varepsilon$ para $|y-x|<\delta$.` },

  { id: 'p4.2', t: 'Los conjuntos de oscilación grande son cerrados',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$.`,
    q: r`Prueba que $D_\varepsilon=\lbrace x:\operatorname{osc}(f,x)\ge\varepsilon\rbrace$ es cerrado.`,
    sol: r`Veamos que su complemento es abierto. Si $\operatorname{osc}(f,x)<\varepsilon$, existe $\delta>0$ con $\omega(x,\delta)<\varepsilon$.

Para cualquier $x'$ con $|x'-x|<\delta/2$, la bola $B_{\delta/2}(x')$ está dentro de $B_\delta(x)$, luego $\omega(x',\delta/2)\le\omega(x,\delta)<\varepsilon$ y por tanto $\operatorname{osc}(f,x')<\varepsilon$.

Así todo el entorno $B_{\delta/2}(x)$ está en el complemento: $D_\varepsilon$ es cerrado. Y acotado si trabajamos en $[a,b]$: **compacto**.` },

  { id: 'p4.3', t: 'El conjunto de discontinuidades es un $F_\\sigma$',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $D_\varepsilon=\lbrace x:\operatorname{osc}(f,x)\ge\varepsilon\rbrace$ es cerrado, y $f$ es continua en $x$ si y solo si $\operatorname{osc}(f,x)=0$.`,
    q: r`Escribe $D$ (el conjunto de discontinuidades) en términos de los $D_{1/n}$ y deduce que es medible.`,
    sol: r`Por p4.1, $x\in D\iff\operatorname{osc}(f,x)>0\iff\operatorname{osc}(f,x)\ge1/n$ para algún $n$. Luego
$$D=\bigcup_{n\ge1}D_{1/n},$$
unión numerable de cerrados (p4.2): un $F_\sigma$, luego boreliano y medible. Tiene sentido preguntarse por $m(D)$.` },

  { id: 'p4.4', t: 'Si $m(D)=0$, es Riemann-integrable',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $D=\bigcup_n D_{1/n}$ con $D_{1/n}$ cerrado, luego $D$ es un $F_\sigma$ y en particular medible.`,
    q: r`Supón $m(D)=0$ y $|f|\le M$ en $[a,b]$. Construye una partición con $U(f,P)-L(f,P)$ pequeña.`,
    sol: r`Dado $\varepsilon>0$: $D_\varepsilon\subset D$ es **compacto** (p4.2) de medida $0$, luego se recubre con finitos intervalos abiertos $J_1,\dots,J_N$ de longitud total $<\eta$.

Sea $K=[a,b]\smallsetminus\bigcup_iJ_i$, compacto. Todo $x\in K$ tiene $\operatorname{osc}(f,x)<\varepsilon$, luego un entorno donde la oscilación de $f$ es $<\varepsilon$; por compacidad hay un $\delta>0$ uniforme (número de Lebesgue del recubrimiento).

Toma una partición $P$ de paso $<\delta$ que incluya los extremos de los $J_i$. Los subintervalos que caen en $K$ aportan $\le\varepsilon(b-a)$; los que caen en $\bigcup J_i$ aportan $\le 2M\eta$. Luego
$$U(f,P)-L(f,P)\ \le\ \varepsilon(b-a)+2M\eta ,$$
tan pequeño como se quiera eligiendo $\varepsilon$ y $\eta$. Por el criterio de Riemann, $f$ es integrable.` },

  { id: 'p4.5', t: 'Si es Riemann-integrable, $m(D)=0$',
    ctx: r`**Criterio de Lebesgue.** $f$ está acotada en $[a,b]$, su **oscilación** en $x$ es $\operatorname{osc}(f,x)=\lim_{\delta\to0}\ \sup_{|y-x|,|z-x|<\delta}|f(y)-f(z)|$, y $D$ es su conjunto de discontinuidades. Objetivo: $f$ es Riemann-integrable $\iff m(D)=0$. Ya establecido: $D=\bigcup_n D_{1/n}$ con cada $D_{1/n}$ cerrado, y que $m(D)=0$ implica integrabilidad.`,
    q: r`Prueba el recíproco por contrapositiva: si $m(D)>0$, ninguna partición aprieta las sumas.`,
    sol: r`Si $m(D)>0$, como $D=\bigcup_n D_{1/n}$ es una unión **creciente**, algún $D_{1/n_0}$ tiene $m(D_{1/n_0})=:\rho>0$.

Sea $P$ cualquier partición. Los subintervalos de $P$ cuyo **interior** corta a $D_{1/n_0}$ cubren $D_{1/n_0}$ salvo los finitos puntos de la partición (medida $0$), luego su longitud total es $\ge\rho$. En cada uno de ellos, $\sup f-\inf f\ge \operatorname{osc}(f,x)\ge 1/n_0$ para algún $x$ interior. Por tanto
$$U(f,P)-L(f,P)\ \ge\ \frac{\rho}{n_0}\ >\ 0 ,$$
con una cota **independiente de $P$**. El criterio de Riemann falla: $f$ no es integrable. $\blacksquare$

Este es el criterio que hace falta en el Ejercicio 10.` }
],

/* ---------------------------------------------------------- P5 */
'p5': [
  { id: 'p5.1', t: 'La medida del engorde',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$.`,
    q: r`Enuncia [[thm-5.1|Brunn–Minkowski]] y aplícalo a $A$ y $\overline{B_\delta}$. Necesitarás $m(\overline{B_\delta})$.`,
    sol: r`**Brunn–Minkowski.** Si $A,B$ y $A+B$ son medibles y no vacíos,
$$m(A+B)^{1/d}\ \ge\ m(A)^{1/d}+m(B)^{1/d}.$$

Por el Ejercicio 6, $m(\overline{B_\delta})=v_d\delta^{d}$, luego $m(\overline{B_\delta})^{1/d}=v_d^{1/d}\delta$. Aplicando el teorema:
$$m(A+\overline{B_\delta})^{1/d}\ \ge\ m(A)^{1/d}+v_d^{1/d}\,\delta .$$` },

  { id: 'p5.2', t: 'Bernoulli',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$.`,
    q: r`Prueba que $(1+t)^{d}\ge1+dt$ para $t\ge0$ y $d\ge1$ entero.`,
    sol: r`Por el binomio de Newton, todos los términos son $\ge0$ para $t\ge0$:
$$(1+t)^{d}=1+dt+\binom{d}{2}t^{2}+\cdots\ \ge\ 1+dt .$$
(También sale de la convexidad de $t\mapsto(1+t)^d$, o del Ejercicio 38 con $\gamma=d$.)` },

  { id: 'p5.3', t: 'Desarrollar la potencia',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$. Ya establecido: Brunn–Minkowski aplicado a $A$ y $\overline{B_\delta}$ da $m(A+\overline{B_\delta})^{1/d}\ge m(A)^{1/d}+v_d^{1/d}\delta$; y $(1+t)^{d}\ge1+dt$ para $t\ge0$.`,
    q: r`Eleva a la potencia $d$ la desigualdad $m(A+\overline{B_\delta})^{1/d}\ge m(A)^{1/d}+v_d^{1/d}\delta$ y usa Bernoulli para obtener una cota lineal en $\delta$.`,
    sol: r`Escribe $a=m(A)^{1/d}$ (supongamos $m(A)>0$) y saca factor común:
$$m(A+\overline{B_\delta})\ \ge\ \big(a+v_d^{1/d}\delta\big)^{d}=a^{d}\Big(1+\frac{v_d^{1/d}\delta}{a}\Big)^{d}.$$
Por p5.2 con $t=v_d^{1/d}\delta/a\ge0$:
$$\ \ge\ a^{d}\Big(1+d\,\frac{v_d^{1/d}\delta}{a}\Big)=a^{d}+d\,\delta\,v_d^{1/d}a^{d-1}=m(A)+d\,\delta\,v_d^{1/d}\,m(A)^{(d-1)/d}.$$` },

  { id: 'p5.4', t: 'Despejar el contenido de Minkowski',
    ctx: r`**Isoperimétrica desde Brunn–Minkowski.** El contenido de Minkowski de la frontera es $\text{área}(\partial A)=\liminf_{\delta\to0}\dfrac{m(A+\overline{B_\delta})-m(A)}{\delta}$, y se quiere $\text{área}(\partial A)\ge d\,v_d^{1/d}\,m(A)^{(d-1)/d}$. Ya establecido: $m(A+\overline{B_\delta})\ \ge\ m(A)+d\,m(A)^{(d-1)/d}v_d^{1/d}\delta$.`,
    q: r`Resta $m(A)$, divide por $\delta$ y toma $\liminf$. Concluye.`,
    sol: r`De p5.3,
$$\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}$$
para **todo** $\delta>0$. El lado derecho no depende de $\delta$, luego sobrevive al $\liminf$:
$$\text{área}(\partial A)=\liminf_{\delta\to0}\frac{m(A+\overline{B_\delta})-m(A)}{\delta}\ \ge\ d\,v_d^{1/d}\,m(A)^{(d-1)/d}. \qquad\blacksquare$$

**Comprobación con la bola.** Si $A=B_R$, entonces $m(A)=v_dR^{d}$ y el lado derecho vale $d\,v_d^{1/d}(v_dR^d)^{(d-1)/d}=d\,v_dR^{d-1}$, que es exactamente el área de la esfera de radio $R$. Es decir: **la bola alcanza la igualdad**, y por eso es el minimizador. Esa es la desigualdad isoperimétrica.` }
],

/* ---------------------------------------------------------- P6 */
'p6': [
  { id: 'p6.1', t: 'La convexidad, vista por secciones',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$.`,
    q: r`Sea $A\subset\mathbb{R}^{d}$ convexo y $A_t=\lbrace x\in\mathbb{R}^{d-1} : (x,t)\in A\rbrace$. Prueba que
$$\lambda A_{t_1}+(1-\lambda)A_{t_2}\ \subset\ A_{\lambda t_1+(1-\lambda)t_2}.$$`,
    sol: r`Sean $x_1\in A_{t_1}$ y $x_2\in A_{t_2}$, es decir $(x_1,t_1)\in A$ y $(x_2,t_2)\in A$.

Por convexidad de $A$, para $\lambda\in(0,1)$:
$$\lambda(x_1,t_1)+(1-\lambda)(x_2,t_2)=\big(\lambda x_1+(1-\lambda)x_2,\ \lambda t_1+(1-\lambda)t_2\big)\in A .$$
Leyendo la primera coordenada: $\lambda x_1+(1-\lambda)x_2\in A_{\lambda t_1+(1-\lambda)t_2}$. Como $x_1,x_2$ eran arbitrarios, queda la inclusión.` },

  { id: 'p6.2', t: 'Homogeneidad en dimensión $d-1$',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$. Ya establecido: si $A$ es convexo, $\lambda A_{t_1}+(1-\lambda)A_{t_2}\subset A_{\lambda t_1+(1-\lambda)t_2}$.`,
    q: r`Calcula $m_{d-1}(\lambda E)$ para $E\subset\mathbb{R}^{d-1}$ y $\lambda>0$.`,
    sol: r`$$m_{d-1}(\lambda E)=\lambda^{\,d-1}\,m_{d-1}(E),$$
por la propiedad de dilatación en $\mathbb{R}^{d-1}$ (Ejercicio 7 con todos los $\alpha_i=\lambda$).

Elevando a $1/(d-1)$:
$$m_{d-1}(\lambda E)^{\frac1{d-1}}=\lambda\, m_{d-1}(E)^{\frac1{d-1}} .$$
Es decir, $E\mapsto m_{d-1}(E)^{1/(d-1)}$ es **homogénea de grado 1**: por eso es la potencia correcta para que Brunn–Minkowski parezca una desigualdad triangular.` },

  { id: 'p6.3', t: 'Meter Brunn–Minkowski',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$. Ya establecido: $\lambda A_{t_1}+(1-\lambda)A_{t_2}\subset A_{\lambda t_1+(1-\lambda)t_2}$, y $m_{d-1}(\lambda E)=\lambda^{d-1}m_{d-1}(E)$.`,
    q: r`Aplica [[thm-5.1|Brunn–Minkowski]] en $\mathbb{R}^{d-1}$ a los conjuntos $\lambda A_{t_1}$ y $(1-\lambda)A_{t_2}$.`,
    sol: r`$$m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}}\ \ge\ m_{d-1}(\lambda A_{t_1})^{\frac1{d-1}}+m_{d-1}\big((1-\lambda)A_{t_2}\big)^{\frac1{d-1}} .$$
Por p6.2, el lado derecho es
$$\lambda\, m_{d-1}(A_{t_1})^{\frac1{d-1}}+(1-\lambda)\, m_{d-1}(A_{t_2})^{\frac1{d-1}} .$$
(Los $A_t$ son abiertos de $\mathbb{R}^{d-1}$, luego medibles, y no vacíos en el intervalo considerado.)` },

  { id: 'p6.4', t: 'Rematar la concavidad',
    ctx: r`**Secciones de un convexo.** $A\subset\mathbb{R}^d$ es convexo y abierto, y $A_t=\lbrace x\in\mathbb{R}^{d-1}:(x,t)\in A\rbrace$ es su sección a altura $t$. Objetivo: $t\mapsto m_{d-1}(A_t)^{1/(d-1)}$ es cóncava donde $A_t\ne\emptyset$. Ya establecido: la inclusión de las secciones, la homogeneidad $m_{d-1}(\lambda E)=\lambda^{d-1}m_{d-1}(E)$, y Brunn–Minkowski en $\mathbb{R}^{d-1}$ aplicado a $\lambda A_{t_1}$ y $(1-\lambda)A_{t_2}$.`,
    q: r`Usa la inclusión de p6.1 y la monotonía para cerrar el argumento. Escribe la definición de función cóncava y comprueba que es justo lo obtenido.`,
    sol: r`Por p6.1 y la monotonía de $m_{d-1}$:
$$m_{d-1}\big(A_{\lambda t_1+(1-\lambda)t_2}\big)^{\frac1{d-1}}\ \ge\ m_{d-1}\big(\lambda A_{t_1}+(1-\lambda)A_{t_2}\big)^{\frac1{d-1}} .$$
Encadenando con p6.3 y escribiendo $\varphi(t)=m_{d-1}(A_t)^{1/(d-1)}$:
$$\varphi\big(\lambda t_1+(1-\lambda)t_2\big)\ \ge\ \lambda\,\varphi(t_1)+(1-\lambda)\,\varphi(t_2),$$
que es exactamente la definición de **función cóncava** en el intervalo donde $A_t\ne\emptyset$. $\blacksquare$

Ejemplo para fijar ideas: si $A$ es la bola unidad de $\mathbb{R}^3$, $A_t$ es un disco de radio $\sqrt{1-t^2}$ y $\varphi(t)=(\pi(1-t^2))^{1/2}$, efectivamente cóncava en $[-1,1]$.` }
],

/* ---------------------------------------------------------- P7 */
'p7': [
  { id: 'p7.1', t: 'Aplicar la forma estándar',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$.`,
    q: r`Aplica [[thm-5.1|Brunn–Minkowski]] a los conjuntos $\lambda A$ y $(1-\lambda)B$, y simplifica con la homogeneidad.`,
    sol: r`$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(\lambda A)^{1/d}+m\big((1-\lambda)B\big)^{1/d}.$$
Por la dilatación, $m(\lambda A)=\lambda^{d}m(A)$, luego $m(\lambda A)^{1/d}=\lambda\,m(A)^{1/d}$ (y análogamente para $B$). Queda
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ \lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}.$$` },

  { id: 'p7.2', t: 'AM–GM ponderada',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$.`,
    q: r`Prueba que $\lambda u+(1-\lambda)v\ \ge\ u^{\lambda}v^{1-\lambda}$ para $u,v\ge0$ y $0<\lambda<1$.`,
    sol: r`Si $u=0$ o $v=0$ el lado derecho es $0$ y es trivial. Para $u,v>0$, usa que $\log$ es **cóncava**:
$$\log\big(\lambda u+(1-\lambda)v\big)\ \ge\ \lambda\log u+(1-\lambda)\log v=\log\big(u^{\lambda}v^{1-\lambda}\big).$$
Aplicando la exponencial (creciente) se obtiene la desigualdad.

(Con $\lambda=1/2$ es la media aritmética $\ge$ geométrica del Ejercicio 39.)` },

  { id: 'p7.3', t: 'Encadenar y elevar',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$. Ya establecido: $m(\lambda A+(1-\lambda)B)^{1/d}\ge\lambda\,m(A)^{1/d}+(1-\lambda)m(B)^{1/d}$, y la AM–GM ponderada $\lambda u+(1-\lambda)v\ge u^{\lambda}v^{1-\lambda}$.`,
    q: r`Encadena la desigualdad de Brunn–Minkowski con la AM–GM ponderada tomando $u=m(A)^{1/d}$ y $v=m(B)^{1/d}$, y termina.`,
    sol: r`Por p7.2 con esos $u,v$:
$$\lambda\,m(A)^{1/d}+(1-\lambda)\,m(B)^{1/d}\ \ge\ \big(m(A)^{1/d}\big)^{\lambda}\big(m(B)^{1/d}\big)^{1-\lambda}=m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d}.$$
Encadenando con p7.1:
$$m\big(\lambda A+(1-\lambda)B\big)^{1/d}\ \ge\ m(A)^{\lambda/d}\,m(B)^{(1-\lambda)/d}.$$
Elevando a la $d$ (la función $s\mapsto s^{d}$ es creciente en $s\ge0$):
$$m\big(\lambda A+(1-\lambda)B\big)\ \ge\ m(A)^{\lambda}\,m(B)^{1-\lambda}. \qquad\blacksquare$$` },

  { id: 'p7.4', t: 'Por qué esta versión es "mejor"',
    ctx: r`**Brunn–Minkowski multiplicativo.** La forma estándar es $m(A+B)^{1/d}\ge m(A)^{1/d}+m(B)^{1/d}$. Objetivo: para $A,B$ medibles con $A+B$ medible y $0<\lambda<1$, $m\big(\lambda A+(1-\lambda)B\big)\ge m(A)^{\lambda}m(B)^{1-\lambda}$. Ya establecido: $m(\lambda A+(1-\lambda)B)\ge m(A)^{\lambda}m(B)^{1-\lambda}$.`,
    q: r`¿Qué ventaja tiene la forma multiplicativa frente a la aditiva? Comprueba que no depende de la dimensión.`,
    sol: r`En la forma multiplicativa **$d$ ha desaparecido**: la desigualdad
$$m\big(\lambda A+(1-\lambda)B\big)\ \ge\ m(A)^{\lambda}m(B)^{1-\lambda}$$
tiene la misma forma en toda dimensión. Eso la hace estable al pasar a dimensión infinita y es la versión que se generaliza a la desigualdad de **Prékopa–Leindler** y a la teoría de medidas log-cóncavas.

El precio: es formalmente **más débil** que la aditiva (se dedujo de ella vía AM–GM, que pierde información). Curiosamente, Prékopa–Leindler permite recuperar Brunn–Minkowski a partir de ella por un argumento de inducción en la dimensión, así que en el fondo son equivalentes.` }
]

};

/* ------------------------------------------------------------ API */

/** Escalones de un ejercicio ('7') o problema ('p3'). Siempre un array. */
function minisDe(clave) {
  return MINIS[String(clave)] || [];
}

/** Total de escalones en todo el capítulo. */
const TOTAL_MINIS = Object.values(MINIS).reduce((a, l) => a + l.length, 0);

;
/* ============================================================
   nota.js — simulador de nota (escala chilena 1,0 – 7,0)

   Convierte el avance en el capítulo en una nota, con el reparto
   clásico: un porcentaje de logro y una exigencia (ver EXIGENCIA)
   para el 4,0. Todo son funciones puras, para que la vista pueda
   jugar con valores hipotéticos sin tocar el estado guardado.
   ============================================================ */




/** Cuánto pesa cada frente en la nota final. Suman 1. */
const PESOS = {
  ejercicios: 0.45,
  escalones:  0.35,
  lectura:    0.20
};

/** Porcentaje de logro necesario para el 4,0. */
const EXIGENCIA = 0.50;

/* ------------------------------------------------------------ la curva

   Antes cada frente aportaba su fracción cruda: el ejercicio nº 46 valía
   exactamente lo mismo que el nº 1. Eso no se parece a aprender. Los
   primeros ejercicios de un capítulo te enseñan el grueso de los trucos;
   los últimos son variaciones de lo que ya sabes hacer.

   Así que la fracción pasa antes por una curva cóncava,

         curva(x) = log(1 + k·x) / log(1 + k),      k = CURVA

   que vale 0 en 0 y 1 en 1, sube muy deprisa al principio y se aplana al
   final. Con k = 4, subir de 1,0 a 2,0 cuesta un 8 % del capítulo, y subir
   de 6,0 a 7,0 cuesta un 29 %: cuanto más sabes, menos avanzas.

   Efecto secundario buscado: como la curva es cóncava, repartir el esfuerzo
   entre los tres frentes rinde más que vaciar uno solo.                    */
const CURVA = 4;

/** Fracción cruda (0..1) → avance efectivo (0..1). Cóncava y creciente. */
function curva(x) {
  const t = Math.min(1, Math.max(0, x));
  return Math.log(1 + CURVA * t) / Math.log(1 + CURVA);
}

/** La inversa: qué fracción cruda hace falta para un avance efectivo dado. */
function curvaInv(y) {
  const t = Math.min(1, Math.max(0, y));
  return (Math.pow(1 + CURVA, t) - 1) / CURVA;
}
const NOTA_MIN = 1.0;
const NOTA_APRUEBA = 4.0;
const NOTA_MAX = 7.0;
const ETIQUETAS = {
  ejercicios: { nombre: 'Ejercicios y problemas', ico: '✍️' },
  escalones:  { nombre: 'Escalones resueltos',    ico: '🪜' },
  lectura:    { nombre: 'Secciones leídas',       ico: '📖' }
};

/** Los totales del capítulo, que no dependen del progreso. */
function totales() {
  return {
    ejercicios: EJERCICIOS.length + PROBLEMAS.length,
    escalones:  TOTAL_MINIS,
    lectura:    SECCIONES.length
  };
}

/* Los escalones se cuentan contra los ids que existen HOY en el contenido: una
   partida vieja puede arrastrar marcas de escalones que ya se reescribieron, y
   sin esto el simulador enseñaría un "196/194". */
const IDS_MINIS = new Set(Object.values(MINIS).flat().map(m => m.id));

/** Lo que llevas hecho de verdad, ahora mismo. */
function hechos() {
  return {
    ejercicios: Object.values(S.ejercicios).filter(v => v === 'resuelto').length,
    escalones:  Object.keys(S.minis).filter(id => S.minis[id] && IDS_MINIS.has(id)).length,
    lectura:    SECCIONES.filter(s => S.leidas[s.id]).length
  };
}

/**
 * Porcentaje de logro (0..1) a partir de un recuento cualquiera.
 * Cada frente pasa por la curva ANTES de ponderarse: así los rendimientos
 * decrecientes se aplican dentro de cada frente, no al total.
 */
function logro(cuenta, tot = totales()) {
  let p = 0;
  for (const k of Object.keys(PESOS)) {
    const frac = tot[k] ? Math.min(1, Math.max(0, cuenta[k] / tot[k])) : 0;
    p += PESOS[k] * curva(frac);
  }
  return Math.min(1, Math.max(0, p));
}

/**
 * Escala chilena con exigencia: lineal a trozos, 1,0 en el 0 %,
 * 4,0 justo en la exigencia y 7,0 en el 100 %. Sin redondear.
 */
function notaExacta(p) {
  const n = p < EXIGENCIA
    ? NOTA_MIN + (NOTA_APRUEBA - NOTA_MIN) * (p / EXIGENCIA)
    : NOTA_APRUEBA + (NOTA_MAX - NOTA_APRUEBA) * ((p - EXIGENCIA) / (1 - EXIGENCIA));
  return Math.min(NOTA_MAX, Math.max(NOTA_MIN, n));
}

/** La nota que se enseña, con un decimal. */
function nota(p) {
  return Math.round(notaExacta(p) * 10) / 10;
}

/** El logro que hace falta para una nota dada. Inversa de notaExacta. */
function logroParaNota(n) {
  const c = Math.min(NOTA_MAX, Math.max(NOTA_MIN, n));
  return c < NOTA_APRUEBA
    ? EXIGENCIA * (c - NOTA_MIN) / (NOTA_APRUEBA - NOTA_MIN)
    : EXIGENCIA + (1 - EXIGENCIA) * (c - NOTA_APRUEBA) / (NOTA_MAX - NOTA_APRUEBA);
}

/**
 * Qué fracción del capítulo (llevando lo mismo en los tres frentes) hace
 * falta para una nota dada. Es lo que dibuja el eje horizontal del gráfico.
 */
function fraccionParaNota(n) {
  return curvaInv(logroParaNota(n));
}

/**
 * La fracción uniforme equivalente a un logro dado: el punto del eje
 * horizontal donde te deja tu avance real. Por construcción,
 * notaExacta(logro) === notaExacta(curva(fraccionEquivalente(logro))).
 */
function fraccionEquivalente(p) {
  return curvaInv(p);
}

/**
 * Cuánto sube la nota la SIGUIENTE unidad de cada frente. Es la prueba
 * numérica de la curva: el número encoge según avanzas.
 */
function marginal(cuenta = hechos(), tot = totales()) {
  const base = notaExacta(logro(cuenta, tot));
  const salida = {};
  for (const k of Object.keys(PESOS)) {
    if (cuenta[k] >= tot[k]) { salida[k] = 0; continue; }
    const mas = Object.assign({}, cuenta);
    mas[k] = cuenta[k] + 1;
    salida[k] = notaExacta(logro(mas, tot)) - base;
  }
  return salida;
}

/** "5,4" — con coma, como se escriben las notas aquí. */
function fmt(n) {
  return n.toFixed(1).replace('.', ',');
}

/** Nota actual, sin simular nada. */
function notaActual() {
  return nota(logro(hechos()));
}

/**
 * Cuántas unidades más de `clave` hacen falta para llegar a `objetivo`.
 * Devuelve null si es inalcanzable solo con ese frente.
 */
function cuantoFalta(clave, objetivo, cuenta = hechos(), tot = totales()) {
  const base = Object.assign({}, cuenta);
  for (let extra = 0; base[clave] + extra <= tot[clave]; extra++) {
    const prueba = Object.assign({}, base);
    prueba[clave] = base[clave] + extra;
    if (nota(logro(prueba, tot)) >= objetivo - 1e-9) return extra;
  }
  return null;
}

/** Color según el tramo de la nota, para pintarla. */
function colorNota(n) {
  if (n < 4) return 'var(--red)';
  if (n < 5) return '#ff9a3c';
  if (n < 6) return 'var(--gold)';
  return 'var(--mint)';
}

;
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
