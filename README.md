# Portfolio

Portfolio profesional de Cristian Josué Encarnación Vicioso. Sitio estático con Astro, TypeScript y React, CSS propio y despliegue en GitHub Pages.

**Sitio:** https://cristian-encarnacion.github.io/portfolio/

## Stack

- Astro 7 con salida estática y rutas limpias.
- React 19 solo en las islas interactivas (menú, tema, filtros, búsqueda y galería).
- TypeScript estricto y datos validados con Zod en la build.
- CSS puro con tokens y fuentes WOFF2 locales, sin Tailwind ni CDN.
- El CV (`/cv/`) y su PDF se generan desde los mismos datos.

## Requisitos

- Node.js 22 o superior.
- pnpm 12.

## Desarrollo

```bash
pnpm install
pnpm dev
```

El servidor de desarrollo sirve el sitio bajo `http://localhost:4321/portfolio/`.

## Verificación y build

```bash
pnpm check
pnpm build
pnpm preview
```

`pnpm check` valida TypeScript y Astro. `pnpm build` genera `dist/` y falla si los JSON no cumplen los esquemas.

## CV

La página `/cv/` se renderiza desde `src/data/`. Para regenerar el PDF:

```bash
pnpm build
pnpm cv:pdf
```

Requiere Google Chrome o Chromium. El resultado queda en `public/cv/cristian-encarnacion-cv.pdf`. Ver [doc/cv.md](doc/cv.md).

## Estructura

```text
src/
├── assets/      # fuentes, imágenes y capturas por proyecto
├── components/  # secciones Astro e islas React
├── data/        # seis JSON con el contenido
├── layouts/     # BaseLayout con metadatos y tema
├── lib/         # datos validados, assets, URLs y Gmail
├── pages/       # rutas estáticas
└── styles/      # tokens, base y CSS por área
```

La documentación completa está en [doc/](./doc/README.md).

## Despliegue

Cada push a `main` publica en GitHub Pages mediante `.github/workflows/deploy.yml`. Los pull requests se validan con `.github/workflows/ci.yml`. Ver [doc/despliegue.md](doc/despliegue.md).

## Licencia

© Cristian Josué Encarnación Vicioso. Todos los derechos reservados.
