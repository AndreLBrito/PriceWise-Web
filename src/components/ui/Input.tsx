import { forwardRef, type InputHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  label: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, id, label, ...props }, ref) => {
    const inputId = id ?? props.name;
    const errorId = error && inputId ? `${inputId}-error` : undefined;

    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700" htmlFor={inputId}>
          {label}
        </label>
        <input
          className={cn(
            'block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-100',
            className,
          )}
          aria-describedby={errorId}
          aria-invalid={Boolean(error)}
          id={inputId}
          ref={ref}
          {...props}
        />
        {error ? (
          <p className="text-sm text-red-600" id={errorId}>
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = 'Input';
