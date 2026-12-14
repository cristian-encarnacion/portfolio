# Despliegue y CI/CD

El sitio es completamente estático (`output: 'static'`) y se publica automáticamente en GitHub Pages desde la rama `main` mediante GitHub Actions. No requiere base de datos ni credenciales privadas.

## URLs y `BASE_PATH`

- **Repositorio:** `cristian-encarnacion/portfolio`
- **Sitio publicado:** `https://cristian-encarnacion.github.io/portfolio/`
- **Entorno local / raíz:** `BASE_PATH=/` (valor por defecto en `astro.config.mjs` y `.env.example`)
- **Entorno GitHub Pages:** `BASE_PATH=/portfolio/` (inyectado en el paso de build de GitHub Actions)

Todos los enlaces internos y recursos utilizan `withBase()` (`src/lib/url.ts`), `import.meta.env.BASE_URL` o el componente `<Image />` de Astro, por lo que el sitio funciona de forma idéntica en `/` y en `/portfolio/`.

## Workflows

### `.github/workflows/ci.yml`

Se ejecuta en pull requests hacia `main` y de forma manual (`workflow_dispatch`):

1. Usa Node.js 22 (`actions/setup-node@v4`).
2. Instala dependencias con `npm install --no-audit --no-fund`.
3. Ejecuta `npm run check` (`astro check`).
4. Ejecuta `npm run build` con `BASE_PATH=/portfolio/`.

### `.github/workflows/deploy.yml`

Se ejecuta en cada push a `main` y de forma manual:

1. Instala dependencias, ejecuta `npm run check` y compila `dist/` con `BASE_PATH=/portfolio/`.
2. Configura Pages (`actions/configure-pages@v5`).
3. Sube `dist/` (`actions/upload-pages-artifact@v4`).
4. Publica en `github-pages` (`actions/deploy-pages@v4`).

Permisos mínimos aplicados: `contents: read`, `pages: write`, `id-token: write`.

## Configuración en GitHub

1. **Settings → Pages → Source:** seleccionar **GitHub Actions**.
2. **Settings → Actions → General:** permitir la ejecución de workflows.

## Checklist de verificación tras publicar

- La página principal carga en `https://cristian-encarnacion.github.io/portfolio/`.
- Fuentes WOFF2, estilos, iconos e imágenes cargan sin errores 404.
- `/portfolio/proyectos/`, `/portfolio/experiencia/` y `/portfolio/cv/` responden HTTP 200.
- Una ruta inexistente muestra `404.html` con navegación funcional.
- El botón «Descargar CV» entrega `cristian-encarnacion-cv.pdf`.
- No existen secretos, archivos `.env` ni URLs internas en el historial publicado.

## Simulación local exacta de GitHub Pages

```bash
npm install
npm run check
BASE_PATH=/portfolio/ npm run build
BASE_PATH=/portfolio/ npm run preview
```
