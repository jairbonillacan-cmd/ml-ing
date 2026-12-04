# ML-ING

**Aprende Ingeniería de Software, Machine Learning e IA en español** a partir de los mejores cursos abiertos de universidades y autores de referencia (Stanford, MIT, UC Berkeley, CMU, Harvard, Georgia Tech, Hugging Face, entre otros).

Cada tema está estructurado en tres capas —funciona por sí solo incluso sin abrir enlaces externos—:

1. **Resumen propio en español (LatAm):** lo esencial para entender el concepto y aplicarlo, con ejemplos cortos de código y errores típicos.
2. **Práctica autoevaluable:** enunciado concreto con **criterios de logro** comprobables y pasos sugeridos.
3. **Para profundizar:** enlaces verificados a las fuentes originales (normalmente en inglés), con puntos de entrada exactos, tipo de acceso, rol y licencia.

> **Uso no comercial.** ML-ING es un proyecto educativo sin fines de lucro. Los resúmenes son síntesis originales en español; los recursos externos con licencia no declarada o todos los derechos reservados únicamente se enlazan, nunca se copian ni se incrustan.

---

## Catálogo incluido

| Área | Ruta | Módulos | Temas | Duración est. |
|---|---|---:|---:|---:|
| Machine Learning e IA | **ML e IA para programadores** (`ruta-ml-ia-programadores`) | 10 | 70 | ~265 h |
| Machine Learning e IA | **IA clásica y aprendizaje por refuerzo** (`ruta-ia-clasica-refuerzo`) | 4 | 23 | ~41 h |
| Machine Learning e IA | **LLMs avanzados: construir y entrenar modelos** (`ruta-llms-avanzados`) | 6 | 34 | ~60 h |
| Ingeniería de Software | **Ingeniería de Software** (`ruta-ingenieria-software`) | 11 | 61 | ~87 h |
| **Total** | **4 rutas completas** | **31** | **188** | **~453 h** |

- **124 fuentes únicas verificadas** en [`content/verificacion-enlaces.json`](content/verificacion-enlaces.json) (0 enlaces sin verificar).
- Todo el catálogo se valida en build y pruebas contra el esquema Zod en [`src/content/schema.ts`](src/content/schema.ts).

---

## Funcionalidades principales

- **Paleta de comandos global (`Ctrl+K` / `⌘K`):** salta desde el teclado a cualquiera de los 188 temas, las 4 rutas, `/buscar`, `/recursos` o cambia de tema visual y modo claro/oscuro al instante.
- **4 temas oficiales de Astryx:** cambia en vivo entre **Stone** (editorial cálido por defecto), **Matcha**, **Butter** y **Neutral**, cada uno con soporte para **Sistema / Claro / Oscuro**.
- **Espacio de estudio socrático (`/estudiar` y en cada tema, basado en [`socratic-tutor`](.agents/skills/socratic-tutor/SKILL.md) de Jane Street):**
  - Diagnóstico inicial y **mapa de dominio estricto 0–5** por subhabilidad (`Sin iniciar → Independiente 4/5 → Puedo enseñarlo 5/5`).
  - Bucle socrático de una pregunta a la vez (*Predicción*, *Explica el porqué*, *Aplicación*, *Abogado del diablo*, *Solo dímelo*), cola global de **repaso espaciado intercalado** y **evaluación final mixta**.
  - Mapa ASCII (`█`/`░`) y puente bidireccional `save state` / `resume from:` para continuar la tutoría con un agente IA usando la skill instalada y reimportar los niveles actualizados.
  - Síntesis en Markdown seguro (`react-markdown`, lista blanca estricta sin HTML crudo) con bloques de código resaltados y botón de copiar (`CodeBlock`).
  - **Práctica comprobable paso a paso:** los pasos sugeridos y los *Criterios de logro* se convierten en casillas interactivas guardadas localmente con barra de avance y notificación Toast al completar.
  - **Cuaderno personal por tema:** notas locales autoguardadas por tema y filtro de fuentes por rol (*Fuente del resumen / Ejercicios / Profundizar*).
