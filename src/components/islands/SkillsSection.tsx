import { useMemo, useState } from 'react';
import type { SkillGroup } from '../../lib/schemas/portfolio';

interface SkillsSectionProps {
  groups: readonly SkillGroup[];
  featuredOnly?: boolean;
}

export default function SkillsSection({ groups, featuredOnly = false }: SkillsSectionProps) {
  const [showAll, setShowAll] = useState(!featuredOnly);

  const visible = useMemo(
    () => (showAll ? groups : groups.filter((group) => group.featured)),
    [groups, showAll],
  );

  const canExpand = featuredOnly && groups.length > visible.length;

  return (
    <section id="habilidades" className="section container">
      <div className="section__header" data-reveal>
        <div className="section__intro">
          <h2 className="section__title">
            {featuredOnly ? 'Habilidades principales' : 'Habilidades y stack técnico'}
          </h2>
          <p className="section__text">
            Tecnologías aplicadas en producción para construir productos rápidos, escalables
            y fáciles de mantener.
          </p>
        </div>

        {canExpand && (
          <button
            type="button"
            className="button button--outline"
            onClick={() => setShowAll(true)}
          >
            Ver todas las áreas ({groups.length})
          </button>
        )}
        {featuredOnly && showAll && (
          <button
            type="button"
            className="button button--outline"
            onClick={() => setShowAll(false)}
          >
            Mostrar solo principales
          </button>
        )}
      </div>

      <div className="skills-grid">
        {visible.map((group) => (
          <article key={group.id} className="skills-group hero-animate">
            <div className="skills-group__intro">
              <h3 className="skills-group__title">{group.category}</h3>
              <p className="skills-group__text">{group.description}</p>
            </div>

            <dl className="skills-group__list">
              {group.items.map((skill) => (
                <div key={skill.name} className="skills-item">
                  <div>
                    <dt className="skills-item__name">{skill.name}</dt>
                    <dd className="skills-item__focus">{skill.focus}</dd>
                  </div>
                  <dd className="skills-item__level mono">{skill.experience}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
