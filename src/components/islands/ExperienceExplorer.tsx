import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Experience } from '../../lib/content';

export default function ExperienceExplorer({ items }: { items: Experience[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;

    return items.filter((item) =>
      [
        item.role,
        item.company,
        item.location,
        item.period,
        item.summary,
        item.achievements?.join(' ') ?? '',
        item.stack?.join(' ') ?? '',
      ]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [items, query]);

  return (
    <section id="experiencia" className="section container">
      <div className="section__header">
        <div className="section__intro">
          <h1 className="page-title">Experiencia profesional</h1>
          <p className="section__text">
            Trayectoria diseñando y desarrollando aplicaciones para el sector público y
            clientes privados, de punta a punta.
          </p>
        </div>

        <div className="search-field">
          <Search size={16} aria-hidden="true" className="search-field__icon" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar rol, empresa o tecnología..."
            aria-label="Buscar en experiencia profesional"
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
          <p>No se encontraron experiencias que coincidan con tu búsqueda.</p>
          <button type="button" className="button button--outline" onClick={() => setQuery('')}>
            Limpiar búsqueda
          </button>
        </div>
      ) : (
        <div className="experience-list">
          {filtered.map((item) => (
            <article key={item.id} className="experience-item">
              <div className="experience-item__aside">
                <p className="experience-item__period mono">{item.period}</p>
                <p className="experience-item__company">
                  {item.company} · {item.location}
                </p>
              </div>
              <div className="experience-item__body">
                <h2 className="experience-item__role">{item.role}</h2>
                <p className="experience-item__summary">{item.summary}</p>
                {item.achievements && item.achievements.length > 0 && (
                  <ul className="experience-item__achievements">
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                )}
                {item.stack && item.stack.length > 0 && (
                  <p className="experience-item__stack">{item.stack.join(' · ')}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
