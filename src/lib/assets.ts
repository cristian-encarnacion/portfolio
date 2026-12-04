import type { ImageMetadata } from 'astro';

import logoImage from '../assets/imagenes/logo.webp';

const projectModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/proyectos/*/*.{webp,png,jpg,jpeg,avif}',
  { eager: true },
);

const projectAssets = new Map<string, Map<string, ImageMetadata>>();

for (const [path, module] of Object.entries(projectModules)) {
  const parts = path.split('/');
  const file = parts.pop();
  const projectId = parts.pop();

  if (!file || !projectId) continue;

  const files = projectAssets.get(projectId) ?? new Map<string, ImageMetadata>();
  files.set(file, module.default);
  projectAssets.set(projectId, files);
}

export const heroImage = logoImage;

export function getProjectImage(
  projectId: string,
  file: string | null,
): ImageMetadata | undefined {
  if (!file) return undefined;
  return projectAssets.get(projectId)?.get(file);
}
