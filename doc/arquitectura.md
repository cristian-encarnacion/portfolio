# Arquitectura

Sitio estático construido con Astro, TypeScript y React. Astro genera el HTML de cada ruta en la build; React solo hidrata las islas que necesitan estado en el navegador.

## Stack

- **Astro 7** con `output: 'static'` y `build.format: 'directory'`.
- **React 19** mediante `@astrojs/react`, solo en islas interactivas.
- **TypeScript** en modo estricto.
- **Zod 4** para validar los datos en la build.
- **CSS puro** con tokens y fuentes WOFF2 locales.
- **sharp** para el optimizador de imágenes de Astro.

## Rutas

| Ruta | Archivo | Render |
|---|---|---|
| `/` | `src/pages/index.astro` | Estático + isla de habilidades |
| `/proyectos/` | `src/pages/proyectos/index.astro` | Estático + isla de filtros |
| `/proyectos/<id>/` | `src/pages/proyectos/[id].astro` | `getStaticPaths` + isla de galería |
| `/experiencia/` | `src/pages/experiencia.astro` | Estático + isla de búsqueda |
| `/cv/` | `src/pages/cv.astro` | Estático |
| `/404.html` | `src/pages/404.astro` | Estático |

Todas las rutas se sirven bajo la base `/portfolio/`. Los enlaces internos pasan por `withBase` (`src/lib/url.ts`); nunca se escriben rutas absolutas a mano.

## Componentes

- `src/layouts/BaseLayout.astro`: documento HTML, metadatos, Open Graph, canonical, tema inicial, cabecera, pie y enlace de salto.
- `src/components/*.astro`: secciones estáticas (`Hero`, `FeaturedProjects`, `ExperienceList`, `ContactSection`, `Header`, `Footer`).
- `src/components/islands/*.tsx`: islas React.
  - `ThemeToggle`: alterna `data-theme` y guarda la preferencia.
  - `MobileMenu`: menú móvil con cierre por `Escape`.
  - `SkillsSection`: muestra solo las áreas destacadas o todas.
  - `ProjectsExplorer`: filtro por categoría y búsqueda.
  - `ExperienceExplorer`: búsqueda en trayectoria.
  - `ProjectGallery`: galería con teclado y lightbox.

## Librerías internas

- `src/lib/content.ts`: importa los JSON, los valida con Zod y exporta datos y tipos. Un JSON inválido rompe la build.
- `src/lib/assets.ts`: resuelve las imágenes de cada proyecto con `import.meta.glob` y expone `heroImage`.
- `src/lib/images.ts`: genera variantes responsivas (`srcSet`) para las islas React, que no pueden usar el componente `Image` de Astro.
- `src/lib/url.ts`: base, `withBase`, `stripBase` e `isActive`.
- `src/lib/nav.ts`: enlaces de la navegación principal.
- `src/lib/gmail.ts`: construye la URL de composición de Gmail con destinatario, asunto y cuerpo.

## Estilos

`src/styles/global.css` importa, en orden:

1. `tokens.css`: variables de color, tipografía, espacio, radios, sombras y transiciones para claro y oscuro.
2. `fonts.css`: `@font-face` de las fuentes locales.
3. `base.css`: reset, tipografía, foco visible, utilidades y respeto a `prefers-reduced-motion`.
4. `layout.css`: cabecera, navegación, menú móvil y pie.
5. `content.css`: hero, secciones, tarjetas de proyecto, experiencia, formación y contacto.
6. `gallery.css`: detalle de proyecto, galería y lightbox.
7. `cv.css`: página del CV y reglas de impresión A4.

No hay Tailwind ni peticiones a Google Fonts.

## SEO y accesibilidad

- Cada página pasa `title` y `description` a `BaseLayout`, que añade canonical, Open Graph y Twitter Card.
- Hay un enlace «Saltar al contenido», foco visible, `aria-current` en la navegación y textos alternativos en todas las imágenes.
- Las imágenes estáticas usan el componente `Image` de Astro con `widths`, `sizes`, `loading` y dimensiones explícitas.
