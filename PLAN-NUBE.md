# Plan · De app local a app de curso con cuentas UC

## Contexto

**Medida** funciona hoy como una app perfecta para una sola persona en un solo
navegador: todo el progreso vive en `localStorage` bajo la clave
`casino-medida:v1`, y `README.md:310` lo dice sin rodeos — *«No se sube a ningún
sitio. Si borras los datos del sitio, se pierde»*. Eso significa que hoy:

- cambiar de computador a teléfono empieza de cero,
- limpiar los datos del sitio borra semanas de trabajo,
- la única copia de seguridad es acordarse de exportar el JSON a mano,
- y no la puede usar nadie más que quien tenga la carpeta.

El objetivo es que **cualquier alumno con correo UC entre, estudie desde donde
sea y su progreso lo siga**, sin perder las dos cosas que hacen buena a esta app:
que funciona **sin conexión** y que **arranca instantáneamente** sin build step.

### Decisiones ya tomadas

| Decisión | Elección |
|---|---|
| Dominios permitidos | `@uc.cl` y `@estudiante.uc.cl` |
| Backend | **Supabase** (Postgres gestionado + Auth + RLS) |
| Sin cuenta | Se puede usar todo; al entrar, el progreso local **se fusiona** |
| Funciones de curso | **Ninguna** — solo progreso propio. Sin ranking, sin panel de profesor, sin estadísticas agregadas |

### Restricciones reales de esta máquina

- **No hay Node, ni npm, ni deno.** Solo `python3` 3.9.6, `git` y `curl`.
  Cualquier plan que dependa de `npm install` o de un CLI (wrangler, supabase-cli)
  está descartado.
- **No hay repositorio git todavía** (`git rev-parse` falla).
- Todo lo anterior es compatible con el plan: el SQL se aplica desde el panel web
  de Supabase y el cliente JS se **vendoriza con `curl`**, exactamente como ya se
  hizo con MathJax en `vendor/tex-svg.js`.

---

## Los cuatro principios del diseño

**1. Local primero, siempre.** `localStorage` sigue siendo la fuente de verdad de
la sesión en curso. El servidor es una *réplica*, no un requisito. Si no hay red,
no hay sesión o Supabase está caído, la app se comporta **exactamente como hoy**.
Ninguna vista espera a la red para pintar.

**2. Toda la fusión ocurre en el cliente, en funciones puras.** La base de datos
no resuelve conflictos: solo guarda filas y hace cumplir invariantes que jamás
pueden romperse. Fusionar en JavaScript puro significa que **se puede probar sin
red y sin navegador**, con el mismo arnés de JavaScriptCore que ya usa
`pruebas/probar_bucle.py`.

**3. Cada campo se fusiona con una operación conmutativa e idempotente**
(unión, máximo, mínimo, suma de un libro mayor). Así el orden de sincronización
da igual y reintentar nunca hace daño. No hay «¿cuál gana?» que resolver mal.

**4. El dinero se lleva en un libro mayor, no como número suelto.** Este es el
punto donde «sincronizar el JSON entero» se rompe de verdad, y merece su propia
sección.

---

## El problema del saldo (y por qué no basta con copiar el JSON)

`S.fichas` no es monótono: se gana resolviendo (`sumarFichas`) y **se gasta** en
la tienda de temas (`gastarFichas`, `js/store.js:220`). Con sincronización
ingenua «gana el último que escribe»:

> Estudias en el teléfono y llegas a ¥3.000. Abres el portátil, que tenía ¥1.200
> guardados de ayer, resuelves un escalón → ¥1.240, y sincroniza. **Acabas de
> perder ¥1.760.** Si la carrera va al revés, te los duplicas.

La solución es un **libro mayor append-only**: cada premio y cada gasto es una
fila con un UUID generado en el cliente. El saldo es `SUM(delta)`. Insertar dos
veces la misma fila no hace nada (`on conflict do nothing`), así que reintentar
tras una caída de red es gratis, y dos dispositivos offline que vuelven a la vez
suman correctamente en vez de pisarse.

