import { useMemo, useState } from 'react';
import { isCurrentPeriod } from '../../lib/domain/date-utils';
import { filterExperience } from '../../lib/domain/search';
import type { Experience } from '../../lib/schemas/portfolio';
import SearchField from '../ui/SearchField';

export default function ExperienceExplorer({ items }: { items: readonly Experience[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => filterExperience(items, query), [items, query]);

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

        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Buscar rol, empresa o tecnología..."
          ariaLabel="Buscar en experiencia profesional"
        />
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
          {filtered.map((item) => {
            const current = isCurrentPeriod(item.period);
            return (
              <article key={item.id} className="experience-item">
                <div className="experience-item__aside">
                  <p
                    className={`experience-item__period mono${current ? ' nido-status nido-status--ok' : ''}`}
                  >
                    {current ? `● ${item.period}` : item.period}
                  </p>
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
            );
          })}
        </div>
      )}
    </section>
  );
}
