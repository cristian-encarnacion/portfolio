import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Maximize2 } from 'lucide-react';
import type { GalleryImageData } from '../../lib/media/assets';
import GalleryLightbox from './gallery/GalleryLightbox';
import GalleryThumbnails from './gallery/GalleryThumbnails';

export type GalleryImage = GalleryImageData;

interface ProjectGalleryProps {
  images: GalleryImageData[];
  title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = images.length;
  const multiple = total > 1;
  const current = images[index];

  useEffect(() => {
    setIndex(0);
    setLightboxOpen(false);
  }, [title]);

  const goPrev = useCallback(() => {
    setIndex((value) => (value - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIndex((value) => (value + 1) % total);
  }, [total]);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  if (total === 0 || !current) {
    return (
      <div className="project-gallery__fallback" role="img" aria-label="Sin imágenes disponibles">
        <ImageOff size={28} strokeWidth={1.5} aria-hidden="true" />
        <span>Sin imágenes por ahora</span>
      </div>
    );
  }

  return (
    <div className="project-gallery">
      <div className="project-gallery__stage">
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          decoding="async"
          className={`project-gallery__image${current.height > current.width ? ' project-gallery__image--portrait' : ''}`}
        />

        <button
          type="button"
          className="project-gallery__zoom"
          onClick={() => setLightboxOpen(true)}
          aria-label="Ampliar imagen en pantalla completa"
        >
          <Maximize2 size={16} aria-hidden="true" />
        </button>

        {multiple && (
          <>
            <button
              type="button"
              className="project-gallery__nav project-gallery__nav--prev"
              onClick={goPrev}
              aria-label="Imagen anterior"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="project-gallery__nav project-gallery__nav--next"
              onClick={goNext}
              aria-label="Siguiente imagen"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="project-gallery__caption">
        <span>{current.caption || current.alt}</span>
        {multiple && (
          <span className="mono">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        )}
      </div>

      {multiple && (
        <GalleryThumbnails images={images} activeIndex={index} onSelect={setIndex} />
      )}

      {lightboxOpen && (
        <GalleryLightbox
          title={title}
          image={current}
          index={index}
          total={total}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </div>
  );
}
