import { cloneElement, isValidElement, toChildArray } from 'preact';

import type { RadioGroupProps, RadioProps } from './types';
import { useRadioGroup } from './useRadioGroup';
import { Radio } from './Radio';
import { cn } from '../../utils/classNames';

export function RadioGroup({
  value,
  defaultValue,
  name,
  disabled = false,
  error = false,
  helperText,
  label,
  required = false,
  orientation = 'vertical',
  size = 'medium',
  color = 'primary',
  className = '',
  children,
  onChange,
}: RadioGroupProps) {
  const { getRadioProps } = useRadioGroup({
    value,
    defaultValue,
    name,
    onChange,
  });

  const groupClasses = cn(
    'flex flex-col gap-sm',
    orientation === 'horizontal' && 'flex-row gap-md',
    disabled && 'opacity-60',
    className,
  );

  const labelClasses = cn(
    'text-sm font-medium text-md-on-surface-variant',
    disabled && 'text-md-on-surface-variant',
    error && 'text-md-error',
  );

  const helperClasses = cn(
    'text-sm mt-xs',
    error ? 'text-md-error' : 'text-md-on-surface-variant',
  );

  // Clone children and inject radio group props
  const radioChildren = toChildArray(children).map((child) => {
    if (isValidElement(child) && child.type === Radio) {
      const childProps = child.props as unknown as RadioProps;
      const radioValue = childProps.value;
      const radioProps = getRadioProps(radioValue);

      return cloneElement(child, {
        ...radioProps,
        disabled: disabled || childProps.disabled,
        error: error || childProps.error,
        size: childProps.size || size,
        color: childProps.color || color,
        required: required || childProps.required,
      });
    }
    return child;
  });

  return (
    <div className={groupClasses} role="radiogroup" aria-required={required}>
      {label && (
        <div className={labelClasses}>
          {label}
          {required && (
            <span className="text-md-error ml-0.5" aria-label="required">
              *
            </span>
          )}
        </div>
      )}
      <div className={cn('flex', orientation === 'horizontal' ? 'flex-row gap-md' : 'flex-col gap-sm')}>
        {radioChildren}
      </div>
      {helperText && <div className={helperClasses}>{helperText}</div>}
    </div>
  );
}