**Lo mejor: el código ya está preparado para esto.** Los 45 sitios que tocan
dinero pasan todos por dos funciones, y ya llevan el motivo:

```js
sumarFichas(importe, motivo)   // js/store.js:212  — 'escalon', 'bono-diario', 'mision', 'logro'…
gastarFichas(n)                // js/store.js:220
```

Se convierten en «apuntar en el libro mayor + actualizar el número en pantalla».
**Ni una sola vista cambia.**

---

## Esquema de la base de datos

Seis tablas. Cada una con su regla de fusión, derivada del significado del dato.

### Mapa de estado local → tabla

| Campo de `S` (`js/store.js:29`) | Naturaleza | Regla de fusión | Destino |
|---|---|---|---|
| `fichas` | saldo (sube y baja) | **suma del libro mayor** | `movimiento` |
| `xp` | monótono creciente | suma del libro mayor | `movimiento` |
| `srs{id}` | estado por tarjeta | último que escribe, por `actualizado_en`; desempate por `vistas` | `srs` |
| `ejercicios{id}` | enum ordenado | **máximo** en `pendiente < intentado < resuelto` | `ejercicio` |
| `minis{id}` | marca reversible | último que escribe | `escalon.marcado` |
| `pagados{id}` | **nunca se borra** | unión; `min` del timestamp | `escalon.pagado_en` |
| `leidas`, `ayudas`, `logros`, `pruebas`, `compras` | conjuntos monótonos | unión; `min` del timestamp | `hecho` |
| `racha`, `hoy`, `historial` | derivables | **se recalculan** desde los días | `dia_actividad` |
| `stats` | contadores monótonos | máximo campo a campo | `perfil.stats` |
| `ajustes`, `tema`, `psico`, `slot` | preferencias / efímero | último que escribe | `perfil` |
| `congeladores` | se gastan, no se ganan | **mínimo** (si un dispositivo lo gastó, está gastado) | `perfil` |

> **Nota honesta sobre `stats`.** Fusionar contadores por máximo *subcuenta* si
> dos dispositivos avanzan a la vez sin sincronizar entre medio (30 repasos aquí
> y 20 allá dan 30, no 50). Nunca infla ni retrocede, que es lo que importa para
> los logros. Llevarlos por libro mayor sería exacto pero multiplicaría el
> tamaño de la tabla por poco valor: son cifras de vitrina.

### `migraciones/001_esquema.sql`

