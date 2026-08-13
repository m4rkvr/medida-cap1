/* ============================================================
   content/pruebas.js — pruebas pasadas de MAT2535 / 253I

   Transcritas de los PDF de `nk_pruebas_pasadas/` (soluciones
   oficiales del curso, escritas por el profesor). El texto de los
   enunciados y de las soluciones es SUYO: aquí solo se pasa a
   LaTeX y se parte en pasos para poder leerlo por trozos.

   Cuando hace falta añadir algo que no está en el original —una
   errata, una aclaración— va en el campo `nota` de la solución,
   marcado aparte, para que nunca se confunda con lo que escribió
   el profesor.

   El volcado de los PDF se hace con `nk_pruebas_pasadas/extraer.py`.
   ============================================================ */

const r = String.raw;

export const PRUEBAS = [

/* ────────────────────────────────────────────────────────────
   INTERROGACIÓN 1 · Primer semestre 2020
   ──────────────────────────────────────────────────────────── */
{
  id: 'i1-2020-1',
  titulo: 'Interrogación 1',
  periodo: 'Primer semestre 2020',
  anio: 2020,
  fecha: '15 de abril de 2020',
  horario: '10:00–11:20',
  profesor: 'Nikola Kamburov',
  ayudante: 'Ignacio Tejeda',
  fuente: 'i1_solucion_2020-01.pdf',
  problemas: [
    {
      id: '2020-1.1', n: 1, pts: 20,
      titulo: 'Un criterio de medibilidad por recubrimientos con cubos',
      temas: ['medibilidad', 'medida-exterior', 'recubrimientos'],
      usa: ['thm-3.4', 'prop-3-1', 'cor-3.3'],
      enunciado: r`Demuestre que si un conjunto $E \subseteq \R^d$ satisface:

- para todo $\varepsilon > 0$ existe un recubrimiento contable de $E$ con cubos cerrados $E \subseteq \bigcup_{k=1}^{\infty} Q_k$, para el cual
$$m_*\left(\bigcup_{k=1}^{\infty} Q_k \setminus E\right) < \varepsilon,$$

entonces $E$ es medible.`,
      soluciones: [
        {
          etq: 'Solución',
          pasos: [
            r`Para todo $n \in \N$ sea $F_n := \bigcup_k Q_{k,n}$ un recubrimiento contable de $E$ con cubos para el cual $m_*(F_n \setminus E) < 1/n$.`,
            r`Entonces $F_n$ es medible (de hecho conjunto de Borel) y por eso, también $F := \bigcap_n F_n$ es un conjunto medible (Borel) que contiene $E$.`,
            r`Además, ya que $F \setminus E \subseteq F_n \setminus E$, tenemos por monotonicidad
$$m_*(F \setminus E) \le m_*(F_n \setminus E) < \frac{1}{n} \quad \text{para todo } n \in \N,$$
así que $F \setminus E$ tiene medida exterior de Lebesgue nula.`,
            r`Entonces $F \setminus E$ es medible y concluimos que
$$E = F \setminus (F \setminus E)$$
es medible siendo una diferencia de conjuntos medibles. $\blacksquare$`
          ]
        },
        {
          etq: 'Solución alternativa',
          pasos: [
            r`Fije $\varepsilon > 0$. Sabemos que la unión contable de los cubos cerrados del recubrimiento $F := \bigcup_{k=1}^{\infty} Q_k$ es un conjunto medible.`,
            r`Por eso existe un conjunto abierto $\Ocal \supseteq F$ tal que $m_*(\Ocal \setminus F) < \varepsilon$.`,
            r`Ahora, por subaditividad
$$m_*(\Ocal \setminus E) \le m_*(\Ocal \setminus F) + m_*(F \setminus E) < \varepsilon + \varepsilon = 2\varepsilon,$$
así que concluimos que $E$ es medible. $\blacksquare$`
          ]
        }
      ]
    },

    {
      id: '2020-1.2', n: 2, pts: 20,
      titulo: 'La medida exterior no cambia si se recubre con rectángulos',
      temas: ['medida-exterior', 'recubrimientos', 'aditividad'],
      usa: ['thm-1.4', 'obs-1', 'def-rectangulo'],
      enunciado: r`Para todo conjunto $E \subseteq \R^d$ defina
$$m_*^{\mathcal{R}}(E) := \inf\left\lbrace \sum_{k=1}^{\infty} |R_k| \right\rbrace,$$
donde el ínfimo se toma sobre todos los recubrimientos contables de $E \subseteq \bigcup_{k=1}^{\infty} R_k$ con rectángulos cerrados.

Demuestre que $m_*^{\mathcal{R}}(E) = m_*(E)$, donde $m_*$ es la usual medida exterior de Lebesgue (definida por recubrimientos con cubos).`,
      soluciones: [
        {
          etq: 'Solución',
          pasos: [
            r`Ya que cubos son casos particulares de rectángulos, notamos inmediatamente que
$$m_*^{\mathcal{R}}(E) \le m_*(E).$$`,
            r`Por otro lado, dado $\varepsilon > 0$, elija un recubrimiento contable de $E$ con rectángulos $\lbrace R_k \rbrace_{k=1}^{\infty}$, $E \subseteq \bigcup_k R_k$ donde
$$m_*^{\mathcal{R}}(E) + \varepsilon \ge \sum_{k=1}^{\infty} |R_k|.$$`,
            r`Pues sabemos que $|R_k| = m_*(R_k)$, existe un recubrimiento contable con cubos $\lbrace Q_{k,n} \rbrace_{n=1}^{\infty}$ de $R_k \subseteq \bigcup_n Q_{k,n}$ tal que
$$|R_k| + \frac{\varepsilon}{2^k} \ge \sum_{n=1}^{\infty} |Q_{k,n}|.$$`,
            r`Ahora, $\lbrace Q_{k,n} \rbrace_{(k,n) \in \N^2}$ es un recubrimiento contable de $E$ con cubos, entonces
$$m_*(E) \le \sum_{(k,n) \in \N^2} |Q_{k,n}| = \sum_{k=1}^{\infty}\sum_{n=1}^{\infty} |Q_{k,n}| \le \sum_{k=1}^{\infty}\left(|R_k| + \frac{\varepsilon}{2^k}\right) \le \left(m_*^{\mathcal{R}}(E) + \varepsilon\right) + \varepsilon = m_*^{\mathcal{R}}(E) + 2\varepsilon.$$`,
            r`Ya que $\varepsilon > 0$ es arbitrario, tenemos también $m_*(E) \le m_*^{\mathcal{R}}(E)$. $\blacksquare$`
          ]
        }
      ]
    },

    {
      id: '2020-1.3', n: 3, pts: 20,
      titulo: 'Ninguna función continua es la indicatriz de $[0,1]$ c.t.p.',
      temas: ['ctp', 'valor-intermedio', 'medida-cero'],
      usa: ['thm-4.1'],
      enunciado: r`Demuestre que no existe una función continua $f : \R \to \R$, tal que
$$f = \chi_{[0,1]} \quad \text{c.t.p.}$$`,
      soluciones: [
        {
          etq: 'Solución',
          pasos: [
            r`Suponga que existe tal función $f$. Entonces hay puntos $a < 0 < b < 1$ donde $f(a) = 0$ y $f(b) = 1$.`,
            r`Ahora, el Teorema de Valor Intermedio dice que para todo $t \in (0,1)$ existe un $c_t \in (a,b)$ tal que $f(c_t) = t$.`,
            r`Por eso, el conjunto $\Ocal := f^{-1}\big((0,1)\big)$ no es vacío y es abierto, ya que $f$ es continua. En particular $\Ocal$ contiene un intervalo abierto, así que $m(\Ocal) > 0$.`,
            r`Pero, por otro lado, tenemos
$$m(\Ocal) = m\big(\lbrace 0 < f < 1 \rbrace\big) = m\big(\lbrace 0 < \chi_{[0,1]} < 1 \rbrace\big) = 0,$$
llegando a una contradicción. $\blacksquare$`
          ]
        }
      ]
    }
  ]
},

/* ────────────────────────────────────────────────────────────
   INTERROGACIÓN 1 · Primer semestre 2021
   ──────────────────────────────────────────────────────────── */
{
  id: 'i1-2021-1',
  titulo: 'Interrogación 1',
  periodo: 'Primer semestre 2021',
  anio: 2021,
  fecha: 'Primer semestre de 2021',
  horario: null,
  profesor: 'Nikola Kamburov',
  ayudante: 'Anibal Aravena',
  fuente: 'i1_solucion_2021-01.pdf',
  problemas: [
    {
      id: '2021-1.1', n: 1, pts: 15,
      titulo: 'Cierto o falso',
      temas: ['medida-exterior', 'invariancia', 'cantor'],
      usa: ['thm-3.2', 'obs-3', 'def-medida-exterior'],
      enunciado: r`Determine si el enunciado es **Cierto** o **Falso**. Si es cierto, demuéstrelo; si es falso, dé un contraejemplo.`,
      partes: [
        {
          id: '2021-1.1a', letra: 'a', pts: 5,
          enunciado: r`Si $E_1 \subseteq [0, 1/2)$ y $E_2 \subseteq (2,3]$, entonces
$$m_*\big((2E_1) \cup E_2\big) = 2\,m_*(E_1) + m_*(E_2).$$
($tE := \lbrace tx : x \in E \rbrace$ denota el conjunto dilatado por $t$.)`,
          soluciones: [{
            etq: 'Solución',
            veredicto: 'Cierto',
            pasos: [
              r`**Cierto.** Los subconjuntos $2E_1 \subseteq [0,1]$ y $E_2 \subseteq [2,3]$ están separados por una distancia positiva $d(2E_1, E_2) \ge 1$, entonces la medida exterior es aditiva:
$$m_*(2E_1 \cup E_2) = m_*(2E_1) + m_*(E_2).$$`,
              r`Ahora, el enunciado sigue del comportamiento de la medida exterior bajo dilataciones: $m_*(2E_1) = 2\,m_*(E_1)$. $\blacksquare$`
            ]
          }]
        },
        {
          id: '2021-1.1b', letra: 'b', pts: 5,
          enunciado: r`Si $E \subseteq \R^d$ es medible, para todo $\varepsilon > 0$, existe un subconjunto compacto $K \subseteq E$ tal que $m(E \setminus K) \le \varepsilon$.`,
          soluciones: [{
            etq: 'Solución',
            veredicto: 'Falso',
            pasos: [
              r`**Falso.** Tome $E = \R$. Sea $K \subset \R$ cualquier subconjunto compacto.`,
              r`Pues $K \subseteq [-M, M]$, para algún $M > 0$ suficientemente grande, $E \setminus K \supseteq (-\infty, -M) \cup (M, \infty)$, entonces por monotonicidad
$$m(E \setminus K) \ge m\big((-\infty,-M) \cup (M,\infty)\big) = \infty. \qquad \blacksquare$$`
            ],
            nota: r`El enunciado **sí** es cierto si además se pide $m(E) < \infty$: es la aproximación por compactos desde dentro. El contraejemplo vive exactamente en esa hipótesis que falta.`
          }]
        },
        {
          id: '2021-1.1c', letra: 'c', pts: 5,
          enunciado: r`Un conjunto medible $E \subseteq \R$ es nulo si y solo si es contable.`,
          soluciones: [{
            etq: 'Solución',
            veredicto: 'Falso',
            pasos: [
              r`**Falso.** Considere $E = \Ccal$, el conjunto (estándar) de Cantor. El conjunto no es contable, sin embargo, $m(\Ccal) = 0$. $\blacksquare$`
            ]
          }]
        }
      ]
    },

    {
      id: '2021-1.2', n: 2, pts: 15,
      titulo: 'Contenido interior de Jordan',
      temas: ['jordan', 'medida-exterior', 'cantor', 'frontera'],
      usa: ['thm-1.4', 'def-casi-disjunta'],
      enunciado: r`El **contenido interior de Jordan** $J_*(E)$ de un subconjunto $E \subseteq \R^d$ se define como
$$J_*(E) := \sup\left\lbrace \sum_{k=1}^{N} |Q_k| \;:\; \text{los cubos cerrados } \lbrace Q_k \rbrace_{k=1}^{N} \text{ son casi disjuntos y } \bigcup_{k=1}^{N} Q_k \subseteq E \right\rbrace.$$`,
      partes: [
        {
          id: '2021-1.2a', letra: 'a', pts: 3,
          enunciado: r`Pruebe que $J_*$ tiene la propiedad de monotonicidad: si $E_1 \subseteq E_2$, entonces $J_*(E_1) \le J_*(E_2)$.`,
          soluciones: [{
            etq: 'Solución',
            pasos: [
              r`Ya que cualquier colección finita, casi disjunta de cubos $\lbrace Q_k \rbrace_{k=1}^{N}$, cuya unión $\bigcup_{k=1}^{N} Q_k \subseteq E_1$, también satisface $\bigcup_{k=1}^{N} Q_k \subseteq E_2$, tenemos la desigualdad entre los supremos:
$$J_*(E_1) \le J_*(E_2). \qquad \blacksquare$$`
            ]
          }]
        },
        {
          id: '2021-1.2b', letra: 'b', pts: 8,
          enunciado: r`Demuestre que $J_*(\mathring{E}) = J_*(E)$, donde $\mathring{E}$ es el conjunto de los puntos interiores de $E \subseteq \R^d$.`,
          soluciones: [{
            etq: 'Solución',
            pasos: [
              r`Pues $\mathring{E} \subseteq E$, tenemos $J_*(\mathring{E}) \le J_*(E)$ por monotonicidad.`,
              r`Para demostrar la desigualdad opuesta, sabemos que para todo $\varepsilon > 0$ fijo existe una familia finita de cubos, casi disjuntos $\lbrace Q_k \rbrace_{k=1}^{N}$, tal que $\bigcup_{k=1}^{N} Q_k \subseteq E$ y
$$\sum_{k=1}^{N} |Q_k| \ge J_*(E) - \varepsilon. \tag{1}$$`,
              r`Ahora, en cada cubo $Q_k$ podemos encontrar un cubo concéntrico $\widetilde{Q}_k \subset Q_k$ con
$$|Q_k| > |\widetilde{Q}_k| \ge |Q_k| - \frac{\varepsilon}{N}.$$`,
              r`Además, cada punto de $\widetilde{Q}_k$ es un punto interior para $Q_k$, y así es un punto interior para $E$. Por lo tanto, $\bigcup_{k=1}^{N} \widetilde{Q}_k \subset \mathring{E}$ es una unión (casi) disjunta de cubos, entonces
$$J_*(\mathring{E}) \ge \sum_{k=1}^{N} |\widetilde{Q}_k| \ge \sum_{k=1}^{N}\left(|Q_k| - \frac{\varepsilon}{N}\right) = \sum_{k=1}^{N} |Q_k| - \varepsilon \ge J_*(E) - 2\varepsilon, \tag{2}$$
donde la última desigualdad es consecuencia de $(1)$.`,
              r`Ya que $\varepsilon > 0$ es arbitrario, estamos listos. $\blacksquare$`
            ]
          }]
        },
        {
          id: '2021-1.2c', letra: 'c', pts: 4,
          enunciado: r`Dé un ejemplo de un conjunto $E \subseteq \R^d$, para que $J_*(E) \ne m_*(E)$.`,
          soluciones: [{
            etq: 'Solución',
            pasos: [
              r`Considere el conjunto $E = \widehat{\Ccal}$ de tipo Cantor con $m(\widehat{\Ccal}) > 0$, que construyeron en Ejercicio 1 de la Tarea 1. Es un conjunto medible, entonces $m_*(E) = m(E) > 0$.`,
              r`Por otro lado, $\widehat{\Ccal}$ es un conjunto totalmente desconexo, i.e. $\widehat{\Ccal}$ no contiene ningún intervalo abierto, significando que $\mathring{E} = \emptyset$.`,
              r`Por inciso b),
$$J_*(E) = J_*(\mathring{E}) = 0 \ne m_*(E). \qquad \blacksquare$$`
            ],
            nota: r`El "Cantor gordo" $\widehat{\Ccal}$ es el mismo de la construcción de conjuntos de tipo Cantor con medida positiva. Es el contraejemplo de cabecera del curso: mide más que cero pero no contiene ningún intervalo.`
          }]
        }
      ]
    },

    {
      id: '2021-1.3', n: 3, pts: 12,
      titulo: 'El conjunto donde una sucesión de medibles converge es medible',
      temas: ['medibilidad', 'limites', 'funciones-medibles'],
      usa: ['thm-4.1', 'thm-4.2', 'def-funcion-medible'],
      enunciado: r`Sea $\lbrace f_n \rbrace_{n=1}^{\infty}$ una sucesión de funciones medibles en $\R^d$. Demuestre que el conjunto
$$E = \lbrace x \in \R^d \;:\; \lbrace f_n(x) \rbrace_n \text{ converge a un número finito} \rbrace$$
es medible.`,
      soluciones: [
        {
          etq: 'Solución',
          pasos: [
            r`Sean
$$F_+(x) := \limsup_{n \to \infty} f_n(x) \qquad \text{y} \qquad F_-(x) := \liminf_{n \to \infty} f_n(x).$$
Sabemos que $F_{\pm}$ son medibles en $\R^d$ y vamos a caracterizar $E$ usándolas.`,
            r`Para cada $x \in \R^d$ dado, el límite $\lim_{n \to \infty} f_n(x) = L \in \R$ si y solo si
$$F_-(x) = L = F_+(x).$$
Entonces, el conjunto $E$ es precisamente
$$E = \lbrace x \in \R^d \;:\; |F_{\pm}(x)| < \infty,\; F_+(x) = F_-(x) \rbrace.$$`,
            r`Ahora, pues $F_{\pm}(x)$ son funciones medibles en $\R^d$, el conjunto donde ellas son ambas de valor finito,
$$U := \lbrace x \in \R^d : |F_{\pm}(x)| < \infty \rbrace = \lbrace F_+ \in (-\infty, \infty) \rbrace \cap \lbrace F_- \in (-\infty, \infty) \rbrace,$$
es un subconjunto medible de $\R^d$.`,
            r`En $U$, $F_{\pm}$ son medibles y de valor finito, y entonces la función $G : U \to \R$, dada por $G := F_+ - F_-$, es medible también.`,
            r`Por lo tanto, concluimos que
$$E = \lbrace x \in U : G(x) = 0 \rbrace$$
es medible. $\blacksquare$`
          ],
          nota: r`En el PDF original la primera línea define **las dos** funciones con $\limsup$. Es una errata: $F_-$ es el $\liminf$, como deja claro el resto de la demostración (si no, $G \equiv 0$ y el argumento no diría nada). Aquí está corregido.`
        }
      ]
    },

    {
      id: '2021-1.4', n: 4, pts: 18,
      titulo: 'Productos $E \times I$ y la región bajo una función medible',
      temas: ['medibilidad', 'medida-exterior', 'gdelta', 'funciones-medibles'],
      usa: ['thm-3.4', 'thm-4.1'],
      enunciado: r`Sobre productos con un intervalo y la región bajo el grafo de una función medible.`,
      partes: [
        {
          id: '2021-1.4a', letra: 'a', pts: 5,
          enunciado: r`Pruebe que si $E \subseteq \R^d$, entonces
$$m^*_{d+1}(E \times I) \le m^*_d(E)\,|I|,$$
donde $I$ es un intervalo **cerrado acotado** y $m^*_d$ denota la medida exterior de Lebesgue en $d$ dimensiones.

*(Sugerencia: puede utilizar el hecho que $m_*(R) = |R|$ para rectángulos cerrados $R$.)*`,
          soluciones: [{
            etq: 'Solución',
            pasos: [
              r`Fije $\varepsilon > 0$ y tome un recubrimiento $\bigcup_{k=1}^{\infty} Q_k \supseteq E$ con cubos tales que
$$\sum_{k=1}^{\infty} |Q_k| \le m^*_d(E) + \varepsilon. \tag{3}$$`,
              r`Ahora, la unión de los rectángulos $\lbrace R_k := Q_k \times I \rbrace_{k=1}^{\infty}$ contiene $E \times I$, entonces por subaditividad contable, tenemos
$$m^*_{d+1}(E \times I) \le \sum_{k=1}^{\infty} m^*_{d+1}(R_k). \tag{4}$$`,
              r`Ya que $m^*_{d+1}(R_k) = |R_k| = |Q_k|\,|I|$, obtenemos combinando $(3)$ y $(4)$:
$$m^*_{d+1}(E \times I) \le \sum_{k=1}^{\infty} |Q_k|\,|I| = |I| \sum_{k=1}^{\infty} |Q_k| \le |I|\big(m^*_d(E) + \varepsilon\big) = m^*_d(E)\,|I| + \varepsilon|I|.$$`,
              r`Pues $\varepsilon > 0$ es arbitrario y $|I|$ es finito, estamos listos. $\blacksquare$`
            ]
          }]
        },
        {
          id: '2021-1.4b', letra: 'b', pts: 9,
          enunciado: r`Demuestre que si $E \subseteq \R^d$ es medible e $I = [a,b]$, entonces $E \times I$ es un subconjunto medible de $\R^{d+1}$.`,
          soluciones: [{
            etq: 'Solución',
            pasos: [
              r`Pues $E \subseteq \R^d$ es medible, podemos aproximarlo por adentro con conjuntos cerrados: para todo $n \in \N$, existe un cerrado $F_n \subseteq E$, tal que $m^*_d(E \setminus F_n) \le 1/n$.`,
              r`Ahora, $F_n \times I$ es un subconjunto cerrado de $\R^{d+1}$, así que
$$G := \bigcup_n F_n \times I \subseteq E \times I$$
es un subconjunto medible de $\R^{d+1}$ (tipo $\Fs$).`,
              r`Habremos demostrado que $E \times I$ es medible si probamos que $(E \times I) \setminus G$ es un conjunto nulo.`,
              r`En efecto, ya que para todo $n \in \N$, $(E \times I) \setminus G \subseteq (E \setminus F_n) \times I$, monotonicidad y el resultado en a) implican
$$m^*_{d+1}\big((E \times I) \setminus G\big) \le m^*_{d+1}\big((E \setminus F_n) \times I\big) \le m^*_d(E \setminus F_n)\,|I| \le \frac{|I|}{n} \quad \text{para todo } n \in \N,$$
de donde concluimos que $m^*_{d+1}\big((E \times I) \setminus G\big) = 0$. $\blacksquare$`
            ]
          }]
        },
        {
          id: '2021-1.4c', letra: 'c', pts: 4,
          enunciado: r`Demuestre que si $f : \R^d \to [0, \infty]$ es medible, la región
$$D_f := \lbrace (x,t) \in \R^{d+1} \;:\; 0 \le t < f(x) \rbrace$$
es un subconjunto medible de $\R^{d+1}$.

*(Sugerencia: exprese $D_f$ como una unión contable de conjuntos del tipo en inciso (b).)*`,
          soluciones: [{
            etq: 'Solución',
            pasos: [
              r`Sea $E_t := \lbrace x \in \R^d : t < f(x) \rbrace$. Ya que $f$ es medible, para todo $t \in \R$, $E_t$ es un subconjunto medible de $\R^d$.`,
              r`Afirmamos que
$$D_f = \bigcup_{r \in \Q \cap [0,\infty)} E_r \times [0, r]. \tag{5}$$`,
              r`La inclusión "$\supseteq$" sigue del hecho que si $(x,t) \in E_r \times [0,r]$, tenemos
$$0 \le t \le r < f(x) \;\Longrightarrow\; (x,t) \in D_f.$$`,
              r`Para demostrar la otra inclusión, tome cualquier $(x,t) \in D_f$. Entonces $0 \le t < f(x)$ y por la densidad de los racionales en $\R$, sabemos que existe un $r \in \Q \cap [0,\infty)$, tal que $0 \le t \le r < f(x)$. Esto significa que $(x,t) \in E_r \times [0,r]$ para algún $r \in \Q \cap [0,\infty)$.`,
              r`De inciso b), los subconjuntos $E_r \times [0,r] \subseteq \R^{d+1}$ son medibles, de donde concluimos que $D_f$ es un subconjunto medible de $\R^{d+1}$ como una unión contable de conjuntos medibles. $\blacksquare$`
            ]
          }]
        }
      ]
    }
  ]
}

];

