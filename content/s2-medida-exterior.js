/* §2 — La medida exterior (Stein & Shakarchi, Cap. 1) */
const r = String.raw;

export default {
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

    { t: 'viz', name: 'cubrir', titulo: 'La subasta de los recubrimientos',
      pie: 'Cada recubrimiento es una propuesta y su precio es $\\sum_j |Q_j|$. Al afinar la malla la factura baja hacia el área de $E$ y no la alcanza nunca: eso es un ínfimo y no un mínimo. Y la rejilla es solo una familia de recubrimientos entre todas las que valen.' },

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

    { t: 'viz', name: 'epsilon', titulo: 'El truco del $\\varepsilon 2^{-j}$',
      pie: 'El mismo movimiento reaparece en la Observación 3, en la Propiedad 3, en el Teorema 3.2, en Egorov y en Lusin: aprenderlo una vez es aprenderse media docena de demostraciones. Aquí se ve además por qué $m_*(\\mathbb{Q}\\cap[0,1]) = 0$ — denso y de medida nula a la vez.' },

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

    { t: 'viz', name: 'distancia', titulo: 'Por qué «disjuntos» no basta',
      pie: 'Los cubos rojos, los que tocan a los dos conjuntos a la vez, son los que impiden repartir la factura. Con $d > 0$ desaparecen en cuanto $\\operatorname{diam}(Q) < d$. Con $d = 0$ vuelven y ya no se van — y hay conjuntos disjuntos, como los racionales y los irracionales de $[0,1]$, donde además la aditividad es genuinamente falsa.' },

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
