/* ============================================================
   content/i1.js — el temario de la Interrogación 1

   Todo lo que dice `I1_topics.pdf` (Nikola Kamburov, MAT2534/253I),
   convertido en datos. Cinco cosas:

     TEMARIO  los tres bloques (I), (II), (III) y qué teoremas caen
              dentro de cada uno
     RUTA     los 14 ejercicios de práctica del PDF, en orden, con la
              capa que no está en el libro: cómo se te ocurre, qué
              mira el corrector, qué errores descuentan y qué
              variantes podrían preguntar
     VF       el banco de Cierto o Falso, con el formato exacto del
              profesor: si es cierto se demuestra, si es falso se da
              un contraejemplo
     CHULETA  lo que hay que saber de memoria al entrar
     ERRORES  los fallos que cuestan puntos, sacados de cómo corrige
              el profesor en las pruebas pasadas

   Regla de oro de este archivo: NINGÚN enunciado de ejercicio se
   copia aquí. `RUTA` apunta a `content/ejercicios.js` por número y
   la vista los va a buscar. Si un enunciado hay que cambiarlo, se
   cambia en un solo sitio.
   ============================================================ */

const r = String.raw;

/* ============================================================
   El temario
   ============================================================ */

export const TEMARIO = [
  {
    n: 'I',
    titulo: 'Cantor, recubrimientos y medida exterior',
    libro: 'Stein–Shakarchi, Cap. 1.1–1.2',
    secciones: ['s1', 's2'],
    color: '#4cc9f0',
    ico: '📏',
    resumen: r`Las piezas con las que se construye todo: rectángulos, cubos, la descomposición de un abierto, y $m_*$ definida para **todos** los conjuntos.`,
    puntos: [
      r`El conjunto de Cantor: cerrado, perfecto, totalmente disconexo, no numerable y de medida cero — y los Cantor **gordos**, de medida positiva.`,
      r`Recubrimientos de conjuntos con rectángulos y cubos: los Lemas 1.1 y 1.2, y la descomposición diádica.`,
      r`La medida exterior de Lebesgue y sus cinco propiedades: monotonía, subaditividad numerable, regularidad exterior, aditividad a distancia positiva y aditividad para cubos casi disjuntos.`
    ],
    refs: ['def-rectangulo', 'def-casi-disjunta', 'lema-1.1', 'lema-1.2', 'thm-1.3',
           'thm-1.4', 'def-medida-exterior', 'obs-1', 'obs-2', 'obs-3', 'obs-4', 'obs-5'],
    items: [1, 2]
  },
  {
    n: 'II',
    titulo: 'Conjuntos medibles y la medida de Lebesgue',
    libro: 'Stein–Shakarchi, Cap. 1.3',
    secciones: ['s3'],
    color: '#f2c14e',
    ico: '🧩',
    resumen: r`Restringirse a los conjuntos donde $m_*$ **sí** es aditiva numerable. Es la parte más larga del temario y de la que salen más problemas de prueba.`,
    puntos: [
      r`La definición de medible por aproximación exterior con abiertos, y las σ-álgebras de Lebesgue y de Borel.`,
      r`Aditividad numerable, continuidad de la medida y las dos caracterizaciones: casi una unión finita de cubos ([[thm-3.4]]) y $G_\delta$ / $F_\sigma$ módulo un nulo ([[cor-3.5]]).`,
      r`El conjunto no medible de Vitali, y por qué su existencia obliga a que exista la palabra "medible".`
    ],
    refs: ['def-medible', 'prop-3-1', 'prop-3-2', 'prop-3-3', 'prop-3-4', 'prop-3-5',
           'lema-3.1', 'thm-3.2', 'cor-3.3', 'thm-3.4', 'cor-3.5', 'def-vitali', 'thm-3.6'],
    items: [3, 4, 5, 6, 7, 8, 9, 10, 11]
  },
  {
    n: 'III',
    titulo: 'Funciones medibles',
    libro: 'Stein–Shakarchi, Cap. 1.4',
    secciones: ['s4'],
    color: '#8b6cff',
    ico: '📈',
    resumen: r`La clase de funciones que aguanta límites puntuales, y los tres principios de Littlewood, que dicen que "casi" todo lo bueno es cierto.`,
    puntos: [
      r`La definición por conjuntos de nivel y las propiedades de cierre: suma, producto, sup, inf, límite puntual, igualdad en casi todo punto.`,
      r`Aproximación por funciones simples y escalonadas ([[thm-4.1]], [[thm-4.2]], [[thm-4.3]]).`,
      r`Los principios de Littlewood: casi una unión finita de cubos, Egorov ([[thm-4.4]]) y Lusin ([[thm-4.5]]).`
    ],
    refs: ['def-funcion-medible', 'thm-4.1', 'thm-4.2', 'thm-4.3', 'thm-4.4', 'thm-4.5'],
    items: [12, 13, 14]
  }
];

/** Lo que NO entra, dicho en voz alta para no perder tiempo. */
export const FUERA = {
  secciones: ['s5'],
  texto: r`**§5 (Brunn–Minkowski) no entra en la I1.** El temario llega hasta Stein–Shakarchi 1.4. Los Ejercicios 38 y 39 y los Problemas 5, 6 y 7 del capítulo son de §5 y se pueden saltar.

Un aviso que sí importa: los **Ejercicios 19 y 20** (suma de conjuntos) están etiquetados §5 en esta app porque hablan de $A+B$, pero **sí entran** — son el Ejercicio 10 del temario — y se resuelven **solo con herramientas de §1.3**: abiertos, $\sigma$-compacidad y el conjunto de Cantor. No hace falta Brunn–Minkowski para ninguno de los dos.`
};

/* ============================================================
   Los 14 ejercicios de práctica del PDF

   `ejs` son números de `content/ejercicios.js`. Nueve de los catorce
   ya estaban resueltos ahí (los de Stein–Shakarchi); los seis que
   vienen de Tao y del profesor se escribieron como 40–45 y llevan el
   campo `fuente`.
   ============================================================ */

