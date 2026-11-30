import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'button' | 'nav' | 'labeled' | 'text';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState('');

  const starCoreRef = useRef<HTMLDivElement | null>(null);
  const starTrailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapabilities = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle(
        'has-custom-cursor',
        shouldEnable
      );
    };

    syncCapabilities();
    finePointer.addEventListener('change', syncCapabilities);
    reducedMotion.addEventListener('change', syncCapabilities);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      finePointer.removeEventListener('change', syncCapabilities);
      reducedMotion.removeEventListener('change', syncCapabilities);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let trailX = -100;
    let trailY = -100;
    let angle = 0;
    let rafId = 0;

    const updateCursorTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setVariant('default');
        setLabel('');
        return;
      }

      if (target.closest('input, textarea, [contenteditable="true"]')) {
        setVariant('text');
        setLabel('');
        return;
      }

      const customLabelEl = target.closest('[data-cursor-label]');
      if (customLabelEl) {
        const text = customLabelEl.getAttribute('data-cursor-label') ?? '';
        setVariant(text ? 'labeled' : 'button');
        setLabel(text);
        return;
      }

      const navEl = target.closest(
        '.nav-link, .hero-index-link, .brand-lockup, .mobile-nav-link'
      );
      if (navEl) {
        setVariant('nav');
        setLabel('');
        return;
      }

      const interactiveEl = target.closest('button, a, [role="tab"]');
      if (interactiveEl) {
        const isExternal =
          interactiveEl.tagName === 'A' &&
          interactiveEl.getAttribute('target') === '_blank';
        if (isExternal) {
          setVariant('labeled');
          setLabel('OPEN');
        } else {
          setVariant('button');
          setLabel('');
        }
        return;
      }

      setVariant('default');
      setLabel('');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (starCoreRef.current) {
        starCoreRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      updateCursorTarget(e.target);
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onPointerLeave = () => setVisible(false);

    const tick = () => {
      const dx = mouseX - trailX;
      const dy = mouseY - trailY;
      trailX += dx * 0.16;
      trailY += dy * 0.16;
      angle = (angle + 0.35 + Math.min(Math.hypot(dx, dy) * 0.04, 2.5)) % 360;

      if (starTrailRef.current) {
        starTrailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
        starTrailRef.current.style.setProperty('--star-angle', `${angle.toFixed(1)}deg`);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className={`custom-cursor-layer ${visible ? 'is-visible' : ''} variant-${variant} ${pressed ? 'is-pressed' : ''}`}
      aria-hidden="true"
    >
      {/* Trailing interactive star aura / labeled pill */}
      <div ref={starTrailRef} className="cursor-trail-shell">
        {variant === 'labeled' && label ? (
          <div className="cursor-pill">
            <span className="cursor-pill-star">✦</span>
            <span className="cursor-label">{label}</span>
          </div>
        ) : (
          <svg
            className="cursor-trail-star"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Crisp central ✦ core star */}
      <div ref={starCoreRef} className="cursor-star-core">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1.5L14.35 9.65L22.5 12L14.35 14.35L12 22.5L9.65 14.35L1.5 12L9.65 9.65L12 1.5Z" />
        </svg>
      </div>
    </div>
  );
}
