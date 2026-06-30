import React, { forwardRef } from 'react';
import { FaChevronDown } from 'react-icons/fa';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options?: SelectOption[];
  error?: string;
  helperText?: string;
  wrapperClassName?: string;
  leftIcon?: React.ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  label,
  options,
  error,
  helperText,
  children,
  className = '',
  wrapperClassName = '',
  disabled = false,
  id,
  leftIcon,
  ...props
}, ref) => {
  const selectId = id || `select-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`w-full ${wrapperClassName}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-bold text-secondary-500 mb-1.5 font-sans tracking-tight"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 text-secondary-400 pointer-events-none flex items-center justify-center">
            {leftIcon}
          </div>
        )}

        <select
          ref={ref}
          id={selectId}
          disabled={disabled}
          className={`
            w-full rounded-xl border py-2.5 text-sm font-sans text-secondary-800 bg-white appearance-none pr-10
            transition-all duration-200 outline-none
            disabled:bg-secondary-50 disabled:text-secondary-400 disabled:border-secondary-100 disabled:cursor-not-allowed
            ${leftIcon ? 'pl-10' : 'pl-3.5'}
            ${error 
              ? 'border-danger-300 focus:border-danger-500 focus:ring-4 focus:ring-danger-500/10' 
              : 'border-secondary-200 hover:border-secondary-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10'
            }
            ${className}
          `}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : (helperText ? `${selectId}-helper` : undefined)}
          {...props}
        >
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>

        <div className="absolute right-3.5 text-secondary-400 pointer-events-none flex items-center justify-center">
          <FaChevronDown className="h-4 w-4" />
        </div>
      </div>

      {error ? (
        <p id={`${selectId}-error`} className="mt-1.5 text-xs text-danger-600 font-medium">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${selectId}-helper`} className="mt-1.5 text-xs text-secondary-400">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

Select.displayName = 'Select';
