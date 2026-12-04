# Arquitectura de ML-ING

> Documento vivo: se actualiza conforme avanza la construcción. Última revisión: 2026-12-04.

ML-ING es una web app en español (español latinoamericano) para aprender Ingeniería de
Software, Machine Learning e IA a partir de recursos de universidades prestigiosas.
Cada tema se presenta primero como síntesis propia en español (resumen, ideas clave,
práctica) y ofrece enlaces para profundizar en las fuentes originales (normalmente en
inglés). El piloto apunta a personas que ya saben programar.

## 1. Decisiones principales

### D1. Framework: Next.js 16 (App Router) + React 19 + TypeScript

**Decisión:** Next.js 16.x con App Router, React 19.3.x y TypeScript 6.x.

**Justificación:** el producto es un sitio de contenido: SEO y Core Web Vitals importan.
Next.js genera las páginas de forma estática (SSG) en el build, produce HTML real por
ruta (títulos, descripciones y contenido visibles sin JavaScript), divide el código por
ruta y trae optimizaciones de fuentes e imágenes. React 19 es requisito de Astryx.

**Alternativas descartadas:**
- *Vite + React SPA*: más simple de arrancar, pero el HTML inicial es vacío (SEO débil,
  LCP dependiente de JS) y habría que sumar un prerrenderizador (vite-plugin-ssr, etc.),
  que al final añade más piezas que Next.js.
- *Astro*: excelente para contenido, pero Astryx es una librería de componentes React 19
  interactivos (el progreso es estado de cliente en cada página); mezclar islas React con
  un sistema de diseño pensado para apps React complica el shell (AppShell/SideNav) que
  la app necesita.
- *Remix / tanstack-start*: válidos, con menor tracción y sin ventaja concreta aquí.

### D2. Estilos: Astryx (precompilado) + StyleX para código propio

**Decisión:** `@astryxdesign/core@0.7.18` como sistema de componentes (vía CLI
`@astryxdesign/cli@0.7.18`), tema `@astryxdesign/theme-neutral`, hojas base
(`reset.css` + `astryx.css` + `theme.css`) importadas una vez en el layout raíz.
Para código propio que necesite `stylex.create()` (p. ej. plantillas de página de
Astryx que usan StyleX), se configura el compilador
`@stylexswc/nextjs-plugin@0.20.x` (compatible con StyleX 0.19.2, soporta los tres
bundlers de Next) por la ruta **webpack** con el "carrier stylesheet"
`@stylexswc/webpack-plugin/stylex.css` importado en el layout raíz, y scripts
`dev`/`build` con `--webpack`.

**Justificación:** Astryx se consume precompilado (ninguna ruta compila su fuente);
el plugin solo hace falta para StyleX propio, pero el encargo exige el compilador
configurado desde el inicio y algunas plantillas de página lo usan. La ruta webpack
evita el PostCSS extra que exige Turbopack para extraer CSS.

**Alternativas descartadas:**
- *Ruta "plain CSS" sin plugin*: menos piezas, pero no cumple el requisito de tener el
  compilador de StyleX configurado y rompería si se anda una plantilla que use StyleX.
- *Tailwind*: cubertura no pedida; Astryx ya aporta tokens y componentes.
- *Turbopack + @stylexswc/postcss-plugin*: viable, pero suma un paquete más
  (`@stylexswc/postcss-plugin` + autoprefixer) por una ventaja de velocidad irrelevante
  en este tamaño de app.

### D3. Renderizado y objetivo de despliegue: SSG, export estático

**Decisión:** todas las páginas se prerrenderizan en el build (`generateStaticParams`
sobre el catálogo) y el sitio se exporta como estático (`output: 'export'`). Objetivo de
despliegue: cualquier host estático (Cloudflare Pages / Netlify / Vercel / GitHub Pages),
sin servidor propio en esta etapa.

**Justificación:** el contenido vive en el repositorio y no cambia por usuario; el único
estado dinámico (progreso) es local-first y vive en el navegador, así que no hace falta
un backend para el piloto. Export estático = mejor CWV, coste cero y despliegue trivial.

**Alternativas descartadas:**
- *SSR con servidor Node*: innecesario sin datos por usuario ni API.
- *ISR*: no hay contenido externo que refrescar; el contenido se reconstruye con el repo.

**Nota operativa:** con `output: 'export'` los únicos endpoints son páginas; si más
adelante se necesita sincronización de progreso, se añadirá un backend aparte (ver
"Abierto").

