import React from 'react';

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  description?: string;
  error?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ id, label, description, error, startIcon, endIcon, className, ...rest }, ref) => {
    const inputId = id || React.useId();
    const descriptionId = description ? `${inputId}-description` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const ariaDescribedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className={["inline-flex", "flex-col", "gap-1", className].filter(Boolean).join(' ')}>
        <label htmlFor={inputId} className="text-sm font-medium text-gray-800">
          {label}
        </label>
        <div className="relative">
          {startIcon ? (
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400" aria-hidden>
              {startIcon}
            </span>
          ) : null}
          <input
            id={inputId}
            ref={ref}
            className={[
              'block w-full rounded-md border border-gray-300 bg-white text-gray-900 placeholder-gray-400',
              'focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1',
              startIcon ? 'pl-10' : 'pl-3',
              endIcon ? 'pr-10' : 'pr-3',
              error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''
            ].join(' ')}
            aria-invalid={!!error || undefined}
            aria-describedby={ariaDescribedBy}
            {...rest}
          />
          {endIcon ? (
            <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400" aria-hidden>
              {endIcon}
            </span>
          ) : null}
        </div>
        {description ? (
          <p id={descriptionId} className="text-xs text-gray-600">
            {description}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} role="alert" className="text-xs text-red-600">
            {error}
          </p>
        ) : null}
      </div>
    );
  }
);

TextField.displayName = 'TextField';

