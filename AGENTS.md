# AGENTS.md

Project-specific guidance for AI coding agents.

<!-- ASTRYX:START -->
Astryx v0.7.18 · 174 components
CLI: run every command as `npx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.
When asked to share a page as one file, run `astryx experimental export <page.tsx>`: the file opens anywhere and its controls work; `--reverse` gets the source back.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then the xstyle prop / StyleX tokens. No raw hex/px.
- Palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app, never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page. Run `astryx theme add <slug>` to import; in code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any className=, style={{…}}, raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or the xstyle prop + a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Convenciones del proyecto (ML-ING)

Stack: Next.js 16 (App Router, export estático) + React 19 + TypeScript + Astryx 0.7.18
(con tema `neutral`) + compilador de StyleX propio vía `@stylexswc/nextjs-plugin` (ruta
webpack: los scripts llevan `--webpack`; el carrier CSS se importa en `src/app/layout.tsx`).
Arquitectura completa y decisiones: `docs/arquitectura.md`.

Comandos (PowerShell/Git Bash, en la raíz del proyecto):

- `npm run dev` — servidor de desarrollo en http://localhost:3000
- `npm run build` — build de producción con export estático en `out/`
- `npm run test` — pruebas Vitest (progreso + validación del contenido)
- `npm run validate-content` — valida `content/` contra el esquema (falla el proceso si no cumple)
- `node scripts/validar-parte.ts <m-mm.json> <verificaciones-m-mm.json>` — valida una parte de ruta antes de fusionarla
- `node scripts/fusionar-partes.ts [--rutas id,id] [--dry-run]` — fusiona `content/_partes/` en `content/rutas/`
- `npx @astryxdesign/cli@0.7.18 doctor` — chequeo de salud de Astryx

Convenciones:

- UI y textos en español (LatAm); identificadores de código en inglés; docs en español. Sin uso comercial.
- Contenido: fuente de verdad en `content/` (JSON validado con Zod en `src/content/schema.ts`).
  Las rutas se escriben por módulos en `content/_partes/<id-de-ruta>/` siguiendo `docs/guia-contenido.md`
  (ids, Markdown permitido, regla de verificación) y se fusionan con `scripts/fusionar-partes.ts`;
  nada se escribe a mano en `content/rutas/`. `resumen` y `practica.enunciado` son Markdown.
  Todo enlace de profundización lleva `verification: {status, lastVerified?}`; un enlace solo se
  marca verified si alguien abrió la URL y quedó en `content/verificacion-enlaces.json`.
  Recursos con licencia "no declarada"/todos los derechos: solo se enlazan, nunca se incrustan.
- Progreso: local-first en `localStorage` (clave `ml-ing.progress.v1`), solo a través de
  `src/progress/model.ts` (funciones puras) y `src/progress/storage.ts`.
- Astryx: componentes importados por entrada (`@astryxdesign/core/Text`), estilos con props y
  tokens del tema (sin hex/px crudos), sin `<div>` de layout.
- Antes de entregar un cambio de UI: `npm run build` y `npm run test` en verde, y páginas con
  código 200 vía curl en el dev server.
