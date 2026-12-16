import type { CSSProperties } from 'react';

interface MarqueeBandProps {
  items: string[];
  variant?: 'default' | 'accent';
}

/**
 * SomTexFab-style infinite horizontal marquee strip with stroked separators.
 */
export function MarqueeBand({ items, variant = 'default' }: MarqueeBandProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`overflow-hidden border-y border-white/10 py-3.5 sm:py-4 ${
        variant === 'accent' ? 'bg-obsidian-sub' : 'bg-[#151515]'
      }`}
      style={{ '--stroke-bg': variant === 'accent' ? '#161616' : '#151515' } as CSSProperties}
      aria-hidden="true"
    >
      <div className="marq-track items-center">
        {repeated.map((label, i) => (
          <div key={`${label}-${i}`} className="flex shrink-0 items-center">
            <span
              className={`font-display whitespace-nowrap px-6 text-2xl uppercase tracking-wide sm:px-10 sm:text-4xl lg:text-5xl ${
                i % 2 === 1 ? 'text-stroke' : 'text-white'
              }`}
            >
              {label}
            </span>
            <span className="text-stroke-gold font-display text-3xl sm:text-5xl">*</span>
          </div>
        ))}
      </div>
    </div>
  );
}
