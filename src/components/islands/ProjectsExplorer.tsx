import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { Project } from '../../lib/content';
import type { ResponsiveImage } from '../../lib/images';

export interface ProjectCard extends Project {
  coverImage: ResponsiveImage | null;
}

export default function ProjectsExplorer({ projects }: { projects: ProjectCard[] }) {
  const [category, setCategory] = useState('Todos');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['Todos', ...new Set(projects.map((project) => project.category))],
    [projects],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();

    return projects.filter((project) => {
      if (category !== 'Todos' && project.category !== category) return false;
      if (!term) return true;

      return [
        project.title,
        project.category,
        project.clientOrContext,
        project.summary,
        project.stack?.join(' ') ?? '',
        project.year,
      ]
        .join(' ')
        .toLowerCase()
        .includes(term);
    });
  }, [projects, category, query]);

  const isDefaultView = category === 'Todos' && !query.trim();

  function clearFilters() {
    setCategory('Todos');
    setQuery('');
  }

  return (
    <section id="proyectos" className="section container">
      <div className="section__header">
        <div className="section__intro">
          <h1 className="page-title">Todos los proyectos</h1>
          <p className="section__text">
            Catálogo completo de proyectos web, aplicaciones móviles, software de escritorio
            y sistemas internos para clientes, sector público y proyectos propios.
          </p>
        </div>
      </div>

      <div className="projects-toolbar">
        <div className="projects-filters" role="tablist" aria-label="Filtrar proyectos por categoría">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              className="projects-filter"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="search-field">
          <Search size={16} aria-hidden="true" className="search-field__icon" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar proyecto o tecnología..."
            aria-label="Buscar proyectos"
            className="search-field__input"
          />
          {query && (
            <button
              type="button"
              className="search-field__clear"
              onClick={() => setQuery('')}
              aria-label="Limpiar búsqueda"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No se encontraron proyectos que coincidan con tu búsqueda.</p>
          <button type="button" className="button button--outline" onClick={clearFilters}>
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="projects-grid projects-grid--explorer">
          {filtered.map((project, index) => {
            const wide = isDefaultView && index === 0;
            return (
              <article
                key={project.id}
                className={`project-card${wide ? ' project-card--wide' : ''}`}
              >
                <a
                  className="project-card__link"
                  href={`${import.meta.env.BASE_URL}proyectos/${project.id}/`}
                  aria-label={`Ver detalles de ${project.title}`}
                >
                  <div className="project-card__media">
                    {project.coverImage ? (
                      <img
                        src={project.coverImage.src}
                        srcSet={project.coverImage.srcSet}
                        sizes={wide ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
                        width={project.coverImage.width}
                        height={project.coverImage.height}
                        alt={project.coverAlt}
                        className="project-card__image"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="project-card__fallback"
                        role="img"
                        aria-label={project.coverAlt}
                      >
                        <span>Sin imágenes</span>
                      </div>
                    )}
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__meta mono">
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>
                    <h2 className="project-card__title">{project.title}</h2>
                    <p className="project-card__summary">{project.summary}</p>
                    <span className="project-card__cta">
                      Ver caso
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
