# Publicar esta página en internet

Guía completa, de la carpeta que tienes ahora a una URL que puedes pasarle a
quien quieras.

El repositorio es **privado** (<https://github.com/m4rkvr/medida-cap1>), y eso
descarta GitHub Pages en el plan gratuito. El camino recomendado es por tanto
**Cloudflare Pages**, que sí despliega desde repos privados sin pagar nada, y
está explicado paso a paso en §3. Después hay alternativas y notas para servidor
propio.

---

## 1. Qué es esto, técnicamente

Importa entenderlo porque explica por qué desplegarlo es tan fácil:

| | |
|---|---|
| **Qué es** | HTML + CSS + JavaScript. Nada más. |
| **Build** | No hay. No hay `npm`, ni bundler, ni paso de compilación. Los archivos que ves son los que se sirven. |
| **Backend** | No hay. Ningún servidor, ninguna API, ninguna función. |
| **Base de datos** | No hay. |
| **Cuentas** | No hay. Nadie se registra, nadie inicia sesión. |
| **Datos de usuario** | Ninguno. La página no escribe en `localStorage`, no pone cookies, no manda analíticas. Hay una prueba automática que lo verifica (`pruebas/probar_modulos.py`). |
| **Peso** | ~3,0 MB, de los cuales 2,2 MB son MathJax. |
| **Dependencias externas en tiempo de ejecución** | Ninguna. MathJax va dentro (`vendor/tex-svg.js`); si el CDN del mundo se cae, la página sigue funcionando. |

Consecuencia práctica: **cualquier sitio capaz de servir archivos estáticos
sirve esto**. No necesitas Node, ni Docker, ni un contenedor, ni una máquina
encendida. Es la razón por la que se quitaron las cuentas.

### El único requisito del servidor

Los `.js` deben servirse con el tipo MIME `text/javascript` (o
`application/javascript`). La app usa **módulos ES** (`<script type="module">`),
y el navegador se niega a ejecutar un módulo servido con el MIME equivocado.

Todos los servicios de esta guía lo hacen bien por defecto. Solo es un problema
si montas un servidor a mano — ver §5.

### Y una cosa que NO necesita

Las rutas de la app son de *hash*: `#/ruleta`, `#/ej/12`, `#/s/s3`. El servidor
solo ve la petición de `index.html`; todo lo que va después de `#` se queda en
el navegador y nunca viaja. Eso quiere decir que **no hacen falta reglas de
reescritura** (`try_files`, `_redirects`, `rewrite`) de ningún tipo. Es el
motivo por el que se eligieron rutas con `#` y no rutas limpias.

---

## 2. Qué se sube y qué no

**Se sube:**

```
index.html      la página
css/            tres hojas de estilo
js/             el código
content/        el capítulo: teoría, ejercicios, tarjetas, trucos, pruebas
vendor/         MathJax
i1/             la app corta de la Interrogación 1, que se sirve en /i1/
.nojekyll       (ver más abajo — obligatorio en GitHub Pages)
```

**`i1/` es un segundo sitio dentro del primero.** Tiene su propio `index.html` y
sus propias rutas de hash, pero importa `../js/`, `../content/` y `../vendor/`,
así que **no se puede desplegar por separado ni cambiarlo de carpeta**. Sube con
el resto o no funciona. De ella, `build.sh` poda `i1/pruebas/`,
`i1/start.command` y `i1/README.md`, igual que hace con los de la raíz.

**No se publica** (`build.sh` lo deja fuera de `dist/`):

```
pruebas/        las suites de prueba, solo sirven en tu Mac
i1/pruebas/     las de la app corta, lo mismo
start.command   el servidor local de desarrollo
i1/start.command
build.sh        este mismo script
README.md       la documentación del proyecto
i1/README.md
DESPLIEGUE.md   este documento
```

`build.sh` termina comprobándolo: si en `dist/` aparece una carpeta `pruebas/`,
un `probar*` o un `bundle*.js`, **falla el build** en vez de publicarlo. Ojo con
el patrón si lo tocas: `content/pruebas.js` —las interrogaciones pasadas— es
contenido y sí se publica.

> **Cómo NO comprobar que algo no está publicado.** Cloudflare Pages sirve
> `index.html` para cualquier ruta que no existe, así que
> `curl -o /dev/null -w "%{http_code}" .../pruebas/prueba.js` devuelve **200** y
> parece que el arnés está a la vista. No lo está: lo que llega es la portada.
> Para saberlo de verdad hay que mirar el **contenido**, no el código de estado
> — si el cuerpo es igual que el de `/`, el fichero no existe en el sitio.
> (Ese mismo fallback es lo que hace que un enlace mal copiado caiga en la app
> en vez de en un 404, que es lo que se quiere.)

> **Y ojo al comprobar con scripts:** Cloudflare responde **403** a los agentes
> de usuario por defecto de `urllib`/`requests`. `curl` pasa, un script de Python
> sin `User-Agent` de navegador no. Un 403 ahí no es un fallo del sitio.

Todo eso **sí está en el repositorio** —es parte del proyecto— pero no llega al
sitio publicado. Importa porque el repositorio es privado y el sitio no lo es:
sin ese filtro, `/pruebas/prueba_bombo.js` sería descargable por cualquiera que
adivinara la ruta.

Y esto nunca entra en el repositorio (está en `.gitignore`):

```
.claude/        configuración de tu editor
pruebas/bundle*.js   empaquetados que generan las pruebas al vuelo
dist/           lo que produce build.sh
*.pdf           los PDF del libro, en la carpeta de arriba
```

### `.nojekyll`

Ya está creado en la raíz, vacío, y **tiene que subirse**.

GitHub Pages pasa por defecto todo el sitio por Jekyll, un generador que
**ignora cualquier archivo o carpeta que empiece por `_` o por `.`** y que
intenta interpretar `{{ }}` en los archivos. Nada de esto te conviene. Un
archivo vacío llamado `.nojekyll` en la raíz apaga Jekyll entero y hace que
GitHub sirva los archivos tal cual.

Es el fallo más común al publicar en Pages y da un error desconcertante
(archivos que existen pero devuelven 404).

---

## 3. Camino recomendado: Cloudflare Pages

**Es el que funciona con el repositorio privado.** Gratis, despliega desde repos
privados de GitHub, HTTPS incluido, y se actualiza solo con cada `git push`.

> **Por qué no GitHub Pages.** Pages solo funciona con repositorios **públicos**
> en el plan gratuito de GitHub. Con un repo privado la API responde
> `Your current plan does not support GitHub Pages for this repository` y hace
> falta GitHub Pro (~4 USD/mes). Cloudflare Pages no tiene esa limitación.
> Ver §4 si algún día el repo pasa a público.

### 3.1 Sube el código a GitHub (ya hecho)

El repositorio privado está creado y subido:

```
https://github.com/m4rkvr/medida-cap1
```

Si partes de cero en otra máquina:

```bash
gh repo create medida-cap1 --private --source=. --remote=origin
git branch -M main
git push -u origin main
```

### 3.2 Conecta Cloudflare con GitHub

Esta parte hay que hacerla en el navegador: Cloudflare pide permiso a GitHub por
OAuth y eso no se puede automatizar desde la terminal.

1. Entra en <https://dash.cloudflare.com/> y crea una cuenta si no la tienes
   (gratis, no pide tarjeta).
2. En el menú de la izquierda: **Workers & Pages** → botón **Create** →
   pestaña **Pages** → **Connect to Git**.
3. Pulsa **Connect GitHub**. Se abre GitHub y te pregunta a qué repositorios das
   acceso: elige **Only select repositories** y marca **`medida-cap1`**.
   No hace falta darle acceso a toda tu cuenta.
4. De vuelta en Cloudflare, selecciona el repositorio `medida-cap1` y pulsa
   **Begin setup**.

### 3.3 La configuración del build

Es la única pantalla donde te puedes equivocar. Rellena así:

| Campo | Valor |
|---|---|
| **Project name** | `medida-cap1` (sale en la URL) |
| **Production branch** | `main` |
| **Framework preset** | **None** |
| **Build command** | `bash build.sh` |
| **Build output directory** | `dist` |

No toques las variables de entorno. Pulsa **Save and Deploy**.

**Qué hace `build.sh`.** Está en la raíz del repositorio y es un copiar y pegar de
cinco líneas: mete en `dist/` solo lo que el sitio necesita —`index.html`, `css`,
`js`, `content`, `vendor`, `_headers` y `.nojekyll`— y deja fuera `pruebas/`,
`start.command` y los documentos. Sin él, el sitio publicaría también el arnés de
pruebas en URLs adivinables, que es justo lo que no quieres teniendo el repo
privado. **No compila nada**: no hay Node, ni npm, ni dependencias.

### 3.4 La URL

El primer despliegue tarda menos de un minuto. Cuando termine, Cloudflare te da:

```
https://medida-cap1.pages.dev
```

Esa URL es **pública**: cualquiera con el enlace entra, aunque el repositorio sea
privado. Ábrela desde el móvil y desde otro computador para probarla.

Cada rama que subas genera además una URL de vista previa
(`https://<hash>.medida-cap1.pages.dev`), útil para probar un cambio sin tocar
la versión buena.

### 3.5 Actualizar

```bash
# editas lo que sea
./pruebas/probar.command       # que las siete suites sigan en verde
./i1/pruebas/probar.command    # y las tres de la app de la I1
bash build.sh                  # que dist/ salga bien ANTES de subirlo
git add -A
git commit -m "Añado el ejercicio tal"
git push
```

Cloudflare lo detecta y redespliega solo. En el panel, **Workers & Pages** →
`medida-cap1` → **Deployments** se ve el progreso y el log.

---

## 4. GitHub Pages (solo con repo público, o con GitHub Pro)

Si algún día haces el repositorio público —o pagas GitHub Pro— este es el camino
más corto, porque no hace falta ninguna cuenta más.

**Para hacerlo público:** `gh repo edit m4rkvr/medida-cap1 --visibility public`
(pide confirmación). Ten en cuenta que entonces el código y el contenido quedan
visibles y buscables en GitHub, **incluidas las soluciones del profesor** de las
pruebas pasadas.

Después:

```bash
gh api -X POST repos/m4rkvr/medida-cap1/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

O por la web: **Settings** → **Pages** → *Source*: **Deploy from a branch** →
rama `main`, carpeta `/ (root)` → **Save**.

En uno o dos minutos la URL es `https://m4rkvr.github.io/medida-cap1/`.

Dos avisos propios de este camino:

- **Publica el repositorio entero**, `pruebas/` incluido: Pages no admite un
  comando de build sin montar un workflow de Actions. Si te molesta, la
  alternativa es mover el sitio a una carpeta `/docs` y publicar desde ahí.
- **Ignora `_headers`**, así que MathJax no se cachea un año. Funciona igual,
  solo que un poco menos rápido en visitas repetidas.

Y recuerda `.nojekyll` (§2): sin él, Pages devuelve 404 en archivos que sí existen.

---

## 4bis. Netlify

Equivalente a Cloudflare y también admite repos privados en el plan gratuito.
Mismos valores: **build command** `bash build.sh`, **publish directory** `dist`.

Para una prueba rápida sin conectar git, <https://app.netlify.com/drop> acepta
que arrastres la carpeta y te da una URL en segundos; actualizar es volver a
arrastrarla.

---

## 5. Servidor propio (nginx / Apache)

Copia la carpeta a la raíz del sitio y ya está. Solo dos cosas:

**nginx** — normalmente no hay que tocar nada, pero asegúrate de que
`/etc/nginx/mime.types` mapea `.js`, y añade caché larga para MathJax:

```nginx
server {
    root /var/www/medida;
    index index.html;

    # Las rutas van en el hash (#/ruleta), así que el servidor solo ve
    # index.html: NO hacen falta reglas de reescritura.

    # MathJax son 2,2 MB que no cambian nunca: que se cachee de verdad.
    location /vendor/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/css text/javascript application/javascript;
    gzip_min_length 1024;
}
```

**Apache** — con `.htaccess` en la raíz:

```apache
AddType text/javascript .js

<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/javascript "access plus 1 year"
</IfModule>
```

**Lo que NO debes hacer:** abrir `index.html` con doble clic (`file://`). Los
módulos ES fallan ahí por política de origen. Siempre por HTTP, aunque sea el
`./start.command` local.

---

## 6. Dominio propio y HTTPS

En los tres servicios el HTTPS es automático y gratuito (Let's Encrypt).

**GitHub Pages con dominio propio:**

1. En tu proveedor de DNS, crea un `CNAME` que apunte
   `medida.tudominio.com` → `TU-USUARIO.github.io`.
2. En Settings → Pages → *Custom domain*, escribe `medida.tudominio.com`.
3. Espera a que verifique el DNS (minutos u horas) y marca **Enforce HTTPS**.

GitHub creará un archivo `CNAME` en el repositorio. No lo borres.

---

## 7. Comprobaciones después de publicar

Con la URL ya en marcha, repasa esta lista. Casi todos los fallos de despliegue
salen en los tres primeros puntos:

- [ ] **La consola está limpia.** Abre las herramientas de desarrollo (⌥⌘I en
      Safari) y recarga. Si ves errores de MIME o de módulos, revisa §1; si ves
      404 de archivos que sí existen, te falta `.nojekyll` (§2).
- [ ] **Las fórmulas se ven.** Entra en una sección de teoría. Si ves LaTeX en
      crudo (`\mathbb{R}` en vez de ℝ), MathJax no cargó: comprueba que
      `vendor/tex-svg.js` está subido y pesa ~2,2 MB.
- [ ] **La ruleta gira.** `#/ruleta` → «Girar la ruleta» → sale una carta y se
      puede revelar.
- [ ] **La app de la I1 abre.** `/i1/` carga, la cuenta atrás marca los días que
      faltan y el temario sale ordenado por rendimiento. Desde `#/i1` en la app
      grande, el aviso de arriba lleva ahí.
- [ ] **El bombo compartido funciona.** Ve a `#/bombo`, marca un par de cosas,
      pulsa «Copiar enlace», pega el enlace en una pestaña nueva y comprueba que
      abre con la misma selección puesta. Es la única cosa que sobrevive a una
      recarga y conviene verla funcionar en producción.
- [ ] **No se guarda nada.** En la consola, tras usar la app un rato:
      `localStorage.length` debe dar `0`.
- [ ] **En el móvil.** Abre la URL en el teléfono: el menú lateral se pliega
      tras el botón ☰ y la barra del bombo se pega abajo.
- [ ] **Un enlace roto es amable.** Prueba `#/ej/999`: tiene que salir una
      página con salidas, no un callejón.
- [ ] **El sonido.** Necesita un primer clic para desbloquearse (política de
      autoplay de los navegadores); es normal que el primer botón no suene.

---

## 8. Problemas frecuentes

| Síntoma | Causa | Arreglo |
|---|---|---|
| Página en blanco, consola dice «Failed to load module script… MIME type» | El servidor manda los `.js` como `text/plain` | §5: configurar el MIME |
| 404 en archivos que sí subiste | Jekyll se los comió | Sube `.nojekyll` a la raíz |
| Pages dice «Your site is live» pero da 404 | Rama o carpeta mal elegidas | Settings → Pages: rama `main`, carpeta `/ (root)` |
| Funciona en local pero no publicado | Estabas abriendo `file://` en local y no lo notaste | Usa `./start.command` para probar en local |
| Los cambios no aparecen | Caché del navegador | Recarga forzada (⇧⌘R) y espera a que termine el workflow en *Actions* |
| Sale LaTeX en crudo | `vendor/tex-svg.js` no se subió | Comprueba que no lo excluyó ningún `.gitignore` |

---

## 9. Lo que no hay que hacer nunca

- **No añadas cuentas ni base de datos** «solo para guardar el progreso». Es
  exactamente lo que se quitó, y con ello se fueron el coste, el mantenimiento,
  la política de privacidad y los datos personales de terceros. Si algún día
  hiciera falta recordar algo, el sitio donde discutirlo es
  `js/estado.js`, no un `localStorage.setItem` suelto en una vista — y hay una
  prueba automática que salta si aparece uno.
- **No muevas MathJax a un CDN** para «ahorrar peso». Son 2,2 MB una sola vez y
  cacheados; a cambio la página funciona sin conexión y no depende de que un
  tercero siga en pie.
- **No cambies las rutas de hash por rutas limpias** sin necesidad. Es lo que
  permite que esto se publique en cualquier sitio sin configurar nada.
