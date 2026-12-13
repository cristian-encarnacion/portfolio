# Plan de migración: Cloudflare → GitHub Pages

**Stack objetivo:** Astro + TypeScript + React, CSS puro y fuentes locales.
**Estado:** completado.
**Rama de trabajo:** `feat/migracion-astro`.

> Documento histórico de la migración. Describe las fases y criterios que se siguieron; el estado actual del proyecto está en [arquitectura](./arquitectura.md).

## Objetivo

Migrar el portfolio actual de Vite + React + Tailwind + Cloudflare a un sitio estático con Astro, TypeScript y React, publicado con GitHub Actions en GitHub Pages. Mantener el diseño y el contenido actuales, pero con CSS propio, datos separados, assets ordenados y documentación en `doc/`.

## Decisiones confirmadas

1. **Repositorio y URL:** `https://github.com/cristian-encarnacion/portfolio` → `https://cristian-encarnacion.github.io/portfolio/`, base `/portfolio/`.
2. **Rutas limpias:** `/`, `/proyectos`, `/experiencia`, `/proyectos/<slug>` y `/404`. Se elimina el router por hash.
3. **React solo donde hace falta:** menú móvil, cambio de tema y controles con estado. El resto de secciones se renderiza con Astro.
4. **CV:** se genera la página `/cv` desde los JSON y el PDF con un script local. Los JSON son la fuente de verdad del contenido.
5. **Perfil de GitHub:** el enlace de LinkedIn se actualiza al perfil real `https://www.linkedin.com/in/cristian-encarnacion-8hbw`.

## Estructura objetivo

