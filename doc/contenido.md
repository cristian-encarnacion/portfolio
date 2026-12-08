# Contenido

Guía para actualizar el contenido sin tocar componentes.

## Dónde editar

Todo el contenido está en `src/data/`:

- **Perfil y hero:** `profile.json` (`headline`, `bio`, `metrics`, enlaces).
- **Habilidades:** `skills.json`; `featured` decide qué áreas aparecen en la home.
- **Proyectos:** `projects.json`; `featured` decide qué aparece en la home y en el CV.
- **Experiencia:** `experience.json`; `featured` decide qué se muestra en la home.
- **Formación:** `education.json`.
- **Contacto:** `contact.json` (`headline`, `description`, correo y textos de Gmail).

No edites el HTML generado ni `dist/`: se sobrescribe en cada build.

## Reglas de redacción

- Español neutro, frases cortas y voz activa.
- Sin superlativos vacíos ni lenguaje de marketing.
- Los logros de experiencia son resultados concretos, no listas de tareas.
- Los textos de proyecto explican contexto, reto, solución e impacto.

## Enlaces

- `profile.github` y `profile.linkedin` se usan en la cabecera, el pie y el CV.
- El botón de Gmail usa `contact.email`, `gmailSubject` y `gmailBody` mediante `src/lib/gmail.ts`.
- Cada proyecto puede declarar enlaces externos en `links` (`{ label, href }`), como su sitio, demo o repositorio.
- Los enlaces externos llevan `rel="noopener noreferrer"`.

## Imágenes

Ver `doc/assets.md`. Los nombres de archivo se referencian desde los JSON; la ruta se resuelve sola.

## CV

El CV se genera desde estos mismos JSON. Al cambiar experiencia, proyectos o habilidades, ejecuta `pnpm build && pnpm cv:pdf` para actualizar el PDF. Ver `doc/cv.md`.

## Verificación

Antes de publicar un cambio de contenido:

```bash
pnpm check
pnpm build
pnpm preview
```

Revisa la home, `/proyectos/`, una ficha de proyecto y `/cv/`.