```sql
create extension if not exists "pgcrypto";

-- ¿El correo del token es de la UC? Se usa en TODAS las políticas.
create or replace function public.es_uc() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') ~* '@(estudiante\.)?uc\.cl$';
$$;

-- ---------------------------------------------------------------- perfil
create table public.perfil (
  usuario_id     uuid primary key references auth.users(id) on delete cascade,
  correo         text not null,
  tema           text not null default 'fieltro',
  congeladores   int  not null default 1,
  ajustes        jsonb not null default '{}'::jsonb,
  psico          jsonb not null default '{}'::jsonb,
  stats          jsonb not null default '{}'::jsonb,
  creado_en      timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

-- ------------------------------------------- movimiento (libro mayor)
-- `id` lo genera el cliente con crypto.randomUUID(): reintentar es gratis.
create table public.movimiento (
  id         uuid primary key,
  usuario_id uuid not null references auth.users(id) on delete cascade,
  fichas     int  not null default 0,             -- delta; negativo en gastos
  xp         int  not null default 0 check (xp >= 0),
  motivo     text not null,                       -- 'escalon' | 'bono-diario' | 'gasto'…
  ref        text,                                -- id del ejercicio/escalón/logro
  creado_en  timestamptz not null default now()
);
create index movimiento_usuario_fecha on public.movimiento (usuario_id, creado_en);

create or replace function public.saldo()
returns table (fichas bigint, xp bigint)
language sql stable as $$
  select coalesce(sum(m.fichas), 0), coalesce(sum(m.xp), 0)
  from public.movimiento m where m.usuario_id = auth.uid();
$$;

-- ------------------------------------------------------------------ srs
create table public.srs (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  carta_id   text not null,          -- 'mini:7.1' | 'truco:xxx' | id de cards.js
  ef         real   not null default 2.5,
  intervalo  real   not null default 0,
  vence_en   bigint not null default 0,   -- epoch ms, igual que en el cliente
  reps       int    not null default 0,
  lapses     int    not null default 0,
  vistas     int    not null default 0,
  actualizado_en timestamptz not null default now(),
  primary key (usuario_id, carta_id)
);

-- ------------------------------------------------------------ ejercicio
create type public.estado_ej as enum ('pendiente', 'intentado', 'resuelto');
create table public.ejercicio (
  usuario_id   uuid not null references auth.users(id) on delete cascade,
  ejercicio_id text not null,                    -- '7' | 'p3'
  estado       public.estado_ej not null default 'pendiente',
  actualizado_en timestamptz not null default now(),
  primary key (usuario_id, ejercicio_id)
);

-- -------------------------------------------------------------- escalon
create table public.escalon (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  mini_id    text not null,                      -- '7.1'
  marcado    boolean not null default true,
  pagado_en  timestamptz,                        -- se pone UNA vez y no se quita
  actualizado_en timestamptz not null default now(),
  primary key (usuario_id, mini_id)
);

-- ---------------------------------------------------------------- hecho
-- Los cinco conjuntos monótonos en una sola tabla: misma regla de fusión,
-- misma política, un solo camino de sincronización.
create table public.hecho (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  tipo  text not null check (tipo in ('leida','ayuda','logro','prueba','compra')),
  clave text not null,
  cantidad  int not null default 1,
  creado_en timestamptz not null default now(),
  primary key (usuario_id, tipo, clave)
);

-- -------------------------------------------------------- dia_actividad
-- Reemplaza a `racha`, `hoy` e `historial`: la racha se DERIVA de las fechas.
create table public.dia_actividad (
  usuario_id     uuid not null references auth.users(id) on delete cascade,
  fecha          date not null,
  repasos        int not null default 0,
  escalones      int not null default 0,
  ejercicios     int not null default 0,
  fichas_ganadas int not null default 0,
  segundos       int not null default 0,
  primary key (usuario_id, fecha)
);
```

### `migraciones/002_invariantes.sql`

Lo único que la base de datos **sí** decide, porque no puede depender de que el
cliente se porte bien:

```sql
-- Un escalón cobrado no se descobra nunca. `probar_bucle.py` ya prueba esta
-- invariante en local ("un escalón no se puede cobrar dos veces desmarcándolo");
-- esto la extiende al servidor, donde hay varios dispositivos compitiendo.
create or replace function public.no_desmarcar_pago()
returns trigger language plpgsql as $$
begin
  if old.pagado_en is not null then
    new.pagado_en := least(old.pagado_en, coalesce(new.pagado_en, old.pagado_en));
  end if;
  return new;
end $$;
create trigger t_escalon_pago before update on public.escalon
  for each row execute function public.no_desmarcar_pago();

-- Perfil automático al registrarse
create or replace function public.crear_perfil()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.perfil (usuario_id, correo) values (new.id, new.email)
  on conflict do nothing;
  return new;
end $$;
create trigger t_crear_perfil after insert on auth.users
  for each row execute function public.crear_perfil();

-- Barrera de dominio en el propio registro (capa 2 de 3, ver «Auth»)
create or replace function public.solo_uc()
returns trigger language plpgsql as $$
begin
  if new.email !~* '@(estudiante\.)?uc\.cl$' then
    raise exception 'Solo se permiten correos @uc.cl o @estudiante.uc.cl';
  end if;
  return new;
end $$;
create trigger t_solo_uc before insert on auth.users
  for each row execute function public.solo_uc();

-- Borrado de cuenta a petición del alumno (cascada a todas las tablas)
create or replace function public.borrar_mi_cuenta()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.borrar_mi_cuenta() from public;
grant execute on function public.borrar_mi_cuenta() to authenticated;
```