```text
.
├── .github/workflows/
│   ├── ci.yml
│   └── deploy.yml
├── doc/
├── public/
│   ├── cv/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── proyectos/
│   │   │   ├── adn-te-cuida/
│   │   │   ├── centro-gestion-servicios/
│   │   │   ├── cobroya/
│   │   │   ├── ecashlottery/
│   │   │   └── visas-united-states/
│   │   ├── fuentes/
│   │   └── imagenes/
│   ├── components/
│   ├── data/
│   │   ├── profile.json
│   │   ├── skills.json
│   │   ├── projects.json
│   │   ├── experience.json
│   │   ├── education.json
│   │   └── contact.json
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   └── styles/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Fase 0 — Preparación y orden del repositorio

**Objetivo:** dejar el repositorio listo para ser público y trabajar en una rama aislada.

- [x] Crear `.gitignore` adaptado al stack:
  - dependencias: `node_modules/`, `.pnpm-store/`;
  - build: `dist/`, `.astro/`, `*.tsbuildinfo`;
  - secretos: `.env`, `.env.*`, `*.local`;
  - sistema/editor: `.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`, `*.swp`;
  - logs;
  - archivos internos de herramientas: `.devmaker/`, `AGENTS.md`, `CLAUDE.md`, `.opencode/`, `.claude/`, `*.devmaker`, `dev-maker.db`.
- [x] Auditar duplicados por hash (`sha256sum`) y dejar una sola copia de cada binario.
- [x] Eliminar `dist/` del control de versiones y confirmar que está ignorado.
- [x] Eliminar `wrangler.jsonc` y cualquier referencia a Cloudflare.
- [x] Crear el repositorio remoto y la rama `feat/migracion-astro`.
- [x] Crear `doc/` con este plan y el índice de documentación.

**Criterio de aceptación:** `git status` no muestra archivos internos ni salidas de build; no quedan binarios idénticos duplicados; el README no menciona Cloudflare.

---

## Fase 1 — Base de Astro + TypeScript + React

**Objetivo:** que el proyecto compile con Astro y React antes de migrar el diseño.

- [x] Instalar `astro`, `@astrojs/react`, `react`, `react-dom` y las dependencias de tipos/check.
- [x] Quitar `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite` y `motion`.
- [x] Crear `astro.config.mjs` con `output: 'static'`, integración de React, `site` y `base`.
- [x] Ajustar `tsconfig.json` al preset estricto de Astro y añadir `src/env.d.ts`.
- [x] Crear `src/layouts/BaseLayout.astro` con `lang="es"`, metadatos, tema, fuentes y estilos globales.
- [x] Crear `src/pages/index.astro` como página mínima de arranque.
- [x] Actualizar scripts: `dev`, `build`, `preview`, `check`.
- [x] Fijar Node 22 en `.nvmrc` y `engines`.
- [x] Verificar `pnpm install`, `pnpm check` y `pnpm build`.

**Criterio de aceptación:** `pnpm build` genera `dist/index.html`; no queda ninguna clase de Tailwind; `pnpm check` pasa sin errores.

---

## Fase 2 — Sistema de estilos y fuentes locales

**Objetivo:** reemplazar Tailwind por CSS propio y dejar de depender de Google Fonts.

- [x] Crear `src/styles/tokens.css` con colores, tipografías, espaciados, radios, sombras y transiciones para tema claro y oscuro.
- [x] Crear `src/styles/base.css` y `src/styles/global.css` (reset, tipografía, foco visible, reduced motion).
- [x] Descargar los WOFF2 de Outfit, Plus Jakarta Sans y JetBrains Mono en `src/assets/fuentes/`.
- [x] Declarar `@font-face` con `font-display: swap` y precargar la fuente principal.
- [x] Implementar el tema con `data-theme` + `localStorage` + `prefers-color-scheme`.
- [x] Reescribir cada sección con CSS por componente o estilos scoped de Astro, mobile-first.
- [x] Eliminar por completo las utilidades de Tailwind y los valores de color sueltos.

**Criterio de aceptación:** cero peticiones a Google Fonts; cero Tailwind; el sitio se ve igual en claro y oscuro; probado a 360 px, 768 px y escritorio; `prefers-reduced-motion` respetado.

---

## Fase 3 — Datos separados y validados

**Objetivo:** dividir `portfolio.json` en seis fuentes independientes y tipadas.

- [x] Crear `src/data/profile.json`, `skills.json`, `projects.json`, `experience.json`, `education.json` y `contact.json`.
- [x] Definir esquemas Zod por archivo (contenido de Astro o módulo de validación).
- [x] Exportar tipos derivados de los esquemas; eliminar el tipo monolítico `PortfolioDatabase`.
- [x] Adaptar componentes y páginas a los nuevos módulos de datos.
- [x] Guardar las rutas de imágenes de proyectos de forma relativa a `src/assets/proyectos/<slug>/`.
- [x] Hacer que la build falle si falta un campo obligatorio o un JSON es inválido.
- [x] Actualizar el enlace de LinkedIn con el perfil real.

**Criterio de aceptación:** existen seis JSON; `portfolio.json` ya no existe; los tipos salen de los esquemas; un dato inválido rompe la build con un mensaje claro.

---

## Fase 4 — Assets: reorganización y deduplicación

**Objetivo:** ordenar los binarios y eliminar copias repetidas.

- [x] Mover `src/assets/images/proyecto/*` a `src/assets/proyectos/<slug>/`.
- [x] Mover `public/logo.webp` a `src/assets/imagenes/` y usarlo con el componente de imagen de Astro.
- [x] Eliminar las portadas duplicadas detectadas:
  - `adn-te-cuida/portada.webp` = `adn-te-cuida/2.webp`;
  - `centro-gestion-servicios/portada.webp` = `centro-gestion-servicios/2.webp`.
- [x] Dejar una sola portada canónica por proyecto y actualizar galerías.
- [x] Resolver imágenes de proyecto con `import.meta.glob` para que Astro las optimice.
- [x] Mantener en `public/` solo lo que necesita URL estable: `favicon.svg`, `cv/`, `robots.txt`.
- [x] Documentar la estructura y las reglas de nombres en `doc/assets.md`.

**Criterio de aceptación:** no quedan hashes duplicados; no existe `images/proyecto`; todas las imágenes cargan en la build; ninguna ruta queda rota.

---

## Fase 5 — Migración de páginas y componentes

**Objetivo:** reproducir el sitio actual con rutas estáticas y componentes Astro/React.

- [x] Crear las rutas `/`, `/proyectos`, `/experiencia`, `/proyectos/[id]` y `404.astro`.
- [x] Generar las fichas de proyecto con `getStaticPaths`.
- [x] Migrar Header, Hero, Skills, Projects, Experience, Contact, ProjectDetail y Footer.
- [x] Mantener React solo en las islas interactivas: menú móvil, tema y controles con estado.
- [x] Sustituir la navegación por hash por enlaces normales y estado activo según la URL.
- [x] Reemplazar `motion` por transiciones y animaciones CSS.
- [x] Conservar el enlace de Gmail y añadir `rel="noopener noreferrer"` en enlaces externos.
- [x] Añadir metadatos por página: título, descripción, Open Graph y canonical.
- [x] Usar imágenes responsivas con ancho/alto, `loading="lazy"` y `alt` correcto.

**Criterio de aceptación:** todas las rutas funcionan en `pnpm preview`; una URL directa carga sin fallback de SPA; navegación por teclado y foco visibles; sin saltos de layout.

---

## Fase 6 — CV y archivos repetidos

**Objetivo:** dejar una sola fuente para el CV y una sola copia de la foto.

- [x] Elegir la fuente de verdad del CV:
  - recomendado: `src/pages/cv.astro` generado desde los JSON + script `pnpm cv:pdf` con Chromium;
  - alternativa: mantener `cv/cv.html` como fuente única del PDF.
- [x] Mover la foto del CV a `src/assets/imagenes/` con un solo nombre.
- [x] Eliminar `public/cv-...jpg` y cualquier copia duplicada del retrato.
- [x] Generar el PDF en `public/cv/` y actualizar `contact.cvUrl`.
- [x] Documentar la regeneración en `doc/cv.md`.

**Criterio de aceptación:** una foto, un PDF y una fuente; la descarga funciona desde GitHub Pages.

---

## Fase 7 — CI/CD con GitHub Actions y GitHub Pages

**Objetivo:** publicar automáticamente en cada push a `main` y validar cada PR.

- [x] Crear `.github/workflows/ci.yml` para pull requests: instalación con lockfile, `pnpm check` y `pnpm build`.
- [x] Crear `.github/workflows/deploy.yml` para `main` y ejecución manual:
  - permisos `contents: read`, `pages: write`, `id-token: write`;
  - `actions/checkout`, `pnpm/action-setup`, `actions/setup-node` con caché;
  - `pnpm install --frozen-lockfile`, `pnpm build`;
  - `actions/upload-pages-artifact` con `dist`;
  - `actions/deploy-pages`.
- [x] Configurar en GitHub: Settings → Pages → Source: GitHub Actions.
- [x] Ajustar `site` y `base` al nombre real del repositorio.
- [x] Añadir el badge del workflow al README.
- [x] Verificar que el sitio, las fuentes y las imágenes cargan bajo la subruta correcta.

**Criterio de aceptación:** el PR pasa las comprobaciones; un push a `main` publica; la URL de Pages carga sin 404 de assets; el `404.html` funciona.

---

## Fase 8 — Documentación y cierre

**Objetivo:** dejar el proyecto entendible y verificado.

- [x] Crear `doc/README.md` como índice.
- [x] Documentar arquitectura, datos, assets, despliegue, CV y contenido.
- [x] Reescribir `README.md` para Astro, desarrollo local, build y GitHub Pages.
- [x] Añadir `CHANGELOG.md` con formato Keep a Changelog.
- [x] Subir la versión de `package.json` a `0.5.0`.
- [x] Ejecutar revisión final: `pnpm check`, `pnpm build`, `pnpm preview`, enlaces, responsive, tema, reduced motion y búsqueda de secretos.
- [x] Revisar `git status` y confirmar que `.gitignore` cubre todo lo interno.
- [x] Cerrar la tarea del tablero.

**Criterio de aceptación:** documentación completa; versión actualizada; sin referencias a Cloudflare; CI en verde; revisión final sin pendientes.

---

## Orden de commits previsto

1. `chore: ignora archivos internos y salidas de build`
2. `chore: elimina la configuración de Cloudflare`
3. `feat: inicia el proyecto con Astro, React y TypeScript`
4. `feat: agrega estilos propios y fuentes locales`
5. `refactor: separa los datos en JSON validados`
6. `refactor: reorganiza y deduplica los assets`
7. `feat: migra páginas y componentes a Astro`
8. `ci: agrega verificación y despliegue en GitHub Pages`
9. `docs: documenta la arquitectura y el despliegue`

Cada commit se hace en `feat/migracion-astro`; el push y la publicación quedan a cargo del usuario.
