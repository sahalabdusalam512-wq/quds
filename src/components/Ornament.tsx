import React from 'react';

interface EmblemProps {
  className?: string;
}

/**
 * Minimal eight-pointed classical geometric star (rub el hizb motif)
 * evoking a traditional scholarly manuscript colophon / "jewel" (jawharah).
 */
export const JewelEmblem: React.FC<EmblemProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="7"
      y="7"
      width="22"
      height="22"
      rx="1.5"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <rect
      x="7"
      y="7"
      width="22"
      height="22"
      rx="1.5"
      transform="rotate(45 18 18)"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <circle cx="18" cy="18" r="2.6" fill="currentColor" />
  </svg>
);

export const HairlineDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-[var(--border-subtle)]" />
    <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-gold)] opacity-80" />
    <span className="h-px flex-1 bg-[var(--border-subtle)]" />
  </div>
);
