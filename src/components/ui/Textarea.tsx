import React, { forwardRef } from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  wrapperClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  helperText,
  className = '',
  wrapperClassName = '',
  disabled = false,
  id,
  rows = 3,
  ...props
}, ref) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`w-full ${wrapperClassName}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-xs font-bold text-secondary-500 mb-1.5 font-sans tracking-tight"
        >
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        id={textareaId}
        disabled={disabled}
        rows={rows}
        className={`
          w-full rounded-xl border px-3.5 py-2.5 text-sm font-sans text-secondary-800 bg-white placeholder-secondary-400
          transition-all duration-200 outline-none resize-y min-h-20
          disabled:bg-secondary-50 disabled:text-secondary-400 disabled:border-secondary-100 disabled:cursor-not-allowed
          ${error 
            ? 'border-danger-300 focus:border-danger-500 focus:ring-4 focus:ring-danger-500/10' 
            : 'border-secondary-200 hover:border-secondary-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10'
          }
          ${className}
        `}
        aria-invalid={!!error}
        aria-describedby={error ? `${textareaId}-error` : (helperText ? `${textareaId}-helper` : undefined)}
        {...props}
      />

      {error ? (
        <p id={`${textareaId}-error`} className="mt-1.5 text-xs text-danger-600 font-medium">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${textareaId}-helper`} className="mt-1.5 text-xs text-secondary-400">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

Textarea.displayName = 'Textarea';
