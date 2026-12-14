import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export async function responsiveImage(
  image: ImageMetadata,
  widths: readonly number[],
): Promise<ResponsiveImage> {
  const variants = await Promise.all(
    widths.map(async (width) => {
      const optimized = await getImage({ src: image, width, format: 'webp' });
      return `${optimized.src} ${width}w`;
    }),
  );

  return {
    src: image.src,
    srcSet: variants.join(', '),
    width: image.width,
    height: image.height,
  };
}
