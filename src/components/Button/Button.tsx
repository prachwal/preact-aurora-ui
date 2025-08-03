import type { ComponentChildren, JSX } from 'preact';
import { forwardRef } from 'preact/compat';

import { cn } from '../../utils/classNames';

export interface ButtonProps
  extends Omit<JSX.HTMLAttributes<HTMLButtonElement | HTMLAnchorElement>, 'type' | 'href'> {
  children?: ComponentChildren;

  // MD3 Button variants
  variant?: 'elevated' | 'filled' | 'filled-tonal' | 'outlined' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;

  // Icon support
  icon?: ComponentChildren;
  iconPosition?: 'start' | 'end';

  // Link support
  href?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  rel?: string;

  // Button specific
  type?: 'button' | 'submit' | 'reset';
}

const LoadingSpinner = ({ size }: { size: 'small' | 'medium' | 'large' }) => (
  <span
    className={cn(
      'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
      'border-2 border-transparent border-t-current rounded-full animate-spin',
      {
        'w-3.5 h-3.5': size === 'small',   // 14px
        'w-4 h-4': size === 'medium',      // 16px  
        'w-[18px] h-[18px]': size === 'large', // 18px
      }
    )}
    aria-hidden="true"
    data-testid="button-spinner"
  >
    <svg viewBox="0 0 20 20" fill="currentColor" className="hidden">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12z"
        clipRule="evenodd"
        opacity="0.2"
      />
      <path d="M10 2a8 8 0 018 8 1 1 0 11-2 0 6 6 0 10-6 6 1 1 0 11-2 0 8 8 0 01-8-8z" />
    </svg>
  </span>
);

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      children,
      className,
      style,
      variant = 'filled',
      size = 'medium',
      disabled = false,
      loading = false,
      fullWidth = false,
      icon,
      iconPosition = 'start',
      href,
      target,
      onClick,
      type = 'button',
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
      ...rest
    },
    ref,
  ) => {
    const isLink = Boolean(href);
    const isDisabled = disabled || loading;

    const buttonClasses = cn(
      // Base button styles
      'relative inline-flex items-center justify-center gap-sm',
      'font-system font-medium leading-tight tracking-wide',
      'border-none rounded-[20px] cursor-pointer no-underline',
      'transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]',
      'select-none whitespace-nowrap overflow-hidden',
      'focus:outline-none focus-visible:outline-2 focus-visible:outline-md-primary focus-visible:outline-offset-2',
      
      // Size variants
      {
        'h-8 px-md text-sm': size === 'small',
        'h-10 px-lg text-base': size === 'medium', 
        'h-12 px-xl text-lg': size === 'large',
      },
      
      // Icon only adjustments
      icon && !children && 'p-0 aspect-square',
      icon && !children && size === 'small' && 'w-8 h-8',
      icon && !children && size === 'medium' && 'w-10 h-10',
      icon && !children && size === 'large' && 'w-12 h-12',
      
      // Variant styles - Material Design 3
      {
        // Filled (Primary)
        'bg-md-primary text-md-on-primary shadow-md-1 hover:bg-md-primary/90 hover:shadow-md-2 active:shadow-md-1 active:translate-y-px': variant === 'filled',
        
        // Outlined - fixed border visibility
        'bg-transparent text-md-primary border border-md-outline hover:bg-md-primary/10 hover:border-md-primary active:bg-md-primary/20': variant === 'outlined',
        
        // Text - improved visibility
        'bg-transparent text-md-primary hover:bg-md-primary/10 active:bg-md-primary/20': variant === 'text',
        
        // Elevated
        'bg-md-surface text-md-primary shadow-md-1 hover:shadow-md-2 hover:bg-md-surface/95 active:shadow-md-1': variant === 'elevated',
        
        // Filled Tonal
        'bg-md-secondary-container text-md-on-secondary-container hover:bg-md-secondary-container/80 active:bg-md-secondary-container/60': variant === 'filled-tonal',
      },
      
      // State styles
      {
        'w-full': fullWidth,
        'opacity-[0.38] cursor-not-allowed pointer-events-none': isDisabled,
        'pointer-events-none': loading,
      },
      
      className
    );

    const buttonContent = (
      <>
        {loading && <LoadingSpinner size={size} />}
        {icon && iconPosition === 'start' && !loading && (
          <span className={cn(
            'flex items-center justify-center flex-shrink-0',
            {
              'w-4 h-4': size === 'small',   // 16px
              'w-[18px] h-[18px]': size === 'medium', // 18px
              'w-5 h-5': size === 'large',   // 20px
            }
          )} aria-hidden="true">
            {icon}
          </span>
        )}
        {children && <span className={cn(
          loading && 'opacity-0' // Hide content when loading
        )}>{children}</span>}
        {icon && iconPosition === 'end' && !loading && (
          <span className={cn(
            'flex items-center justify-center flex-shrink-0',
            {
              'w-4 h-4': size === 'small',   // 16px
              'w-[18px] h-[18px]': size === 'medium', // 18px
              'w-5 h-5': size === 'large',   // 20px
            }
          )} aria-hidden="true">
            {icon}
          </span>
        )}
      </>
    );

    const handleClick = (event: any) => {
      if (isDisabled) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (onClick) {
        onClick(event);
      }
    };

    const commonProps = {
      className: buttonClasses,
      style,
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
      ...(isDisabled && { 'aria-disabled': true }),
      ...(loading && { 'aria-busy': true }),
      ...rest,
    };

    if (isLink) {
      return (
        <a
          {...commonProps}
          href={isDisabled ? undefined : href}
          target={target}
          onClick={handleClick}
          rel={rest.rel}
          ref={ref as any}
          role="button"
          tabIndex={isDisabled ? -1 : 0}
        >
          {buttonContent}
        </a>
      );
    }

    return (
      <button
        {...commonProps}
        type={type}
        disabled={isDisabled}
        onClick={handleClick}
        ref={ref as any}
      >
        {buttonContent}
      </button>
    );
  },
);

Button.displayName = 'Button';