### `migraciones/003_rls.sql`

Sin RLS, la clave pública del cliente deja leer la base entera. **Esta migración
es la que protege los datos**, no la clave.

```sql
alter table public.perfil        enable row level security;
alter table public.movimiento    enable row level security;
alter table public.srs           enable row level security;
alter table public.ejercicio     enable row level security;
alter table public.escalon       enable row level security;
alter table public.hecho         enable row level security;
alter table public.dia_actividad enable row level security;

-- Cinco tablas con la misma política: solo lo mío, y solo si soy de la UC.
do $$
declare t text;
begin
  foreach t in array array['perfil','srs','ejercicio','escalon','hecho','dia_actividad']
  loop
    execute format($f$
      create policy "propio" on public.%I for all to authenticated
        using       (usuario_id = auth.uid() and public.es_uc())
        with check  (usuario_id = auth.uid() and public.es_uc());
    $f$, t);
  end loop;
end $$;

-- El libro mayor no se reescribe: solo leer e insertar. Sin update ni delete.
create policy "leer lo mio" on public.movimiento for select to authenticated
  using (usuario_id = auth.uid());
create policy "solo insertar" on public.movimiento for insert to authenticated
  with check (usuario_id = auth.uid() and public.es_uc());
```

**Prueba de humo obligatoria antes de seguir:** entrar con dos cuentas distintas
y comprobar desde el SQL Editor (rol `authenticated`, no `service_role`) que
ninguna ve las filas de la otra.

---

## Autenticación con correo UC

**Código de 6 dígitos, no enlace mágico.** Un enlace abierto desde Gmail se abre
en el navegador interno de la app de correo, que es un origen distinto del que
el alumno tenía abierto estudiando: inicia sesión en la ventana equivocada y en
la buena sigue deslogueado. Con un código que se teclea en la propia app, eso no
puede pasar.

```js
// pedir el código
await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
// canjearlo
await sb.auth.verifyOtp({ email, token: codigo, type: 'email' });
```

**Gotcha de configuración:** la plantilla de correo por defecto de Supabase manda
`{{ .ConfirmationURL }}` (un enlace). Hay que editarla en *Authentication →
Email Templates → Magic Link* para que muestre **`{{ .Token }}`**, o el alumno
recibirá un enlace y no el código que la app le pide.

### Tres capas para el dominio UC

| Capa | Dónde | Qué hace | Si falla |
|---|---|---|---|
| 1 · UX | `js/nube/auth.js` | Valida el dominio antes de enviar nada. Mensaje claro. | Solo cosmética |
| 2 · Registro | Trigger `solo_uc` sobre `auth.users` | Impide crear la cuenta | El error es feo; verificar si el *Before User Created hook* del panel da mejor mensaje |
| 3 · Datos | `es_uc()` en cada política RLS | Aunque existiera una cuenta no-UC, **no puede leer ni escribir nada** | — |

La capa 3 es la que sostiene la garantía. Las otras dos son para que el error
llegue temprano y legible.

### Límite de correos — el que se olvida

El envío de correos del plan gratuito de Supabase está limitado a **unos pocos
por hora**, pensado para desarrollo. Un curso entero registrándose el mismo día
lo agota en minutos y los alumnos verán «email rate limit exceeded».

**Hay que configurar SMTP propio antes de repartir el enlace**: Resend o Brevo
tienen plan gratuito suficiente, y se conectan en *Authentication → SMTP
Settings*. Sin esto la app parece rota el primer día.

---

## Arquitectura del cliente

### Archivos nuevos

