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
async function tipografiar(nodos) {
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
function esc(s) {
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
function md(texto) {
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
function mdInline(texto) {
  return md(texto)
    .replace(/^<p>/, '')
    .replace(/<\/p>$/, '')
    .replace(/<\/p>\s*<p>/g, ' ');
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
   content/examen.js — la prueba que viene

   Un solo sitio donde cambiar la fecha, y funciones puras para
   calcular lo que falta. Cuando la prueba pase, o se actualiza la
   fecha a la siguiente o se pone `EXAMEN = null` y la cuenta atrás
   desaparece de toda la app sin tocar ninguna vista.
   ============================================================ */

/**
 * `cuando` lleva el desfase horario ESCRITO A MANO, y es lo único
 * delicado de este archivo.
 *
 * Si se pusiera '2026-09-03T17:30' a secas, cada navegador lo leería en
 * SU zona horaria: a un compañero conectado desde Europa le faltarían
 * seis horas de menos, y a quien tenga el reloj del portátil mal puesto,
 * cualquier cosa. Con el desfase explícito la fecha es un instante
 * absoluto y la cuenta atrás sale igual en todas partes.
 *
 * Chile está en UTC−4 el 3 de septiembre de 2026: el horario de verano
 * de ese año entra el día 6. Si se cambia la fecha a otra, hay que
 * comprobar el desfase — entre septiembre y abril Chile va en UTC−3.
 */
const EXAMEN = {
  nombre: 'Interrogación 1',
  cuando: '2026-09-03T17:30:00-04:00',
  etiqueta: 'jueves 3 de septiembre, 17:30',
  zona: 'hora de Chile'
};

/** Cuánto dura la prueba, para saber cuándo dejar de anunciarla. */
const DURACION_MS = 3 * 60 * 60 * 1000;

/**
 * Lo que falta para una fecha ISO.
 * Devuelve `{ ms, dias, horas, minutos, segundos, fase }`, donde `fase` es
 * 'antes' | 'durante' | 'despues'. Es pura: se le puede pasar un `ahora`
 * cualquiera, que es lo que la hace comprobable sin esperar a septiembre.
 */
function faltaPara(iso, ahora = Date.now()) {
  const objetivo = new Date(iso).getTime();
  if (!Number.isFinite(objetivo)) return null;

  const ms = objetivo - ahora;
  const fase = ms > 0 ? 'antes'
             : ms > -DURACION_MS ? 'durante'
             : 'despues';

  const t = Math.max(0, ms);
  return {
    ms,
    fase,
    dias:     Math.floor(t / 86400000),
    horas:    Math.floor(t / 3600000) % 24,
    minutos:  Math.floor(t / 60000) % 60,
    segundos: Math.floor(t / 1000) % 60
  };
}

/** El examen que hay que anunciar ahora mismo, o null si no hay ninguno. */
function examenVigente(ahora = Date.now()) {
  if (!EXAMEN) return null;
  const f = faltaPara(EXAMEN.cuando, ahora);
  if (!f || f.fase === 'despues') return null;
  return { ...EXAMEN, falta: f };
}

;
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
