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
            'bg-zinc-900 border-zinc-700 text-zinc-100 px-4 py-2.5 rounded-sm focus:outline-none focus:ring-1 focus:ring-zinc-500 focus:border-zinc-500 transition-all duration-300 placeholder:text-zinc-600',
            error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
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
