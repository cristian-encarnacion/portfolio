# CV

El CV tiene una única fuente de verdad: los archivos JSON de `src/data/`. La página `/cv/` se renderiza desde esos datos y el PDF descargable se genera a partir de esa misma vista.

## Página

- Archivo: `src/pages/cv.astro`
- Ruta local por defecto: `/cv/` (o `/portfolio/cv/` cuando `BASE_PATH=/portfolio/`)
- Estilos: `src/styles/pages/cv.css` (incluido en `global.css` con reglas `@media print` en formato A4 y ocultando fondo animado, cabecera, barra superior y pie)
- Foto: `src/assets/imagenes/retrato-cv.jpg`

La página toma información de `profile`, `experience`, `projects`, `skills` y `education`. Al editar cualquiera de los JSON, el CV HTML se actualiza en la siguiente compilación.

## Generación del PDF

El PDF se genera con Chrome o Chromium en modo headless sobre la página compilada:

```bash
npm run build
npm run cv:pdf
```

Si vas a generar el PDF para despliegue bajo subruta (`/portfolio/`):

```bash
BASE_PATH=/portfolio/ npm run build
BASE_PATH=/portfolio/ npm run cv:pdf
```

### Qué hace `scripts/generar-cv.mjs`

1. Verifica que exista `dist/cv/index.html`.
2. Levanta un servidor estático temporal para `dist/` bajo `BASE_PATH` (por defecto `/`).
3. Abre `<base>cv/` con Chrome/Chromium headless e imprime la página en PDF sin encabezados ni pies de navegador.
4. Guarda el archivo resultante en `public/cv/cristian-encarnacion-cv.pdf` y lo copia dentro de `dist/cv/`.

### Requisitos y variables opcionales

- Google Chrome, Google Chrome Stable o Chromium instalados en el sistema.
- `CHROME_PATH`: ruta manual al ejecutable si no está en el `PATH`.
- `CV_PORT`: puerto del servidor temporal (por defecto `4323`).
- `BASE_PATH`: ruta base de montaje (por defecto `/`).

## Descarga

`src/data/contact.json` apunta a `cv/cristian-encarnacion-cv.pdf`. El botón «Descargar CV» usa `withBase()` para resolver correctamente la ruta tanto en raíz `/` como bajo subrutas.
