import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * Accessible modal image viewer supporting keyboard navigation (Escape, ArrowLeft, ArrowRight).
 */
export const ImageLightbox = ({ photos, selectedIndex, onSelectIndex, onClose }) => {
  const { t } = useTranslation();
  const titleId = useId();
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isOpen = selectedIndex !== null && selectedIndex >= 0 && selectedIndex < photos.length;
  const currentPhoto = isOpen ? photos[selectedIndex] : null;
  const hasMultiple = photos.length > 1;

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        onSelectIndex((selectedIndex - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        onSelectIndex((selectedIndex + 1) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, selectedIndex, photos.length, hasMultiple, onClose, onSelectIndex]);

  if (!isOpen || !currentPhoto) {
    return null;
  }

  const handlePrev = () => {
    onSelectIndex((selectedIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    onSelectIndex((selectedIndex + 1) % photos.length);
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-gruvbox-card p-4 sm:p-6 rounded-xl border border-gruvbox-border shadow-2xl overflow-hidden flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between mb-3">
          <span className="text-xs font-mono text-gruvbox-muted">
            {selectedIndex + 1} / {photos.length}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-gruvbox-fg hover:text-gruvbox-orange hover:bg-gruvbox-nav/70 cursor-pointer transition-colors"
            aria-label={t('lightboxClose')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative w-full flex items-center justify-center max-h-[72vh] overflow-hidden rounded-lg bg-gruvbox-nav/60 mb-3">
          {hasMultiple && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t('lightboxPrev')}
              className="absolute left-2 sm:left-3 z-10 p-2 rounded-full bg-gruvbox-nav/80 border border-gruvbox-border text-gruvbox-fg hover:text-gruvbox-hover hover:border-gruvbox-yellow/60 cursor-pointer transition"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
          )}

          <img
            src={currentPhoto.src}
            alt={t(currentPhoto.altKey)}
            className="max-w-full max-h-[72vh] w-auto h-auto object-contain rounded"
          />

          {hasMultiple && (
            <button
              type="button"
              onClick={handleNext}
              aria-label={t('lightboxNext')}
              className="absolute right-2 sm:right-3 z-10 p-2 rounded-full bg-gruvbox-nav/80 border border-gruvbox-border text-gruvbox-fg hover:text-gruvbox-hover hover:border-gruvbox-yellow/60 cursor-pointer transition"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <p id={titleId} className="text-center font-mono text-sm text-gruvbox-fg">
          {t(currentPhoto.captionKey)}
        </p>
      </div>
    </div>,
    document.body,
  );
};