### D4. Enrutamiento

**Decisión:** App Router con tres rutas de página:

| Ruta | Vista | Generación |
|---|---|---|
| `/` | Panel: áreas, rutas y progreso global | estática |
| `/rutas/[pathId]` | Una ruta: módulos, temas y avance | estática (`generateStaticParams`) |
| `/temas/[topicId]` | Un tema: resumen, ideas clave, práctica, enlaces | estática (`generateStaticParams`) |

`topicId` es único en todo el catálogo, así que la página del tema usa un solo
parámetro y las migas de pan reconstruyen la jerarquía (área → ruta → módulo → tema).
Navegación con `Link` de Next integrado en Astryx vía `LinkProvider`.

**Alternativa descartada:** ruta anidada `/rutas/[pathId]/[topicId]` — URLs más
descriptivas, pero duplica parámetros sin beneficio (el tema ya identifica su ruta) y
complica enlaces compartibles si un tema se reubica de módulo.

### D5. Contenido: fuente de verdad en el repo, esquema validado con Zod

**Decisión:** el catálogo vive en archivos JSON dentro de `content/`:

- `content/areas.json` — áreas que agrupan rutas.
- `content/rutas/<pathId>.json` — un archivo por ruta, con su árbol completo
  (módulos → temas → recursos).

`src/content/schema.ts` define los tipos con Zod (esquema único que produce los tipos
TypeScript); `src/content/load.ts` carga los archivos en el servidor (build), valida
cada uno con el esquema y exporta un catálogo tipado y consistente. La validación
falla el build si un archivo no cumple el esquema o si hay IDs duplicados / referencias
rotas (área→ruta, tema→módulo). Los mismos validadores se usan en las pruebas.

**Regla de verificación de enlaces:** cada recurso lleva
`verification: {status: 'verified' | 'partial' | 'unverified', lastVerified?}`. Solo se marca
`verified`/`partial` el enlace que alguien comprobó abriendo la URL, con la fecha
(`lastVerified`), y el cruce es obligatorio: todo recurso verificado debe existir también en
`content/verificacion-enlaces.json` con la misma fecha (el loader lo valida en build y las
pruebas lo re-verifican). Todo enlace nuevo entra como `unverified`; la UI muestra el estado
("Enlace verificado" / "Verificación parcial" / "Sin verificar") para no presentar como bueno
algo no comprobado. La verificación del catálogo universitario la está haciendo otro equipo:
sus datos ya entran con este esquema sin cambios.

**Regla de licencia:** un recurso con licencia `no declarada` o todos los derechos reservados
solo se enlaza (nunca se incrusta ni se copia su contenido). La función
`esLicenciaNoDeclarada()` lo detecta y la UI lo marca "Solo enlace".

**Marcado provisional:** la ruta de ejemplo lleva `isProvisional: true` y la UI lo
muestra con un badge; cuando llegue el catálogo verificado, se retira.

**Alternativas descartadas:**
- *MDX / Markdown por tema*: mejor para prosa larga, pero el tema tiene estructura
  fija (resumen / ideas clave / práctica / recursos) que un esquema tipado modela mejor
  y valida más fuerte. Si los resúmenes crecen mucho, se puede migrar a MDX por tema
  manteniendo el índice JSON (decisión abierta).
- *CMS / base de datos*: fuera de alcance en esta etapa (sin backend).

### D6. Modelo de datos

Área → Ruta (path) → Módulo → Tema → Recursos. Esquema (resumen; la fuente de verdad
es `src/content/schema.ts`):

```ts
Area    { id, nombre, descripcion, pathIds: string[] }
Ruta    { id, nombre, descripcion, publico?, requisitos?, isProvisional?, modulos: Modulo[] }
Modulo  { id, nombre, descripcion, temas: Tema[] }
Tema    { id, titulo, minutosEstimados?, resumen, ideasClave: string[],
          practica { enunciado, pasos?: string[] }, recursos: Recurso[] }
Recurso { titulo*, url*, provider?, kind?, access?, license? {spdx, sourceUrl?},
          roles? ['summary'|'practice'|'depth'], entryPoints?, verification? {status, lastVerified?},
          notes?, idioma?, descripcion? }   // * obligatorios; el resto opcional
```

