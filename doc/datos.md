# Datos

Los textos y el contenido del sitio viven en `src/data/`. Son la única fuente de verdad: las páginas, el CV y el PDF se generan desde ahí.

## Archivos

| Archivo | Contenido |
|---|---|
| `profile.json` | Nombre, titular, biografía, enlaces, retrato y métricas del hero. |
| `skills.json` | Grupos de habilidades con sus tecnologías y nivel de experiencia. |
| `projects.json` | Proyectos, con portada, galería, retos, solución, impacto y enlaces externos. |
| `experience.json` | Trayectoria profesional, logros y stack. |
| `education.json` | Formación académica y estado. |
| `contact.json` | Texto de contacto, correo, asunto/cuerpo de Gmail y ruta del CV. |

## Validación

`src/lib/content.ts` define un esquema Zod por archivo y exporta los datos ya validados:

```ts
export const profile = profileSchema.parse(profileJson);
export const projects = z.array(projectSchema).min(1).parse(projectsJson);
```

Los tipos (`Profile`, `Project`, `Experience`, etc.) se derivan con `z.infer`. Si falta un campo obligatorio, un correo no es válido o una lista queda vacía, la build falla con el error de Zod. No hay tipos escritos a mano que puedan desincronizarse.

## Reglas de edición

- Los `id` son slugs en minúsculas y sin acentos (`adn-te-cuida`, `cobroya`). El `id` de un proyecto determina su carpeta de imágenes y su ruta `/proyectos/<id>/`.
- `featured: true` incluye el elemento en la home y en el CV.
- En proyectos, `cover` y `gallery[].file` guardan solo el nombre del archivo; la ruta se resuelve desde `src/assets/proyectos/<id>/`.
- `cover: null` indica que el proyecto no tiene imágenes y se muestra un marcador.
- `links` es opcional: una lista de `{ label, href }` para enlazar el sitio, la demo o el repositorio. Los enlaces se abren en una pestaña nueva.
- No se guardan rutas absolutas ni URLs de imágenes en los JSON.
- `contact.cvUrl` es relativa a la raíz del sitio (`cv/cristian-encarnacion-cv.pdf`); la página la resuelve con `withBase`.

## Añadir un proyecto

1. Añade el objeto a `projects.json` con un `id` nuevo.
2. Crea `src/assets/proyectos/<id>/` y coloca `portada.webp` y las capturas numeradas.
3. Referencia los nombres en `cover` y `gallery`.
4. Si tiene sitio, demo o repositorio, agrégalo en `links`.
5. Ejecuta `pnpm check` y `pnpm build` para validar y generar la ruta.

Las imágenes se detectan automáticamente con `import.meta.glob`; no hay que registrar rutas en el código.
