import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from 'lucide-react';

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface ProjectGalleryProps {
  images: GalleryImage[];
  title: string;
}

export default function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = images.length;
  const hasImages = total > 0;
  const multiple = total > 1;
  const current = images[index];

  useEffect(() => {
    setIndex(0);
    setLightboxOpen(false);
  }, [title]);

  useEffect(() => {
    if (!lightboxOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight' && multiple) {
        setIndex((value) => (value + 1) % total);
      } else if (event.key === 'ArrowLeft' && multiple) {
        setIndex((value) => (value - 1 + total) % total);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, multiple, total]);

  if (!hasImages || !current) {
    return (
      <div className="project-gallery__fallback" role="img" aria-label="Sin imágenes disponibles">
        <ImageOff size={28} strokeWidth={1.5} aria-hidden="true" />
        <span>Sin imágenes por ahora</span>
      </div>
    );
  }

  function goPrev() {
    setIndex((value) => (value - 1 + total) % total);
  }

  function goNext() {
    setIndex((value) => (value + 1) % total);
  }

  return (
    <div className="project-gallery">
      <div className="project-gallery__stage">
        <img
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          className="project-gallery__image"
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
        <div className="project-gallery__thumbs" role="list" aria-label="Galería de imágenes del proyecto">
          {images.map((image, thumbIndex) => (
            <button
              key={`${image.src}-${thumbIndex}`}
              type="button"
              role="listitem"
              className="project-gallery__thumb"
              aria-current={thumbIndex === index ? 'true' : undefined}
              aria-label={`Ver imagen ${thumbIndex + 1}: ${image.alt}`}
              onClick={() => setIndex(thumbIndex)}
            >
              <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${title}`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar galería"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox__stage">
              <img src={current.src} alt={current.alt} width={current.width} height={current.height} />

              {multiple && (
                <>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--prev"
                    onClick={goPrev}
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--next"
                    onClick={goNext}
                    aria-label="Siguiente imagen"
                  >
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox__caption">
              <span>{current.caption || current.alt}</span>
              {multiple && (
                <span className="mono">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
