# Portfolio — Cristian Encarnacion

[![CI](https://github.com/cristian-encarnacion/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/cristian-encarnacion/portfolio/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/cristian-encarnacion/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/cristian-encarnacion/portfolio/actions/workflows/deploy.yml)

Portfolio profesional desarrollado con **Astro**, **TypeScript** y **React** (arquitectura de islas), con sistema de diseño propio en CSS puro, fondos atmosféricos animados, soporte completo para tema claro/oscuro y generación automatizada de CV en HTML y PDF desde una única fuente de datos.

**Sitio publicado:** [cristian-encarnacion.github.io/portfolio](https://cristian-encarnacion.github.io/portfolio/)

---

## Características principales

- **Arquitectura estática ultrarrápida**: HTML pre-renderizado con Astro 7 y cero JavaScript innecesario; React 19 se hidrata únicamente en islas interactivas (selector de tema, menú móvil, filtro/búsqueda de proyectos, buscador de experiencia y galería con lightbox).
- **Datos tipados y validados en build**: Todo el contenido reside en `src/data/` (con proyectos modularizados en `src/data/projects/`), validados en compilación con esquemas Zod 4 (`src/lib/schemas/portfolio.ts` y `src/lib/domain/portfolio.ts`).
- **Arquitectura modular SOLID**: Separación estricta de responsabilidades entre esquemas, lógica de dominio, utilidades, cliente y componentes UI (`<= 400` líneas por archivo).
- **Sistema visual propio (Nido)**: CSS puro modular (`core/`, `sections/`, `pages/`) con tokens claro/oscuro en rosa malva, contenedor al 70 % de pantalla, tipografías locales (`Quicksand`, `Nunito`, `JetBrains Mono`), fondos atmosféricos animados, View Transitions rápidas (`140ms`), scrollbars personalizados con `scrollbar-gutter: stable` y respeto estricto a `prefers-reduced-motion`.
- **CV y PDF sincronizados**: La ruta `/cv/` y el documento descargable `public/cv/cristian-encarnacion-cv.pdf` se generan a partir de los mismos JSON del sitio.
- **Optimización automática de assets**: Conversión y tamaños responsivos con `sharp` y el pipeline `astro:assets`.

## Stack técnico

| Capa | Tecnología | Uso |
|---|---|---|
| Framework | Astro 7 (`output: 'static'`) | Generación estática de rutas y optimización de imágenes |
| Islas interactivas | React 19 + `@astrojs/react` | Controles con estado en cliente |
| Lenguaje y validación | TypeScript (estricto) + Zod 4 | Tipado estático y validación de `src/data/*.json` |
| Estilos | CSS modular con Custom Properties | Tokens claro/oscuro, animaciones compositor-only y layout |
| Iconografía e imágenes | `lucide-react` + `sharp` | Iconos vectoriales y variantes WebP responsivas |

## Requisitos

- **Node.js** `>= 22`
- **npm** (incluido con Node.js)
- **Google Chrome / Chromium** *(solo si necesitas regenerar el PDF del CV)*

## Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar servidor de desarrollo en http://localhost:3000/
npm run dev
```

Si necesitas probar o compilar bajo una subruta (por ejemplo `/portfolio/` para GitHub Pages), define `BASE_PATH`:

```bash
BASE_PATH=/portfolio/ npm run build
```

Por defecto (`BASE_PATH=/`, documentado en `.env.example`), el sitio se sirve desde la raíz `/`.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo en `0.0.0.0:3000` |
| `npm run check` | Ejecuta `astro check` para validar tipos TypeScript y plantillas Astro |
| `npm run lint` | Alias de `astro check` |
| `npm run build` | Valida los JSON con Zod y genera el sitio estático en `dist/` |
| `npm run preview` | Sirve la build de producción en `0.0.0.0:3000` |
| `npm run cv:pdf` | Genera `public/cv/cristian-encarnacion-cv.pdf` desde `dist/cv/` con Chrome headless |

## Estructura del proyecto

```text
.
├── .github/workflows/     # Pipelines de CI y despliegue a GitHub Pages
├── doc/                   # Documentación técnica y guías de mantenimiento
├── public/                # Archivos estáticos con URL fija (favicon, robots.txt, PDF del CV)
├── scripts/               # Utilidades CLI (generación de PDF del CV)
├── src/
│   ├── assets/            # Fuentes WOFF2 locales, retrato y capturas por proyecto
│   ├── components/        # Componentes organizados en layout/, sections/, ui/ e islands/
│   ├── data/              # Fuente única de verdad (JSON base y proyectos en data/projects/)
│   ├── layouts/           # BaseLayout (metadatos SEO, tema inicial y fondo animado)
│   ├── lib/               # Módulos SOLID (schemas/, domain/, media/, utils/, client/)
│   ├── pages/             # Rutas estáticas (/, /proyectos/, /experiencia/, /cv/, 404)
│   └── styles/            # Hojas modulares en core/, sections/ y pages/
├── .env.example           # Plantilla de variables de entorno públicas (sin secretos)
├── astro.config.mjs       # Configuración de Astro, base dinámica y servidor
└── tsconfig.json          # Configuración estricta de TypeScript
```

## Documentación

Consulta la guía completa en [`doc/`](./doc/README.md):

| Documento | Contenido |
|---|---|
| [Arquitectura](./doc/arquitectura.md) | Flujo de build, rutas, estrategia de hidratación y librerías internas |
| [Estilos y animaciones](./doc/estilos.md) | Tokens, paleta claro/oscuro, fondos animados, micro-interacciones y accesibilidad |
| [Datos y validación](./doc/datos.md) | Esquemas Zod, estructura de los 6 JSON y cómo añadir proyectos |
| [Guía de contenido](./doc/contenido.md) | Reglas editoriales, enlaces externos y flujo de actualización |
| [Gestión de assets](./doc/assets.md) | Organización de portadas, galerías, fuentes locales y deduplicación |
| [CV y PDF](./doc/cv.md) | Renderizado de `/cv/` y generación automatizada del PDF A4 |
| [Despliegue y CI/CD](./doc/despliegue.md) | Workflows de GitHub Actions, `BASE_PATH` y checklist de publicación |
| [Plan de migración](./doc/plan-migracion.md) | Registro histórico de la migración a Astro y GitHub Pages |

## Seguridad y repositorio público

Este repositorio es público y **no contiene secretos ni credenciales**:

- No se versionan archivos `.env`, `.env.*` ni credenciales privadas (excluidos en `.gitignore`; solo se incluye `.env.example` con valores de referencia).
- El formulario de contacto abre directamente un borrador en Gmail del lado del cliente sin requerir backend ni claves API.
- Todo el código y los workflows han sido revisados para evitar la exposición de información sensible o artefactos de entornos locales.

## Licencia

© Cristian Encarnacion. Todos los derechos reservados.