```
vendor/supabase.js            cliente vendorizado (curl, sin npm)
js/config.js                  URL del proyecto + clave anónima (públicas a propósito)
js/nube/
  ├── cliente.js              createClient y sesión
  ├── auth.js                 pedir código, canjear, cerrar sesión, borrar cuenta
  ├── mapa.js       ★ PURO    S ⇄ filas de tabla
  ├── fusion.js     ★ PURO    las reglas de fusión, una por dominio
  ├── bandeja.js              cola de salida (movimientos pendientes)
  └── sync.js                 orquestador: empujar, tirar, fusionar, repintar
js/views/cuenta.js            ruta #/cuenta
sw.js                         service worker (offline real)
manifest.webmanifest          instalable en el teléfono
migraciones/00*.sql           el SQL de arriba, versionado en el repo
```

★ Los dos módulos marcados no importan nada de red. Son funciones puras sobre
objetos, y ahí es donde vive toda la lógica difícil — por eso se pueden probar
enteros sin navegador.

### Cambios en archivos existentes (deliberadamente mínimos)

| Archivo | Cambio |
|---|---|
| `js/store.js` | `sumarFichas`/`gastarFichas` apuntan también en la bandeja. `guardar()` programa un sync diferido. **La firma de todas las funciones exportadas no cambia.** |
| `js/main.js` | Registrar el service worker, arrancar el sync tras `router.iniciar()`, ruta `/cuenta`, indicador de sync en el HUD |
| `js/views/settings.js` | Enlace a `#/cuenta`. Se **conserva** el exportar/importar JSON: sigue siendo la copia de seguridad de verdad |
| `index.html` | `<link rel="manifest">` y el chip de estado de sync en el HUD |

### Vendorizar el cliente

```bash
curl -o vendor/supabase.js \
  'https://esm.sh/@supabase/supabase-js@2?bundle&target=es2020'
grep -c 'https://' vendor/supabase.js   # debe ser 0: si no, quedó algo por fuera
```

Misma decisión que ya se tomó con MathJax en `README.md:55`: la app no descarga
nada de terceros al arrancar, sigue funcionando sin conexión, y la versión queda
congelada en el repo.

> **La clave anónima va en el código y eso está bien.** Es pública por diseño;
> lo que protege los datos es RLS. Conviene decirlo en un comentario dentro de
> `js/config.js` para que nadie la «arregle» más adelante.

### Detección de cambios sin tocar las 45 llamadas

No hace falta refactorizar cada escritura para marcar qué cambió. Se guarda una
**instantánea del último estado sincronizado** en `localStorage`
(`casino-medida:base`) y se hace *diff* al sincronizar. Son ~700 claves: el diff
tarda microsegundos y **el resto del código no se entera de que existe la nube**.
Solo el libro mayor necesita enganche explícito, y ya tiene dos chokepoints.

### El algoritmo de sincronización

```
sincronizar():
  0. sin sesión, sin red, o ya hay uno en curso → salir en silencio
  1. bandeja  → insert de movimientos pendientes, on conflict do nothing
  2. tirar    → filas con actualizado_en > marcaDeAgua (todo, la primera vez)
  3. fusionar → fusionado = fusionar(localStorage, remoto)     ← puro, testeable
  4. diff     → empujar = diff(fusionado, instantánea)
  5. empujar  → upsert por lotes de 500 filas
  6. saldo    → rpc('saldo'); fusionado.fichas/xp = lo que diga el servidor
  7. escribir → localStorage y la instantánea quedan iguales
  8. marcaDeAgua = max(actualizado_en) visto en el paso 2
  9. emitir('importado')   ← el HUD y la barra lateral ya escuchan este evento
```

Dos detalles que evitan bugs sutiles:

- **La marca de agua sale de los datos, no del reloj del dispositivo.** Un
  portátil con la hora corrida 10 minutos se saltaría filas si usáramos
  `Date.now()`. Usando `max(actualizado_en)` de lo que efectivamente llegó, el
  reloj local es irrelevante.
- **Volver a leer las filas que uno mismo acaba de escribir es inofensivo**,
  porque la fusión es idempotente. Eso permite no hacer nada listo en el paso 8.