- **Mapa interactivo de rutas:** módulos desplegables (`Collapsible`), buscador interno dentro de la ruta, filtro *Solo temas pendientes* y casillas rápidas para marcar temas que ya dominas (con Toast y *Deshacer*).
- **Búsqueda global (`/buscar`) y Biblioteca facetada (`/recursos`):** búsqueda 100% local insensible a tildes y filtros por área, tipo, rol, acceso e idioma sobre las 124 fuentes únicas verificadas.
- **Progreso local-first sin cuentas:** guardado en `localStorage` (`ml-ing.progress.v1` y `ml-ing.study.v1`), racha de días y completados recientes, sincronización entre pestañas y respaldo/importación JSON.
- **Exportación estática:** todas las páginas, `sitemap.xml` y `robots.txt` se prerrenderizan en `out/` sin backend ni cookies de seguimiento.

---

## Stack técnico

- **Framework:** Next.js 16 (App Router, `output: 'export'`) + React 19 + TypeScript
- **Sistema de diseño:** [Astryx](https://www.npmjs.com/package/@astryxdesign/core) `0.7.18` (tema `neutral`) + StyleX (`@stylexswc/nextjs-plugin`)
- **Contenido y validación:** JSON estructurado validado con Zod + `react-markdown`
- **Pruebas:** Vitest (`tests/progress-model.test.ts`, `tests/content.test.ts`, `tests/busqueda.test.ts`, `tests/recursos.test.ts`)

---

## Desarrollo local

Requisitos: **Node.js ≥ 22.13** y **npm**.

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo en http://localhost:3000
npm run dev

# Validar el catálogo de contenido (esquema + referencias + verificación de enlaces)
npm run validate-content

# Ejecutar pruebas unitarias
npm run test

# Build de producción (export estático en out/)
npm run build

# Chequeo de salud de Astryx sobre el build
npx @astryxdesign/cli@0.7.18 doctor --built out
```

---

## Cómo contribuir contenido

Las rutas se producen por módulos independientes en `content/_partes/<id-de-ruta>/` y se fusionan de forma determinista hacia `content/rutas/`:

1. Lee las reglas editoriales y de verificación en [`docs/guia-contenido.md`](docs/guia-contenido.md) y el mapa de fuentes en [`docs/plan-recursos.md`](docs/plan-recursos.md).
2. Valida tu módulo y su registro de verificación:
   ```bash
   node --experimental-strip-types scripts/validar-parte.ts content/_partes/<ruta>/m-01.json content/_partes/<ruta>/verificaciones-m-01.json
   ```
3. Fusiona las partes en el catálogo final y verifica el build:
   ```bash
   node --experimental-strip-types scripts/fusionar-partes.ts
   npm run validate-content
   npm run test
   ```

Documentación adicional en [`docs/`](docs/):
- [`docs/arquitectura.md`](docs/arquitectura.md) — decisiones de arquitectura (D1–D13)
- [`docs/guia-contenido.md`](docs/guia-contenido.md) — guía editorial, IDs, subconjunto de Markdown y verificación de URLs
- [`docs/plan-recursos.md`](docs/plan-recursos.md) — selección de recursos, licencias y estructura de las 4 rutas
- [`docs/research/`](docs/research/) — fichas de investigación por área

---

## Despliegue

El sitio se exporta como archivos estáticos en `out/` y puede publicarse en GitHub Pages, Cloudflare Pages, Netlify o Vercel.

El repositorio incluye dos workflows en `.github/workflows/`:
- **`ci.yml`:** ejecuta `validate-content`, `tsc --noEmit`, `vitest`, `next build` y `astryx doctor --built out` en cada `push` y PR.
- **`deploy-pages.yml`:** compila `out/` con `NEXT_PUBLIC_BASE_PATH` configurado automáticamente para GitHub Pages y despliega la app (solo activa *Settings → Pages → Source: GitHub Actions* en el repositorio).

---

## Licencias

- **Código fuente:** licencia [MIT](LICENSE).
- **Resúmenes y prácticas propias en español (`content/`):** uso educativo no comercial bajo **CC BY-NC-SA 4.0**.
- **Fuentes externas enlazadas:** pertenecen a sus autores e instituciones originales bajo la licencia indicada en cada recurso.
