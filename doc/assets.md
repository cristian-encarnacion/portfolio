# Assets

## Estructura

```text
src/assets/
├── fuentes/      # WOFF2 locales
├── imagenes/     # imágenes generales (retrato, logo)
└── proyectos/
    └── <slug>/   # una carpeta por proyecto
```

`public/` queda reservado para archivos con URL estable que no pasan por el optimizador de Astro:

- `favicon.svg`
- `cv/` (PDF generado)
- `robots.txt`

## Proyectos

Cada proyecto vive en `src/assets/proyectos/<slug>/`, donde `<slug>` es el `id` del proyecto en `src/data/projects.json`.

- `portada.webp` es la imagen principal.
- El resto de imágenes de la galería se nombran con un número: `1.webp`, `2.webp`, etc.
- En `projects.json` solo se guarda el nombre del archivo (`cover` y `gallery[].file`); la ruta se resuelve con `getProjectImage` de `src/lib/assets.ts`.

### Reglas

- Una sola portada canónica por proyecto.
- No repetir el mismo binario en varias carpetas: se comprueba con `sha256sum`.
- Si se reemplaza una captura, se conserva el nombre para no tocar los datos.
- Las imágenes se sirven optimizadas mediante el componente `Image` de Astro.

## Imágenes generales

- `src/assets/imagenes/logo.webp`: retrato usado en el hero.
- `src/assets/imagenes/retrato-cv.jpg`: foto usada en la página del CV. Es la única copia del retrato.

## Fuentes

- `src/assets/fuentes/outfit.woff2`
- `src/assets/fuentes/plus-jakarta-sans.woff2`
- `src/assets/fuentes/jetbrains-mono.woff2`

Se declaran en `src/styles/fonts.css`. No se usan CDN ni Google Fonts.