export const RUTA = [
  {
    i: 1, bloque: 'I', ejs: [4],
    fuente: 'Stein–Shakarchi, pp. 38, ej. 4',
    etiqueta: 'El conjunto tipo Cantor de medida positiva',
    porQueEntra: r`Es la **fábrica de contraejemplos** del capítulo. Casi todas las preguntas de Cierto o Falso que empiezan por "todo cerrado de medida positiva…" o "si un conjunto no contiene intervalos entonces…" se responden con $\hat{\mathcal{C}}$.`,
    comoSeTeOcurre: r`La construcción de Cantor, pero con las longitudes borradas **eligiéndolas tú**. Si en la etapa $k$ borras $2^{k-1}$ intervalos de longitud $\ell_k$, lo borrado suma $\sum_k 2^{k-1}\ell_k$; basta elegir los $\ell_k$ para que esa serie valga menos que $1$ y sobra medida. Con $\ell_k=\varepsilon 4^{-k}$ sale $\varepsilon/2$.`,
    queMiraElCorrector: [
      r`Que el complemento sea una unión **disjunta y numerable** de abiertos, y que por eso se pueda usar **aditividad numerable** ([[thm-3.2]]) y no solo subaditividad. Con $\le$ el ejercicio no sale.`,
      r`Que se pueda **restar**: $m(\hat{\mathcal{C}})=1-m([0,1]\smallsetminus\hat{\mathcal{C}})$ solo vale porque todo vive en $[0,1]$, de medida finita.`,
      r`Para "perfecto", los **dos** ingredientes por separado: cerrado (intersección de cerrados) y sin puntos aislados (los extremos de los intervalos borrados nunca se borran y se acercan a cualquier $x$).`
    ],
    errores: [
      r`Usar subaditividad ($\le$) donde hace falta aditividad ($=$): da una cota inútil en la dirección equivocada.`,
      r`No comprobar que la construcción es **posible**, es decir, que en cada etapa el intervalo central de longitud $\ell_k$ **cabe** en lo que queda.`,
      r`Decir "tiene medida positiva, luego es no numerable" sin añadir la razón: *todo conjunto numerable es nulo*. Es correcto, pero hay que escribir esa frase.`
    ],
    variantes: [
      r`Construye un cerrado $\subset[0,1]$ de medida **exactamente** $1/2$ y con interior vacío.`,
      r`¿Puede un cerrado de medida positiva tener interior vacío? (Sí: este.) ¿Y un abierto denso tener medida arbitrariamente pequeña? (Sí: el truco del $\varepsilon2^{-j}$ sobre $\mathbb{Q}$.)`,
      r`Prueba que $\hat{\mathcal{C}}$ no es unión numerable de intervalos cerrados no degenerados.`
    ]
  },
  {
    i: 2, bloque: 'I', ejs: [14],
    fuente: 'Stein–Shakarchi, pp. 41, ej. 14',
    etiqueta: 'El contenido exterior de Jordan en $\\mathbb{R}$',
    porQueEntra: r`Es **el** ejercicio que explica por qué la definición de $m_*$ usa recubrimientos numerables y no finitos. Y ya salió en prueba: la I1 de 2021 dedicó su Problema 2 al contenido **interior** de Jordan.`,
    comoSeTeOcurre: r`(a) Un recubrimiento **finito** por intervalos cerrados es un conjunto cerrado, luego contiene la clausura de lo que cubre; por tanto todo recubrimiento finito de $E$ lo es también de $\overline{E}$ y los dos ínfimos coinciden. (b) $E=\mathbb{Q}\cap[0,1]$: su clausura es $[0,1]$, así que $J_*(E)=1$, mientras que $m_*(E)=0$ por el truco del $\varepsilon2^{-j}$.`,
    queMiraElCorrector: [
      r`Que se justifique que los $I_j$ se pueden tomar **cerrados** sin cambiar el ínfimo (agranda cada uno en $\varepsilon/N$). Sin ese paso, $\bigcup I_j$ no es cerrado y el argumento de (a) no funciona.`,
      r`Las **dos** desigualdades de (a). La fácil, $J_*(E)\le J_*(\overline{E})$, es monotonía; la otra es la que tiene contenido.`,
      r`En (b), el cálculo explícito de $m_*(\mathbb{Q}\cap[0,1])=0$, no un "es numerable, luego nulo" a secas.`
    ],
    errores: [
      r`Probar solo una de las dos desigualdades de (a).`,
      r`Olvidar cerrar los intervalos y afirmar que una unión finita de intervalos **abiertos** es cerrada.`,
      r`Confundir $J_*$ con $m_*$ y "demostrar" que son iguales usando propiedades de $m_*$ que $J_*$ no tiene.`
    ],
    variantes: [
      r`El contenido **interior** de Jordan $J^*$ y los conjuntos Jordan-medibles ($J_*=J^*$, equivalente a $m(\partial E)=0$). Es literalmente el Problema 2 de la I1 de 2021.`,
      r`Calcula $J_*$ y $m_*$ de un Cantor gordo $\hat{\mathcal{C}}$: ¿coinciden? (Sí, porque es cerrado.)`,
      r`¿Es $J_*$ finitamente aditiva? ¿Y numerablemente?`
    ]
  },
  {
    i: 3, bloque: 'II', ejs: [5],
    fuente: 'Stein–Shakarchi, pp. 39, ej. 5',
    etiqueta: 'La medida de los entornos $\\mathcal{O}_n$',
    porQueEntra: r`Es **la** pregunta sobre las hipótesis del [[cor-3.3|Corolario 3.3(ii)]]. El apartado (b) pide dos contraejemplos que aíslan una hipótesis cada uno: es exactamente el formato de la primera pregunta de la prueba.`,
    comoSeTeOcurre: r`Los $\mathcal{O}_n$ **decrecen** y $\bigcap_n\mathcal{O}_n=\overline{E}$, no $E$. Con $E$ compacto se arreglan las dos cosas a la vez: cerrado da $\overline{E}=E$, y acotado da $m(\mathcal{O}_1)<\infty$. Los contraejemplos salen de romper una hipótesis cada vez.`,
    queMiraElCorrector: [
      r`Que se identifique $\bigcap_n\mathcal{O}_n=\overline{E}$ **y no $E$**. Es el corazón del ejercicio.`,
      r`Que se compruebe $m(\mathcal{O}_1)<\infty$ antes de aplicar 3.3(ii), citando la acotación de $E$.`,
      r`Que cada contraejemplo de (b) diga **qué hipótesis rompe**: $\mathbb{Z}$ rompe la medida finita, el abierto denso rompe que $E$ sea cerrado.`
    ],
    errores: [
      r`Aplicar el Corolario 3.3(ii) sin verificar la medida finita. Es el error más caro de todo el capítulo.`,
      r`Creer que $\bigcap_n\mathcal{O}_n=E$.`,
      r`Dar un solo contraejemplo para (b), cuando se piden dos situaciones distintas.`
    ],
    variantes: [
      r`¿Y si $E$ es cerrado y **acotado** pero se pide en $\mathbb{R}^d$? (Es compacto: mismo caso.)`,
      r`¿Y si $E$ es medible con $m(E)<\infty$ pero no cerrado? (Falla: el ejemplo del abierto denso tiene medida finita.)`,
      r`Versión con $\mathcal{F}_n=\lbrace x: d(x,E)\le 1/n\rbrace$ cerrados en vez de abiertos.`
    ]
  },
  {
    i: 4, bloque: 'II', ejs: [40],
    fuente: 'Tao, pp. 34, ej. 1.2.9',
    etiqueta: 'Un conjunto medible es Borel módulo un conjunto nulo',
    porQueEntra: r`Es la frase que hay que tener lista cuando aparece la palabra "boreliano": **medible $=$ boreliano $+$ nulo**. Se usa en el Ejercicio 8 del temario y explica por qué el Ejercicio 14(a) funciona con Borel y no con Lebesgue.`,
    comoSeTeOcurre: r`No hay que inventar nada: el [[cor-3.5|Corolario 3.5]] ya dice que $E$ difiere de un $G_\delta$ y de un $F_\sigma$ en un nulo. Todo el ejercicio es **despejar $E$** de esas dos frases y comprobar la dirección fácil.`,
    queMiraElCorrector: [
      r`Que la dirección fácil cite los dos hechos: $\mathcal{B}\subset\mathcal{L}$ (minimalidad de $\mathcal{B}$) y la **completitud** ([[prop-3-2]]).`,
      r`Que al despejar se use la inclusión: $F\cup(E\smallsetminus F)=E$ **porque** $F\subset E$.`,
      r`Que se mencione que el recíproco es falso — hay medibles que no son borelianos — aunque no se pida.`
    ],
    errores: [
      r`Confundir "difiere en un nulo" con "es igual salvo un punto".`,
      r`Afirmar $\mathcal{B}=\mathcal{L}$. El argumento de cardinalidad ($2^{2^{\aleph_0}}$ subconjuntos de Cantor, todos medibles) lo mata en dos líneas.`,
      r`Escribir $E=G\smallsetminus Z$ sin comprobar $E\subset G$, y quedarse con $G\cap E$ sin simplificar.`
    ],
    variantes: [
      r`Prueba que $\mathcal{L}$ es la **compleción** de $\mathcal{B}$: la σ-álgebra generada por $\mathcal{B}$ y los subconjuntos de nulos.`,
      r`Dado $E$ medible con $m(E)<\infty$, encuentra un compacto $K\subset E$ con $m(E\smallsetminus K)<\varepsilon$.`,
      r`¿Es cierto que todo medible es $F_\sigma$ o $G_\delta$? (No: $\mathbb{Q}$ es $F_\sigma$ y no $G_\delta$; hay medibles de ninguno de los dos tipos.)`
    ]
  },
  {
    i: 5, bloque: 'II', ejs: [41],
    fuente: 'Tao, pp. 34, ej. 1.2.2',
    etiqueta: 'Medibilidad de productos',
    porQueEntra: r`Es el ejercicio largo del bloque (II) y el que más se parece a un problema de prueba de 20 puntos: hay que subir una escalera de casos. Además la I1 de 2021 dedicó su Problema 4 a productos $E\times I$.`,
    comoSeTeOcurre: r`Rectángulos $\to$ abiertos $\to$ nulos $\to$ el caso general. La pieza que hay que probar aparte es *"nulo por cualquier cosa es nulo"*; con ella, escribir $E$ y $F$ como $G_\delta$ menos un nulo cierra el ejercicio en tres líneas.`,
    queMiraElCorrector: [
      r`El lema del nulo demostrado **a mano con recubrimientos**, y con el caso no acotado tratado aparte por exhaustión.`,
      r`La identidad $E\times F=(G_1\times G_2)\smallsetminus[(Z_1\times\mathbb{R}^{d_2})\cup(\mathbb{R}^{d_1}\times Z_2)]$ **comprobada** mirando coordenadas, no dicha de pasada.`,
      r`En (b), los casos infinitos y por qué el convenio $0\cdot\infty=0$ es el que hace verdadero el enunciado.`
    ],
    errores: [
      r`Escribir "$m(Z\times A)=m(Z)m_*(A)=0$" para probar el lema del nulo: **usa la fórmula que todavía no está probada**, y además $m_*(A)$ puede ser $\infty$.`,
      r`Olvidar el caso $A$ no acotado en el lema del nulo, con lo que la parte $m(F)=\infty$ de (b) queda sin cubrir.`,
      r`Creer que el recíproco es cierto. $\mathcal{N}\times\lbrace0\rbrace$ es medible (nulo) con $\mathcal{N}$ el conjunto de Vitali.`
    ],
    variantes: [
      r`Si $E\times F$ es medible y $m(F)>0$, ¿es $E$ medible? (Sí, y es un buen ejercicio.)`,
      r`La región bajo una función medible, $\lbrace(x,y): 0\le y\le f(x)\rbrace$, ¿es medible? Es el Problema 4 de la I1 de 2021.`,
      r`¿Es $m_*(E\times F)=m_*(E)m_*(F)$ para conjuntos **cualesquiera**? (No en general.)`
    ]
  },
  {
    i: 6, bloque: 'II', ejs: [42],
    fuente: 'Nikola (enunciado propio)',
    etiqueta: 'Un punto que parte $E$ en dos mitades de igual medida',
    porQueEntra: r`Porque es corto, es bonito y es el patrón *"función de distribución $+$ Bolzano"*, que resuelve una familia entera de enunciados del tipo "existe $x$ tal que la medida…".`,
    comoSeTeOcurre: r`Ponle nombre a lo que quieres controlar: $g(x)=m(E\cap(-\infty,x))$. Continuidad, límites, valor intermedio. La continuidad **no** necesita ningún teorema: $g(y)-g(x)=m(E\cap[x,y))\le y-x$.`,
    queMiraElCorrector: [
      r`La continuidad de $g$ **demostrada**, no asumida. La cota $1$-Lipschitz es la forma más limpia.`,
      r`El renglón $m(E\cap(x,\infty))=m(E)-g(x)$, con la observación de que $m(\lbrace x\rbrace)=0$.`,
      r`Que los límites en $\pm\infty$ citen las dos mitades del [[cor-3.3|Corolario 3.3]], y que la de $-\infty$ use $m(E)<\infty$.`
    ],
    errores: [
      r`Dar por hecho que $g$ es continua "porque la medida es continua". La continuidad de la medida es sobre **sucesiones de conjuntos**, no sobre un parámetro real; hay que hacer el puente.`,
      r`Olvidar el punto $x$ al partir $E$ en dos, y escribir $m(E)=g(x)+m(E\cap(x,\infty))$ sin justificar que el trozo de en medio es nulo.`,
      r`Afirmar que el $x$ es único o que pertenece a $E$. Con $E=[0,1]\cup[2,3]$ sirve todo $[1,2]$.`
    ],
    variantes: [
      r`Corta en proporción $\lambda$ en vez de a la mitad: para todo $\lambda\in[0,1]$ existe $x$ con $m(E\cap(-\infty,x))=\lambda\,m(E)$.`,
      r`La versión en $\mathbb{R}^d$ con hiperplanos: para todo $E$ medible acotado y toda dirección hay un hiperplano que lo parte por la mitad (el "teorema del sándwich de jamón" en su caso más fácil).`,
      r`¿Qué falla si $m(E)=\infty$? (El límite en $-\infty$; y de hecho el enunciado es falso para $E=\mathbb{R}$.)`
    ]
  },
  {
    i: 7, bloque: 'II', ejs: [7],
    fuente: 'Stein–Shakarchi, pp. 39, ej. 7',
    etiqueta: 'El efecto de dilataciones no homogéneas',
    porQueEntra: r`La invariancia es lo primero que se pregunta. El apartado (a) del Problema 1 de la I1 de 2021 era literalmente $m_*(2E_1)=2m_*(E_1)$ combinado con aditividad a distancia positiva.`,
    comoSeTeOcurre: r`Dos pasos que hay que separar. **Primero** la fórmula para $m_*$, que vale para conjuntos **cualesquiera** y sale de que $\alpha$ manda cubos en rectángulos multiplicando el volumen por $\alpha_1\cdots\alpha_d$. **Después** la medibilidad, usando que $\alpha$ es un homeomorfismo y transporta la aproximación por abiertos.`,
    queMiraElCorrector: [
      r`Que la fórmula de $m_*$ se pruebe con **dos desigualdades**, o con una y el mismo argumento aplicado a $\alpha^{-1}$.`,
      r`Que la medibilidad se pruebe aparte: si $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)<\varepsilon'$, entonces $\alpha\mathcal{O}\supset\alpha E$ es abierto y $m_*(\alpha\mathcal{O}\smallsetminus\alpha E)=\alpha_1\cdots\alpha_d\,m_*(\mathcal{O}\smallsetminus E)$.`,
      r`Que se diga que $\alpha(\mathcal{O}\smallsetminus E)=\alpha\mathcal{O}\smallsetminus\alpha E$, cosa que vale porque $\alpha$ es **biyectiva**.`
    ],
    errores: [
      r`Probar la fórmula y olvidar la medibilidad, que es la mitad del enunciado.`,
      r`Decir que $\alpha$ manda cubos en cubos. Solo si todos los $\alpha_i$ son iguales; en general manda cubos en **rectángulos**.`,
      r`Usar $\alpha(A\smallsetminus B)=\alpha A\smallsetminus\alpha B$ sin mencionar la inyectividad. Para una aplicación cualquiera es falso.`
    ],
    variantes: [
      r`Transformación lineal invertible $L$: $m(L(E))=|\det L|\,m(E)$ (Ejercicio 8 del capítulo).`,
      r`Combina con aditividad a distancia positiva ([[obs-4]]): es exactamente el Problema 1(a) de la I1 de 2021.`,
      r`¿Qué pasa si algún $\alpha_i=0$? (La imagen vive en un hiperplano y es nula: coherente con la fórmula.)`
    ]
  },
  {
    i: 8, bloque: 'II', ejs: [43],
    fuente: 'Nikola (enunciado propio)',
    etiqueta: 'Aplicaciones localmente Lipschitz y medibilidad',
    porQueEntra: r`Es el ejercicio que separa "continua" de "Lipschitz", y el que obliga a saberse de memoria la descomposición *medible $=$ $\sigma$-compacto $+$ nulo*.`,
    comoSeTeOcurre: r`Pregúntate qué es lo que puede salir mal: que un conjunto **nulo** se estire hasta tener medida positiva. Prohíbelo (eso es Lipschitz) y ya solo queda partir $E$ en compactos y un nulo.`,
    queMiraElCorrector: [
      r`La cota $m_*(T(Z))\le(M_K\sqrt d)^{d}\,m_*(Z)$ con la constante **explícita** y la observación de que no depende de $\varepsilon$.`,
      r`Que se diga que $T$ es continua (se deduce de localmente Lipschitz) y por eso manda compactos en compactos.`,
      r`Que al aplicar el lema del nulo a $T(Z)$ se parta $Z$ en trozos **dentro de un compacto**: la hipótesis Lipschitz es local y no se puede usar globalmente.`
    ],
    errores: [
      r`Usar la constante de Lipschitz global cuando solo se tiene la local. Hay que partir $\mathbb{R}^d$ en bolas cerradas.`,
      r`Creer que basta con que $T$ sea continua. El Ejercicio 21 da el contraejemplo con la función de Cantor–Lebesgue.`,
      r`Confundir imagen con preimagen. Para preimágenes el enunciado correcto es el Ejercicio 14(a) del temario, y va con Borel, no con Lebesgue.`
    ],
    variantes: [
      r`$T$ de clase $C^1$: es localmente Lipschitz con $M_K=\sup_K\|DT\|$, luego preserva medibilidad.`,
      r`¿Preserva $T$ los conjuntos **nulos** aunque no sea inyectiva? (Sí: el argumento no usa inyectividad.)`,
      r`¿Qué se puede decir de $m(T(E))$ frente a $m(E)$? Para $T$ globalmente Lipschitz, $m_*(T(E))\le(M\sqrt d)^d m_*(E)$.`
    ]
  },
  {
    i: 9, bloque: 'II', ejs: [37],
    fuente: 'Stein–Shakarchi, pp. 45, ej. 37',
    etiqueta: 'El gráfico de una función continua tiene medida nula',
    porQueEntra: r`Es el ejemplo canónico de conjunto nulo en $\mathbb{R}^2$ que "no parece pequeño", y el primer sitio donde la **continuidad uniforme** hace un trabajo de verdad.`,
    comoSeTeOcurre: r`En $[-N,N]$ la función es uniformemente continua: parte en $n$ trozos, y sobre cada trozo el gráfico cabe en un rectángulo de base $2N/n$ y altura la oscilación, que tiende a $0$. El área total es $2N\cdot\text{osc}\to0$. Después, $\mathbb{R}=\bigcup_N[-N,N]$.`,
    queMiraElCorrector: [
      r`Que se use continuidad **uniforme** y se diga de dónde sale (compacidad de $[-N,N]$).`,
      r`El paso de $[-N,N]$ a $\mathbb{R}$ por unión numerable de nulos ([[obs-2]]).`,
      r`Que la cota de área sea explícita: $\sum_j (2N/n)\cdot\omega_j\le 2N\max_j\omega_j$.`
    ],
    errores: [
      r`Decir "es una curva, luego tiene área cero" sin ninguna cuenta. Hay curvas continuas que llenan el cuadrado (Peano): que sea un **gráfico** es esencial.`,
      r`Trabajar directamente en $\mathbb{R}$ y usar continuidad uniforme allí, que no se tiene.`,
      r`Olvidar que hay que cubrir con rectángulos de $\mathbb{R}^2$, no de $\mathbb{R}$.`
    ],
    variantes: [
      r`Gráfico de una función **medible**: también es nulo, pero la demostración natural es con Fubini (Cap. 2).`,
      r`Para funciones cualesquiera puede fallar: hay $f:\mathbb{R}\to\mathbb{R}$ cuyo gráfico tiene medida exterior total en $\mathbb{R}^2$ (ejemplo de Sierpiński, bajo la hipótesis del continuo).`,
      r`¿Es nulo el gráfico de una curva de Peano $\gamma:[0,1]\to\mathbb{R}^2$ vista en $\mathbb{R}^3$? (Sí: sigue siendo un gráfico.)`
    ]
  },
  {
    i: 10, bloque: 'II', ejs: [19, 20],
    fuente: 'Stein–Shakarchi, pp. 44, ej. 19 y 20',
    etiqueta: 'Suma de conjuntos',
    porQueEntra: r`Son **dos** ejercicios y entran los dos. El 19 es topología y $\sigma$-compacidad; el 20 es el contraejemplo estrella: dos nulos cuya suma es gorda.`,
    comoSeTeOcurre: r`Para (19a), $A+B=\bigcup_{a\in A}(a+B)$: unión de abiertos. Para (19b), un cerrado es unión numerable de compactos y la suma de dos **compactos** es compacta (imagen continua de $A\times B$). Para (20a), en base $3$: todo $x\in[0,1]$ se escribe con dígitos $0,1,2$ y $1=0+1$, $2=2+0$… la clave es $\mathcal{C}+\mathcal{C}/2\supset[0,1]$.`,
    queMiraElCorrector: [
      r`En (19b), que se diga que la suma de compactos es compacta **y por qué** (imagen del compacto $A\times B$ por la aplicación continua $(x,y)\mapsto x+y$).`,
      r`En (19c), un contraejemplo concreto de dos cerrados cuya suma no es cerrada. El clásico: $A=\mathbb{N}$ y $B=\lbrace-n+1/n : n\ge2\rbrace$.`,
      r`En (20), la verificación explícita de la inclusión, no un "se ve que".`
    ],
    errores: [
      r`Creer que la suma de dos cerrados es cerrada. Es el error que el propio apartado (c) existe para cazar.`,
      r`En (19a), escribir $A+B$ como unión sobre $B$ cuando el abierto es $A$: la unión hay que indexarla por el conjunto **que no** es abierto.`,
      r`Concluir de (20) que "la suma de nulos es nula": es exactamente lo contrario de lo que dice.`
    ],
    variantes: [
      r`Steinhaus (Ejercicio 29): si $m(E)>0$, entonces $E-E$ contiene un intervalo alrededor de $0$.`,
      r`Ejercicio 30: si $m(E),m(F)>0$ entonces $E+F$ contiene un intervalo.`,
      r`¿Puede $A+B$ ser no medible con $A,B$ medibles? (Sí, y por eso el enunciado de (19b) pide cerrados.)`
    ]
  },
  {
    i: 11, bloque: 'II', ejs: [33],
    fuente: 'Stein–Shakarchi, pp. 44, ej. 33',
    etiqueta: 'La falla de aditividad',
    porQueEntra: r`Es la razón de ser de la palabra "medible". Si $m_*$ fuera aditiva en disjuntos, no haría falta ninguna teoría; este ejercicio demuestra que no lo es, con números concretos.`,
    comoSeTeOcurre: r`Hay que calcular $m_*(\mathcal{N}^{c})=1$ con $\mathcal{N}^{c}=I\smallsetminus\mathcal{N}$. El truco: si $G\supset\mathcal{N}^{c}$ es medible con $m(G)=m_*(\mathcal{N}^{c})$, entonces $I\smallsetminus G$ es un **subconjunto medible de $\mathcal{N}$**, y todo subconjunto medible de $\mathcal{N}$ es nulo (por el argumento de los trasladados racionales).`,
    queMiraElCorrector: [
      r`El lema *"todo subconjunto medible de $\mathcal{N}$ es nulo"*, con su demostración: los trasladados por racionales de $[-1,1]$ son disjuntos y caben en $[-1,2]$.`,
      r`Que se distinga entre $m_*(E_1)+m_*(E_2)\ge m_*(E_1\cup E_2)$ (subaditividad, siempre cierta) y la **igualdad**, que es lo que falla.`,
      r`El cálculo final: $1+1=2\ne1=m_*(I)$.`
    ],
    errores: [
      r`Creer que basta con la subaditividad para concluir. La subaditividad da $\ge$; el ejercicio necesita el **valor exacto** $m_*(\mathcal{N}^c)=1$.`,
      r`Suponer que $\mathcal{N}^{c}$ es medible, o que $m_*(\mathcal{N})+m_*(\mathcal{N}^c)=m_*(I)$ "por complementariedad".`,
      r`Confundir $\mathcal{N}^c$ (complemento **dentro de $I$**) con el complemento en $\mathbb{R}$.`
    ],
    variantes: [
      r`Prueba que $m_*(\mathcal{N})>0$ (si fuera nulo sería medible, contradicción con [[thm-3.6]]).`,
      r`Ejercicio 32: todo conjunto de medida positiva contiene un subconjunto no medible.`,
      r`Cierto o falso: "un medible es nulo si y solo si es contable". Salió en la I1 de 2021 y es falso por Cantor.`
    ]
  },
  {
    i: 12, bloque: 'III', ejs: [18],
    fuente: 'Stein–Shakarchi, pp. 42, ej. 18',
    etiqueta: 'Funciones medibles son límites c.t.p. de continuas',
    porQueEntra: r`Es el tercer principio de Littlewood en acción y la aplicación estándar de **Lusin $+$ Borel–Cantelli**. Si en la prueba aparece "límite en casi todo punto", el camino es este.`,
    comoSeTeOcurre: r`Lusin da, para cada $n$, una continua $g_n$ que coincide con $f$ fuera de un conjunto $E_n$ con $m(E_n)<2^{-n}$. Como $\sum_n m(E_n)<\infty$, Borel–Cantelli dice que casi todo punto está en **a lo sumo finitos** $E_n$, y ahí $g_n(x)=f(x)$ a partir de un índice.`,
    queMiraElCorrector: [
      r`La invocación correcta de [[thm-4.5|Lusin]] con $\varepsilon=2^{-n}$, y el detalle de que $g_n$ es continua en **todo** $\mathbb{R}^d$ (no solo en el cerrado).`,
      r`El uso de Borel–Cantelli (Ejercicio 16) y la frase "casi todo punto pertenece a lo sumo a finitos $E_n$".`,
      r`Que la conclusión sea convergencia **en casi todo punto** y no en todo punto.`
    ],
    errores: [
      r`Intentarlo con [[thm-4.4|Egorov]]. Egorov da convergencia uniforme fuera de un conjunto pequeño, pero **no fabrica funciones continuas**: es la herramienta equivocada.`,
      r`Afirmar convergencia en todo punto. El Ejercicio 22 prueba que ninguna continua iguala a $\chi_{[0,1]}$ en c.t.p., y de ahí sale que "en todo punto" es imposible.`,
      r`Usar Lusin con un $\varepsilon$ fijo en vez de una sucesión sumable: sin $\sum 2^{-n}<\infty$ no hay Borel–Cantelli.`
    ],
    variantes: [
      r`El recíproco: un límite c.t.p. de continuas es medible (Propiedad 5 más Propiedad 6 de §4). Sale en dos líneas.`,
      r`¿Se puede pedir además que las $g_n$ sean acotadas si $f$ lo es? (Sí, truncando.)`,
      r`Enuncia Egorov y Lusin y di exactamente qué hipótesis pide cada uno ($m(E)<\infty$ en Egorov).`
    ]
  },
  {
    i: 13, bloque: 'III', ejs: [44],
    fuente: 'Nikola (enunciado propio)',
    etiqueta: 'Las funciones crecientes son medibles',
    porQueEntra: r`Es el calentamiento del bloque (III) y el ejemplo más limpio de que la medibilidad es una condición **muy** débil. Además da Borel-medibilidad gratis, que es lo que arregla el problema de las composiciones.`,
    comoSeTeOcurre: r`Mira $\lbrace f>a\rbrace$ y date cuenta de que si un punto está, todos los de su derecha también. Un conjunto con esa propiedad solo puede ser $\emptyset$, $\mathbb{R}$, $[c,\infty)$ o $(c,\infty)$.`,
    queMiraElCorrector: [
      r`La clasificación de los cuatro casos, con el papel de $c=\inf S_a$ y la distinción entre $c\in S_a$ y $c\notin S_a$.`,
      r`Que se concluya que es un **intervalo**, luego boreliano, luego medible.`,
      r`El bonus: se ha probado Borel-medibilidad, que es estrictamente mejor.`
    ],
    errores: [
      r`Trabajar con $\lbrace f<a\rbrace$ y liarse con el sentido de la desigualdad. Con $>$ y funciones crecientes el conjunto es hacia la derecha, que es lo natural.`,
      r`Suponer que $f$ es continua o inyectiva. Una creciente puede saltar en todos los racionales.`,
      r`Olvidar el caso $c\in S_a$ frente a $c\notin S_a$ y afirmar sin más que $S_a=(c,\infty)$.`
    ],
    variantes: [
      r`Prueba que el conjunto de discontinuidades de una función monótona es numerable, luego nulo.`,
      r`¿Es medible una función de **variación acotada**? (Sí: es diferencia de dos crecientes.)`,
      r`¿Y una función monótona en cada trozo de una partición numerable? (Sí, por unión numerable.)`
    ]
  },
  {
    i: 14, bloque: 'III', ejs: [45],
    fuente: 'Nikola (enunciado propio)',
    etiqueta: 'Preimágenes de borelianos y funciones continuas por la derecha',
    porQueEntra: r`El apartado (a) enseña el **principio de la buena clase**, que es la técnica estándar para probar cualquier cosa "para todo boreliano". El (b) es la aproximación diádica, que también resuelve el Ejercicio 13 del temario.`,
    comoSeTeOcurre: r`(a) No persigas un boreliano cualquiera: mira la familia de los conjuntos que **sí** funcionan, comprueba que es una σ-álgebra y que contiene a los abiertos, y usa la minimalidad de $\mathcal{B}$. (b) Aproxima $x$ **por la derecha** con $x_n=2^{-n}\lceil2^nx\rceil$ y usa que el límite puntual de medibles es medible.`,
    queMiraElCorrector: [
      r`En (a), las tres condiciones de σ-álgebra comprobadas **una a una**, con las identidades de preimagen escritas.`,
      r`En (a), la frase de cierre: "$\mathcal{B}(\mathbb{R}^m)$ es la más pequeña, luego está contenida en $\mathcal{A}$". Sin invocar minimalidad no hay demostración.`,
      r`En (b), la desigualdad $x\le x_n<x+2^{-n}$ y la observación de que por eso la aproximación llega **por la derecha**.`
    ],
    errores: [
      r`En (a), usar el mismo argumento con medibles Lebesgue. Falla en el último paso: $\mathcal{L}$ no es la σ-álgebra más pequeña que contiene a los abiertos (Ejercicio 4 del temario).`,
      r`En (b), usar $\lfloor\ \rfloor$ en vez de $\lceil\ \rceil$: la aproximación llegaría por la izquierda y la hipótesis no serviría de nada.`,
      r`En (b), no justificar que $f_n$ es medible **sin ninguna hipótesis sobre $f$**: es una escalonada y punto.`
    ],
    variantes: [
      r`(a) con $f$ solo **medible**: entonces $f^{-1}(B)$ es medible para todo boreliano $B$, pero no para todo medible $B$.`,
      r`(b) para funciones continuas por la izquierda, o regladas (con límites laterales en todo punto).`,
      r`Prueba que la función de distribución $F(x)=m(E\cap(-\infty,x])$ es creciente y continua por la derecha, y conecta con los Ejercicios 6 y 13 del temario.`
    ]
  }
];

