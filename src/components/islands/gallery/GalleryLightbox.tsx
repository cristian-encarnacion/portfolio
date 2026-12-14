import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImageData } from '../../../lib/media/assets';

interface GalleryLightboxProps {
  title: string;
  image: GalleryImageData;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function GalleryLightbox({
  title,
  image,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const multiple = total > 1;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && multiple) {
        onNext();
      } else if (event.key === 'ArrowLeft' && multiple) {
        onPrev();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [multiple, onClose, onNext, onPrev]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de ${title}`}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox__close"
        onClick={onClose}
        aria-label="Cerrar galería"
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div className="lightbox__content" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox__stage">
          <img src={image.src} alt={image.alt} width={image.width} height={image.height} />

          {multiple && (
            <>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={onPrev}
                aria-label="Imagen anterior"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={onNext}
                aria-label="Siguiente imagen"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="lightbox__caption">
          <span>{image.caption || image.alt}</span>
          {multiple && (
            <span className="mono">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
