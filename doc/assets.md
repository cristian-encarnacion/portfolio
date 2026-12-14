# Assets

## Estructura

```text
src/assets/
├── fuentes/      # Tipografías WOFF2 locales
├── imagenes/     # Imágenes generales (retrato hero y foto CV)
└── proyectos/
    └── <slug>/   # Una carpeta por proyecto (coincide con id en data/projects/*.json)
```

`public/` queda reservado únicamente para archivos con URL estable que no pasan por el optimizador de Astro:

- `favicon.svg`
- `cv/cristian-encarnacion-cv.pdf`
- `robots.txt`

## Proyectos

Cada proyecto vive en `src/assets/proyectos/<slug>/`, donde `<slug>` coincide exactamente con el `id` en `src/data/projects/*.json`.

- `portada.webp` es la imagen principal usada en tarjetas y listados.
- Las capturas de la galería se numeran secuencialmente: `1.webp`, `2.webp`, etc.
- En los JSON solo se almacena el nombre de archivo (`cover` y `gallery[].file`); `src/lib/media/assets.ts` lo resuelve mediante `import.meta.glob` y `src/lib/media/images.ts` genera variantes WebP responsivas (`srcSet`).

### Reglas de mantenimiento

- Mantén una única portada canónica por proyecto.
- Evita duplicar binarios entre carpetas (puedes verificar con `sha256sum`).
- Si reemplazas una captura, conserva el nombre de archivo cuando sea posible para no modificar los JSON.
- Usa formatos modernos (`webp` o `avif`) con dimensiones acordes a `16:10` o `16:9`.

## Imágenes generales

- `src/assets/imagenes/logo.webp`: retrato utilizado en el hero.
- `src/assets/imagenes/retrato-cv.jpg`: foto utilizada en la página `/cv/`.

## Fuentes locales

- `src/assets/fuentes/outfit.woff2` (`Outfit`)
- `src/assets/fuentes/plus-jakarta-sans.woff2` (`Plus Jakarta Sans`)
- `src/assets/fuentes/jetbrains-mono.woff2` (`JetBrains Mono`)

Declaradas en `src/styles/core/fonts.css` con `font-display: swap` junto a las tipografías locales empaquetadas en `BaseLayout.astro`. Cero peticiones a Google Fonts o CDNs externos.
