import type { Experience, Project } from '../schemas/portfolio';

export const ALL_CATEGORIES = 'Todos';

export function getProjectCategories(projects: readonly Project[]): string[] {
  return [ALL_CATEGORIES, ...new Set(projects.map((project) => project.category))];
}

export function filterProjects<T extends Project>(
  projects: readonly T[],
  category: string,
  query: string,
): T[] {
  const term = query.trim().toLowerCase();

  return projects.filter((project) => {
    if (category !== ALL_CATEGORIES && project.category !== category) return false;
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
}

export function filterExperience<T extends Experience>(items: readonly T[], query: string): T[] {
  const term = query.trim().toLowerCase();
  if (!term) return items.slice();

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
}
