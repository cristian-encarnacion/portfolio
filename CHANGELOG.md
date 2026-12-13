# Changelog

Todos los cambios relevantes de este proyecto se documentan aquí. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el versionado usa [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

### Cambiado

- Capturas de QuickLink actualizadas a la interfaz real de la versión 1.3.0, en tema oscuro y claro.

## [0.10.0] - 2026-12-13

### Agregado

- Proyecto Open With Code en el catálogo, con capturas, ficha completa y enlaces al sitio y al repositorio.
- Open With Code queda como proyecto destacado en la home y en el CV.

## [0.9.0] - 2026-12-13

### Agregado

- Proyecto Last Day on Build en el catálogo, con capturas y ficha completa.
- Last Day on Build queda como proyecto destacado junto a QuickLink en la home y en el CV.

### Cambiado

- Las dependencias de producción quedan fijadas a versiones exactas, igual que las de desarrollo.

## [0.8.1] - 2026-12-07

### Cambiado

- QuickLink queda como único proyecto destacado en la home y en el CV.

## [0.8.0] - 2026-12-07

### Agregado

- Proyecto QuickLink en el catálogo, con capturas, ficha completa y enlace al sitio de descarga.
- Enlaces externos opcionales en las fichas de proyecto.

## [0.7.0] - 2026-12-03

### Agregado

- Página `/experiencia/` con búsqueda y sección de formación.
- Página `/cv/` generada desde los JSON y script `pnpm cv:pdf` para producir el PDF con Chrome headless.
- Filtros por categoría, búsqueda de proyectos y galería con lightbox en las fichas de proyecto.
- Menú móvil, cambio de tema claro/oscuro y enlace de Gmail con asunto y cuerpo precargados.
- Metadatos por página: título, descripción, canonical, Open Graph y Twitter Card.
- Workflows de CI para pull requests y de despliegue a GitHub Pages desde `main`.

### Cambiado

- El sitio pasa de Vite + React + Tailwind a Astro + TypeScript + React con CSS propio.
- Las rutas dejan de usar hashes y pasan a rutas limpias bajo `/portfolio/`.
- El contenido se divide en seis JSON validados con Zod.
- Las imágenes de proyecto se organizan por slug y se optimizan en la build.
- Las fuentes se sirven localmente en WOFF2, sin Google Fonts.
- El CV y su foto quedan en una sola ubicación y se generan desde los datos.
- El enlace de LinkedIn apunta al perfil actualizado.

### Eliminado

- Tailwind, `motion`, la configuración de Cloudflare y las rutas por hash.
- Duplicados de portadas y copias repetidas del retrato y del PDF.
