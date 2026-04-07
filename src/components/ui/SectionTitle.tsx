import React from 'react';
import { cn } from '../../lib/utils';

interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  highlight?: string;
}

/**
 * Modern industrial-styled section header.
 */
export const SectionTitle = ({
  title,
  subtitle,
  highlight,
  align = 'center',
  className,
  ...props
}: SectionTitleProps) => {
  const alignments = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end',
  };

  return (
    <div
      className={cn('flex flex-col gap-3 py-6 mb-12 max-w-2xl', alignments[align], className)}
      {...props}
    >
      <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-zinc-100">
        {title} {highlight && <span className="text-zinc-600">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-zinc-500 font-medium max-w-lg leading-relaxed">{subtitle}</p>
      )}
      <div className="h-1.5 w-24 bg-zinc-600 mt-2 rounded-full" />
    </div>
  );
};
