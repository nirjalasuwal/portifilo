import { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function RevealBlock({
  children,
  className = '',
  delayMs = 0,
}: RevealBlockProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
