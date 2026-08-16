/* §5 — La desigualdad de Brunn–Minkowski (Stein & Shakarchi, Cap. 1) */
const r = String.raw;

export default {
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

    { t: 'viz', name: 'minkowski', titulo: 'Una copia de $B$ en cada punto de $A$',
      pie: 'Los dos conjuntos son polígonos **convexos**, y por eso el dibujo es exacto y no muestreado: para convexos $A+B$ es la envolvente convexa de las sumas de vértices. Al girar $B$ hasta alinearlo con $A$ —mismo tamaño, misma área, ahora homotético— las dos barras se igualan solas. Y ojo con creer que la suma se porta bien: con $A = \\mathcal{C}$ y $B = \\mathcal{C}/2$, dos conjuntos de medida **cero**, se obtiene $A+B \\supset [0,1]$ (Ejercicio 20).' },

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
