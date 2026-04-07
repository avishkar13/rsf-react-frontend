import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

/**
 * Main card container for products, categories, or featured items.
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverable = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'group relative overflow-hidden bg-zinc-900/40 border border-zinc-800/80 rounded-sm shadow-sm transition-all duration-500',
          hoverable && 'hover:bg-zinc-900 hover:border-zinc-700 hover:shadow-xl hover:-translate-y-1',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export const CardHeader = ({ children, className }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('p-6 pb-2', className)}>{children}</div>
);

export const CardContent = ({ children, className }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('p-6 pt-2', className)}>{children}</div>
);

export const CardFooter = ({ children, className }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('p-6 pt-0', className)}>{children}</div>
);
