import { site } from '../data/site';

interface LogoProps {
  light?: boolean;
  size?: 'nav' | 'footer';
  className?: string;
}

export function Logo({ size = 'nav', className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-sm ring-1 ring-white/20 transition-transform duration-300 ${
          size === 'footer' ? 'rounded-2xl px-4 py-2.5' : 'rounded-xl px-2.5 py-1'
        }`}
      >
        <img
          src="/images/raisha-logo.png"
          alt={`${site.name} logo`}
          className={`w-auto object-contain ${size === 'footer' ? 'h-16 sm:h-20' : 'h-10 sm:h-11'}`}
        />
      </span>
    </span>
  );
}
