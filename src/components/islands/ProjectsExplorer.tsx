import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ALL_CATEGORIES, filterProjects, getProjectCategories } from '../../lib/domain/search';
import type { ResponsiveImage } from '../../lib/media/images';
import type { Project } from '../../lib/schemas/portfolio';
import { withBase } from '../../lib/utils/url';
import SearchField from '../ui/SearchField';

export interface ProjectCard extends Project {
  coverImage: ResponsiveImage | null;
}

export default function ProjectsExplorer({ projects }: { projects: readonly ProjectCard[] }) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [query, setQuery] = useState('');

  const categories = useMemo(() => getProjectCategories(projects), [projects]);
  const filtered = useMemo(
    () => filterProjects(projects, category, query),
    [projects, category, query],
  );

  const isDefaultView = category === ALL_CATEGORIES && !query.trim();

  function clearFilters() {
    setCategory(ALL_CATEGORIES);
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

        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Buscar proyecto o tecnología..."
          ariaLabel="Buscar proyectos"
        />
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
                  href={withBase(`/proyectos/${project.id}/`)}
                  aria-label={`Ver detalles de ${project.title}`}
                >
                  <div
                    className="project-card__media"
                    style={{ viewTransitionName: `project-media-${project.id}` }}
                  >
                    {project.coverImage ? (
                      <img
                        src={project.coverImage.src}
                        srcSet={project.coverImage.srcSet}
                        sizes={
                          wide ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 768px) 50vw, 100vw'
                        }
                        width={project.coverImage.width}
                        height={project.coverImage.height}
                        alt={project.coverAlt}
                        className="project-card__image"
                        loading="lazy"
                        decoding="async"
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
                    <h2
                      className="project-card__title"
                      style={{ viewTransitionName: `project-title-${project.id}` }}
                    >
                      {project.title}
                    </h2>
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
