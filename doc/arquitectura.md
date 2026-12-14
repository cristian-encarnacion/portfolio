# Arquitectura

Sitio estático construido con **Astro 7**, **TypeScript** y **React 19**. Astro genera todo el HTML en tiempo de compilación; React se hidrata únicamente en las islas interactivas que requieren estado en el navegador.

## Flujo de datos y compilación

```text
src/data/**/*.json ──▶ src/lib/schemas/ ──▶ src/lib/domain/ ──▶ Páginas Astro (.astro)
                                                                       │
src/assets/**      ──▶ src/lib/media/   ─────────────────────────▶     ├─ HTML estático (0 KB JS)
                                                                       └─ Islas React (.tsx) ──▶ dist/
```

Si cualquier JSON incumple su esquema en `src/lib/schemas/portfolio.ts`, la compilación falla de inmediato antes de emitir artefactos.

## Stack

- **Astro 7** con `output: 'static'` y `build.format: 'directory'`.
- **React 19** mediante `@astrojs/react`, restringido a islas interactivas.
- **TypeScript** en modo estricto (`astro/tsconfigs/strict`).
- **Zod 4** para validación de contenido en build y derivación de tipos (`z.infer`).
- **CSS modular puro** con Custom Properties y fuentes WOFF2 locales (sin Tailwind ni CDNs externos).
- **sharp** para optimización de imágenes en `astro:assets` y generación de `srcSet`.

## Rutas

| Ruta | Archivo | Estrategia de render |
|---|---|---|
| `/` | `src/pages/index.astro` | Estático + isla `SkillsSection` (`client:visible`) |
| `/proyectos/` | `src/pages/proyectos/index.astro` | Estático + isla `ProjectsExplorer` (`client:idle`) |
| `/proyectos/<id>/` | `src/pages/proyectos/[id].astro` | `getStaticPaths` + isla `ProjectGallery` (`client:load`) |
| `/experiencia/` | `src/pages/experiencia.astro` | Estático + isla `ExperienceExplorer` (`client:idle`) |
| `/cv/` | `src/pages/cv.astro` | Estático puro (optimizado para impresión A4) |
| `/404.html` | `src/pages/404.astro` | Estático puro |

### Resolución de ruta base (`BASE_PATH`)

`astro.config.mjs` lee `process.env.BASE_PATH ?? '/'`:

- En **desarrollo local** y entornos raíz, la base por defecto es `/`.
- En **GitHub Pages**, el workflow define `BASE_PATH=/portfolio/`.

Todos los enlaces internos pasan por `withBase()` (`src/lib/utils/url.ts`) para funcionar sin cambios bajo cualquier subruta.

## Componentes, UI e islas

### Layout y secciones Astro (`src/components/layout/` y `src/components/sections/`)

- `layout/Header.astro`: barra superior fija de tres zonas (marca, enlaces de navegación y acciones) con barra de progreso de lectura.
- `layout/Footer.astro`: pie de página con créditos y enlaces externos.
- `sections/Hero.astro`: jerarquía principal en contenedor del 70 %, retrato optimizado, métricas calculadas dinámicamente y cinta divisoria continua.
- `sections/FeaturedProjects.astro`: cuadrícula de ventanas de proyectos destacados con `transition:name` hacia la vista de detalle.
- `sections/ExperienceList.astro`: trayectoria profesional reciente con indicadores de estado Nido.
- `sections/ContactSection.astro`: panel elevado de contacto directo vía Gmail y descarga del CV.
- `sections/ProjectMetaAside.astro`: ficha lateral de impacto, año y stack desacoplada por segregación de interfaz (`Pick`).

### Componentes UI compartidos e islas React (`src/components/ui/` y `src/components/islands/`)

| Componente | Directiva | Responsabilidad |
|---|---|---|
| `ui/SearchField` | Compartido | Campo de búsqueda reutilizable con limpieza rápida |
| `islands/ThemeToggle` | `client:load` | Alternancia claro/oscuro delegada a `lib/client/theme.ts` |
| `islands/MobileMenu` | `client:load` | Drawer móvil accesible con restauración de foco al cerrar |
| `islands/ProjectGallery` | `client:load` | Carrusel principal compuesto por `GalleryThumbnails` y `GalleryLightbox` |
| `islands/ProjectsExplorer` | `client:idle` | Filtrado por categoría y búsqueda mediante `lib/domain/search.ts` |
| `islands/ExperienceExplorer` | `client:idle` | Buscador de trayectoria mediante `lib/domain/search.ts` |
| `islands/SkillsSection` | `client:visible` | Expansión bajo demanda de áreas técnicas secundarias |

## Librerías internas (`src/lib/`)

- `schemas/portfolio.ts`: esquemas Zod 4 y tipos derivados del dominio.
- `domain/portfolio.ts`: carga modular de `data/projects/*.json` vía `import.meta.glob`, ordenamiento por índice, búsqueda O(1) con `getProjectById()` y cálculo de `siteMetrics`.
- `domain/date-utils.ts`: utilidades puras de parseo de periodos y años de experiencia.
- `domain/search.ts`: filtros puros de proyectos y experiencia desacoplados de la UI.
- `media/assets.ts` y `media/images.ts`: resolución de portadas, galerías y generación de `srcSet` WebP.
- `utils/`: utilidades puras (`url.ts`, `nav.ts`, `gmail.ts`).
- `client/`: manejo de tema (`theme.ts`) y observadores/progreso de scroll idempotentes (`effects.ts`).

## Layout y orden de CSS

`src/layouts/BaseLayout.astro` inyecta los metadatos SEO/Open Graph, el script síncrono anti-flash de tema inicial, el fondo ambiental animado (`ambient-bg`) y carga `src/lib/client/effects.ts` en `astro:page-load`.

`src/styles/global.css` importa las hojas modulares (`<= 400` líneas cada una) en orden estricto de cascada:

1. `core/`: `tokens.css`, `fonts.css`, `base.css`, `animations.css`, `layout.css`.
2. `sections/`: `hero.css`, `skills.css`, `projects.css`, `experience.css`, `contact.css`.
3. `pages/`: `project-detail.css`, `gallery.css`, `lightbox.css` y `cv.css` *(importado solo en `cv.astro`)*.
