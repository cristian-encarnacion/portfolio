# Despliegue

El sitio se publica en GitHub Pages desde `main` mediante GitHub Actions. No hay servidor propio ni variables de entorno: la build es totalmente estática.

## URL y base

- Repositorio: `cristiaan-encarnacion/portfolio`.
- URL: `https://cristiaan-encarnacion.github.io/portfolio/`.
- Base de Astro: `/portfolio/`.

`astro.config.mjs` fija `site` y `base`. Cualquier enlace o asset interno debe resolverse con `withBase` (`src/lib/url.ts`) o con el componente `Image` de Astro, para que funcione bajo la subruta.

## Workflows

### `.github/workflows/ci.yml`

Se ejecuta en pull requests hacia `main` y de forma manual:

1. Instala dependencias con `pnpm install --frozen-lockfile`.
2. Ejecuta `pnpm check`.
3. Ejecuta `pnpm build`.

Si falla el tipado o la build, el PR no se puede fusionar.

### `.github/workflows/deploy.yml`

Se ejecuta en cada push a `main` y de forma manual:

1. Instala dependencias y valida con `pnpm check` y `pnpm build`.
2. Configura Pages con `actions/configure-pages`.
3. Sube `dist/` con `actions/upload-pages-artifact`.
4. Publica con `actions/deploy-pages`.

Permisos: `contents: read`, `pages: write` e `id-token: write`. La concurrencia `pages` evita despliegues solapados.

## Configuración en GitHub

1. Settings → Pages → Source: **GitHub Actions**.
2. Settings → Actions → General: permitir workflows.
3. Si el repositorio es privado, Pages requiere un plan que lo permita.

## Comprobaciones tras publicar

- La home carga en `https://cristiaan-encarnacion.github.io/portfolio/`.
- Las fuentes, imágenes y el favicon cargan desde `/portfolio/`.
- `/portfolio/proyectos/`, `/portfolio/experiencia/` y `/portfolio/cv/` responden 200.
- Una URL inexistente devuelve el `404.html` del sitio.
- El botón de descarga del CV entrega el PDF.

## Build local

```bash
pnpm install
pnpm check
pnpm build
pnpm preview
```

`pnpm preview` sirve `dist/` bajo `/portfolio/`. El CV se regenera aparte con `pnpm cv:pdf` (ver `doc/cv.md`).