El paso 9 reutiliza el evento `'importado'` que `js/main.js:337` ya maneja
(`pintarHUD`, `pintarSidebar`, `router.resolver()`): el repintado tras sincronizar
**ya está escrito**.

**Cuándo se dispara:** al iniciar sesión, 5 s después de un `guardar()`
(con rebote), cada 60 s con la pestaña visible, al pasar a segundo plano
(`visibilitychange`), y al recuperar la red (`online`).

### Fusionar al iniciar sesión (el caso delicado)

Alguien que ya lleva ¥3.450 sin cuenta —**el caso de mark ahora mismo**— entra
por primera vez. Regla, para no perder ni duplicar nunca:

1. **Cuenta sin movimientos** (primer login absoluto): se apunta un único
   movimiento `migracion-local` con el saldo y la XP locales completos.
2. **Cuenta con historial** (segundo dispositivo con progreso local suelto): se
   apunta `reconciliacion` por `max(0, local − servidor)`. Si el dispositivo ya
   tenía menos, no se apunta nada.
3. Se marca en `localStorage` que **este dispositivo ya se reconcilió con esta
   cuenta**, para que los pasos 1–2 no puedan repetirse jamás.
4. Todo lo demás (conjuntos, SRS, ejercicios, días) entra por la fusión normal,
   que es unión y máximo: **nada se pierde en ningún caso**.

---

## Offline real: service worker y PWA

Hoy la app funciona sin conexión solo porque el servidor es local. Desplegada en
internet, sin service worker, deja de abrirse en el metro. Como todo el material
del capítulo es estático (`content/*.js`), **cabe entero en caché**:

- `sw.js` con estrategia *cache-first* sobre el shell: `index.html`, `css/*`,
  `js/**`, `content/*`, `vendor/tex-svg.js` (2 MB, y vale cada byte).
- Constante `VERSION` en `sw.js` que se sube a mano en cada despliegue; la
  activación borra las cachés viejas.
- `manifest.webmanifest` con nombre, tema e íconos → instalable en iOS y Android
  como app de pantalla completa.
- **Ojo con el desarrollo local:** `start.command:50` sirve todo con
  `Cache-Control: no-store` a propósito, precisamente para que Safari no ejecute
  módulos viejos. Un service worker cachéando en `localhost` pelearía con eso y
  haría enloquecer la depuración. El registro debe llevar guarda:

  ```js
  if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1')
    navigator.serviceWorker.register('/sw.js');
  ```

---

## Despliegue

Sin Node, quedan dos caminos limpios. **Recomendado: GitHub + Cloudflare Pages.**

1. `git init` en la carpeta, `.gitignore` (nada sensible que ocultar; la clave
   anónima es pública), primer commit.
2. Repositorio en GitHub, `git push`.
3. Cloudflare Pages → *Connect to Git* → sin comando de build, directorio raíz.
   Cada push despliega solo. HTTPS y dominio gratis.
4. Alternativa sin git: **Netlify Drop** o *Cloudflare Pages → Direct Upload*,
   arrastrando la carpeta. Suficiente para la primera prueba.
5. En Supabase → *Authentication → URL Configuration*, poner el dominio final
   como **Site URL** y en **Redirect URLs**.
6. Archivo `_headers` con CSP que permita `connect-src` solo al proyecto de
   Supabase (todo lo demás es de origen propio, porque está vendorizado).

**Región de la base de datos: São Paulo** (`sa-east-1`) — es la más cercana a
Chile y recorta bastante latencia frente a las de EE. UU.

**Dos avisos de costo real:**
- El plan gratuito **pausa el proyecto tras 7 días sin actividad**. Una app que
  se usa a full en época de pruebas y se abandona un mes aparecerá caída al
  volver. O se acepta (se reactiva desde el panel) o se pasa al plan de pago.
- Por lo demás el plan gratuito sobra: 200 alumnos × ~60 KB ≈ 12 MB de los
  500 MB incluidos.

