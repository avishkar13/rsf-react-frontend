import React from 'react';
import { cn } from '../../lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

/**
 * Reusable layout wrapper with consistent max-width and internal padding.
 */
export const Container = ({
  size = 'xl',
  className,
  children,
  ...props
}: ContainerProps) => {
  const sizes = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-none',
  };

  return (
    <div
      className={cn(
        'w-full mx-auto px-6 md:px-10 lg:px-12',
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
