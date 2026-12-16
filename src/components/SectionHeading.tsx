import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal y={12} duration={0.5}>
          <span className="dot-titl">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal y={22} delay={0.06}>
        <h2
          className={`font-display mt-5 text-[2rem] leading-[1.12] text-white sm:text-[2.75rem] lg:text-[3.15rem] ${
            align === 'center' ? 'max-w-3xl' : 'max-w-2xl'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal y={18} delay={0.14}>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-[#bbbbbb]">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
