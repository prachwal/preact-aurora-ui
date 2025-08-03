import { forwardRef } from 'preact/compat';
import { useEffect, useRef, useState } from 'preact/hooks';

import type { CheckboxProps } from './types';
import { cn } from '../../utils/classNames';

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
  </svg>
);

const IndeterminateIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 13H5v-2h14v2z" />
  </svg>
);

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>((props, ref) => {
  const {
    label,
    checked,
    defaultChecked = false,
    disabled = false,
    indeterminate = false,
    error = false,
    helperText,
    name,
    value,
    required = false,
    size = 'medium',
    color = 'primary',
    className,
    onChange,
    onFocus,
    onBlur,
    ...otherProps
  } = props;

  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = checked !== undefined;

  // Sync internal state when controlled value changes
  useEffect(() => {
    if (isControlled && inputRef.current) {
      inputRef.current.checked = checked!;
    } else if (!isControlled && inputRef.current) {
      inputRef.current.checked = internalChecked;
    }
  }, [checked, internalChecked, isControlled]);

  // Forward ref
  useEffect(() => {
    if (ref && typeof ref === 'object' && inputRef.current) {
      ref.current = inputRef.current;
    } else if (typeof ref === 'function' && inputRef.current) {
      ref(inputRef.current);
    }
  }, [ref]);

  // Handle indeterminate state
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const handleChange = (event: Event & { currentTarget: HTMLInputElement }) => {
    if (disabled) return;

    if (isControlled) {
      // In controlled mode, prevent the default behavior and let the parent handle the state
      event.preventDefault();
      event.currentTarget.checked = checked!; // Reset to controlled value
    } else {
      // In uncontrolled mode, update internal state
      setInternalChecked(event.currentTarget.checked);
    }

    onChange?.(event);
  };

  const handleFocus = (event: FocusEvent & { currentTarget: HTMLInputElement }) => {
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent & { currentTarget: HTMLInputElement }) => {
    onBlur?.(event);
  };

  // CSS classes
  const checkboxClassName = cn(
    'inline-block font-sans text-base leading-normal',
    size === 'small' && 'text-sm',
    size === 'large' && 'text-lg', 
    disabled && 'opacity-60 cursor-not-allowed',
    className,
  );

  const labelClassName = cn(
    'text-md-on-surface cursor-pointer select-none',
    disabled && 'text-md-on-surface-variant cursor-not-allowed',
    error && 'text-md-error',
  );

  const checkboxId = name || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={checkboxClassName}>
      <div className="flex items-start gap-sm cursor-pointer">
        <input
          ref={inputRef}
          id={checkboxId}
          type="checkbox"
          className="sr-only"
          checked={isControlled ? checked : internalChecked}
          disabled={disabled}
          name={name}
          value={value}
          required={required}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          aria-invalid={error}
          aria-describedby={helperText ? `${checkboxId}-helper` : undefined}
          {...otherProps}
        />

        <div className="relative flex-shrink-0">
          <div className={cn(
            'flex items-center justify-center transition-all duration-200 rounded border-2',
            size === 'small' ? 'w-4 h-4' : size === 'large' ? 'w-6 h-6' : 'w-5 h-5',
            // Unchecked state
            !indeterminate && !(isControlled ? checked : internalChecked) && [
              'border-md-outline bg-transparent',
              !disabled && 'hover:border-md-primary',
            ],
            // Checked/indeterminate state  
            (indeterminate || (isControlled ? checked : internalChecked)) && [
              color === 'primary' && 'bg-md-primary border-md-primary text-md-on-primary',
              color === 'secondary' && 'bg-md-secondary border-md-secondary text-md-on-secondary', 
              color === 'error' && 'bg-md-error border-md-error text-md-on-error',
            ],
            // Error state
            error && !indeterminate && !(isControlled ? checked : internalChecked) && 'border-md-error',
            // Disabled state
            disabled && [
              'border-md-outline-variant',
              (indeterminate || (isControlled ? checked : internalChecked)) && 'bg-md-surface-variant text-md-on-surface-variant',
            ],
          )}>
            {indeterminate ? (
              <IndeterminateIcon />
            ) : (isControlled ? checked : internalChecked) ? (
              <CheckIcon />
            ) : null}
          </div>
        </div>

        {label && (
          <label htmlFor={checkboxId} className={labelClassName}>
            {label}
            {required && <span className="text-md-error ml-0.5">*</span>}
          </label>
        )}
      </div>

      {helperText && (
        <div
          id={`${checkboxId}-helper`}
          className={cn('text-sm mt-xs', error ? 'text-md-error' : 'text-md-on-surface-variant')}
          role={error ? 'alert' : undefined}
        >
          {helperText}
        </div>
      )}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';
