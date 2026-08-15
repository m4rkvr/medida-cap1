# Publicar esta página en internet

Guía completa, de la carpeta que tienes ahora a una URL que puedes pasarle a
quien quieras. El camino recomendado es **GitHub Pages** (gratis, ya hay un
repositorio git en esta carpeta) y está explicado paso a paso. Al final hay
alternativas sin git y notas para servidor propio.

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
| **Peso** | ~2,8 MB, de los cuales 2,2 MB son MathJax. |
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
.nojekyll       (ver más abajo — obligatorio en GitHub Pages)
```

**No se sube** (ya está en `.gitignore` o se excluye a mano):

```
pruebas/        las suites de prueba, solo sirven en tu Mac
start.command   el servidor local de desarrollo
.claude/        configuración de tu editor
*.pdf           los PDF del libro y de las pruebas, de la carpeta de arriba
```

Subir `pruebas/` y `start.command` no rompe nada —son inofensivos— pero son
~800 KB de cosas que ningún visitante va a usar. Ver §3.4 si quieres excluirlos
del repositorio publicado.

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

## 3. Camino recomendado: GitHub Pages

Gratis, sin límite de tráfico razonable, HTTPS incluido, y actualizar es
`git push`.

### 3.1 Comprueba el repositorio local

Ya hay un repo git en esta carpeta, con dos commits y **sin remoto**:

```bash
cd ~/Desktop/uni/teoria_de_integracion/casino-medida
git status
git log --oneline
```

Confirma primero los cambios que tengas sin guardar:

```bash
git add -A
git commit -m "Version publica: sin cuentas, sin progreso, ruleta configurable"
```

### 3.2 Crea el repositorio en GitHub

**Con la web** (no hace falta instalar nada):

1. Entra en <https://github.com/new>.
2. Nombre: `medida-cap1` (o el que quieras — saldrá en la URL).
3. **Público**. Pages es gratis en repos públicos.
4. **No** marques «Add a README», «Add .gitignore» ni licencia: ya tienes
   contenido y un repo vacío evita un conflicto de historias.
5. Pulsa *Create repository*.

**O con `gh`**, si lo tienes instalado:

```bash
gh repo create medida-cap1 --public --source=. --remote=origin
```

### 3.3 Sube el código

Sustituye `TU-USUARIO` por tu nombre de usuario de GitHub:

```bash
git remote add origin https://github.com/TU-USUARIO/medida-cap1.git
git branch -M main
git push -u origin main
```

La primera vez GitHub pedirá autenticación. **No es tu contraseña**: hace falta
un *personal access token*. Si no tienes uno, el camino más cómodo es instalar
GitHub CLI y ejecutar `gh auth login`, que lo gestiona solo:

```bash
brew install gh      # si no lo tienes
gh auth login
```

### 3.4 (Opcional) Deja fuera las pruebas

Si prefieres que el repositorio publicado no lleve el arnés de pruebas ni el
lanzador local, añádelos a `.gitignore` **antes** del primer push:

```bash
printf '\npruebas/\nstart.command\n' >> .gitignore
git rm -r --cached pruebas start.command
git commit -m "Fuera del sitio publicado: pruebas y arranque local"
```

Ten en cuenta que entonces solo vivirán en tu Mac. Si quieres conservarlos en
git (recomendable — son parte del proyecto) y a la vez no publicarlos, la
alternativa es publicar desde una carpeta `/docs` o desde una rama aparte; para
lo que necesitas ahora, mantenerlos es más simple y no molesta a nadie.

### 3.5 Enciende Pages

1. En tu repositorio de GitHub: **Settings** → **Pages** (menú de la izquierda).
2. En *Source*, elige **Deploy from a branch**.
3. Branch: **`main`**, carpeta: **`/ (root)`**.
4. **Save**.

Espera entre 30 segundos y 2 minutos. La pestaña *Actions* muestra el progreso
con el nombre «pages build and deployment». Cuando termine en verde, la URL es:

```
https://TU-USUARIO.github.io/medida-cap1/
```

Aparece también arriba en Settings → Pages.

### 3.6 Actualizar

A partir de aquí, el ciclo entero es:

```bash
# editas lo que sea
./pruebas/probar.command       # que las cinco suites sigan en verde
git add -A
git commit -m "Añado el ejercicio tal"
git push
```

Un minuto después está en línea. No hay más pasos, no hay build, no hay deploy
que lanzar a mano.

---

## 4. Alternativas sin git

Si prefieres no pasar por GitHub:

### Netlify Drop

1. Entra en <https://app.netlify.com/drop>.
2. **Arrastra la carpeta `casino-medida` entera** a la página.
3. En segundos te da una URL tipo `https://algo-aleatorio.netlify.app`.
4. Con una cuenta gratuita puedes renombrar el sitio y ponerle dominio propio.

Para actualizar: vuelves a arrastrar la carpeta. Sencillo, pero manual.

### Cloudflare Pages

Igual de fácil y con mejor red. Admite tanto arrastrar la carpeta como
conectarlo a un repositorio de GitHub (y entonces se actualiza solo con cada
push, como Pages). En la configuración de build:

- **Build command**: déjalo **vacío**.
- **Build output directory**: `/`.

No hay nada que compilar; si le pones un comando de build, fallará.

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