Los campos del recurso siguen la forma acordada con la investigación del catálogo
universitario (`docs/research/`): `kind` ∈ course-video | course-notes | open-book |
interactive | bootcamp | docs; `access` ∈ free | free-account | paid-cert | paid;
`license.spdx` admite texto corto si no es SPDX ("no declarada"). ML-ING añade dos campos
propios opcionales: `idioma` (es|en|otro) y `descripcion` (síntesis breve nuestra, nunca
copiada de la fuente). Así el catálogo real sustituye a la ruta de ejemplo sin tocar el
esquema.

IDs: `kebab-case` estables y únicos por tipo (`ruta-fundamentos-ml`,
`tema-regresion-lineal`). El id del tema es la clave del progreso: mover un tema de
módulo no pierde el avance.

### D7. Progreso: local-first en `localStorage`, esquema versionado

**Decisión:** sin cuentas ni backend. El progreso se guarda en `localStorage` bajo la
clave `ml-ing.progress.v1` con este formato:

```json
{
  "version": 1,
  "updatedAt": "2026-12-04T12:00:00.000Z",
  "completados": { "<topicId>": { "completadoEn": "2026-12-04T12:00:00.000Z" } }
}
```

Lectura/escritura pasan por funciones puras (`src/progress/model.ts`): toggle de tema,
cálculo de avance por tema/módulo/ruta/área, serialización y carga defensiva (si el
JSON no valida o tiene otra `version`, se descarta y se arranca limpio en lugar de
romper la app). La forma ya registra `updatedAt` y claves por `topicId`, que es lo que
necesitaría una sincronización futura (enviar deltas por tema); el día que haya cuentas,
este módulo es el único que cambia.

**Justificación:** para el piloto el progreso es dato personal de un solo navegador;
un backend añadiría auth, almacenamiento y superficie de ataque sin requisito que lo
exija. Se eligió `localStorage` sobre `IndexedDB` por tamaño trivialmente pequeño y
sincronía (una entrada JSON). Desviación de la recomendación recibida: ninguna, es
exactamente local-first con modelo preparado para sync.

**Aviso visible:** la UI comunica que el progreso se guarda solo en este navegador
(borrar datos del navegador lo borra), para que nadie lo confunda con una cuenta.

### D8. Estado de cliente: Context + useReducer, sin librerías

**Decisión:** un `ProgressProvider` (React Context + `useReducer`) carga el estado al
montar, expone acciones (`toggleTopicCompleted`) y persiste en cada cambio. El progreso
por prop donde haga falta. No hay Redux/Zustand: el único estado global es el progreso.

**Hidratación:** las páginas se prerrenderizan sin progreso (HTML neutro); el
provider lo aplica tras montar para no divergir del HTML del build (sin mismatch).
Los contadores usan `suppressHydrationWarning`-free approach: se renderizan desde
estado `null` → valores tras el efecto.

### D9. Estructura de carpetas y convenciones

```
content/                 # fuente de verdad del catálogo (JSON validado)
  areas.json
  rutas/*.json
  verificacion-enlaces.json
docs/                    # arquitectura e investigación (research/ es de otro equipo)
scripts/                 # utilidades Node (verificación de enlaces, etc.)
src/
  app/                   # App Router: layout raíz, páginas, not-found
  components/            # componentes de la app (compuestos sobre Astryx)
  content/               # esquema Zod + loader del catálogo
  progress/              # modelo puro, almacenamiento, contexto React
styles? -> src/app/globals.css
tests/                   # pruebas Vitest
```

Convenciones: identificadores y código en inglés, UI y textos en español, comentarios y
docs en español. Componentes Astryx importados por entrada específica
(`@astryxdesign/core/Text`, etc.). Sin `<div>` de layout: los componentes de Astryx
manejan composición. Colores/espaciados solo vía props de componente o tokens del tema
(nunca hex/px crudos). Nada de secretos en el cliente (no hay: la app es estática y sin
servicios de terceros).

### D10. Pruebas

**Decisión:** Vitest (`vitest run`), Node environment, sin jsdom en esta etapa:

1. **Lógica de progreso** (`src/progress/model.test.ts`): toggle, cálculo de ratios por
   módulo/ruta/área, carga defensiva ante datos corruptos o de otra versión,
   inmutabilidad del estado.
2. **Validación del contenido** (`tests/content.test.ts`): cada archivo de `content/`
   valida contra el esquema; consistencia referencial (áreas↔rutas, ids únicos,
   `completados` posibles); los recursos marcados `verified` tienen fecha.

