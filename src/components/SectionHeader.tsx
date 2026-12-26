import React from 'react';
import { cn } from '../utils/format';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = 'dark',
  align = 'left',
  action,
  className,
}: SectionHeaderProps) {
  const isLight = tone === 'light';

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <p
            className={cn(
              'text-xs font-medium tracking-[0.18em] uppercase mb-3',
              isLight ? 'text-[#A65F36]' : 'text-[#C98055]'
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            'font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.015em]',
            isLight ? 'text-[#191715]' : 'text-[#F5EFE5]'
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-4 text-[15px] sm:text-base leading-relaxed max-w-xl',
              align === 'center' && 'mx-auto',
              isLight ? 'text-[#554B41]' : 'text-[#D7C6AE]'
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
