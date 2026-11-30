import { useEffect, useRef } from 'react';
import { DesignWorkItem } from '../data/portfolio';

interface DesignLightboxProps {
  items: DesignWorkItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function DesignLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: DesignLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const item = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.classList.add('nav-locked');
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('nav-locked');
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !item || activeIndex === null) return null;

  const hasImage = item.imageSrc.trim().length > 0;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-panel">
        <div className="lightbox-topbar">
          <span className="mono-label">
            {item.year} // {item.category}
          </span>
          <div className="lightbox-controls">
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={() =>
                onNavigate((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous design item"
            >
              ← Prev
            </button>
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              aria-label="Next design item"
            >
              Next →
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              className="lightbox-close-btn"
              onClick={onClose}
              aria-label="Close preview"
            >
              Close ×
            </button>
          </div>
        </div>

        <div className="lightbox-body">
          <div className="lightbox-media-frame">
            {hasImage ? (
              <img src={item.imageSrc} alt={item.imageAlt} />
            ) : (
              <div className="lightbox-specimen">
                <span className="specimen-reg specimen-tl">+</span>
                <span className="specimen-reg specimen-tr">+</span>
                <span className="specimen-reg specimen-bl">+</span>
                <span className="specimen-reg specimen-br">+</span>
                <p className="mono-label">EXHIBITION PLATE // AWAITING ARTWORK</p>
                <p className="lightbox-specimen-title">{item.title}</p>
                <p className="lightbox-specimen-note">
                  Add an image file path to <code>imageSrc</code> in{' '}
                  <code>src/data/portfolio.ts</code> to display your original{' '}
                  {item.category.toLowerCase()} here.
                </p>
              </div>
            )}
          </div>

          <aside className="lightbox-meta">
            <h3 id="lightbox-title" className="lightbox-title">
              {item.title}
            </h3>
            <p className="lightbox-context">{item.context}</p>

            {item.toolsUsed && item.toolsUsed.length > 0 && (
              <div className="lightbox-tools">
                <span className="mono-label">TOOLS</span>
                <ul>
                  {item.toolsUsed.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className="lightbox-counter mono-label">
              PLATE {String(activeIndex + 1).padStart(2, '0')} OF{' '}
              {String(items.length).padStart(2, '0')}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