/* ============================================================
   Cierto o Falso

   El formato es el del profesor, literal (I1 2021, Problema 1, 15
   puntos en tres apartados):

     «Determine si el enunciado es Cierto o Falso. Si es cierto,
      demuéstrelo; si es falso, dé un contraejemplo.»

   Por eso cada ficha lleva UN campo `razon` y no dos: si el
   veredicto es Cierto, `razon` es la demostración; si es Falso, es
   el contraejemplo. Y `hipotesisQueFalta` —cuando existe— dice qué
   habría que añadirle al enunciado para que fuera cierto, que es el
   comentario que más puntos da y el que casi nadie escribe.
   ============================================================ */

export const VF = [

/* ---------------------------------------------------------- bloque I */

{ id: 'vf-cantor-numerable', bloque: 'I', dif: 2, temas: ['cantor'],
  afirmacion: r`El conjunto de Cantor $\mathcal{C}$ es numerable.`,
  veredicto: 'Falso',
  razon: [
    r`La aplicación que manda una sucesión $(\epsilon_k)\in\lbrace0,2\rbrace^{\mathbb{N}}$ al número $\sum_k\epsilon_k3^{-k}$ es una **biyección** entre $\lbrace0,2\rbrace^{\mathbb{N}}$ y $\mathcal{C}$ (Ejercicio 2), luego $\#\mathcal{C}=2^{\aleph_0}$.`,
    r`Alternativa sin expansiones: $\mathcal{C}$ es cerrado y **perfecto** no vacío, y todo cerrado perfecto no vacío de $\mathbb{R}$ es no numerable.`
  ],
  hipotesisQueFalta: r`No hay hipótesis que arreglar: es el ejemplo canónico de que "medida cero" y "pocos elementos" son cosas distintas. $\mathcal{C}$ tiene tantos puntos como $\mathbb{R}$ y mide $0$.`,
  refs: [] },

{ id: 'vf-nulo-numerable', bloque: 'I', dif: 1, temas: ['medida-cero', 'cantor'],
  afirmacion: r`Si $m_*(E)=0$, entonces $E$ es numerable.`,
  veredicto: 'Falso',
  razon: [
    r`$E=\mathcal{C}$, el conjunto de Cantor: $m_*(\mathcal{C})\le(2/3)^k\to0$, luego $m_*(\mathcal{C})=0$, y sin embargo $\mathcal{C}$ no es numerable.`
  ],
  hipotesisQueFalta: r`El recíproco sí es cierto: **todo conjunto numerable es nulo** (truco del $\varepsilon2^{-j}$). La implicación solo funciona en un sentido.`,
  refs: ['obs-2'] },

{ id: 'vf-numerable-nulo', bloque: 'I', dif: 1, temas: ['medida-cero'],
  afirmacion: r`Todo conjunto numerable $E\subset\mathbb{R}^d$ tiene medida exterior nula.`,
  veredicto: 'Cierto',
  razon: [
    r`Enumera $E=\lbrace x_1,x_2,\ldots\rbrace$ y, dado $\varepsilon>0$, cubre $x_j$ con un cubo $Q_j$ centrado en él de volumen $\varepsilon2^{-j}$.`,
    r`Por subaditividad numerable ([[obs-2]]),
$$m_*(E)\le\sum_{j\ge1}|Q_j|=\varepsilon\sum_{j\ge1}2^{-j}=\varepsilon .$$
Como $\varepsilon>0$ es arbitrario, $m_*(E)=0$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Hace falta que el recubrimiento sea **numerable**: con recubrimientos finitos esto es imposible, y de ahí que el contenido de Jordan de $\mathbb{Q}\cap[0,1]$ valga $1$ (Ejercicio 14).`,
  refs: ['obs-2'] },

{ id: 'vf-cantor-gordo', bloque: 'I', dif: 2, temas: ['cantor', 'medida-positiva'],
  afirmacion: r`Un conjunto cerrado, perfecto y sin intervalos tiene necesariamente medida cero.`,
  veredicto: 'Falso',
  razon: [
    r`El Cantor gordo $\hat{\mathcal{C}}$ del Ejercicio 4: se borran en la etapa $k$ los $2^{k-1}$ intervalos centrales de longitud $\ell_k=\varepsilon4^{-k}$, y entonces
$$m(\hat{\mathcal{C}})=1-\sum_{k\ge1}2^{k-1}\ell_k=1-\frac{\varepsilon}{2}>0 .$$`,
    r`Y sigue siendo cerrado, perfecto y con interior vacío: la construcción es idéntica a la de $\mathcal{C}$ salvo por las longitudes.`
  ],
  hipotesisQueFalta: r`Ninguna: **"medida positiva" no implica "contiene un intervalo"**. Ese es el contraejemplo más rentable de todo el capítulo — aparece en los Ejercicios 9, 10, 35 y 36.`,
  refs: [] },

{ id: 'vf-thm13', bloque: 'I', dif: 2, temas: ['abiertos'],
  afirmacion: r`Todo abierto $\mathcal{O}\subset\mathbb{R}$ es unión numerable **disjunta** de intervalos abiertos, y la descomposición es única.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el [[thm-1.3|Teorema 1.3]]. Para cada $x\in\mathcal{O}$ sea $I_x$ el mayor intervalo abierto con $x\in I_x\subset\mathcal{O}$ (unión de todos los que cumplen eso).`,
    r`Dos de esos intervalos o coinciden o son disjuntos, porque si se cortan su unión es otro intervalo abierto dentro de $\mathcal{O}$ que contiene a los dos.`,
    r`Son numerables porque cada uno contiene un racional distinto. La unicidad sale de que las componentes conexas de $\mathcal{O}$ están determinadas por $\mathcal{O}$. $\blacksquare$`
  ],
  refs: ['thm-1.3'] },

{ id: 'vf-thm13-dim', bloque: 'I', dif: 3, temas: ['abiertos'],
  afirmacion: r`Todo abierto $\mathcal{O}\subset\mathbb{R}^2$ es unión numerable **disjunta** de rectángulos abiertos.`,
  veredicto: 'Falso',
  razon: [
    r`El disco abierto $B_1(0)\subset\mathbb{R}^2$ no lo es (Ejercicio 12). La idea: si lo fuera, un segmento vertical que cruzara el disco cortaría a los rectángulos en una unión disjunta de intervalos abiertos que tendría que ser un intervalo, y la frontera del disco lo impide.`
  ],
  hipotesisQueFalta: r`En $\mathbb{R}^d$ con $d\ge2$ hay que renunciar a **disjunto** y quedarse con **casi disjunto** y cubos **cerrados**: eso es exactamente el [[thm-1.4|Teorema 1.4]]. El Teorema 1.3 es exclusivo de la recta.`,
  refs: ['thm-1.3', 'thm-1.4'] },

{ id: 'vf-lema11', bloque: 'I', dif: 2, temas: ['recubrimientos'],
  afirmacion: r`Si $R=\bigcup_{k=1}^{N}R_k$ es una unión **casi disjunta finita** de rectángulos, entonces $|R|=\sum_{k=1}^N|R_k|$.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el [[lema-1.1|Lema 1.1]]. Prolonga los lados de todos los $R_k$: se obtiene una rejilla que parte $R$ en piezas $\widetilde{R}_1,\ldots,\widetilde{R}_M$ con $|R|=\sum_i|\widetilde{R}_i|$.`,
    r`Cada $R_k$ es unión de las piezas de un subconjunto de índices $J_k$, y $|R_k|=\sum_{i\in J_k}|\widetilde R_i|$. Como los interiores de los $R_k$ son disjuntos, los $J_k$ son **disjuntos** y cubren todos los índices, luego las dos sumas coinciden. $\blacksquare$`
  ],
  refs: ['lema-1.1'] },

{ id: 'vf-lema12', bloque: 'I', dif: 2, temas: ['recubrimientos'],
  afirmacion: r`Si $R\subset\bigcup_{k=1}^{N}R_k$ (recubrimiento finito, sin hipótesis de disjunción), entonces $|R|\le\sum_{k=1}^N|R_k|$.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el [[lema-1.2|Lema 1.2]], y sale de la misma rejilla que el Lema 1.1: los conjuntos de índices $J_k$ ya no son disjuntos, así que cada pieza se cuenta **al menos** una vez y la igualdad se convierte en $\le$.`
  ],
  hipotesisQueFalta: r`Sin la casi disyunción no se puede esperar más que $\le$: con $R=[0,1]$ y $R_1=R_2=[0,1]$ la suma vale $2$.`,
  refs: ['lema-1.2'] },

{ id: 'vf-abierto-igual', bloque: 'I', dif: 3, temas: ['medida-exterior'],
  afirmacion: r`Para todo $E\subset\mathbb{R}^d$ existe un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O})=m_*(E)$.`,
  veredicto: 'Falso',
  razon: [
    r`$E=[0,1]$. Si $\mathcal{O}\supset[0,1]$ es abierto, entonces $[0,1]$ es compacto y $\mathcal{O}^{c}$ es cerrado y disjunto de él, luego $\delta:=d([0,1],\mathcal{O}^{c})>0$ y
$$\mathcal{O}\supset(-\delta,1+\delta)\ \Longrightarrow\ m_*(\mathcal{O})\ge1+2\delta>1=m_*(E).$$`
  ],
  hipotesisQueFalta: r`Lo que sí es cierto es la [[obs-3|Observación 3]]: para todo $\varepsilon>0$ hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O})\le m_*(E)+\varepsilon$. Es un **ínfimo, no un mínimo**. (Con $G_\delta$ en lugar de abierto sí se alcanza: $\bigcap_n\mathcal{O}_n$ con $\varepsilon=1/n$.)`,
  refs: ['obs-3'] },

{ id: 'vf-obs3-trampa', bloque: 'I', dif: 4, temas: ['medida-exterior', 'medibilidad'],
  afirmacion: r`Por la Observación 3, para todo $E\subset\mathbb{R}^d$ y todo $\varepsilon>0$ existe un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O}\smallsetminus E)\le\varepsilon$.`,
  veredicto: 'Falso',
  razon: [
    r`**Es el error clásico del capítulo.** La [[obs-3|Observación 3]] solo da $m_*(\mathcal{O})\le m_*(E)+\varepsilon$: una desigualdad entre **números**.`,
    r`Que la **diferencia de conjuntos** $\mathcal{O}\smallsetminus E$ sea pequeña es precisamente la [[def-medible|definición de medible]]. Si valiera para todo $E$, todo conjunto sería medible, y el conjunto de Vitali ([[thm-3.6]]) demuestra que eso es falso.`,
    r`Contraejemplo: $E=\mathcal{N}$, el conjunto de Vitali. Si para **cada** $\varepsilon>0$ existiera un abierto $\mathcal{O}\supset\mathcal{N}$ con $m_*(\mathcal{O}\smallsetminus\mathcal{N})\le\varepsilon$, entonces $\mathcal{N}$ sería medible **por definición** — y no lo es. Luego para algún $\varepsilon>0$ no hay ningún abierto que sirva.`
  ],
  hipotesisQueFalta: r`Añade "**$E$ medible**" y pasa a ser cierto por definición. La diferencia entre las dos frases es literalmente toda la sección §1.3.`,
  refs: ['obs-3', 'def-medible', 'thm-3.6'] },

{ id: 'vf-disjuntos-aditivo', bloque: 'I', dif: 3, temas: ['medida-exterior', 'aditividad'],
  afirmacion: r`Si $E_1,E_2\subset\mathbb{R}^d$ son **disjuntos**, entonces $m_*(E_1\cup E_2)=m_*(E_1)+m_*(E_2)$.`,
  veredicto: 'Falso',
  razon: [
    r`Con $\mathcal{N}\subset I=[0,1]$ el conjunto de Vitali y $E_1=\mathcal{N}$, $E_2=I\smallsetminus\mathcal{N}$: son disjuntos y su unión es $I$, pero (Ejercicio 33)
$$m_*(E_1)+m_*(E_2)\ \ge\ 1+1=2\ \ne\ 1=m_*(I).$$`,
    r`El cálculo clave es $m_*(I\smallsetminus\mathcal{N})=1$, que sale de que **todo subconjunto medible de $\mathcal{N}$ es nulo**.`
  ],
  hipotesisQueFalta: r`Basta con pedir **distancia positiva** $d(E_1,E_2)>0$ ([[obs-4]]), o que uno de los dos sea **medible**. Disjuntos a secas no basta, y esa es la razón de ser de toda la teoría.`,
  refs: ['obs-4', 'thm-3.6'] },

