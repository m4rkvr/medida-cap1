/* §1 — Preliminares (Stein & Shakarchi, Real Analysis, Cap. 1) */
const r = String.raw;

export default {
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

    { t: 'viz', name: 'rejilla', titulo: 'Los dos lemas, en un solo dibujo',
      pie: 'Las dos demostraciones son el mismo movimiento —prolongar los lados hasta formar una rejilla— y solo se separan al final: si los conjuntos de índices $J_k$ son disjuntos, cada pieza se cuenta una vez y sale la igualdad; si se solapan, alguna se cuenta de más y sale el $\\le$.' },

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
