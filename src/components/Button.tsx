import React from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'dark' | 'outline' | 'outlineLight' | 'ghost' | 'whatsapp';
type Size = 'sm' | 'md' | 'lg';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'bg-gold text-[#111111] hover:bg-gold-light shadow-card hover:shadow-gold',
  dark: 'bg-white text-[#111111] hover:bg-gold hover:text-[#111111] shadow-card',
  outline: 'border border-white/25 text-white hover:border-gold hover:bg-white/5',
  outlineLight: 'border border-white/30 text-white hover:border-gold hover:bg-white/10',
  ghost: 'text-white/85 hover:text-gold-light',
  whatsapp: 'bg-[#1FA855] text-white hover:bg-[#188a45] shadow-card hover:shadow-lift',
};

const sizes: Record<Size, string> = {
  sm: 'text-xs px-4 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-sm px-7 py-3.5',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

interface ButtonLinkProps extends CommonProps {
  to: string;
  ariaLabel?: string;
}

export function ButtonLink({ to, variant = 'primary', size = 'md', className = '', children, ariaLabel }: ButtonLinkProps) {
  return (
    <Link to={to} aria-label={ariaLabel} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </Link>
  );
}

interface ExternalButtonProps extends CommonProps {
  href: string;
  ariaLabel?: string;
}

export function ButtonAnchor({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ariaLabel,
}: ExternalButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}
