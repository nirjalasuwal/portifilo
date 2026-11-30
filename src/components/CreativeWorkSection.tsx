import { useMemo, useState } from 'react';
import { DesignCategory, portfolioData } from '../data/portfolio';
import { DesignLightbox } from './DesignLightbox';
import { RevealBlock } from './RevealBlock';

export function CreativeWorkSection() {
  const { creativeWork } = portfolioData;
  const [selectedCategory, setSelectedCategory] =
    useState<DesignCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const publishedItems = useMemo(
    () => creativeWork.items.filter((item) => item.published),
    [creativeWork.items]
  );

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return publishedItems;
    return publishedItems.filter((item) => item.category === selectedCategory);
  }, [publishedItems, selectedCategory]);

  return (
    <section
      id="creative-work"
      className="section-block creative-compact-section"
      aria-labelledby="creative-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <RevealBlock>
            <span className="eyebrow">{creativeWork.eyebrow}</span>
          </RevealBlock>

          <RevealBlock delayMs={70}>
            <h2 id="creative-heading" className="section-title-compact">
              {creativeWork.heading}
            </h2>
            <p className="section-lead">{creativeWork.intro}</p>
          </RevealBlock>
        </div>

        <RevealBlock delayMs={90}>
          <div
            className="gallery-filter-bar"
            role="tablist"
            aria-label="Filter creative work by category"
          >
            {creativeWork.categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        <div className="compact-gallery-strip">
          {filteredItems.map((item, idx) => {
            const hasImage = item.imageSrc.trim().length > 0;
            return (
              <button
                key={item.id}
                type="button"
                className={`compact-gallery-plate ${idx === 0 ? 'is-offset' : ''}`}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open preview for ${item.title} (${item.category})`}
                data-cursor-label="VIEW"
              >
                <div className="compact-plate-visual">
                  {hasImage ? (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="lazy"
                    />
                  ) : (
                    <div className="plate-specimen">
                      <div className="plate-specimen-top">
                        <span className="mono-label">{item.year}</span>
                        <span className="plate-expand-cue">Preview ↗</span>
                      </div>
                      <div className="plate-specimen-geometry" aria-hidden="true">
                        <span className="geo-crosshair" />
                      </div>
                      <div className="plate-specimen-bottom">
                        <span className="plate-placeholder-tag">
                          Design slot
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="plate-caption">
                  <span className="plate-category">{item.category}</span>
                  <span className="plate-title">{item.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <DesignLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
