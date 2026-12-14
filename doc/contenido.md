# Contenido

Guía práctica para actualizar textos, proyectos, experiencia y enlaces sin tocar componentes.

## Dónde editar

Todo el contenido reside en `src/data/`:

- **Perfil y hero:** `profile.json` (`headline`, `bio`, `kicker`, `availabilityBadge`, enlaces y retrato).
- **Habilidades:** `skills.json`; `featured: true` decide qué áreas aparecen por defecto en la home.
- **Proyectos:** `src/data/projects/*.json`; `featured: true` decide qué proyectos aparecen en la home.
- **Experiencia:** `experience.json`; `featured: true` decide qué entradas se muestran en la home.
- **Formación:** `education.json`.
- **Contacto:** `contact.json` (`headline`, `description`, correo, asunto/cuerpo de Gmail y `cvUrl`).

No edites `dist/` ni el HTML generado: se sobrescriben en cada compilación.

## Reglas editoriales

- Español neutro, frases directas y voz activa.
- Evita superlativos vacíos o lenguaje publicitario genérico.
- En experiencia, prioriza resultados concretos sobre listas de tareas.
- En proyectos, diferencia claramente **contexto**, **reto**, **solución** e **impacto**.
- Mantén el repositorio apto para público: no incluyas credenciales, tokens ni datos sensibles privados en los JSON.

## Enlaces

- `profile.github` y `profile.linkedin` alimentan el hero, el pie de página y el CV.
- Los botones de Gmail usan `contact.email`, `gmailSubject` y `gmailBody` mediante `src/lib/utils/gmail.ts`.
- Cada proyecto puede declarar enlaces externos en `links` (`{ label, href }`). Todos llevan `rel="noopener noreferrer"`.

## Imágenes

Ver [Assets](./assets.md). Los nombres de archivo se referencian desde los JSON y se resuelven automáticamente por slug.

## CV

La página `/cv/` se renderiza desde estos mismos JSON. Tras actualizar experiencia, proyectos o habilidades, regenera el PDF con:

```bash
npm run build
npm run cv:pdf
```

Ver [CV](./cv.md).

## Verificación antes de publicar

```bash
npm run check
npm run build
npm run preview
```

Abre `http://localhost:3000/` y comprueba la home, `/proyectos/`, una ficha `/proyectos/<id>/`, `/experiencia/` y `/cv/` en tema claro y oscuro.
