import type { ImageMetadata } from 'astro';
import logoImage from '../../assets/imagenes/logo.webp';
import type { Project } from '../schemas/portfolio';

export interface GalleryImageData {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

const projectModules = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/proyectos/*/*.{webp,png,jpg,jpeg,avif}',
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

export function getProjectGalleryImages(project: Project): GalleryImageData[] {
  const galleryFiles =
    project.gallery.length > 0
      ? project.gallery
      : project.cover
        ? [{ file: project.cover, alt: project.coverAlt, caption: '' }]
        : [];

  return galleryFiles.flatMap((item) => {
    const image = getProjectImage(project.id, item.file);
    if (!image) return [];
    return [
      {
        src: image.src,
        alt: item.alt,
        caption: item.caption,
        width: image.width,
        height: image.height,
      },
    ];
  });
}
