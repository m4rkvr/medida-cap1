/* §3 — Conjuntos medibles y la medida de Lebesgue (Stein & Shakarchi, Cap. 1) */
const r = String.raw;

export default {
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

    { t: 'viz', name: 'hiperbola', titulo: 'Por qué uno tiene que ser compacto',
      pie: 'La rama de $xy=1$ y el eje $x$ son cerrados y disjuntos, y su distancia es cero. Aléjate y mira el hueco $1/x$ bajar sin llegar nunca: eso es un ínfimo que no se alcanza. Con un trozo **acotado** de la rama sí hay mínimo, y está en el extremo — que es lo que la compacidad garantiza.' },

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

    { t: 'viz', name: 'continuidad', titulo: 'Creciente siempre; decreciente, con condiciones',
      pie: 'En (i) los anillos $G_k = E_k \\smallsetminus E_{k-1}$ convierten la sucesión creciente en una unión disjunta, y entonces $m(E_N)$ no es más que una suma parcial de una serie convergente. En (ii) los $E_k = (k,\\infty)$ miden todos infinito y su intersección es vacía: el límite de las medidas es ∞ y la medida del límite es 0.' },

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

    { t: 'viz', name: 'littlewood', titulo: 'Casi una unión finita de cubos',
      pie: 'Fíjate en que la mancha roja **no se va a cero**: se queda pegada al collar $O \\smallsetminus E$. Es exactamente lo que dice el apartado (iv) — la diferencia simétrica es $\\le \\varepsilon$, no nula — y ese ε lo eliges tú antes, al elegir el abierto $O$; el $N$ sale después.' },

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

    { t: 'viz', name: 'invariancia', titulo: 'Las tres invariancias y el cubo testigo',
      pie: 'Las tres transformaciones llevan cubos en cubos, así que llevan recubrimientos en recubrimientos y $m_*$ ni se entera. Lo único que cambia es el lado del cubo de llegada: igual al trasladar y al reflejar, multiplicado por $\\delta$ al dilatar — y de ahí el $\\delta^d$.' },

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