{ id: 'vf-obs4', bloque: 'I', dif: 2, temas: ['medida-exterior', 'aditividad'],
  afirmacion: r`Si $d(E_1,E_2)>0$, entonces $m_*(E_1\cup E_2)=m_*(E_1)+m_*(E_2)$, sin pedir que $E_1$ o $E_2$ sean medibles.`,
  veredicto: 'Cierto',
  razon: [
    r`Es la [[obs-4|Observación 4]]. La desigualdad $\le$ es subaditividad. Para $\ge$: dado un recubrimiento $E_1\cup E_2\subset\bigcup_j Q_j$, se subdividen los cubos hasta que su diámetro sea menor que $d(E_1,E_2)$ — cosa que no cambia la suma de volúmenes, por el [[lema-1.1|Lema 1.1]].`,
    r`Entonces cada cubo corta a lo sumo a **uno** de los dos conjuntos, así que el recubrimiento se parte en dos, uno para $E_1$ y otro para $E_2$, y $\sum_j|Q_j|\ge m_*(E_1)+m_*(E_2)$. Tomando ínfimos se concluye. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Con $d(E_1,E_2)=0$ el argumento se cae: no hay tamaño de cubo que separe. Los racionales y los irracionales de $[0,1]$ son disjuntos y están a distancia $0$.`,
  refs: ['obs-4', 'lema-1.1'] },

{ id: 'vf-subaditiva', bloque: 'I', dif: 1, temas: ['medida-exterior'],
  afirmacion: r`Para conjuntos $E_1,E_2,\ldots\subset\mathbb{R}^d$ **cualesquiera**, $m_*\big(\bigcup_j E_j\big)\le\sum_j m_*(E_j)$.`,
  veredicto: 'Cierto',
  razon: [
    r`Es la [[obs-2|Observación 2]], y vale sin ninguna hipótesis. Si algún $m_*(E_j)=\infty$ no hay nada que probar.`,
    r`Si todos son finitos: para cada $j$ toma un recubrimiento $E_j\subset\bigcup_k Q_{j,k}$ con $\sum_k|Q_{j,k}|\le m_*(E_j)+\varepsilon2^{-j}$. La familia $\lbrace Q_{j,k}\rbrace_{j,k}$ es numerable y cubre la unión, luego
$$m_*\Big(\bigcup_j E_j\Big)\le\sum_{j,k}|Q_{j,k}|\le\sum_j m_*(E_j)+\varepsilon . \qquad\blacksquare$$`
  ],
  hipotesisQueFalta: r`La **subaditividad** es gratis; lo que cuesta —y lo que obliga a inventar "medible"— es la **aditividad**. No confundir una con la otra al citar.`,
  refs: ['obs-2'] },

{ id: 'vf-interior-vacio', bloque: 'I', dif: 2, temas: ['medida-cero'],
  afirmacion: r`Si $m_*(E)=0$ entonces $E$ tiene interior vacío.`,
  veredicto: 'Cierto',
  razon: [
    r`Si $E$ tuviera un punto interior $x$, contendría una bola $B_r(x)$ con $r>0$, y esa bola contiene un cubo $Q$ de lado $2r/\sqrt d>0$.`,
    r`Por monotonía ([[obs-1]]), $m_*(E)\ge m_*(Q)=|Q|>0$, contra la hipótesis. $\blacksquare$`
  ],
  hipotesisQueFalta: r`El recíproco es **falso**: los irracionales de $[0,1]$ tienen interior vacío y miden $1$; el Cantor gordo también.`,
  refs: ['obs-1'] },

{ id: 'vf-vacio-interior-nulo', bloque: 'I', dif: 2, temas: ['medida-positiva'],
  afirmacion: r`Si $E\subset\mathbb{R}$ tiene interior vacío, entonces $m_*(E)=0$.`,
  veredicto: 'Falso',
  razon: [
    r`$E=[0,1]\smallsetminus\mathbb{Q}$, los irracionales del intervalo. No contiene ningún intervalo (todo intervalo tiene racionales), luego su interior es vacío; y
$$m(E)=m([0,1])-m(\mathbb{Q}\cap[0,1])=1-0=1 .$$`,
    r`Otro: cualquier Cantor gordo $\hat{\mathcal{C}}$, que además es **cerrado**.`
  ],
  hipotesisQueFalta: r`Ninguna arregla esto en general. Lo que sí es cierto es al revés (nulo $\Rightarrow$ interior vacío), y para conjuntos **abiertos** sí: un abierto no vacío tiene medida positiva.`,
  refs: [] },

{ id: 'vf-jordan', bloque: 'I', dif: 3, temas: ['jordan', 'medida-exterior'],
  afirmacion: r`Si en la definición de $m_*$ se exigen recubrimientos **finitos** en vez de numerables, se obtiene la misma medida exterior.`,
  veredicto: 'Falso',
  razon: [
    r`Lo que se obtiene es el **contenido exterior de Jordan** $J_*$, y con $E=\mathbb{Q}\cap[0,1]$:
$$J_*(E)=1\qquad\text{mientras que}\qquad m_*(E)=0 .$$`,
    r`La razón estructural es el Ejercicio 14: $J_*(E)=J_*(\overline{E})$ **siempre**, porque una unión finita de intervalos cerrados es cerrada y contiene a la clausura. Así que $J_*$ no distingue $\mathbb{Q}\cap[0,1]$ de $[0,1]$.`
  ],
  hipotesisQueFalta: r`Coinciden exactamente sobre los conjuntos **Jordan-medibles**, que son los acotados con $m(\partial E)=0$. Toda la teoría de Lebesgue vive en el salto de finito a numerable.`,
  refs: ['def-medida-exterior'] },

{ id: 'vf-acotado-finito', bloque: 'I', dif: 1, temas: ['medida-exterior'],
  afirmacion: r`Si $E\subset\mathbb{R}^d$ es acotado, entonces $m_*(E)<\infty$.`,
  veredicto: 'Cierto',
  razon: [
    r`Acotado significa $E\subset B_R(0)$ para algún $R$, y esa bola cabe en el cubo $Q=[-R,R]^d$. Por monotonía ([[obs-1]]),
$$m_*(E)\le m_*(Q)=|Q|=(2R)^{d}<\infty . \qquad\blacksquare$$`
  ],
  hipotesisQueFalta: r`El recíproco es **falso**: $\mathbb{Z}\subset\mathbb{R}$ es no acotado y $m(\mathbb{Z})=0$. "Medida finita" y "acotado" son cosas distintas, y el Ejercicio 5 explota justo esa diferencia.`,
  refs: ['obs-1'] },

{ id: 'vf-cantor-intervalo', bloque: 'I', dif: 2, temas: ['cantor'],
  afirmacion: r`El conjunto de Cantor $\mathcal{C}$ no contiene ningún intervalo.`,
  veredicto: 'Cierto',
  razon: [
    r`Si $\mathcal{C}$ contuviera un intervalo $I$ de longitud $\ell>0$, entonces $I\subset C_k$ para todo $k$. Pero $C_k$ es unión de $2^k$ intervalos de longitud $3^{-k}$, y un intervalo de longitud $\ell$ no cabe en ninguna componente en cuanto $3^{-k}<\ell$.`,
    r`Alternativa por medida: $m(I)=\ell>0=m(\mathcal{C})$, contra la monotonía. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Ojo con el recíproco de la versión "medida": el Cantor **gordo** tampoco contiene intervalos y sin embargo mide más que cero. "No contener intervalos" no dice nada sobre la medida.`,
  refs: [] },

{ id: 'vf-escalera-diablo', bloque: 'I', dif: 3, temas: ['cantor-lebesgue', 'medida-cero'],
  afirmacion: r`Existe una función continua y creciente $F:[0,1]\to[0,1]$ con $F(0)=0$, $F(1)=1$ y $F'(x)=0$ en casi todo punto.`,
  veredicto: 'Cierto',
  razon: [
    r`La **función de Cantor–Lebesgue** (Ejercicio 2). En $\mathcal{C}$ se define por $F\big(\sum_k a_k3^{-k}\big)=\sum_k(a_k/2)2^{-k}$ y se extiende constante en cada intervalo borrado.`,
    r`Es continua (uniformemente: $|x-x'|<3^{-k}\Rightarrow|F(x)-F(x')|\le2^{-k}$), creciente, con $F(0)=0$ y $F(1)=1$.`,
    r`Y $F$ es **constante en cada intervalo del complemento** de $\mathcal{C}$, luego $F'=0$ ahí; el complemento es $[0,1]\smallsetminus\mathcal{C}$, de medida $1$. Así que $F'=0$ en casi todo punto. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La consecuencia que hay que tener presente: $F(1)-F(0)=1\ne0=\int_0^1F'$. El Teorema Fundamental del Cálculo **falla** para $F$, y esa es la razón de ser del Capítulo 3.`,
  refs: [] },

/* ---------------------------------------------------------- bloque II */

{ id: 'vf-compacto-dentro', bloque: 'II', dif: 3, temas: ['medibilidad', 'aproximacion'],
  afirmacion: r`Si $E\subset\mathbb{R}^d$ es medible, entonces para todo $\varepsilon>0$ existe un compacto $K\subset E$ con $m(E\smallsetminus K)\le\varepsilon$.`,
  veredicto: 'Falso',
  razon: [
    r`**Salió tal cual en la I1 de 2021** (Problema 1(b)). Toma $E=\mathbb{R}$, que es medible.`,
    r`Sea $K\subset\mathbb{R}$ compacto cualquiera. Entonces $K\subset[-M,M]$ para algún $M>0$, luego $E\smallsetminus K\supset(-\infty,-M)\cup(M,\infty)$ y por monotonía
$$m(E\smallsetminus K)\ \ge\ m\big((-\infty,-M)\cup(M,\infty)\big)=\infty . \qquad\blacksquare$$`
  ],
  hipotesisQueFalta: r`Añade **$m(E)<\infty$** y pasa a ser cierto: es la aproximación por compactos desde dentro. El contraejemplo vive exactamente en la hipótesis que falta, y decirlo es lo que da el punto completo.`,
  refs: ['thm-3.4', 'cor-3.5'] },

{ id: 'vf-nulo-contable', bloque: 'II', dif: 2, temas: ['medida-cero', 'cantor'],
  afirmacion: r`Un conjunto medible $E\subset\mathbb{R}$ es nulo si y solo si es contable.`,
  veredicto: 'Falso',
  razon: [
    r`**Salió tal cual en la I1 de 2021** (Problema 1(c)). El conjunto de Cantor $\mathcal{C}$ cumple $m(\mathcal{C})=0$ y **no** es contable.`
  ],
  hipotesisQueFalta: r`Solo una de las dos implicaciones es cierta: contable $\Rightarrow$ nulo. La otra es falsa y $\mathcal{C}$ es el contraejemplo de bolsillo.`,
  refs: [] },

{ id: 'vf-dilatacion-distancia', bloque: 'II', dif: 3, temas: ['invariancia', 'aditividad'],
  afirmacion: r`Si $E_1\subset[0,1/2)$ y $E_2\subset(2,3]$, entonces $m_*\big((2E_1)\cup E_2\big)=2\,m_*(E_1)+m_*(E_2)$, donde $tE=\lbrace tx:x\in E\rbrace$.`,
  veredicto: 'Cierto',
  razon: [
    r`**Salió tal cual en la I1 de 2021** (Problema 1(a)). Nótese que **no** se supone que $E_1$ y $E_2$ sean medibles.`,
    r`$2E_1\subset[0,1]$ y $E_2\subset(2,3]$ están a distancia $d(2E_1,E_2)\ge1>0$, así que la [[obs-4|Observación 4]] da aditividad de la medida **exterior** sin más hipótesis:
$$m_*\big((2E_1)\cup E_2\big)=m_*(2E_1)+m_*(E_2).$$`,
    r`Y el comportamiento bajo dilataciones, $m_*(tE)=t\,m_*(E)$ en $\mathbb{R}$, cierra el cálculo. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Sin la separación entre $[0,1]$ y $(2,3]$ el enunciado sería falso: para conjuntos disjuntos pegados, $m_*$ no es aditiva (Ejercicio 33).`,
  refs: ['obs-4'] },

{ id: 'vf-union-arbitraria', bloque: 'II', dif: 3, temas: ['medibilidad'],
  afirmacion: r`Toda unión **arbitraria** de conjuntos medibles es medible.`,
  veredicto: 'Falso',
  razon: [
    r`Cada punto $\lbrace x\rbrace$ es medible (es nulo). El conjunto de Vitali $\mathcal{N}$ es la unión de sus puntos:
$$\mathcal{N}=\bigcup_{x\in\mathcal{N}}\lbrace x\rbrace ,$$
unión de medibles que **no** es medible ([[thm-3.6]]).`
  ],
  hipotesisQueFalta: r`Hace falta que la unión sea **numerable** ([[prop-3-3]]). Una σ-álgebra se cierra por uniones numerables, no arbitrarias, y la palabra "numerable" es exactamente lo que hay que decir.`,
  refs: ['prop-3-3', 'thm-3.6'] },

{ id: 'vf-decreciente-sin-finita', bloque: 'II', dif: 3, temas: ['continuidad-medida'],
  afirmacion: r`Si $E_1\supset E_2\supset\cdots$ son medibles, entonces $m\big(\bigcap_n E_n\big)=\lim_n m(E_n)$.`,
  veredicto: 'Falso',
  razon: [
    r`$E_n=(n,\infty)\subset\mathbb{R}$. Son medibles y decrecen, $m(E_n)=\infty$ para todo $n$, luego $\lim_n m(E_n)=\infty$.`,
    r`Pero $\bigcap_n E_n=\emptyset$ y $m(\emptyset)=0\ne\infty$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Añade **$m(E_1)<\infty$** (o $m(E_{n_0})<\infty$ para algún $n_0$) y es el [[cor-3.3|Corolario 3.3(ii)]]. Es la hipótesis que más veces se olvida en todo el capítulo.`,
  refs: ['cor-3.3'] },

{ id: 'vf-creciente', bloque: 'II', dif: 2, temas: ['continuidad-medida'],
  afirmacion: r`Si $E_1\subset E_2\subset\cdots$ son medibles, entonces $m\big(\bigcup_n E_n\big)=\lim_n m(E_n)$, sin ninguna hipótesis adicional.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el [[cor-3.3|Corolario 3.3(i)]]. Pon $F_1=E_1$ y $F_n=E_n\smallsetminus E_{n-1}$: son medibles, **disjuntos**, y $\bigcup_{k\le n}F_k=E_n$, $\bigcup_k F_k=\bigcup_n E_n$.`,
    r`Por aditividad numerable ([[thm-3.2]]),
$$m\Big(\bigcup_n E_n\Big)=\sum_{k\ge1}m(F_k)=\lim_{n}\sum_{k\le n}m(F_k)=\lim_n m(E_n). \qquad\blacksquare$$`
  ],
  hipotesisQueFalta: r`La versión **creciente** no necesita medida finita; la **decreciente** sí. Confundirlas es el error caro.`,
  refs: ['cor-3.3', 'thm-3.2'] },

{ id: 'vf-subconjunto-nulo', bloque: 'II', dif: 1, temas: ['medida-cero', 'medibilidad'],
  afirmacion: r`Si $m(E)=0$, entonces todo subconjunto de $E$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Si $W\subset E$ entonces $m_*(W)\le m_*(E)=0$ por monotonía ([[obs-1]]), luego $m_*(W)=0$ y por [[prop-3-2]] $W$ es medible.`,
    r`Esta propiedad se llama **completitud** de la medida de Lebesgue, y es la única diferencia entre $\mathcal{L}$ y los borelianos.`
  ],
  refs: ['obs-1', 'prop-3-2'] },

{ id: 'vf-subconjunto-medible', bloque: 'II', dif: 2, temas: ['medibilidad', 'no-medible'],
  afirmacion: r`Si $E$ es medible, entonces todo subconjunto de $E$ es medible.`,
  veredicto: 'Falso',
  razon: [
    r`$E=[0,1]$ es medible y contiene al conjunto de Vitali $\mathcal{N}$, que no lo es ([[thm-3.6]]).`
  ],
  hipotesisQueFalta: r`Cámbialo por **$m(E)=0$** y pasa a ser cierto (completitud). Más aún, el Ejercicio 32 dice que **todo** medible con $m(E)>0$ contiene un subconjunto no medible: la propiedad falla siempre que puede fallar.`,
  refs: ['thm-3.6', 'prop-3-2'] },

{ id: 'vf-medible-borel', bloque: 'II', dif: 3, temas: ['borel', 'medibilidad'],
  afirmacion: r`Todo conjunto medible Lebesgue es boreliano.`,
  veredicto: 'Falso',
  razon: [
    r`Argumento de cardinalidad: $\#\mathcal{B}(\mathbb{R})=2^{\aleph_0}$, mientras que el conjunto de Cantor es nulo y por completitud **todos** sus subconjuntos son medibles, luego
$$\#\mathcal{L}(\mathbb{R})\ \ge\ 2^{2^{\aleph_0}}\ >\ 2^{\aleph_0} .$$`,
    r`Un ejemplo explícito se construye en el Ejercicio 35 con la función de Cantor–Lebesgue.`
  ],
  hipotesisQueFalta: r`Lo cierto es la otra dirección ($\mathcal{B}\subset\mathcal{L}$) y la versión "módulo nulo": todo medible es un boreliano **más un conjunto nulo** (Ejercicio 40 y [[cor-3.5]]).`,
  refs: ['cor-3.5'] },

{ id: 'vf-borel-medible', bloque: 'II', dif: 1, temas: ['borel', 'medibilidad'],
  afirmacion: r`Todo conjunto boreliano es medible Lebesgue.`,
  veredicto: 'Cierto',
  razon: [
    r`Los abiertos son medibles ([[prop-3-1]]) y $\mathcal{L}$ es una σ-álgebra ([[prop-3-3]], [[prop-3-4]], [[prop-3-5]]).`,
    r`Luego $\mathcal{L}$ es una σ-álgebra que contiene a los abiertos, y $\mathcal{B}$ es la **más pequeña** con esa propiedad. Por minimalidad, $\mathcal{B}\subset\mathcal{L}$. $\blacksquare$`
  ],
  refs: ['prop-3-1', 'prop-3-3', 'prop-3-4', 'prop-3-5'] },

{ id: 'vf-positiva-no-medible', bloque: 'II', dif: 4, temas: ['no-medible', 'medida-positiva'],
  afirmacion: r`Todo conjunto medible $E\subset\mathbb{R}$ con $m(E)>0$ contiene un subconjunto no medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el Ejercicio 32. La idea: por [[cor-3.3|continuidad de la medida]] se puede suponer $E$ acotado, y por el Ejercicio 28 hay un intervalo $I$ donde $E$ ocupa casi todo.`,
    r`Se repite la construcción de Vitali dentro de $E$: se toman las clases de $\mathbb{R}/\mathbb{Q}$ y un representante de cada una en $E$. Si el conjunto resultante fuera medible, sus trasladados racionales disjuntos darían la misma contradicción que en [[thm-3.6]].`
  ],
  hipotesisQueFalta: r`La hipótesis $m(E)>0$ es imprescindible: si $m(E)=0$, **todos** sus subconjuntos son medibles por completitud. Las dos afirmaciones juntas dicen que los conjuntos nulos son exactamente los que no esconden nada raro.`,
  refs: ['thm-3.6', 'cor-3.3'] },

{ id: 'vf-vitali-positiva', bloque: 'II', dif: 3, temas: ['no-medible'],
  afirmacion: r`El conjunto de Vitali $\mathcal{N}$ cumple $m_*(\mathcal{N})>0$.`,
  veredicto: 'Cierto',
  razon: [
    r`Si fuera $m_*(\mathcal{N})=0$, por completitud ([[prop-3-2]]) $\mathcal{N}$ sería **medible**, en contra de [[thm-3.6]].`,
    r`Alternativa constructiva: los trasladados $\mathcal{N}+q$ con $q\in\mathbb{Q}\cap[-1,1]$ cubren $[0,1]$, luego por subaditividad $1\le\sum_q m_*(\mathcal{N}+q)=\sum_q m_*(\mathcal{N})$, que sería $0$ si $m_*(\mathcal{N})=0$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Cuidado con el paso siguiente: de aquí **no** se deduce ningún valor concreto de $m_*(\mathcal{N})$. Solo que es positivo. (Se puede probar que $m_*(\mathcal{N})$ depende de la elección de representantes.)`,
  refs: ['prop-3-2', 'thm-3.6'] },

{ id: 'vf-thm34', bloque: 'II', dif: 3, temas: ['medibilidad', 'aproximacion'],
  afirmacion: r`Si $E$ es medible con $m(E)<\infty$, para todo $\varepsilon>0$ existe una unión **finita** de cubos $F$ con $m(E\,\triangle\,F)\le\varepsilon$.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el [[thm-3.4|Teorema 3.4]], el **primer principio de Littlewood**: "todo conjunto medible es casi una unión finita de cubos".`,
    r`Idea: toma $\mathcal{O}\supset E$ abierto con $m(\mathcal{O}\smallsetminus E)<\varepsilon/2$; descompón $\mathcal{O}=\bigcup_j Q_j$ en cubos casi disjuntos ([[thm-1.4]]); como $\sum_j|Q_j|=m(\mathcal{O})<\infty$, la cola $\sum_{j>N}|Q_j|<\varepsilon/2$ para $N$ grande. Toma $F=\bigcup_{j\le N}Q_j$.`
  ],
  hipotesisQueFalta: r`La hipótesis $m(E)<\infty$ es la que hace converger la serie y permite cortar la cola. Con $m(E)=\infty$ es falso: ninguna unión finita de cubos se acerca a $\mathbb{R}^d$.`,
  refs: ['thm-3.4', 'thm-1.4'] },

{ id: 'vf-gdelta-todos', bloque: 'II', dif: 4, temas: ['gdelta', 'medida-exterior'],
  afirmacion: r`Para **todo** $E\subset\mathbb{R}^d$ (medible o no) existe un $G_\delta$ con $E\subset G$ y $m(G)=m_*(E)$.`,
  veredicto: 'Cierto',
  razon: [
    r`Si $m_*(E)=\infty$ toma $G=\mathbb{R}^d$. Si es finito, por [[obs-3|regularidad exterior]] hay abiertos $\mathcal{O}_n\supset E$ con $m(\mathcal{O}_n)\le m_*(E)+1/n$.`,
    r`Sea $G=\bigcap_n\mathcal{O}_n$: es un $G_\delta$, contiene a $E$, y para todo $n$, $m(G)\le m(\mathcal{O}_n)\le m_*(E)+1/n$, luego $m(G)\le m_*(E)$. La otra desigualdad es monotonía. $\blacksquare$`
  ],
  hipotesisQueFalta: r`**Cuidado con la trampa gemela.** Esto vale para todo $E$, pero decir $m(G\smallsetminus E)=0$ **exige que $E$ sea medible** ([[cor-3.5]]). Con $E=\mathcal{N}$ el de Vitali, hay un $G_\delta$ con $m(G)=m_*(\mathcal{N})$ y sin embargo $m_*(G\smallsetminus\mathcal{N})>0$: la medida no se resta si el conjunto no es medible. A ese $G$ se le llama **envoltura medible**.`,
  refs: ['obs-3', 'cor-3.5'] },

{ id: 'vf-dilatacion-d', bloque: 'II', dif: 2, temas: ['invariancia'],
  afirmacion: r`Si $E\subset\mathbb{R}^d$ es medible y $\delta>0$, entonces $m(\delta E)=\delta\,m(E)$.`,
  veredicto: 'Falso',
  razon: [
    r`En $\mathbb{R}^d$ la fórmula correcta lleva el exponente $d$: $m(\delta E)=\delta^{d}m(E)$.`,
    r`Contraejemplo: $E=[0,1]^2\subset\mathbb{R}^2$ y $\delta=2$. Entonces $2E=[0,2]^2$ y
$$m(2E)=4\ne2=2\,m(E).$$`
  ],
  hipotesisQueFalta: r`Es cierto **solo en $d=1$**. El exponente sale de que un cubo de lado $\ell$ se convierte en uno de lado $\delta\ell$, y el volumen es $\ell^{d}$. De ahí también el exponente $1/d$ de Brunn–Minkowski.`,
  refs: [] },

{ id: 'vf-cerrado-positiva-intervalo', bloque: 'II', dif: 2, temas: ['medida-positiva', 'cantor'],
  afirmacion: r`Un conjunto cerrado $F\subset\mathbb{R}$ con $m(F)>0$ contiene un intervalo.`,
  veredicto: 'Falso',
  razon: [
    r`El Cantor gordo $\hat{\mathcal{C}}$ del Ejercicio 4: es cerrado, tiene medida positiva y **no contiene ningún intervalo** (todo punto suyo tiene puntos del complemento arbitrariamente cerca).`
  ],
  hipotesisQueFalta: r`Lo que sí es cierto es el teorema de **Steinhaus** (Ejercicio 29): si $m(F)>0$, entonces la **diferencia** $F-F$ contiene un intervalo alrededor de $0$. La medida positiva se nota en las diferencias, no en el conjunto.`,
  refs: [] },

{ id: 'vf-steinhaus', bloque: 'II', dif: 4, temas: ['steinhaus', 'diferencia'],
  afirmacion: r`Si $E\subset\mathbb{R}$ es medible con $m(E)>0$, entonces $E-E=\lbrace x-y: x,y\in E\rbrace$ contiene un intervalo abierto alrededor de $0$.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el teorema de **Steinhaus** (Ejercicio 29). Se puede suponer $0<m(E)<\infty$ restringiendo a un trozo acotado.`,
    r`Por el Ejercicio 28 hay un intervalo $I$ con $m(E\cap I)>\tfrac34|I|$. Si $|d|<\tfrac12|I|$, los conjuntos $E\cap I$ y $(E\cap I)+d$ viven ambos en un intervalo de longitud $\tfrac32|I|$ y sus medidas suman más de $\tfrac32|I|$, luego **se cortan**.`,
    r`Un punto de la intersección da $x=y+d$ con $x,y\in E$, es decir $d\in E-E$. Así $(-\tfrac12|I|,\tfrac12|I|)\subset E-E$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La medibilidad es esencial: el conjunto de Vitali $\mathcal{N}$ tiene $m_*(\mathcal{N})>0$ y $\mathcal{N}-\mathcal{N}$ **no** contiene ningún intervalo — por construcción no contiene ningún racional no nulo. Es el Ejercicio 31.`,
  refs: [] },

{ id: 'vf-suma-cerrados', bloque: 'II', dif: 3, temas: ['suma-conjuntos'],
  afirmacion: r`Si $A,B\subset\mathbb{R}$ son cerrados, entonces $A+B$ es cerrado.`,
  veredicto: 'Falso',
  razon: [
    r`Toma $A=\mathbb{N}=\lbrace1,2,3,\ldots\rbrace$ y $B=\lbrace-n+\tfrac1n : n\ge2\rbrace$. Los dos son cerrados (discretos y sin puntos de acumulación finitos).`,
    r`Con $n=m$ se obtiene $m+(-m+\tfrac1m)=\tfrac1m\in A+B$, y $\tfrac1m\to0$. Pero $0\notin A+B$: si $0=n-m+\tfrac1m$ entonces $\tfrac1m=m-n\in\mathbb{Z}$, imposible con $m\ge2$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Lo que sí vale (Ejercicio 19): $A+B$ es **medible** si $A$ y $B$ son cerrados, porque cada cerrado es unión numerable de compactos y la suma de dos compactos sí es compacta. Y si uno de los dos es **compacto**, $A+B$ sí es cerrado.`,
  refs: [] },

{ id: 'vf-suma-nulos', bloque: 'II', dif: 3, temas: ['suma-conjuntos', 'cantor'],
  afirmacion: r`Si $A,B\subset\mathbb{R}$ son cerrados con $m(A)=m(B)=0$, entonces $m(A+B)=0$.`,
  veredicto: 'Falso',
  razon: [
    r`Ejercicio 20: toma $A=\mathcal{C}$ y $B=\mathcal{C}/2$. Los dos son cerrados y nulos.`,
    r`Todo $x\in[0,1]$ se escribe en base $3$ con dígitos $a_k\in\lbrace0,1,2\rbrace$, y cada dígito se parte como $a_k=b_k+c_k$ con $b_k\in\lbrace0,2\rbrace$ y $c_k\in\lbrace0,1\rbrace$. Eso da $x=y+z$ con $y\in\mathcal{C}$ y $z\in\mathcal{C}/2$, luego
$$\mathcal{C}+\tfrac{1}{2}\mathcal{C}\ \supset\ [0,1]\ \Longrightarrow\ m(A+B)\ge1>0 .$$`,
    r`En $\mathbb{R}^2$ hay un ejemplo aún más simple: $A=[0,1]\times\lbrace0\rbrace$ y $B=\lbrace0\rbrace\times[0,1]$ son nulos y $A+B=[0,1]^2$ mide $1$.`
  ],
  hipotesisQueFalta: r`No hay arreglo: la suma **no** respeta los conjuntos nulos. Es de los contraejemplos que más veces se piden.`,
  refs: [] },

{ id: 'vf-imagen-continua', bloque: 'II', dif: 4, temas: ['medibilidad', 'cantor-lebesgue'],
  afirmacion: r`Si $\Phi:\mathbb{R}\to\mathbb{R}$ es continua y $E$ es medible, entonces $\Phi(E)$ es medible.`,
  veredicto: 'Falso',
  razon: [
    r`Ejercicio 21. Sea $F$ la función de Cantor–Lebesgue y $\Phi(x)=x+F(x)$, continua y **estrictamente creciente**, luego un homeomorfismo de $[0,1]$ sobre $[0,2]$.`,
    r`$\Phi$ manda $\mathcal{C}$, que es nulo, sobre un conjunto de medida $1$ (los intervalos borrados se trasladan sin cambiar de longitud y suman $1$, así que a la imagen de $\mathcal{C}$ le queda el otro $1$).`,
    r`Dentro de $\Phi(\mathcal{C})$, de medida positiva, hay un no medible $W$ (Ejercicio 32). Entonces $E=\Phi^{-1}(W)\subset\mathcal{C}$ es **nulo, luego medible**, y $\Phi(E)=W$ no lo es. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Pide **Lipschitz** (aunque sea solo localmente) en vez de continua y pasa a ser cierto: es el Ejercicio 43. La continuidad permite estirar un nulo hasta medida positiva; ser Lipschitz lo prohíbe.`,
  refs: [] },

{ id: 'vf-imagen-lipschitz', bloque: 'II', dif: 4, temas: ['medibilidad', 'lipschitz'],
  afirmacion: r`Si $T:\mathbb{R}^d\to\mathbb{R}^d$ es localmente Lipschitz y $E$ es medible, entonces $T(E)$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Ejercicio 43. Dos ingredientes: (i) sobre un compacto $K$ con constante $M$, $T$ manda nulos en nulos, porque $T(Z\cap Q_j)$ cabe en un cubo de lado $M\sqrt d\,\ell_j$ y $m_*(T(Z))\le(M\sqrt d)^{d}\varepsilon$; (ii) $T$ es continua, luego manda compactos en compactos, que son cerrados y por tanto medibles.`,
    r`Y la descomposición: por [[cor-3.5]], $E=\big(\bigcup_i K_i\big)\cup Z$ con $K_i$ compactos y $Z$ nulo. Entonces $T(E)=\bigcup_i T(K_i)\cup T(Z)$, unión numerable de medibles. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La constante de Lipschitz es **local**: hay que partir $\mathbb{R}^d$ en bolas cerradas antes de usarla, y aplicar el lema del nulo trozo a trozo.`,
  refs: ['cor-3.5', 'prop-3-3'] },

{ id: 'vf-sandwich', bloque: 'II', dif: 2, temas: ['medibilidad'],
  afirmacion: r`Si $A\subset E\subset B$ con $A,B$ medibles y $m(A)=m(B)<\infty$, entonces $E$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Ejercicio 26. Como $m(A)=m(B)<\infty$ y $A\subset B$, se puede restar: $m(B\smallsetminus A)=m(B)-m(A)=0$.`,
    r`Ahora $E\smallsetminus A\subset B\smallsetminus A$, que es nulo, luego $E\smallsetminus A$ es nulo y **medible** por completitud ([[prop-3-2]]).`,
    r`Por tanto $E=A\cup(E\smallsetminus A)$ es unión de dos medibles. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La **finitud** es la que permite restar, y sin ella el enunciado es falso: con $A=(-\infty,0)$, $B=\mathbb{R}$ y $E=(-\infty,0)\cup\mathcal{N}$ se tiene $A\subset E\subset B$ y $m(A)=m(B)=\infty$, pero $E\cap[0,1]=\mathcal{N}$ no es medible.`,
  refs: ['prop-3-2'] },

{ id: 'vf-medida-cero-medible', bloque: 'II', dif: 1, temas: ['medida-cero', 'medibilidad'],
  afirmacion: r`Si $m_*(E)=0$ entonces $E$ es medible y $m(E)=0$.`,
  veredicto: 'Cierto',
  razon: [
    r`Es [[prop-3-2]]. Dado $\varepsilon>0$, por regularidad exterior ([[obs-3]]) hay un abierto $\mathcal{O}\supset E$ con $m_*(\mathcal{O})\le m_*(E)+\varepsilon=\varepsilon$.`,
    r`Entonces $\mathcal{O}\smallsetminus E\subset\mathcal{O}$ y por monotonía $m_*(\mathcal{O}\smallsetminus E)\le\varepsilon$, que es la definición de medible. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Es el único caso en que se puede concluir medibilidad **sin hacer nada**, y por eso todas las demostraciones del capítulo intentan reducirse a él.`,
  refs: ['prop-3-2', 'obs-3'] },

{ id: 'vf-producto-medible', bloque: 'II', dif: 3, temas: ['medibilidad'],
  afirmacion: r`Si $E\times F\subset\mathbb{R}^{2}$ es medible, entonces $E\subset\mathbb{R}$ y $F\subset\mathbb{R}$ son medibles.`,
  veredicto: 'Falso',
  razon: [
    r`Sea $\mathcal{N}\subset[0,1]$ el conjunto de Vitali y $F=\lbrace0\rbrace$. Entonces
$$\mathcal{N}\times\lbrace0\rbrace\ \subset\ \mathbb{R}\times\lbrace0\rbrace ,$$
y la recta $y=0$ es nula en $\mathbb{R}^2$ (cúbrela con $[-k,k]\times[-\varepsilon2^{-k},\varepsilon2^{-k}]$).`,
    r`Por completitud, $\mathcal{N}\times\lbrace0\rbrace$ es **medible con medida $0$**, y su primer factor no es medible. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La implicación cierta es la contraria (Ejercicio 41): $E,F$ medibles $\Rightarrow E\times F$ medible con $m(E\times F)=m(E)m(F)$. Con $m(F)>0$ sí se puede volver hacia atrás.`,
  refs: ['prop-3-2'] },

{ id: 'vf-frontera-nula', bloque: 'II', dif: 3, temas: ['frontera', 'medibilidad'],
  afirmacion: r`Si $E\subset\mathbb{R}^d$ es medible y acotado, entonces $m(\partial E)=0$.`,
  veredicto: 'Falso',
  razon: [
    r`Sea $E=\mathbb{Q}\cap[0,1]$: es medible (numerable) con $m(E)=0$, acotado, y $\partial E=[0,1]$, que mide $1$.`,
    r`Con un abierto: si $\mathcal{O}$ es el abierto denso del truco del $\varepsilon2^{-j}$ sobre $\mathbb{Q}\cap[0,1]$, entonces $m(\mathcal{O})\le\varepsilon$ pero $\overline{\mathcal{O}}=[0,1]$ y $m(\partial\mathcal{O})\ge1-\varepsilon$.`
  ],
  hipotesisQueFalta: r`Los conjuntos con $m(\partial E)=0$ son exactamente los **Jordan-medibles**, una clase mucho más pequeña que los medibles Lebesgue. Es el contenido del Ejercicio 14 y del Problema 2 de la I1 de 2021.`,
  refs: [] },

{ id: 'vf-traslacion', bloque: 'II', dif: 1, temas: ['invariancia'],
  afirmacion: r`Si $E$ es medible y $h\in\mathbb{R}^d$, entonces $E+h$ es medible y $m(E+h)=m(E)$.`,
  veredicto: 'Cierto',
  razon: [
    r`La traslación manda cubos en cubos del mismo volumen, luego $m_*(A+h)=m_*(A)$ para **todo** $A$ (los recubrimientos se corresponden uno a uno).`,
    r`Para la medibilidad: si $\mathcal{O}\supset E$ es abierto con $m_*(\mathcal{O}\smallsetminus E)\le\varepsilon$, entonces $\mathcal{O}+h$ es abierto, contiene a $E+h$, y $(\mathcal{O}+h)\smallsetminus(E+h)=(\mathcal{O}\smallsetminus E)+h$ tiene la misma medida exterior. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La invariancia por traslaciones es lo que hace funcionar la construcción de Vitali — y por tanto lo que garantiza que **no** exista una medida aditiva numerable, invariante y definida en todos los conjuntos.`,
  refs: [] },

/* ---------------------------------------------------------- bloque III */

{ id: 'vf-continua-medible', bloque: 'III', dif: 1, temas: ['medibilidad'],
  afirmacion: r`Toda función continua $f:\mathbb{R}^d\to\mathbb{R}$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Para todo $a$, el conjunto $\lbrace f<a\rbrace=f^{-1}\big((-\infty,a)\big)$ es la preimagen de un abierto por una función continua, luego es **abierto**.`,
    r`Los abiertos son medibles ([[prop-3-1]]), así que se cumple [[def-funcion-medible]]. $\blacksquare$`
  ],
  hipotesisQueFalta: r`El recíproco es rotundamente falso: $\chi_{\mathbb{Q}}$ es medible y discontinua en **todos** los puntos. La medibilidad es una condición mucho más débil que la continuidad.`,
  refs: ['def-funcion-medible', 'prop-3-1'] },

{ id: 'vf-medible-ctp-continua', bloque: 'III', dif: 3, temas: ['medibilidad', 'ctp', 'lusin'],
  afirmacion: r`Toda función medible es continua en casi todo punto.`,
  veredicto: 'Falso',
  razon: [
    r`$f=\chi_{\mathbb{Q}}$ es medible ($\lbrace f<a\rbrace$ es $\emptyset$, $\mathbb{R}\smallsetminus\mathbb{Q}$ o $\mathbb{R}$ según $a$), y es **discontinua en todo punto**: todo entorno de cualquier $x$ contiene racionales e irracionales.`,
    r`El conjunto de puntos de continuidad es vacío, que desde luego no es "casi todo".`
  ],
  hipotesisQueFalta: r`Lo que sí dice [[thm-4.5|Lusin]] es distinto y hay que citarlo bien: para todo $\varepsilon>0$ existe un **cerrado** $F_\varepsilon$ con $m(E\smallsetminus F_\varepsilon)\le\varepsilon$ tal que **la restricción $f|_{F_\varepsilon}$ es continua**. Con $\chi_{\mathbb{Q}}$ en $[0,1]$: $F_\varepsilon$ es un cerrado de irracionales y ahí la restricción es constante $0$, luego continua — aunque $\chi_{\mathbb{Q}}$ no sea continua en ningún punto de $F_\varepsilon$.`,
  refs: ['thm-4.5'] },

{ id: 'vf-lusin-restriccion', bloque: 'III', dif: 4, temas: ['lusin', 'littlewood'],
  afirmacion: r`El teorema de Lusin dice que, quitando un conjunto de medida $\le\varepsilon$, la función $f$ es **continua en cada punto** del cerrado que queda.`,
  veredicto: 'Falso',
  razon: [
    r`[[thm-4.5|Lusin]] dice que $f|_{F_\varepsilon}$ —la **restricción**, con la topología de $F_\varepsilon$— es continua, que es estrictamente más débil.`,
    r`$f=\chi_{\mathbb{Q}}$ en $[0,1]$: tomando $F_\varepsilon\subset[0,1]\smallsetminus\mathbb{Q}$ cerrado con $m(F_\varepsilon)\ge1-\varepsilon$, la restricción $f|_{F_\varepsilon}\equiv0$ es continua. Pero $f$ **no** es continua en ningún punto de $F_\varepsilon$ como función de $\mathbb{R}$: en todo entorno hay racionales, donde vale $1$.`
  ],
  hipotesisQueFalta: r`Es la confusión más habitual del bloque (III), y cuesta puntos porque se está enunciando mal un teorema. Distingue siempre: *"$f|_F$ continua"* $\ne$ *"$f$ continua en los puntos de $F$"*.`,
  refs: ['thm-4.5'] },

{ id: 'vf-composicion-buena', bloque: 'III', dif: 2, temas: ['medibilidad'],
  afirmacion: r`Si $f$ es medible y $\Phi$ es continua, entonces $\Phi\circ f$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Para todo abierto $\mathcal{U}$, $(\Phi\circ f)^{-1}(\mathcal{U})=f^{-1}\big(\Phi^{-1}(\mathcal{U})\big)$ y $\Phi^{-1}(\mathcal{U})$ es **abierto** por continuidad.`,
    r`Y la preimagen de un abierto por una función medible es medible (es una de las formas equivalentes de [[def-funcion-medible]]). $\blacksquare$`
  ],
  hipotesisQueFalta: r`**El orden importa.** $f\circ\Phi$ con $f$ medible y $\Phi$ continua puede **no** ser medible (Ejercicio 35). La razón es que ahí haría falta que $\Phi^{-1}$ de un **medible** fuera medible, y eso es falso.`,
  refs: ['def-funcion-medible'] },

{ id: 'vf-composicion-mala', bloque: 'III', dif: 4, temas: ['medibilidad', 'cantor-lebesgue'],
  afirmacion: r`Si $f$ es medible y $\Phi$ es continua, entonces $f\circ\Phi$ es medible.`,
  veredicto: 'Falso',
  razon: [
    r`Ejercicio 35. Con $\Phi(x)=x+F(x)$ ($F$ = Cantor–Lebesgue), $\Phi$ es un homeomorfismo de $[0,1]$ en $[0,2]$ que manda $\mathcal{C}$ (nulo) en un conjunto de medida $1$.`,
    r`Dentro de $\Phi(\mathcal{C})$ hay un no medible $W$; sea $E=\Phi^{-1}(W)\subset\mathcal{C}$, que es nulo, luego medible, y sea $f=\chi_{E}$, medible.`,
    r`Entonces $(f\circ\Phi^{-1})^{-1}(\lbrace1\rbrace)=\Phi(E)=W$ no es medible; escribiendo $\Psi=\Phi^{-1}$, que también es continua, $f\circ\Psi$ es **no medible**. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Pide que $f$ sea **Borel**-medible en vez de Lebesgue-medible y pasa a ser cierto para toda $\Phi$ medible, porque $\Psi^{-1}(\text{boreliano})$ sí es medible. Por eso interesa saber que las funciones **crecientes** y las **continuas por la derecha** son Borel-medibles (Ejercicios 44 y 45).`,
  refs: [] },

{ id: 'vf-limite-puntual', bloque: 'III', dif: 2, temas: ['limites', 'medibilidad'],
  afirmacion: r`Si $f_n$ son medibles y $f_n\to f$ puntualmente, entonces $f$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Es la **Propiedad 5** de §4, y la razón estructural de que exista la teoría de Lebesgue. Sale de que $\sup_n f_n$ e $\inf_n f_n$ son medibles, porque
$$\Big\lbrace\sup_n f_n>a\Big\rbrace=\bigcup_n\lbrace f_n>a\rbrace ,$$
y de ahí $\limsup$ y $\liminf$; cuando el límite existe, coinciden con él.`
  ],
  hipotesisQueFalta: r`La clase de las **continuas** no aguanta esto, y ese es el motivo por el que la integral de Riemann no tiene buenos teoremas de convergencia y la de Lebesgue sí.`,
  refs: ['def-funcion-medible'] },

{ id: 'vf-limite-continuas', bloque: 'III', dif: 1, temas: ['limites'],
  afirmacion: r`Si $f_n$ son continuas y $f_n\to f$ puntualmente, entonces $f$ es continua.`,
  veredicto: 'Falso',
  razon: [
    r`$f_n(x)=x^{n}$ en $[0,1]$: cada una es continua (es un polinomio), y
$$f(x)=\lim_n x^{n}=\begin{cases}0,&0\le x<1\\ 1,&x=1\end{cases}$$
tiene un salto en $x=1$.`,
    r`Se puede llegar mucho más lejos: hay límites puntuales de continuas discontinuos en un conjunto denso.`
  ],
  hipotesisQueFalta: r`Con convergencia **uniforme** sí es cierto. La diferencia entre puntual y uniforme es justo lo que mide [[thm-4.4|Egorov]].`,
  refs: ['thm-4.4'] },

{ id: 'vf-igual-ctp', bloque: 'III', dif: 2, temas: ['ctp', 'medibilidad'],
  afirmacion: r`Si $f$ es medible y $g=f$ en casi todo punto, entonces $g$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Sea $Z=\lbrace f\ne g\rbrace$, con $m(Z)=0$. Para todo $a$,
$$\lbrace g<a\rbrace=\big(\lbrace f<a\rbrace\smallsetminus Z\big)\ \cup\ \big(\lbrace g<a\rbrace\cap Z\big).$$`,
    r`El primer conjunto es medible; el segundo es un subconjunto de $Z$, luego nulo y medible por **completitud** ([[prop-3-2]]). La unión es medible. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Aquí es donde se ve para qué sirve la completitud de la medida de Lebesgue: con la σ-álgebra de Borel esta propiedad **sería falsa**.`,
  refs: ['prop-3-2'] },

{ id: 'vf-valor-absoluto', bloque: 'III', dif: 3, temas: ['medibilidad', 'no-medible'],
  afirmacion: r`Si $|f|$ es medible, entonces $f$ es medible.`,
  veredicto: 'Falso',
  razon: [
    r`Sea $\mathcal{N}\subset[0,1]$ el conjunto de Vitali y
$$f=\chi_{\mathcal{N}}-\chi_{[0,1]\smallsetminus\mathcal{N}} ,$$
extendida por $0$ fuera de $[0,1]$.`,
    r`Entonces $|f|=\chi_{[0,1]}$, que es medible. Pero $\lbrace f>0\rbrace=\mathcal{N}$ **no** es medible. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La implicación cierta es la contraria: $f$ medible $\Rightarrow|f|$ medible (compón con la continua $t\mapsto|t|$). Tomar valores absolutos destruye información sobre el signo, y ahí es donde se esconde el conjunto no medible.`,
  refs: [] },

{ id: 'vf-egorov-infinito', bloque: 'III', dif: 4, temas: ['littlewood', 'limites'],
  afirmacion: r`Si $f_n\to f$ puntualmente en un conjunto medible $E$, entonces para todo $\varepsilon>0$ existe $A_\varepsilon\subset E$ con $m(E\smallsetminus A_\varepsilon)\le\varepsilon$ y $f_n\to f$ uniformemente en $A_\varepsilon$.`,
  veredicto: 'Falso',
  razon: [
    r`Falta la hipótesis $m(E)<\infty$. Toma $E=\mathbb{R}$ y $f_n=\chi_{[n,n+1]}$, que converge puntualmente a $f\equiv0$.`,
    r`Para que $f_n\to0$ uniformemente en $A$ hace falta $\sup_{x\in A}|f_n(x)|\to0$, es decir $A\cap[n,n+1]=\emptyset$ a partir de cierto $n$, luego $A$ está acotado superiormente y
$$m(\mathbb{R}\smallsetminus A)=\infty>\varepsilon . \qquad\blacksquare$$`
  ],
  hipotesisQueFalta: r`Añade **$m(E)<\infty$** y es exactamente [[thm-4.4|Egorov]] (segundo principio de Littlewood: *toda sucesión convergente de funciones medibles es casi uniformemente convergente*).`,
  refs: ['thm-4.4'] },

{ id: 'vf-egorov-medida-cero', bloque: 'III', dif: 4, temas: ['littlewood', 'limites'],
  afirmacion: r`Egorov permite tomar $\varepsilon=0$: si $m(E)<\infty$ y $f_n\to f$ puntualmente en $E$, existe $A\subset E$ con $m(E\smallsetminus A)=0$ y convergencia uniforme en $A$.`,
  veredicto: 'Falso',
  razon: [
    r`$E=[0,1]$ y $f_n(x)=x^{n}$, que converge puntualmente a $f=\chi_{\lbrace1\rbrace}$.`,
    r`Si $f_n\to f$ uniformemente en $A$, entonces $\sup_{x\in A\cap[0,1)}x^{n}\to0$, lo que obliga a $\sup(A\cap[0,1))<1$, digamos $A\subset[0,1-\delta]\cup\lbrace1\rbrace$ con $\delta>0$. Entonces
$$m\big([0,1]\smallsetminus A\big)\ \ge\ \delta\ >\ 0 . \qquad\blacksquare$$`
  ],
  hipotesisQueFalta: r`El $\varepsilon$ de Egorov **no se puede llevar a cero**: hay que perder un conjunto de medida positiva, aunque tan pequeño como se quiera. Es el sentido exacto de la palabra "casi" en los principios de Littlewood.`,
  refs: ['thm-4.4'] },

{ id: 'vf-niveles-puntuales', bloque: 'III', dif: 5, temas: ['medibilidad', 'no-medible'],
  afirmacion: r`Si $\lbrace f=a\rbrace$ es medible para todo $a\in\mathbb{R}$, entonces $f$ es medible.`,
  veredicto: 'Falso',
  razon: [
    r`Sea $\mathcal{N}\subset[0,1]$ el conjunto de Vitali y define $f:\mathbb{R}\to\mathbb{R}$ que **intercambia** $\mathcal{N}$ con $\mathcal{N}+2$ y deja lo demás fijo:
$$f(x)=\begin{cases}x+2,& x\in\mathcal{N}\\ x-2,& x\in\mathcal{N}+2\\ x,&\text{en otro caso.}\end{cases}$$`,
    r`$f$ es una **biyección** de $\mathbb{R}$ (es una involución), luego $\lbrace f=a\rbrace$ tiene exactamente un punto o es vacío: **todos los conjuntos de nivel son medibles**.`,
    r`Pero $f$ no es medible: $\lbrace f<2\rbrace=\big((-\infty,2)\smallsetminus\mathcal{N}\big)\cup(\mathcal{N}+2)$, y cortando con $[0,1]$ queda $[0,1]\smallsetminus\mathcal{N}$, que no es medible. $\blacksquare$`
  ],
  hipotesisQueFalta: r`La definición pide $\lbrace f<a\rbrace$ (o $\le$, $>$, $\ge$), **no** $\lbrace f=a\rbrace$. La razón: $\lbrace f<a\rbrace=\bigcup_{b<a}\lbrace f=b\rbrace$ es una unión **no numerable**, y las σ-álgebras no se cierran por esas. Es el mismo agujero que hace falsa la afirmación "toda unión de medibles es medible".`,
  refs: ['def-funcion-medible'] },

{ id: 'vf-preimagen-medible', bloque: 'III', dif: 4, temas: ['medibilidad', 'borel'],
  afirmacion: r`Si $f:\mathbb{R}\to\mathbb{R}$ es medible y $B\subset\mathbb{R}$ es medible, entonces $f^{-1}(B)$ es medible.`,
  veredicto: 'Falso',
  razon: [
    r`Es el mismo contraejemplo del Ejercicio 35: hay $\Phi$ **continua** (luego medible) y un medible $E$ con $\Phi^{-1}(E)$ no medible.`,
    r`Con $\Phi(x)=x+F(x)$ ($F$ = Cantor–Lebesgue) y $\Psi=\Phi^{-1}$, que es continua: se toma $W\subset\Phi(\mathcal{C})$ no medible y $E=\Phi^{-1}(W)\subset\mathcal{C}$, que es nulo y por tanto **medible**. Entonces
$$\Psi^{-1}(E)=\Phi(E)=W$$
no es medible, con $\Psi$ medible (por continua) y $E$ medible.`
  ],
  hipotesisQueFalta: r`Con $B$ **boreliano** sí es cierto: es una de las formas equivalentes de [[def-funcion-medible]]. La frase correcta es *"la preimagen de un boreliano por una función medible es medible"*, y hay que decir "boreliano", no "medible".`,
  refs: ['def-funcion-medible'] },

{ id: 'vf-preimagen-borel', bloque: 'III', dif: 2, temas: ['medibilidad', 'borel'],
  afirmacion: r`Si $f:\mathbb{R}^d\to\mathbb{R}$ es medible y $B$ es boreliano, entonces $f^{-1}(B)$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Principio de la buena clase: $\mathcal{A}=\lbrace B: f^{-1}(B)\text{ medible}\rbrace$ es una σ-álgebra, porque la preimagen conmuta con complementos y uniones numerables.`,
    r`Y contiene a los abiertos: $f^{-1}\big((a,b)\big)=\lbrace f>a\rbrace\cap\lbrace f<b\rbrace$ es medible, y todo abierto de $\mathbb{R}$ es unión numerable de intervalos ([[thm-1.3]]).`,
    r`Por minimalidad de $\mathcal{B}$, $\mathcal{B}\subset\mathcal{A}$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Es el Ejercicio 45(a) con "medible" en lugar de "boreliano" a la salida. Cambiar "boreliano" por "medible" en la entrada lo vuelve **falso**.`,
  refs: ['def-funcion-medible', 'thm-1.3'] },

{ id: 'vf-simples-creciente', bloque: 'III', dif: 2, temas: ['aproximacion'],
  afirmacion: r`Toda función medible $f\ge0$ es el límite de una sucesión **creciente** de funciones simples $\varphi_k\nearrow f$.`,
  veredicto: 'Cierto',
  razon: [
    r`Es el [[thm-4.1|Teorema 4.1]]. Se trunca a altura $k$ y se rebana el eje $y$ en pasos de $2^{-k}$, redondeando siempre **hacia abajo**:
$$\varphi_k=\sum_{j}\frac{j}{2^{k}}\,\chi_{\lbrace j2^{-k}\le f<(j+1)2^{-k}\rbrace\cap B_k},\qquad j<k2^{k}.$$`,
    r`Redondear hacia abajo es lo que garantiza que los escalones **nunca bajen** al refinar, y truncar a $k$ es lo que permite tratar $f=\infty$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Para $f$ de signo cualquiera hay que renunciar a la monotonía y quedarse con $|\varphi_k|\nearrow|f|$: es el [[thm-4.2|Teorema 4.2]], que se aplica a $f^{+}$ y $f^{-}$ por separado.`,
  refs: ['thm-4.1', 'thm-4.2'] },

{ id: 'vf-monotona-medible', bloque: 'III', dif: 1, temas: ['medibilidad', 'monotonas'],
  afirmacion: r`Toda función monótona $f:\mathbb{R}\to\mathbb{R}$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Ejercicio 44. Si $f$ es creciente, $\lbrace f>a\rbrace$ está **cerrado hacia la derecha**: si $x$ está e $y\ge x$, entonces $f(y)\ge f(x)>a$.`,
    r`Un subconjunto de $\mathbb{R}$ con esa propiedad solo puede ser $\emptyset$, $\mathbb{R}$, $[c,\infty)$ o $(c,\infty)$ con $c=\inf$: en todos los casos un **intervalo**, luego boreliano. Para $f$ decreciente, aplica lo mismo a $-f$. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Sale gratis algo mejor: $f$ es **Borel**-medible. Por eso componer con una función monótona nunca da problemas de medibilidad, a diferencia de lo que pasa con una Lebesgue-medible cualquiera.`,
  refs: ['def-funcion-medible'] },

{ id: 'vf-caracteristica', bloque: 'III', dif: 1, temas: ['medibilidad'],
  afirmacion: r`$\chi_E$ es medible si y solo si $E$ es medible.`,
  veredicto: 'Cierto',
  razon: [
    r`Los conjuntos de nivel de $\chi_E$ son solo tres:
$$\lbrace\chi_E<a\rbrace=\begin{cases}\emptyset,&a\le0\\ E^{c},&0<a\le1\\ \mathbb{R}^d,&a>1 .\end{cases}$$`,
    r`Luego $\chi_E$ es medible si y solo si $E^{c}$ lo es, que por [[prop-3-4]] equivale a que $E$ lo sea. $\blacksquare$`
  ],
  hipotesisQueFalta: r`Es el puente entre conjuntos y funciones, y por eso todo contraejemplo de funciones no medibles del capítulo se construye a partir del conjunto de Vitali.`,
  refs: ['prop-3-4'] }

];

/* ============================================================
   La chuleta: lo que hay que saber de memoria al entrar

   Cada bloque puede llevar `md` (texto) y/o `tabla` ({cols, filas}).
   Nada de esto se demuestra aquí — se recuerda. Las demostraciones
   están en las secciones de teoría, a un clic.
   ============================================================ */

export const CHULETA = [
  {
    id: 'ch-medible', bloque: 'II', titulo: 'Las cuatro formas de decir «medible»',
    md: r`Son **equivalentes**, y en un problema conviene elegir la que menos trabajo dé. Las cuatro para $E\subset\mathbb{R}^d$:`,
    tabla: {
      cols: ['Forma', 'Enunciado', 'Cuándo usarla'],
      filas: [
        ['Definición', r`$\forall\varepsilon>0\ \exists\mathcal{O}$ abierto, $\mathcal{O}\supset E$, $m_*(\mathcal{O}\smallsetminus E)\le\varepsilon$`, r`Para **probar** que algo es medible desde cero`],
        [r`$G_\delta$`, r`$\exists G$ un $G_\delta$ con $E\subset G$ y $m(G\smallsetminus E)=0$`, r`Cuando hace falta un boreliano **por fuera** ([[cor-3.5]])`],
        [r`$F_\sigma$`, r`$\exists F$ un $F_\sigma$ con $F\subset E$ y $m(E\smallsetminus F)=0$`, r`Cuando hacen falta **compactos por dentro** (Ejercicio 43)`],
        ['Casi cubos', r`Si $m(E)<\infty$: $\forall\varepsilon\ \exists F$ unión **finita** de cubos con $m(E\triangle F)\le\varepsilon$`, r`Primer principio de Littlewood ([[thm-3.4]])`],
        ['Borel + nulo', r`$E=B\cup Z$ con $B$ boreliano y $m(Z)=0$`, r`Para reducir un enunciado "para todo medible" al caso boreliano`]
      ]
    }
  },
  {
    id: 'ch-mestrella', bloque: 'I', titulo: 'Las cinco propiedades de $m_*$, con sus hipótesis exactas',
    md: r`$m_*$ está definida para **todos** los conjuntos. Estas cinco valen sin pedir medibilidad; todo lo demás, no.`,
    tabla: {
      cols: ['#', 'Propiedad', 'Hipótesis'],
      filas: [
        ['1', r`$E_1\subset E_2\Rightarrow m_*(E_1)\le m_*(E_2)$`, 'ninguna ([[obs-1]])'],
        ['2', r`$m_*\big(\bigcup_j E_j\big)\le\sum_j m_*(E_j)$`, r`unión **numerable** ([[obs-2]])`],
        ['3', r`$\forall\varepsilon\ \exists\mathcal{O}\supset E$ abierto con $m_*(\mathcal{O})\le m_*(E)+\varepsilon$`, r`ninguna — **ojo**: es sobre $m_*(\mathcal{O})$, no sobre $\mathcal{O}\smallsetminus E$ ([[obs-3]])`],
        ['4', r`$d(E_1,E_2)>0\Rightarrow m_*(E_1\cup E_2)=m_*(E_1)+m_*(E_2)$`, r`**distancia positiva**, no basta disjuntos ([[obs-4]])`],
        ['5', r`$E=\bigcup_j Q_j$ casi disjunta $\Rightarrow m_*(E)=\sum_j|Q_j|$`, r`cubos **casi disjuntos** ([[obs-5]])`]
      ]
    }
  },
  {
    id: 'ch-continuidad', bloque: 'II', titulo: 'Continuidad de la medida: la hipótesis que se olvida',
    tabla: {
      cols: ['Situación', 'Conclusión', '¿Hipótesis extra?'],
      filas: [
        [r`$E_1\subset E_2\subset\cdots$ medibles`, r`$m\big(\bigcup_n E_n\big)=\lim_n m(E_n)$`, r`**Ninguna** ([[cor-3.3]](i))`],
        [r`$E_1\supset E_2\supset\cdots$ medibles`, r`$m\big(\bigcap_n E_n\big)=\lim_n m(E_n)$`, r`**$m(E_1)<\infty$** ([[cor-3.3]](ii)) — sin ella, $E_n=(n,\infty)$ la rompe`],
        [r`$E\subset F$, $m(F)<\infty$`, r`$m(F\smallsetminus E)=m(F)-m(E)$`, r`**$m(F)<\infty$**: no se resta $\infty-\infty$`],
        [r`$\sum_n m(E_n)<\infty$`, r`casi todo punto está en finitos $E_n$`, r`Borel–Cantelli (Ejercicio 16)`]
      ]
    }
  },
  {
    id: 'ch-littlewood', bloque: 'III', titulo: 'Los tres principios de Littlewood',
    tabla: {
      cols: ['Principio', 'Enunciado', 'Hipótesis'],
      filas: [
        ['1º · conjuntos', r`Todo medible es **casi** una unión finita de cubos`, r`$m(E)<\infty$ ([[thm-3.4]])`],
        ['2º · convergencia', r`Toda sucesión convergente de medibles es **casi** uniformemente convergente`, r`$m(E)<\infty$; y el $\varepsilon$ **no** se puede llevar a $0$ ([[thm-4.4]], Egorov)`],
        ['3º · funciones', r`Toda función medible es **casi** continua`, r`"casi": la **restricción** a un cerrado grande es continua ([[thm-4.5]], Lusin)`]
      ]
    }
  },
  {
    id: 'ch-invariancias', bloque: 'II', titulo: 'Cómo se mueve la medida',
    md: r`Todas valen para $m_*$ y para conjuntos **cualesquiera**; y en todas, medible se transforma en medible porque la aplicación es un homeomorfismo.`,
    tabla: {
      cols: ['Transformación', 'Efecto', 'Dónde sale'],
      filas: [
        [r`Traslación $E\mapsto E+h$`, r`$m(E+h)=m(E)$`, 'La base de Vitali'],
        [r`Dilatación $E\mapsto\delta E$, $\delta>0$`, r`$m(\delta E)=\delta^{d}m(E)$ — **con exponente $d$**`, 'El exponente de Brunn–Minkowski'],
        [r`Dilatación anisótropa $\alpha E$`, r`$m(\alpha E)=\alpha_1\cdots\alpha_d\,m(E)$`, 'Ejercicio 7 (temario I1 nº 7)'],
        [r`Lineal $E\mapsto L(E)$`, r`$m(L(E))=|\det L|\,m(E)$`, 'Ejercicio 8'],
        [r`Reflexión $E\mapsto-E$`, r`$m(-E)=m(E)$`, r`Caso $\delta=-1$`],
        [r`Lipschitz $T$, constante $M$`, r`$m_*(T(A))\le(M\sqrt d)^{d}m_*(A)$`, 'Ejercicio 43 (temario I1 nº 8)']
      ]
    }
  },
  {
    id: 'ch-contraejemplos', bloque: 'II', titulo: 'Los contraejemplos de bolsillo',
    md: r`Si en la prueba aparece un Cierto o Falso, la respuesta está casi siempre en esta tabla. Vale la pena saberla de memoria **con el objeto concreto**, no con la idea.`,
    tabla: {
      cols: ['Para refutar…', 'Usa…', 'Porque'],
      filas: [
        ['«nulo ⟹ numerable»', r`$\mathcal{C}$, el conjunto de Cantor`, r`$m(\mathcal{C})=0$ y $\#\mathcal{C}=2^{\aleph_0}$`],
        ['«medida positiva ⟹ contiene un intervalo»', r`$\hat{\mathcal{C}}$, un Cantor gordo`, 'cerrado, medida $>0$, interior vacío'],
        ['«disjuntos ⟹ $m_*$ aditiva»', r`$\mathcal{N}$ y $[0,1]\smallsetminus\mathcal{N}$ (Vitali)`, r`$1+1\ne1$ pero $m_*([0,1])=1$`],
        ['«todo subconjunto de un medible es medible»', r`$\mathcal{N}\subset[0,1]$`, 'Ejercicio 32: pasa en todo conjunto gordo'],
        ['«toda unión de medibles es medible»', r`$\mathcal{N}=\bigcup_{x\in\mathcal{N}}\lbrace x\rbrace$`, 'la unión no es numerable'],
        ['«$E_n\downarrow\Rightarrow m(\cap)=\lim m$»', r`$E_n=(n,\infty)$`, r`$\infty$ frente a $m(\emptyset)=0$`],
        ['«todo medible tiene un compacto casi igual»', r`$E=\mathbb{R}$`, r`falta $m(E)<\infty$ — I1 2021`],
        ['«suma de cerrados es cerrada»', r`$\mathbb{N}$ y $\lbrace-n+1/n\rbrace_{n\ge2}$`, r`$1/m\to0\notin A+B$`],
        ['«suma de nulos es nula»', r`$\mathcal{C}$ y $\mathcal{C}/2$`, r`$\mathcal{C}+\mathcal{C}/2\supset[0,1]$`],
        ['«imagen continua de medible es medible»', r`$x+F(x)$ con $F$ = Cantor–Lebesgue`, r`manda un nulo en medida $1$`],
        ['«medible ⟹ continua c.t.p.»', r`$\chi_{\mathbb{Q}}$`, 'discontinua en todo punto'],
        ['«límite puntual de continuas es continua»', r`$x^{n}$ en $[0,1]$`, 'salta en $x=1$'],
        ['«Egorov con $\\varepsilon=0$»', r`$x^{n}$ en $[0,1]$`, 'hay que perder medida positiva'],
        ['«$|f|$ medible ⟹ $f$ medible»', r`$\chi_{\mathcal{N}}-\chi_{[0,1]\smallsetminus\mathcal{N}}$`, r`$|f|=\chi_{[0,1]}$`],
        ['«medible ⟹ boreliano»', r`subconjuntos de $\mathcal{C}$`, r`$2^{2^{\aleph_0}}>2^{\aleph_0}$`]
      ]
    }
  },
  {
    id: 'ch-constantes', bloque: 'I', titulo: 'Las constantes y cotas que hay que tener en la mano',
    tabla: {
      cols: ['Objeto', 'Valor', 'Para qué'],
      filas: [
        [r`Diámetro de un cubo de lado $\ell$ en $\mathbb{R}^d$`, r`$\sqrt d\,\ell$`, 'Aparece en 1.4, en Lipschitz y en distancia positiva'],
        [r`Volumen de un cubo de lado $\ell$`, r`$\ell^{d}$`, r`El exponente $d$ de las dilataciones`],
        [r`Reparto de un presupuesto $\varepsilon$`, r`$\varepsilon2^{-j}$, con $\sum_j\varepsilon2^{-j}=\varepsilon$`, 'Todo conjunto numerable es nulo'],
        [r`Cantor tras $k$ pasos`, r`$2^{k}$ intervalos de longitud $3^{-k}$; total $(2/3)^{k}$`, r`$m(\mathcal{C})=0$`],
        [r`Cantor gordo`, r`$m(\hat{\mathcal{C}})=1-\sum_{k\ge1}2^{k-1}\ell_k$`, 'Medida positiva sin interior'],
        [r`Cubo diádico de generación $k$ dentro de $B_\varepsilon(x)$`, r`hace falta $\sqrt d\,2^{-k}<\varepsilon$`, 'Por qué el Teorema 1.4 necesita que $\mathcal{O}$ sea abierto']
      ]
    }
  },
  {
    id: 'ch-arranques', bloque: 'II', titulo: 'Por dónde empezar según lo que te pidan',
    tabla: {
      cols: ['Si te piden…', 'Empieza por…'],
      filas: [
        ['Probar que $E$ es nulo', r`Cubrir con $\varepsilon2^{-j}$, o atrapar $E\subset A_k$ con $m(A_k)\to0$`],
        ['Probar que $E$ es medible', r`Definición con un abierto; o exhibir $E$ = boreliano $\pm$ nulo; o ver que $m_*(E)=0$`],
        ['Probar que $E$ **no** es medible', r`Trasladados disjuntos que no caben (Vitali), o suponer medible y contradecir`],
        ['Calcular $m(E)$ exactamente', r`Partir en trozos **disjuntos** medibles y sumar ([[thm-3.2]]); o pasar al límite con [[cor-3.3]]`],
        ['Probar que $f$ es medible', r`Mirar $\lbrace f>a\rbrace$; o escribir $f$ como límite puntual de cosas medibles`],
        ['"Existe $x$ tal que la medida…"', r`Función de distribución $g(x)=m(E\cap(-\infty,x))$ y Bolzano (Ejercicio 42)`],
        ['Algo "para todo boreliano"', r`Principio de la buena clase: $\mathcal{A}=\lbrace E:\text{funciona}\rbrace$ es σ-álgebra y contiene los abiertos`],
        ['Convergencia c.t.p. a partir de medidas pequeñas', r`Borel–Cantelli con $\sum_n m(E_n)<\infty$`],
        ['Pasar de "casi" a "en casi todo punto"', r`Lusin/Egorov con $\varepsilon=2^{-n}$ más Borel–Cantelli (Ejercicio 18)`]
      ]
    }
  },
  {
    id: 'ch-formato', bloque: 'I', titulo: 'El formato de la prueba, según las dos I1 anteriores',
    md: r`- **I1 2020:** 3 problemas de 20 puntos, 10:00–11:20 (**80 minutos**). Todos de demostración larga.
- **I1 2021:** 4 problemas — 15, 15, 12 y 18 puntos (**60 en total**). El **Problema 1 fue "Cierto o falso"**, tres apartados de 5 puntos.

El enunciado del Cierto o Falso, literal: *«Determine si el enunciado es Cierto o Falso. Si es cierto, demuéstrelo; si es falso, dé un contraejemplo.»*

Dos consecuencias prácticas:

1. **Un veredicto sin justificación no vale nada.** "Falso" a secas es cero puntos; hace falta el contraejemplo, y hace falta comprobar que el contraejemplo cumple lo que se le pide.
2. El profesor puntúa que digas **qué hipótesis falta**. En la solución oficial de 2021 aparece literalmente: *«El enunciado sí es cierto si además se pide $m(E)<\infty$»*. Esa frase es gratis y la escribe muy poca gente.`
  }
];

/* ============================================================
   Los errores que cuestan puntos

   Sacados de las notas del profesor en las soluciones oficiales
   (content/pruebas.js) y de los campos `trampa` del contenido.
   `gravedad`: 3 = te tumba el problema entero, 1 = te quita medio punto.
   ============================================================ */

export const ERRORES = [
  { id: 'er-cor33', gravedad: 3, bloque: 'II',
    que: r`Aplicar la parte **decreciente** de la continuidad de la medida sin comprobar que $m(E_1)<\infty$.`,
    porQue: r`El [[cor-3.3|Corolario 3.3(ii)]] es falso sin esa hipótesis: $E_n=(n,\infty)$ decrece a $\emptyset$ con $m(E_n)=\infty$ para todo $n$.`,
    comoSeArregla: r`Escribe explícitamente la línea "*como $E_1\subset Q$ acotado, $m(E_1)<\infty$*" antes de pasar al límite. Si no puedes escribirla, el argumento no vale.`,
    donde: ['Ejercicio 5 (temario nº 3)', 'Ejercicio 42 (temario nº 6)'] },

  { id: 'er-obs3', gravedad: 3, bloque: 'I',
    que: r`Confundir $m_*(\mathcal{O})\le m_*(E)+\varepsilon$ (Observación 3, vale para **todo** $E$) con $m_*(\mathcal{O}\smallsetminus E)\le\varepsilon$ (definición de **medible**).`,
    porQue: r`Si la segunda valiera para todo $E$, todo conjunto sería medible y el conjunto de Vitali no existiría.`,
    comoSeArregla: r`Antes de escribir $\mathcal{O}\smallsetminus E$, pregúntate si ya sabes que $E$ es medible. Si lo estás **probando**, no puedes usarlo.`,
    donde: ['Todo §1.3', 'I1 2020, Problema 1'] },

  { id: 'er-subaditiva', gravedad: 3, bloque: 'I',
    que: r`Usar subaditividad ($\le$) donde el problema necesita aditividad ($=$).`,
    porQue: r`La subaditividad es gratis y casi nunca basta: da la desigualdad en el sentido inútil. La aditividad exige **disjunción** y **medibilidad** ([[thm-3.2]]) o **distancia positiva** ([[obs-4]]).`,
    comoSeArregla: r`Cada vez que escribas "$=$" entre una medida y una suma, di en el margen por qué: *disjuntos y medibles*, o *distancia positiva*, o *casi disjuntos*.`,
    donde: ['Ejercicio 4 (temario nº 1)', 'Ejercicio 33 (temario nº 11)'] },

  { id: 'er-numerable', gravedad: 2, bloque: 'II',
    que: r`Decir "unión de medibles es medible" sin la palabra **numerable**.`,
    porQue: r`Toda unión arbitraria de puntos es una unión de medibles, y el conjunto de Vitali es una de ellas.`,
    comoSeArregla: r`La palabra "numerable" es parte del enunciado de [[prop-3-3]]. Escríbela siempre; cuesta cero y es lo que separa una σ-álgebra de nada.`,
    donde: ['Ejercicio 43 (temario nº 8)', 'Ejercicio 41 (temario nº 5)'] },

  { id: 'er-lusin', gravedad: 2, bloque: 'III',
    que: r`Enunciar Lusin como "$f$ es continua en los puntos de $F_\varepsilon$".`,
    porQue: r`[[thm-4.5|Lusin]] dice que la **restricción** $f|_{F_\varepsilon}$ es continua, que es más débil. Con $\chi_{\mathbb{Q}}$: la restricción a un cerrado de irracionales es constante $0$ y continua, pero $\chi_{\mathbb{Q}}$ no es continua en ningún punto.`,
    comoSeArregla: r`Escribe siempre la barra: $f|_{F_\varepsilon}$. Es un carácter y evita el error entero.`,
    donde: ['Ejercicio 18 (temario nº 12)'] },

  { id: 'er-egorov', gravedad: 2, bloque: 'III',
    que: r`Usar Egorov donde hace falta Lusin, o al revés.`,
    porQue: r`Egorov fabrica convergencia **uniforme**; Lusin fabrica **continuidad**. Para el Ejercicio 18 (medibles son límites c.t.p. de continuas) hace falta Lusin: Egorov no produce funciones continuas por ningún lado.`,
    comoSeArregla: r`Pregúntate qué te falta en la conclusión. ¿Uniformidad? Egorov. ¿Continuidad? Lusin. Los dos piden $m(E)<\infty$.`,
    donde: ['Ejercicio 18 (temario nº 12)'] },

  { id: 'er-dilatacion', gravedad: 2, bloque: 'II',
    que: r`Escribir $m(\delta E)=\delta\,m(E)$ en $\mathbb{R}^d$.`,
    porQue: r`El factor correcto es $\delta^{d}$: un cubo de lado $\ell$ se convierte en uno de lado $\delta\ell$ y el volumen es $\ell^{d}$.`,
    comoSeArregla: r`Comprueba con $E=[0,1]^d$ y $\delta=2$ antes de seguir. Tarda tres segundos.`,
    donde: ['Ejercicio 7 (temario nº 7)', 'I1 2021, Problema 1(a)'] },

  { id: 'er-restar', gravedad: 3, bloque: 'II',
    que: r`Restar medidas sin comprobar que son finitas: $m(F\smallsetminus E)=m(F)-m(E)$.`,
    porQue: r`Con $m(F)=\infty$ la resta no significa nada. Es el mismo error que $\infty-\infty$.`,
    comoSeArregla: r`Antes de restar, escribe por qué $m(F)<\infty$ (acotado, contenido en $[0,1]$, hipótesis del enunciado…).`,
    donde: ['Ejercicio 4 (temario nº 1)', 'Ejercicio 26'] },

  { id: 'er-borel', gravedad: 2, bloque: 'II',
    que: r`Tratar "medible Lebesgue" y "boreliano" como sinónimos.`,
    porQue: r`$\mathcal{B}\subsetneq\mathcal{L}$ estrictamente, y de eso dependen tres resultados del temario: el Ejercicio 45(a) funciona con Borel y **no** con Lebesgue; la composición $f\circ\Phi$ falla por lo mismo; y el Ejercicio 40 es literalmente medir esa diferencia.`,
    comoSeArregla: r`Cuando uses **minimalidad** ("$\mathcal{B}$ es la más pequeña que…"), solo puedes concluir sobre borelianos. $\mathcal{L}$ no es minimal.`,
    donde: ['Ejercicio 40 (temario nº 4)', 'Ejercicio 45 (temario nº 14)'] },

  { id: 'er-imagen', gravedad: 3, bloque: 'II',
    que: r`Confundir imagen $T(E)$ con preimagen $T^{-1}(E)$.`,
    porQue: r`Se comportan al revés. Las **preimágenes** conmutan con complementos y uniones, así que se portan bien con σ-álgebras; las **imágenes** no. Por eso el Ejercicio 8 del temario pide Lipschitz y el Ejercicio 14 se conforma con continua.`,
    comoSeArregla: r`Si en el enunciado aparece $T(E)$, prepárate a partir $E$ en compactos más un nulo. Si aparece $T^{-1}(B)$, prepara la buena clase.`,
    donde: ['Ejercicio 43 (temario nº 8)', 'Ejercicio 45 (temario nº 14)'] },

  { id: 'er-composicion', gravedad: 2, bloque: 'III',
    que: r`Decir que la composición de medible con continua es medible sin fijarse en el orden.`,
    porQue: r`$\Phi\circ f$ (continua **por fuera**) sí es medible. $f\circ\Phi$ (continua **por dentro**) puede no serlo: Ejercicio 35.`,
    comoSeArregla: r`Regla mnemotécnica: lo continuo tiene que ir **por fuera**. Si va por dentro, hace falta que $f$ sea **Borel**-medible.`,
    donde: ['Ejercicio 44 (temario nº 13)', 'Ejercicio 45 (temario nº 14)'] },

  { id: 'er-niveles', gravedad: 2, bloque: 'III',
    que: r`"Comprobar" la medibilidad de $f$ viendo que $\lbrace f=a\rbrace$ es medible para todo $a$.`,
    porQue: r`No basta: $\lbrace f<a\rbrace=\bigcup_{b<a}\lbrace f=b\rbrace$ es una unión **no numerable**. Hay biyecciones de $\mathbb{R}$ no medibles con todos los conjuntos de nivel unipuntuales.`,
    comoSeArregla: r`Usa una de las cuatro formas de la definición: $<$, $\le$, $>$ o $\ge$. Nunca $=$.`,
    donde: ['§1.4'] },

  { id: 'er-punto', gravedad: 1, bloque: 'II',
    que: r`Partir un conjunto en trozos y olvidar el borde: $m(E)=m(E\cap(-\infty,x))+m(E\cap(x,\infty))$.`,
    porQue: r`Falta $E\cap\lbrace x\rbrace$. Da $0$, pero hay que **decir** que da $0$, porque es donde se usa que un punto es nulo.`,
    comoSeArregla: r`Escribe los tres trozos y anota "el de en medio es nulo". Una línea.`,
    donde: ['Ejercicio 42 (temario nº 6)'] },

  { id: 'er-uniforme', gravedad: 2, bloque: 'II',
    que: r`Usar continuidad **uniforme** en un conjunto que no es compacto.`,
    porQue: r`Una función continua en $\mathbb{R}$ no tiene por qué ser uniformemente continua ($x^2$ no lo es). El paso $[-N,N]\to\mathbb{R}$ hay que darlo por unión numerable de nulos, no alargando el argumento.`,
    comoSeArregla: r`Trabaja en $[-N,N]$, concluye ahí, y remata con $\mathbb{R}=\bigcup_N[-N,N]$ más [[obs-2]].`,
    donde: ['Ejercicio 37 (temario nº 9)'] },

  { id: 'er-intervalo', gravedad: 2, bloque: 'I',
    que: r`Deducir "mide cero" de "no contiene intervalos", o "contiene un intervalo" de "mide más que cero".`,
    porQue: r`Las dos son falsas y el mismo objeto las mata: el Cantor gordo es cerrado, no contiene intervalos y tiene medida positiva.`,
    comoSeArregla: r`Lo único cierto en esa dirección: nulo $\Rightarrow$ interior vacío. Y para conjuntos **abiertos**, no vacío $\Rightarrow$ medida positiva.`,
    donde: ['Ejercicio 4 (temario nº 1)'] },

  { id: 'er-infimo', gravedad: 1, bloque: 'I',
    que: r`Tratar el ínfimo de la definición de $m_*$ como si fuera un mínimo alcanzado.`,
    porQue: r`No hay ningún recubrimiento óptimo en general, y no hay ningún abierto $\mathcal{O}\supset E$ con $m(\mathcal{O})=m_*(E)$ cuando $E$ es compacto de interior no vacío.`,
    comoSeArregla: r`Escribe siempre "*existe un recubrimiento con $\sum_j|Q_j|\le m_*(E)+\varepsilon$*" y arrastra el $\varepsilon$ hasta el final.`,
    donde: ['§1.2 entero'] },

  { id: 'er-veredicto', gravedad: 3, bloque: 'I',
    que: r`En un Cierto o Falso, dar el veredicto sin demostración ni contraejemplo.`,
    porQue: r`El enunciado del profesor lo pide explícitamente: *"si es cierto, demuéstrelo; si es falso, dé un contraejemplo"*. Un "Falso" solo vale cero.`,
    comoSeArregla: r`Contraejemplo = objeto concreto **más** la comprobación de que cumple la hipótesis y falla la conclusión. Y si sabes qué hipótesis falta, dilo: en 2021 el profesor lo escribió en su propia pauta.`,
    donde: ['I1 2021, Problema 1'] },

  { id: 'er-hipotesis', gravedad: 2, bloque: 'II',
    que: r`No decir **dónde** se usa cada hipótesis del enunciado.`,
    porQue: r`Media docena de ejercicios del temario existen precisamente para aislar una hipótesis (el 3, el 5, el 6). Un corrector que no ve la hipótesis usada asume que no la has entendido.`,
    comoSeArregla: r`Al terminar, relee el enunciado y marca cada hipótesis. Si alguna no aparece en tu demostración, o sobra (raro) o te has equivocado (probable).`,
    donde: ['Todo el temario'] }
];

/* ============================================================
   API
   ============================================================ */

/** Un item de la ruta por su número del temario (1..14). */
export function itemRuta(i) {
  return RUTA.find(x => x.i === Number(i)) || null;
}

/** Los Cierto o Falso de un bloque ('I', 'II', 'III'), o todos. */
export function vfDeBloque(b) {
  return b ? VF.filter(v => v.bloque === b) : VF.slice();
}

/** Cuántos ejercicios distintos de `content/ejercicios.js` toca el temario. */
export const EJS_DEL_TEMARIO = [...new Set(RUTA.flatMap(x => x.ejs))].sort((a, b) => a - b);

export const TOTAL_VF = VF.length;