---

## Privacidad y datos personales

Se pasa de «nada sale de tu máquina» a guardar correos institucionales y hábitos
de estudio de terceros. Mínimo indispensable:

- **Página `#/privacidad`** en una pantalla: qué se guarda (correo, progreso),
  dónde (Supabase, São Paulo), para qué (sincronizar entre dispositivos), quién
  lo ve (solo tú), y que no hay analítica ni terceros.
- **Exportar** ya existe y hay que mantenerlo: es el derecho de portabilidad, ya
  implementado en `js/views/settings.js:146`.
- **Borrar la cuenta** desde `#/cuenta`, con doble confirmación al estilo del
  botón de «Zona roja» que ya está en `js/views/settings.js:174`. Llama a
  `borrar_mi_cuenta()` y la cascada se lleva todo.
- **No recoger nada más** que correo y progreso. Sin nombre, sin analítica.
- Con esto queda razonablemente alineado con la Ley 19.628 y la nueva 21.719.

**Sobre hacer trampa:** la economía se calcula en el cliente, así que cualquiera
con la consola abierta puede regalarse yenes. Se acepta a conciencia: no hay
ranking ni nada en juego, y el libro mayor idempotente resuelve el problema real
(duplicar sin querer), no el imaginario.

---

## Pruebas

El proyecto ya tiene cuatro suites que corren de verdad sin navegador con
JavaScriptCore (`pruebas/probar.command`), y el README pide que cualquier cambio
las deje en verde. El plan **añade una quinta**, siguiendo el mismo patrón de
`pruebas/probar_bucle.py` (stubs de `localStorage`, temporizadores y DOM):

**`pruebas/probar_nube.py`** — con `fetch` y el cliente Supabase falsos, sobre
`mapa.js` y `fusion.js`, que son puros:

| Prueba | Invariante |
|---|---|
| Ida y vuelta | `aEstado(aFilas(S))` devuelve el mismo estado |
| Conmutatividad | `fusionar(a,b)` ≡ `fusionar(b,a)` para los ~10 dominios |
| Idempotencia | `fusionar(a,a)` ≡ `a` |
| Libro mayor | Reenviar el mismo movimiento dos veces no duplica el saldo |
| Escalones | `pagados` nunca se vacía al fusionar con un estado que no lo tiene |
| Enum de ejercicio | `resuelto` fusionado con `intentado` da `resuelto`, no al revés |
| Reconciliación | Los tres casos de primer login: ni se pierde ni se duplica dinero |
| Racha derivada | Días sueltos → misma racha que calcula hoy `iniciarDia()` |
| Bandeja | Sobrevive a recargar la página con movimientos pendientes |
| Sin red | Con `fetch` que siempre falla, el estado local queda intacto |

Además, dos añadidos a suites existentes:

- `probar_modulos.py` ya comprueba que los imports existen y que cada nombre
  importado se exporta: los módulos nuevos entran solos en esa red.
- `probar.py` gana una regla nueva y ahora importante: **los `id` del contenido
  son ahora claves foráneas de una base de datos real**. Que un `mini_id` cambie
  de nombre entre versiones equivale a borrarle el progreso a todo el curso.
  `content/miniejercicios.js:423` ya lo advierte («clave estable: con ella se
  guarda el progreso»); toca convertir esa advertencia en una prueba con un
  inventario de IDs versionado.

---

## Fases de ejecución