Se eligió Vitest sobre Jest por arranque instantáneo, ESM/TS sin configuración y soporte
de la versión de Node del proyecto. La UI no tiene pruebas de componentes en esta etapa
(el valor de pruebas de snapshot aquí es bajo); se revisa al introducir lógica de
cliente más compleja.

### D11. Accesibilidad

- `<html lang="es">`, título único por página vía `metadata` de Next (front-load:
  "Tema · Ruta | ML-ING").
- Un `<h1>` por página, jerarquía de encabezados sin saltos.
- Landmarks: AppShell aporta `<nav>`; contenido en `<main>`; skip link al contenido.
- Botón "Marcar como completado": `Button` de Astryx no reenvía `aria-pressed`, así que
  el estado se comunica con la etiqueta dinámica ("Marcar como completado" ↔
  "Completado · toca para desmarcar") y el cambio se anuncia por una única región
  `aria-live="polite"` (`role="status"`, visualmente oculta con `VisuallyHidden`).
- Barras de progreso: componente de Astryx con `role="progressbar"` + `aria-valuenow`
  y etiqueta accesible; el porcentaje siempre visible como texto también.
- Enlaces externos: `target="_blank"` + `rel="noopener noreferrer"`, y el texto del
  enlace indica que abre una fuente externa (badge de idioma).

### D12. Rendimiento (Core Web Vitals)

- SSG: HTML por ruta sin JS bloqueante para el contenido; LCP = texto del tema.
- Componentes Astryx importados por entrada (bundles pequeños); `optimizePackageImports`
  para `@astryxdesign/core` como en el ejemplo oficial.
- Sin imágenes propias en esta etapa (cuando las haya: `next/image` con tamaños fijos).
- Fuente del tema vía `fonts.css` del tema (display swap) — se revisa al medir.
- Sin librerías de estado/animación: JS de cliente mínimo (solo el provider y el botón
  de progreso).

### D13. Seguridad y contenido de terceros

- **No se renderiza HTML de terceros**: los resúmenes/ideas clave son texto propio en
  español guardado en el repo; de las fuentes originales solo se enlaza. No hay
  `dangerouslySetInnerHTML` en la app (regla verificada en revisión). Si algún día se
  incrusta HTML externo, obligatorio pasar por sanitización y decidirlo en este doc.
- **Enlaces externos**: solo `<a href>` de navegación con `rel="noopener noreferrer"`
  y `target="_blank"`; sin subrecursos de terceros (scripts/CSS/fuentes de CDNs
  externos), por lo que no aplica SRI hoy; si se añade alguno, `integrity` +
  `crossorigin` + `referrerpolicy="no-referrer"` (guía *secure-external-subresources*)
  y `Referrer-Policy: strict-origin-when-cross-origin` como meta por defecto.
- **Sin secretos**: no hay claves ni servicios; cuando existan, solo en variables de
  servidor (`SERVER_SECRET`-style), nunca `NEXT_PUBLIC_*`.
- **Progreso**: dato local, nunca enviado a terceros; futura sincronización requerirá
  su propia decisión de privacidad.
- Astryx themes: paletas vía tema oficial, sin overrides `:root` que rompan
  `color-scheme` (dark mode del tema se respeta).

## 2. Cómo ejecutar

```bash
npm install          # dependencias
npm run dev          # servidor de desarrollo (http://localhost:3000)
npm run build        # build de producción (export estático en out/)
npm run test         # pruebas Vitest
npm run validate-content  # valida content/ contra el esquema (falla con código 1 si no cumple)
npx @astryxdesign/cli@0.7.18 doctor --built out   # chequeo de salud de Astryx sobre el build
```

`validate-content` corre con Node >= 22.13 usando el type stripping nativo
(`node --experimental-strip-types`) y ejercita exactamente la misma ruta de código que
usa el build (`src/content/load.ts`).

## 3. Decisiones delegadas y lo que sigue abierto

El 2026-12-04 el usuario delegó las decisiones que estaban abiertas y fijó una
condición: **ML-ING no tendrá uso comercial**. Decisiones tomadas (el detalle está
en `docs/plan-recursos.md`, §9):

1. **Tema visual**: se mantiene `theme-neutral`. Las alternativas (`butter`,
   `matcha`, `stone`, `chocolate`, `gothic`, `y2k`) siguen a una frase de distancia.
