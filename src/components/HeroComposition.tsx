import { useEffect, useRef } from 'react';

export function HeroComposition() {
  const plateRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const plate = plateRef.current;
    if (!plate) return;

    const handleMove = (event: PointerEvent) => {
      const rect = plate.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      plate.style.setProperty('--mx', `${(x * 14).toFixed(2)}px`);
      plate.style.setProperty('--my', `${(y * 14).toFixed(2)}px`);
    };

    const handleLeave = () => {
      plate.style.setProperty('--mx', '0px');
      plate.style.setProperty('--my', '0px');
    };

    plate.addEventListener('pointermove', handleMove);
    plate.addEventListener('pointerleave', handleLeave);
    return () => {
      plate.removeEventListener('pointermove', handleMove);
      plate.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div className="hero-plate" ref={plateRef} aria-hidden="true">
      <span className="reg-mark reg-tl">+</span>
      <span className="reg-mark reg-tr">+</span>
      <span className="reg-mark reg-bl">+</span>
      <span className="reg-mark reg-br">+</span>

      <div className="hero-plate-header">
        <span className="mono-label">FIG. 00 // INTERSECTION</span>
        <span className="hero-plate-dot" />
      </div>

      <div className="hero-diagram-wrap">
        <svg
          className="hero-diagram"
          viewBox="0 0 360 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <path
              id="heroOrbitTextPath"
              d="M 180, 180 m -134, 0 a 134,134 0 1,1 268,0 a 134,134 0 1,1 -268,0"
            />
          </defs>

          <line
            x1="180"
            y1="14"
            x2="180"
            y2="346"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <line
            x1="14"
            y1="180"
            x2="346"
            y2="180"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <line
            x1="56"
            y1="304"
            x2="304"
            y2="56"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeDasharray="3 5"
          />
          <rect
            x="38"
            y="38"
            width="284"
            height="284"
            stroke="currentColor"
            strokeOpacity="0.16"
          />

          <g className="hero-orbit-ring">
            <text
              fill="var(--text-muted)"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="3.4"
            >
              <textPath href="#heroOrbitTextPath" startOffset="0%">
                ENGINEERING · EVENTS · HACKATHONS · CURIOSITY ·
              </textPath>
            </text>
          </g>

          <g className="hero-parallax-layer">
            <circle
              cx="180"
              cy="180"
              r="102"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <circle
              cx="180"
              cy="180"
              r="72"
              stroke="var(--accent)"
              strokeWidth="1.75"
              strokeDasharray="6 6"
            />
            <polygon
              points="180,108 242,216 118,216"
              stroke="currentColor"
              strokeOpacity="0.38"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="180" cy="180" r="6" fill="var(--accent)" />
            <circle cx="180" cy="108" r="3.5" fill="var(--text-primary)" />
            <circle cx="242" cy="216" r="3.5" fill="var(--text-primary)" />
            <circle cx="118" cy="216" r="3.5" fill="var(--text-primary)" />
          </g>
        </svg>
      </div>

      <div className="hero-plate-footer">
        <div className="hero-plate-coords">
          <span>01 / ENGINEERING</span>
          <span>02 / ORGANIZING</span>
          <span>03 / HACKATHONS</span>
        </div>
      </div>
    </div>
  );
}
