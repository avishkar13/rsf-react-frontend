import React from 'react';
import { cn } from '../../lib/utils';
import type { LucideIcon } from 'lucide-react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: LucideIcon;
  variant?: 'light' | 'dark';
}

/**
 * Premium Claymorphism Input Field with Icon support and validation.
 */
export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ label, error, icon: Icon, variant = 'dark', className, ...props }, ref) => {
    const isDark = variant === 'dark';

    return (
      <div className="w-full space-y-2 group">
        <label className={cn(
          "text-[10px] font-black uppercase tracking-[0.2em] ml-4 transition-colors duration-300",
          isDark ? "text-zinc-500 group-focus-within:text-blue-400" : "text-zinc-400 group-focus-within:text-blue-600"
        )}>
          {label}
        </label>
        
        <div className="relative">
          {Icon && (
            <div className={cn(
              "absolute left-5 top-1/2 -translate-y-1/2 transition-colors duration-300",
              isDark ? "text-zinc-600 group-focus-within:text-blue-400" : "text-zinc-400 group-focus-within:text-blue-600"
            )}>
              <Icon size={18} />
            </div>
          )}
          
          <input
            ref={ref}
            className={cn(
              "w-full px-6 py-4 rounded-2xl outline-none transition-all duration-500",
              Icon ? "pl-14" : "pl-6",
              isDark 
                ? "clay-pressed-dark text-zinc-100 placeholder:text-zinc-700 focus:shadow-[inset_4px_4px_10px_#06080a,inset_-2px_-2px_8px_rgba(59,130,246,0.1),0_0_20px_rgba(59,130,246,0.15)] focus:border-blue-500/30 border border-transparent"
                : "clay-pressed text-zinc-900 placeholder:text-zinc-400 focus:shadow-[inset_4px_4px_10px_rgba(0,0,0,0.05),inset_-4px_-4px_10px_rgba(255,255,255,0.8),0_0_20px_rgba(59,130,246,0.1)] focus:border-blue-500/30 border border-transparent",
              error && "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]",
              className
            )}
            {...props}
          />
        </div>

        {error && (
          <p className="text-[10px] font-bold text-red-500/80 uppercase tracking-widest ml-4 mt-1">
            {error}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
