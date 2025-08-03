import { useId } from 'preact/hooks';

import type { RadioProps } from './types';
import { cn } from '../../utils/classNames';

export function Radio({
  label,
  value,
  checked = false,
  disabled = false,
  error = false,
  name,
  required = false,
  size = 'medium',
  color = 'primary',
  className = '',
  onChange,
  onFocus,
  onBlur,
  ...rest
}: RadioProps) {
  const id = useId();

  const radioClasses = cn(
    'inline-flex items-center font-sans text-base leading-normal cursor-pointer',
    size === 'small' && 'text-sm',
    size === 'large' && 'text-lg',
    disabled && 'opacity-60 cursor-not-allowed',
    className,
  );

  const inputClasses = 'sr-only';

  const indicatorClasses = cn(
    'relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200',
    size === 'small' ? 'w-4 h-4' : size === 'large' ? 'w-6 h-6' : 'w-5 h-5',
    // Unchecked state
    !checked && [
      'border-md-outline bg-transparent',
      !disabled && 'hover:border-md-primary',
    ],
    // Checked state
    checked && [
      color === 'primary' && 'border-md-primary bg-transparent',
      color === 'secondary' && 'border-md-secondary bg-transparent',
      color === 'error' && 'border-md-error bg-transparent',
    ],
    // Error state
    error && !checked && 'border-md-error',
    // Disabled state
    disabled && [
      'border-md-outline-variant',
      checked && 'border-md-outline-variant',
    ],
  );

  const labelClasses = cn(
    'ml-sm text-md-on-surface cursor-pointer select-none',
    disabled && 'text-md-on-surface-variant cursor-not-allowed',
    error && 'text-md-error',
  );

  return (
    <div className={radioClasses}>
      <div className="flex items-center gap-sm">
        <input
          {...rest}
          id={id}
          type="radio"
          value={value}
          checked={checked}
          disabled={disabled}
          required={required}
          name={name}
          className={inputClasses}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          aria-invalid={error}
        />
        <div className={indicatorClasses}>
          <div className={cn(
            'rounded-full transition-all duration-200',
            size === 'small' ? 'w-1.5 h-1.5' : size === 'large' ? 'w-2.5 h-2.5' : 'w-2 h-2',
            checked && [
              color === 'primary' && 'bg-md-primary',
              color === 'secondary' && 'bg-md-secondary',
              color === 'error' && 'bg-md-error',
            ],
            disabled && checked && 'bg-md-outline-variant',
          )} />
        </div>
      </div>
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
          {required && (
            <span className="text-md-error ml-0.5" aria-label="required">
              *
            </span>
          )}
        </label>
      )}
    </div>
  );
}
