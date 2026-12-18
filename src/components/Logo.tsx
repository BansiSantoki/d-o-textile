import { site } from '../data/site';

interface LogoProps {
  light?: boolean;
  size?: 'nav' | 'footer';
  className?: string;
}

export function Logo({ light = false, size = 'nav', className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src={light ? '/images/raisha-logo.png' : '/images/raisha-logo-dark.png'}
        alt={`${site.name} logo`}
        className={`w-auto object-contain transition-transform duration-300 ${
          size === 'footer' ? 'h-20 sm:h-24' : 'h-12 sm:h-14'
        }`}
      />
    </span>
  );
}
