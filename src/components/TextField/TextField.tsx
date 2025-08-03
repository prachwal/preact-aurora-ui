import { forwardRef } from 'preact/compat';
import { useState, useEffect, useCallback, useId } from 'preact/hooks';

import type { TextFieldProps } from './types';
import { cn } from '../../utils/classNames';
import styles from './TextField.module.scss';

const ClearIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

export const TextField = forwardRef<HTMLInputElement | HTMLTextAreaElement, TextFieldProps>(
  (props, ref) => {
    const {
      // Content
      label,
      helperText,
      placeholder,
      value,
      defaultValue,

      // Variants and appearance
      variant = 'outlined',
      size = 'medium',
      fullWidth = false,
      multiline = false,
      rows,
      minRows,
      maxRows,

      // States
      disabled = false,
      error = false,
      required = false,
      readOnly = false,

      // Icons and actions
      startIcon,
      endIcon,
      clearable = false,

      // Character count and validation
      maxLength,
      showCharacterCount = false,

      // Input types
      type = 'text',

      // Events
      onClear,
      onFocus,
      onBlur,
      onChange,
      onInput,

      // Accessibility
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
      'aria-labelledby': ariaLabelledBy,

      // Other props
      className,
      id: providedId,
      ...otherProps
    } = props;

    // State management
    const [focused, setFocused] = useState(false);
    const [internalValue, setInternalValue] = useState(defaultValue || '');

    // Use controlled or uncontrolled value
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;
    const hasValue = Boolean(currentValue && currentValue.toString().length > 0);

    // Character count
    const characterCount = currentValue ? currentValue.toString().length : 0;
    const isOverLimit = maxLength ? characterCount > maxLength : false;

    // Generate unique IDs
    const id = useId();
    const inputId = providedId || `textfield-${id}`;
    const helperTextId = helperText ? `${inputId}-helper` : undefined;
    const characterCountId = showCharacterCount ? `${inputId}-count` : undefined;

    // Compute aria-describedby
    const describedByIds =
      [ariaDescribedBy, helperTextId, characterCountId].filter(Boolean).join(' ') || undefined;

    // Event handlers
    const handleFocus = (event: any) => {
      setFocused(true);
      if (onFocus) {
        onFocus(event);
      }
    };

    const handleBlur = (event: any) => {
      setFocused(false);
      if (onBlur) {
        onBlur(event);
      }
    };

    const handleChange = useCallback(
      (event: any) => {
        if (!isControlled) {
          setInternalValue(event.target.value);
        }
        onChange?.(event);
      },
      [onChange, isControlled],
    );

    const handleInput = useCallback(
      (event: any) => {
        if (!isControlled) {
          setInternalValue(event.target.value);
        }
        onInput?.(event);
      },
      [onInput, isControlled],
    );

    const handleClear = useCallback(() => {
      if (!isControlled) {
        setInternalValue('');
      }
      onClear?.();
    }, [onClear, isControlled]);

    // Auto-resize for multiline
    useEffect(() => {
      if (multiline && ref && 'current' in ref && ref.current) {
        const textarea = ref.current as HTMLTextAreaElement;
        if (minRows || maxRows) {
          textarea.style.height = 'auto';
          const scrollHeight = textarea.scrollHeight;
          const lineHeight = parseInt(getComputedStyle(textarea).lineHeight, 10);

          let newRows = Math.floor(scrollHeight / lineHeight);
          if (minRows) newRows = Math.max(newRows, minRows);
          if (maxRows) newRows = Math.min(newRows, maxRows);

          textarea.style.height = `${newRows * lineHeight}px`;
        }
      }
    }, [currentValue, multiline, minRows, maxRows, ref]);

    // CSS classes with Tailwind + hybrid SCSS
    const rootClassName = cn(
      // Base styles with Tailwind
      'relative flex flex-col font-system transition-all duration-200',
      
      // Full width
      { 'w-full': fullWidth },
      
      // Disabled state
      { 'opacity-[0.38] pointer-events-none': disabled },
      
      // Complex animations and theming - keep in SCSS
      styles.textField,
      styles[`textField--${variant}`],
      styles[`textField--${size}`],
      
      // State classes for SCSS
      {
        [styles['textField--focused']]: focused,
        [styles['textField--error']]: error,
        [styles['textField--hasValue']]: hasValue,
        [styles['textField--multiline']]: multiline,
        [styles['textField--withStartIcon']]: startIcon,
        [styles['textField--withEndIcon']]: endIcon || clearable,
        [styles['textField--overLimit']]: isOverLimit,
        [styles['textField--withLabel']]: label,
      },
      
      className
    );

    const inputClassName = cn(
      // Base input styles with Tailwind
      'w-full bg-transparent border-none outline-none',
      'text-md-on-surface placeholder:text-md-on-surface-variant',
      'disabled:cursor-not-allowed',
      
      // Font and sizing with Tailwind
      'font-system leading-normal tracking-normal',
      {
        'text-sm': size === 'small',
        'text-base': size === 'medium', 
        'text-lg': size === 'large',
      },
      
      // Calculated padding for label symmetry - Material Design 3 optimized
      {
        'pt-3 pb-2': label && (focused || hasValue || placeholder), // 12px top, 8px bottom - calculated for floating label
        'py-3': !label || !(focused || hasValue || placeholder),    // 12px all around when no floating label
      },
      
      // Complex input behavior - keep in SCSS
      styles.input,
      { [styles['input--multiline']]: multiline }
    );

    // Common input props
    const inputProps = {
      id: inputId,
      value: currentValue,
      placeholder: placeholder,
      disabled,
      readOnly,
      required,
      maxLength,
      'aria-label': ariaLabel,
      'aria-describedby': describedByIds,
      'aria-labelledby': ariaLabelledBy,
      'aria-invalid': error,
      className: inputClassName,
      ref: ref as any,
      ...otherProps,
      // My event handlers should override any from otherProps
      onFocus: handleFocus,
      onBlur: handleBlur,
      onChange: handleChange,
      onInput: handleInput,
    };

    // Render input or textarea
    const InputComponent = multiline ? (
      <textarea {...inputProps} rows={rows} data-min-rows={minRows} data-max-rows={maxRows} />
    ) : (
      <input {...inputProps} type={type} />
    );

    return (
      <div className={rootClassName}>
        {/* Input container with background and border */}
        <div className={cn(
          // Base container styles with Tailwind
          'relative flex items-center transition-all duration-200',
          
          // Size-based heights
          {
            'min-h-[40px]': size === 'small',
            'min-h-[48px]': size === 'medium',
            'min-h-[56px]': size === 'large',
          },
          
          // Complex theming and animations - keep in SCSS
          styles.inputContainer
        )}>
          {/* Start icon */}
          {startIcon && (
            <div className={cn(
              // Base icon styles with Tailwind
              'flex items-center justify-center text-md-on-surface-variant',
              'px-sm',
              
              // Complex positioning - keep in SCSS
              styles.startIcon
            )}>
              {startIcon}
            </div>
          )}

          {/* Input field wrapper */}
          <div className={cn(
            // Base wrapper styles with Tailwind
            'relative flex-1 flex flex-col justify-center',
            'px-md',
            
            // Complex layout logic - keep in SCSS
            styles.inputWrapper
          )}>
            {/* Label */}
            {label && (
              <label
                htmlFor={inputId}
                className={cn(
                  // Base label styles with Tailwind
                  'absolute left-md text-md-on-surface-variant',
                  'transition-all duration-200 pointer-events-none',
                  'origin-top-left transform-gpu',
                  
                  // Background for outlined variant to cover border
                  {
                    'bg-md-surface px-1': (focused || hasValue || placeholder) && variant === 'outlined',
                  },
                  
                  // Dynamic sizing based on field size
                  {
                    'text-sm': size === 'small',
                    'text-base': size === 'medium',
                    'text-lg': size === 'large',
                  },
                  
                  // Dynamic positioning - floating or not
                  {
                    'top-1/2 -translate-y-1/2': !(focused || hasValue || placeholder),
                    'top-0 -translate-y-1/2 scale-75': focused || hasValue || placeholder, // Back to top-0 for outlined
                  },
                  
                  // Color states
                  {
                    'text-md-primary': focused && !error,
                    'text-md-error': error,
                  },
                  
                  // Complex label animations and positioning - keep in SCSS
                  styles.label,
                  {
                    [styles['label--floating']]: focused || hasValue || placeholder,
                    [styles['label--required']]: required,
                  }
                )}
              >
                {label}
                {required && (
                  <span className={cn(
                    'text-md-error ml-1',
                    styles.requiredIndicator
                  )}>
                    *
                  </span>
                )}
              </label>
            )}

            {/* Input element */}
            {InputComponent}
          </div>

          {/* End icon and clear button */}
          {(endIcon || clearable) && (
            <div className={cn(
              // Base end icon container with Tailwind
              'flex items-center justify-center',
              'px-sm text-md-on-surface-variant',
              
              // Complex positioning - keep in SCSS
              styles.endIcon
            )}>
              {clearable && hasValue && !disabled && !readOnly && (
                <button
                  type="button"
                  className={cn(
                    // Base button styles with Tailwind
                    'inline-flex items-center justify-center',
                    'w-6 h-6 rounded-full',
                    'text-md-on-surface-variant hover:text-md-on-surface',
                    'hover:bg-md-on-surface/10',
                    'transition-colors duration-200',
                    'focus-visible:outline-2 focus-visible:outline-md-primary',
                    
                    // Complex button behavior - keep in SCSS
                    styles.clearButton
                  )}
                  onClick={handleClear}
                  aria-label="Clear input"
                  tabIndex={-1}
                >
                  <ClearIcon />
                </button>
              )}
              {endIcon && (
                <div className={cn(
                  'flex items-center justify-center',
                  styles.iconWrapper
                )}>
                  {endIcon}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Helper text and character count */}
        {(helperText || showCharacterCount) && (
          <div className={cn(
            // Base supporting text styles with Tailwind
            'flex justify-between items-start mt-xs px-md',
            'text-sm leading-tight',
            
            // Complex layout - keep in SCSS
            styles.supportingText
          )}>
            {helperText && (
              <div
                id={helperTextId}
                className={cn(
                  // Base helper text styles with Tailwind
                  'flex-1 text-md-on-surface-variant',
                  
                  // Error state
                  { 'text-md-error': error },
                  
                  // Complex theming - keep in SCSS
                  styles.helperText,
                  { [styles['helperText--error']]: error }
                )}
              >
                {helperText}
              </div>
            )}

            {showCharacterCount && (
              <div
                id={characterCountId}
                className={cn(
                  // Base character count styles with Tailwind
                  'ml-md text-md-on-surface-variant text-right',
                  'flex-shrink-0',
                  
                  // Over limit state
                  { 'text-md-error': isOverLimit },
                  
                  // Complex behavior - keep in SCSS
                  styles.characterCount,
                  { [styles['characterCount--overLimit']]: isOverLimit }
                )}
              >
                {maxLength ? `${characterCount}/${maxLength}` : characterCount}
              </div>
            )}
          </div>
        )}
      </div>
    );
  },
);

TextField.displayName = 'TextField';