/* ────────────────────────────────────────────────────────────
   Cómo resuelve el profesor

   Esto NO viene de los PDF: son los patrones que se repiten en
   los dos, con el sitio donde se ven. Sirve para escribir en su
   estilo, que es lo que corrige.
   ──────────────────────────────────────────────────────────── */

export const ESTILO = [
  {
    id: 'epsilon-primero',
    titulo: r`Fija el $\varepsilon$ en la primera línea`,
    txt: r`Cuando la prueba es de las de "aproximar", el $\varepsilon$ se fija **antes** de tocar nada: *"Fije $\varepsilon>0$ y tome un recubrimiento…"*. Nunca aparece a mitad de camino.`,
    donde: ['2020-1.1', '2020-1.2', '2021-1.4a']
  },
  {
    id: 'cierra-arbitrario',
    titulo: r`Cierra con "ya que $\varepsilon$ es arbitrario"`,
    txt: r`La desigualdad se deja con un $\varepsilon$ (o $2\varepsilon$) suelto y se remata con una frase fija: *"Ya que $\varepsilon>0$ es arbitrario, estamos listos"*. No hace el paso al límite explícito.`,
    donde: ['2020-1.2', '2021-1.2b', '2021-1.4a']
  },
  {
    id: 'nombra-la-propiedad',
    titulo: 'Nombra la propiedad que usa, siempre',
    txt: r`Cada desigualdad viene etiquetada con su razón: *"por monotonicidad"*, *"por subaditividad contable"*, *"por la densidad de los racionales"*. Nunca deja un $\le$ sin justificar.`,
    donde: ['2020-1.1', '2021-1.4b', '2021-1.4c']
  },
  {
    id: 'medible-por-diferencia',
    titulo: 'Medibilidad por diferencia con un nulo',
    txt: r`Su patrón favorito para probar que $E$ es medible: construye un $F$ medible que lo contiene (o contenido), demuestra que la diferencia es **nula**, y concluye $E = F \setminus (F\setminus E)$. Aparece entero en 2020 y otra vez en 2021.`,
    donde: ['2020-1.1', '2021-1.4b']
  },
  {
    id: 'doble-desigualdad',
    titulo: 'Igualdades por doble desigualdad, la fácil primero',
    txt: r`Para probar $A = B$ hace $A \le B$ en una línea (*"notamos inmediatamente que…"*) y dedica el resto a la otra. Deja claro cuál es el lado barato.`,
    donde: ['2020-1.2', '2021-1.2b']
  },
  {
    id: 'contraejemplos-de-cabecera',
    titulo: 'Contraejemplos de cabecera',
    txt: r`En los "cierto o falso" no inventa: tira de tres, siempre los mismos — $E=\R$ para romper lo que necesita medida finita, el Cantor estándar para "nulo pero no contable", y el Cantor gordo para "sin interior pero de medida positiva".`,
    donde: ['2021-1.1b', '2021-1.1c', '2021-1.2c']
  },
  {
    id: 'numera-lo-que-reusa',
    titulo: 'Numera las fórmulas que va a reutilizar',
    txt: r`Marca con $(1)$, $(2)$… solo las que va a citar después, y las cita por número: *"donde la última desigualdad es consecuencia de $(1)$"*. El resto van sin numerar.`,
    donde: ['2021-1.2b', '2021-1.4a']
  },
  {
    id: 'alternativa',
    titulo: 'Da la solución alternativa cuando la hay',
    txt: r`Si el problema admite dos caminos limpios, escribe los dos. En 2020 la primera prueba va por $F_\sigma$/$G_\delta$ y la alternativa por abiertos y subaditividad, en cuatro líneas.`,
    donde: ['2020-1.1']
  }
];

/* ------------------------------------------------------------ índice */

export const POR_ID = new Map(PRUEBAS.map(p => [p.id, p]));

/** Todos los problemas, aplanados, con su prueba dentro. */
export const PROBLEMAS_PRUEBA = PRUEBAS.flatMap(
  pr => pr.problemas.map(p => ({ ...p, prueba: pr }))
);

/** Las unidades que se marcan como hechas: incisos sueltos si los hay. */
export function unidadesDe(problema) {
  return problema.partes && problema.partes.length ? problema.partes : [problema];
}

/** Cuántas unidades tiene una prueba (para las barras de progreso). */
export function totalUnidades(prueba) {
  return prueba.problemas.reduce((a, p) => a + unidadesDe(p).length, 0);
}

export const TOTAL_PRUEBAS = PRUEBAS.length;
export const TOTAL_UNIDADES = PRUEBAS.reduce((a, p) => a + totalUnidades(p), 0);

export function prueba(id) {
  return POR_ID.get(id) || null;
}
