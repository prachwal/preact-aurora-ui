import { useId, useState } from 'preact/hooks';

import { cn } from '../../utils/classNames';
import type { SwitchProps } from './types';
import styles from './Switch.module.scss';

export function Switch({
  label,
  checked: controlledChecked,
  defaultChecked = false,
  disabled = false,
  error = false,
  helperText,
  name,
  value,
  required = false,
  size = 'medium',
  color = 'primary',
  className = '',
  onChange,
  onFocus,
  onBlur,
  ...rest
}: SwitchProps) {
  const id = useId();
  const helperId = useId();

  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  // Determine if component is controlled
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;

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

  const switchClasses = cn(
    'inline-flex items-start font-system text-base leading-normal cursor-pointer',
    disabled && 'cursor-not-allowed',
    // Size and color variants - zachowuję w SCSS (complex logic)
    styles[`switch--${size}`],
    styles[`switch--${color}`],
    error && styles['switch--error'],
    className
  );

  const inputClasses = cn(
    'absolute opacity-0 w-full h-full m-0 cursor-inherit z-[1]'
  );

  const trackClasses = cn(
    'relative inline-flex rounded-full transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]',
    'border-2 border-transparent',
    // Size variants
    {
      'w-8 h-4': size === 'small',    // 32px x 16px
      'w-10 h-5': size === 'medium',  // 40px x 20px  
      'w-12 h-6': size === 'large',   // 48px x 24px
    },
    // State variants - base unchecked state
    'bg-md-outline',
    // Checked state
    checked && 'bg-md-primary',
    // Disabled state
    disabled && 'bg-md-outline-variant cursor-not-allowed',
    // Error state - zachowuję w SCSS
    error && styles['track--error']
  );

  const thumbClasses = cn(
    'absolute rounded-full transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]',
    'top-1/2 transform -translate-y-1/2',
    // Size variants
    {
      'w-3 h-3': size === 'small',    // 12px
      'w-4 h-4': size === 'medium',   // 16px
      'w-5 h-5': size === 'large',    // 20px
    },
    // Position and color based on state
    {
      // Unchecked state
      'left-0.5 bg-md-outline': !checked,
      // Checked state - move to right, change color
      'left-4 bg-md-on-primary': checked && size === 'small',
      'left-5 bg-md-on-primary': checked && size === 'medium', 
      'left-6 bg-md-on-primary': checked && size === 'large',
    },
    // Disabled state
    disabled && 'bg-md-on-surface-variant',
    // Error state - zachowuję w SCSS 
    error && styles['thumb--error']
  );

  const labelClasses = cn(
    'text-md-on-surface cursor-pointer',
    disabled && 'text-md-on-surface-variant cursor-not-allowed',
    error && 'text-md-error'
  );

  const helperClasses = cn(
    'text-body-small mt-xs',
    'text-md-on-surface-variant',
    error && 'text-md-error'
  );

  const describedBy = helperText ? helperId : undefined;

  return (
    <div className={switchClasses}>
      <div className={cn(
        'relative inline-flex items-center mr-sm flex-shrink-0'
      )}>
        <input
          {...rest}
          id={id}
          type="checkbox"
          role="switch"
          checked={checked}
          disabled={disabled}
          required={required}
          name={name}
          value={value}
          className={inputClasses}
          onChange={handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
          aria-invalid={error}
          aria-describedby={describedBy}
        />
        <div className={trackClasses}>
          <div className={thumbClasses} />
        </div>
      </div>
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
          {required && (
            <span className={cn(
              'text-md-error ml-1'
            )} aria-label="required">
              *
            </span>
          )}
        </label>
      )}
      {helperText && (
        <div id={helperId} className={helperClasses}>
          {helperText}
        </div>
      )}
    </div>
  );
}
