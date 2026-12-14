import type { GalleryImageData } from '../../../lib/media/assets';

interface GalleryThumbnailsProps {
  images: readonly GalleryImageData[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function GalleryThumbnails({
  images,
  activeIndex,
  onSelect,
}: GalleryThumbnailsProps) {
  return (
    <div className="project-gallery__thumbs" role="list" aria-label="Galería de imágenes del proyecto">
      {images.map((image, thumbIndex) => (
        <button
          key={`${image.src}-${thumbIndex}`}
          type="button"
          role="listitem"
          className="project-gallery__thumb"
          aria-current={thumbIndex === activeIndex ? 'true' : undefined}
          aria-label={`Ver imagen ${thumbIndex + 1}: ${image.alt}`}
          onClick={() => onSelect(thumbIndex)}
        >
          <img
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
        </button>
      ))}
    </div>
  );
}
