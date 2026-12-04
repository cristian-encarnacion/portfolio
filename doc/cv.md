# CV

El CV tiene una sola fuente de verdad: los JSON de `src/data/`. La página `/cv` se renderiza desde esos datos y el PDF se genera a partir de esa misma página.

## Página

- Archivo: `src/pages/cv.astro`.
- Ruta pública: `/portfolio/cv/`.
- Estilos: `src/styles/cv.css` (incluye reglas de impresión A4).
- Foto: `src/assets/imagenes/retrato-cv.jpg`, la única copia del retrato.

La página toma de `profile`, `experience`, `projects`, `skills` y `education`. Al cambiar cualquiera de esos JSON, el CV se actualiza en la siguiente build.

## PDF

El PDF se genera con Chrome o Chromium en modo headless sobre la página ya compilada.

```bash
pnpm build
pnpm cv:pdf
```

El script `scripts/generar-cv.mjs`:

1. Comprueba que existe `dist/cv/index.html`.
2. Levanta un servidor estático local para `dist/` bajo `/portfolio/`.
3. Abre `/portfolio/cv/` con Chrome headless y escribe el PDF.
4. Guarda el resultado en `public/cv/cristiaan-encarnacion-cv.pdf` y lo copia a `dist/cv/`.

Si el PDF debe volver a generarse sin rebuild, basta con repetir `pnpm cv:pdf`.

### Requisitos

- Google Chrome, Google Chrome Stable o Chromium instalados.
- `CHROME_PATH` para indicar una ruta distinta.
- `CV_PORT` para cambiar el puerto del servidor temporal (por defecto `4323`).

## Descarga

`src/data/contact.json` apunta a `cv/cristiaan-encarnacion-cv.pdf`. El botón «Descargar CV» usa `withBase` para resolver la ruta bajo `/portfolio/`.

El PDF se versiona en `public/cv/` porque GitHub Pages lo sirve con una URL estable y sin pasar por el optimizador de Astro.
