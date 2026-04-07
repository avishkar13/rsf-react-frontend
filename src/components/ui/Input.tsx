import React from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

/**
 * Modern industrial-styled input component.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, name, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={id || name}
            className="text-xs font-semibold uppercase tracking-widest text-zinc-400"
          >
            {label}
          </label>
        )}
          <input
            ref={ref}
            id={id || name}
            name={name}
            className={cn(
              'clay-pressed text-zinc-100 px-6 py-3.5 rounded-full focus:outline-none focus:ring-1 focus:ring-[#3a4a5a] transition-all duration-300 placeholder:text-zinc-600',
              error && 'ring-1 ring-red-500/50 focus:ring-red-500',
              className
            )}
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