2. **Marca**: se mantiene «ML-ING» como nombre visible.
3. **Contenido**: se queda en JSON estructurado, producido por módulos en
   `content/_partes/` y fusionado con `scripts/fusionar-partes.ts`. `resumen` y
   `practica.enunciado` llevan Markdown con un subconjunto limitado, renderizado
   con `react-markdown`. Las reglas: `docs/guia-contenido.md`.
4. **Verificación de enlaces**: la hace quien escribe el contenido (abre cada URL
   y la registra en `content/verificacion-enlaces.json`). El build falla si un
   recurso marcado como verificado no está en el registro, pero no por la cantidad
   de recursos sin verificar. Revisión trimestral; la primera, en marzo de 2027.
5. **Progreso**: local, sin cuentas ni sincronización.
6. **Práctica**: autoevaluable con criterios de logro; sin ejecución de código en
   la app.

Siguen abiertos: el dominio y el despliegue (hoy la app corre en local) y la
analítica (no hay ninguna; si se quiere, sin cookies).

## 4. Guías de Modern Web Guidance aplicadas

Consultadas antes de escribir la UI, con `npx -y modern-web-guidance@latest`:

- **progress** — barras de progreso semánticamente accesibles (etiqueta accesible,
  valor/max anunciados, porcentaje también como texto). Se aplicó en `AvanceTemas`
  con `ProgressBar` de Astryx (`label` requerido + `hasValueLabel`) y el conteo como
  texto visible.
- **accessibility** — landmarks y jerarquía (un `h1` por página, `h2` por sección,
  `lang="es"`, títulos únicos por ruta), nombres accesibles, `aria-live` político único
  para anunciar el cambio de progreso sin robar foco, no usar live regions para estados
  transitorios, `VisuallyHidden` para el anunciador.
- **secure-external-subresources** — política de enlaces/subrecursos externos: la app
  no carga subrecursos de terceros (sin SRI que aplicar hoy); enlaces de profundización
  con `isExternalLink` de Astryx (target `_blank` + rel seguro + anuncio "(opens in new
  tab)" al lector de pantalla); `referrer-policy` y SRI quedan como obligación
  documentada si algún día se añade un subresource externo.

## 5. Estado de la construcción (2026-12-04)

Construido y verificado:

- App ejecutable con cinco vistas principales: inicio (`/`), búsqueda global (`/buscar`),
  biblioteca facetada de recursos (`/recursos`), ruta (`/rutas/[pathId]`) y tema
  (`/temas/[topicId]`), además de 404, `sitemap.xml` y `robots.txt`.
- Renderizado de Markdown seguro (`react-markdown` con lista blanca de elementos, sin HTML
  crudo) integrado con `CodeBlock` (resaltado + botón de copiar) y `Code` de Astryx.
- Progreso de punta a punta: marcar/desmarcar tema, «Continuar donde lo dejaste»,
  siguiente tema pendiente en ruta y al completar un tema, filtro «solo pendientes»,
  índice de módulos, sincronización entre pestañas, respaldo/importación JSON (`FileInput`)
  y reinicio con confirmación (`AlertDialog`), más preferencia de esquema de color en el
  diálogo de ajustes.
- Catálogo universitario completo y validado: 2 áreas, 4 rutas completas (31 módulos,
  188 temas, 124 URLs únicas verificadas y 0 sin verificar), retirando la ruta provisional
  de ejemplo.
- Pruebas automatizadas Vitest (progreso, contenido/esquema, búsqueda y biblioteca de
  recursos), build estático en `out/` con soporte opcional de `NEXT_PUBLIC_BASE_PATH` para
  GitHub Pages, `astryx doctor --built` sin fallos y workflows de CI/Pages en `.github/`.

Pendiente para siguientes iteraciones: revisión humana editorial sobre los borradores de
resúmenes (regla 10 de `docs/plan-recursos.md`), primera revisión trimestral de enlaces en
marzo de 2027, y dominio/analítica sin cookies si se decide añadirlos.

## 6. Registro de cambios

- 2026-12-04: documento inicial; decisiones D1–D13 tomadas antes del scaffold.
- 2026-12-04: esquema de recursos alineado con la investigación del catálogo
  (provider/kind/access/license/roles/entryPoints/verification/notes); regla de licencia
  no declarada = solo enlace; ruta de ejemplo reescrita con esos campos; registro de
  verificación de enlaces con cruce obligatorio en build y pruebas.