| # | Fase | Entregable | Se verifica con |
|---|---|---|---|
| **0** | Preparación | Proyecto Supabase (São Paulo), `git init`, `vendor/supabase.js`, `js/config.js` | La app sigue arrancando igual con `start.command` |
| **1** | Esquema | `migraciones/001`, `002`, `003` aplicadas desde el panel | Dos cuentas de prueba no se ven entre sí |
| **2** | Auth UC | `js/nube/{cliente,auth}.js`, vista `#/cuenta`, plantilla de correo, SMTP propio | Login con `@uc.cl` entra; con `@gmail.com` lo rechaza |
| **3** | Mapa y fusión ★ | `js/nube/{mapa,fusion}.js` + `pruebas/probar_nube.py` | La suite nueva en verde, **sin tocar la red** |
| **4** | Motor de sync | `js/nube/{bandeja,sync}.js` | Dos navegadores, cambios cruzados, ambos convergen |
| **5** | Integración | Retoques en `store.js`, `main.js`, `settings.js`, `index.html` | Las cuatro suites viejas siguen en verde |
| **6** | Offline | `sw.js`, `manifest.webmanifest` | Modo avión: la app abre y guarda; al volver, sincroniza |
| **7** | Despliegue | Cloudflare Pages, `_headers`, `#/privacidad`, borrar cuenta | Un compañero entra desde su teléfono y estudia |

La fase 3 es el corazón: si la fusión está bien probada, las fases 4–7 son
cañería. Conviene no adelantar la 4 antes de tener la 3 en verde.

---

## Verificación de extremo a extremo

Al terminar, esta secuencia tiene que pasar entera:

1. **`./pruebas/probar.command`** — las cinco suites en verde.
2. **Migración del progreso real:** abrir la app desplegada en el navegador de
   siempre. El progreso local de mark aparece intacto *antes* de iniciar sesión.
3. **Primer login:** entrar con el correo UC. Los ¥3.450 y la XP siguen ahí, no
   se duplicaron, y en `movimiento` hay exactamente una fila `migracion-local`.
4. **Segundo dispositivo:** entrar en el teléfono con el mismo correo. Aparece
   todo el progreso. Resolver un escalón allí.
5. **Convergencia:** recargar el portátil → aparece ese escalón y el saldo
   coincide en los dos, con el `SUM` de `movimiento` en el SQL Editor.
6. **Prueba del dinero (la que importa):** en modo avión, ganar yenes en el
   teléfono; en el portátil con red, gastar en la tienda. Reconectar el teléfono.
   El saldo final debe ser `inicial + ganado − gastado` en ambos. Sin LWW esto
   falla; con el libro mayor cuadra.
7. **Offline duro:** modo avión, cerrar y reabrir la app instalada. Abre, se
   estudia, se marcan escalones. Al volver la red, todo sube solo.
8. **Aislamiento:** una segunda cuenta UC ve su progreso vacío, no el de mark.
9. **Rechazo de dominio:** `algo@gmail.com` no puede registrarse.
10. **Borrado:** borrar la cuenta de prueba y comprobar en el panel que no queda
    ni una fila suya en ninguna de las seis tablas.

---

## Lo que este plan NO incluye

Por decisión explícita, y para que no se cuele por la puerta de atrás:

- Ranking, tabla de curso o comparación entre alumnos.
- Panel de profesor o ayudante, roles, cursos, inscripciones.
- Estadísticas agregadas del curso.
- Reporte de erratas.
- Realtime de Supabase: con uno o dos dispositivos por persona, el sync
  periódico basta y ahorra una conexión WebSocket permanente.
- Mover el contenido del capítulo a la base de datos. `content/*.js` se sigue
  desplegando con la app: es más rápido, funciona sin conexión y se versiona
  con git. La base de datos guarda **progreso**, nunca material.

---

## Estado

Ninguna fase ejecutada todavía. Marcar aquí a medida que avancen, para que el
documento no se despegue de la realidad:

- [ ] **0** · Preparación
- [ ] **1** · Esquema y RLS
- [ ] **2** · Auth UC
- [ ] **3** · Mapa y fusión ★
- [ ] **4** · Motor de sync
- [ ] **5** · Integración
- [ ] **6** · Offline
- [ ] **7** · Despliegue

Cuando la fase 7 esté cerrada, hay que actualizar dos párrafos del `README.md`
que quedarán obsoletos: el de «Arrancar» (`README.md:35`, que asume servidor
local) y el de «Tu progreso» (`README.md:308`, que promete que nada sale de la
máquina).
