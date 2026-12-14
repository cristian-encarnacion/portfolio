# Datos

Los textos y el contenido del sitio viven en `src/data/`. Son la única fuente de verdad: las páginas, el CV y el PDF se generan desde ahí.

## Archivos

| Archivo | Contenido |
|---|---|
| `profile.json` | Nombre, titular, biografía, enlaces, ubicación, insignia de disponibilidad y retrato del hero. |
| `skills.json` | Grupos de habilidades con sus tecnologías, enfoque y experiencia. |
| `projects/*.json` | Proyectos agrupados por bloque (`institucional-y-web.json`, `plataformas-y-productos.json`) con portada, galería, retos, solución, impacto, stack y enlaces externos. |
| `experience.json` | Trayectoria profesional, logros y stack. |
| `education.json` | Formación académica y estado. |
| `contact.json` | Texto de contacto, correo, asunto/cuerpo de Gmail y ruta del CV. |

## Validación y tipos

`src/lib/schemas/portfolio.ts` define un esquema Zod 4 por entidad y exporta los tipos derivados con `z.infer`. `src/lib/domain/portfolio.ts` descubre automáticamente todos los `src/data/projects/*.json` con `import.meta.glob`, valida cada entrada y ordena la lista por `index`. Si falta un campo obligatorio, un correo o URL no tiene formato válido o una lista queda vacía, `npm run build` y `npm run check` fallan con el error exacto de Zod.

Además, `src/lib/domain/portfolio.ts` calcula automáticamente:

- Orden cronológico de `experience` a partir de `period`.
- Métricas agregadas de `siteMetrics` (años de experiencia, número de proyectos y áreas técnicas).
- Índice `Map` (`getProjectById`) para resolución O(1).

## Reglas de edición

- Los `id` son slugs en minúsculas y sin acentos (`adn-te-cuida`, `cobroya`, `open-with-code`). El `id` de un proyecto determina su carpeta de imágenes (`src/assets/proyectos/<id>/`) y su ruta (`/proyectos/<id>/`).
- `featured: true` incluye el elemento en la página de inicio y en las secciones destacadas.
- En proyectos, `cover` y `gallery[].file` guardan solo el nombre del archivo; la ruta se resuelve automáticamente con `getProjectImage()`.
- `cover: null` indica que el proyecto no tiene imágenes y muestra un contenedor estilizado de respaldo.
- `links` es opcional: lista de `{ label, href }` para enlazar sitio web, demo o repositorio (se abren en pestaña nueva con `rel="noopener noreferrer"`).
- No guardes rutas absolutas ni URLs internas en los JSON.
- `contact.cvUrl` es relativa a la raíz del sitio (`cv/cristian-encarnacion-cv.pdf`); la vista la resuelve con `withBase()`.

## Añadir un proyecto paso a paso

1. Añade el nuevo objeto en el archivo correspondiente bajo `src/data/projects/` (o crea un nuevo JSON en esa carpeta manteniendo cada archivo por debajo de 400 líneas) con un `id` único:

```json
{
  "id": "mi-proyecto",
  "index": "09",
  "title": "Mi Proyecto",
  "category": "Web",
  "year": "2026",
  "clientOrContext": "Proyecto propio",
  "summary": "Resumen breve en una o dos frases.",
  "description": "Contexto general del producto.",
  "challenge": "Problema principal que resolvía el proyecto.",
  "solution": "Arquitectura y decisiones técnicas aplicadas.",
  "impact": "Resultado medible o valor entregado.",
  "stack": ["TypeScript", "Astro"],
  "links": [{ "label": "Repositorio", "href": "https://github.com/..." }],
  "cover": "portada.webp",
  "coverAlt": "Vista principal de Mi Proyecto",
  "gallery": [
    { "file": "1.webp", "alt": "Pantalla principal", "caption": "Vista general" }
  ],
  "featured": false
}
```

2. Crea `src/assets/proyectos/mi-proyecto/` y guarda `portada.webp` junto a las capturas numeradas (`1.webp`, `2.webp`...).
3. Ejecuta `npm run check` y `npm run build` para validar el esquema y generar la ruta estática.

Las imágenes se descubren automáticamente con `import.meta.glob`; no hace falta registrar rutas en código.
