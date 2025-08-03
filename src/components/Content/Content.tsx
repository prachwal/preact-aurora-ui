import type { ComponentChildren } from 'preact';
import type { JSX } from 'preact/jsx-runtime';

import { cn } from '../../utils/classNames';
import styles from './Content.module.scss';

export interface ContentProps {
  children?: ComponentChildren;
  className?: string;
  style?: JSX.CSSProperties;
  'aria-label'?: string;

  // Enhanced props for flexibility
  padding?: boolean | 'none' | 'sm' | 'md' | 'lg' | 'xl';
  maxWidth?: string | number;
  centered?: boolean;
  scrollable?: boolean;
  variant?: 'default' | 'article' | 'dashboard' | 'form';
}

/**
 * Content – główna część na treść dashboardu
 *
 * @param padding - Padding wewnętrzny: boolean (używa md) lub konkretny rozmiar
 * @param maxWidth - Maksymalna szerokość contentu
 * @param centered - Czy content ma być wycentrowany
 * @param scrollable - Czy włączyć przewijanie (domyślnie true)
 * @param variant - Wariant contentu: default, article, dashboard, form
 */
export function Content({
  children,
  className = '',
  style,
  'aria-label': ariaLabel = 'Content',
  padding = true,
  maxWidth,
  centered = false,
  scrollable = true,
  variant = 'default',
}: ContentProps) {
  const paddingValue = padding !== false ? (typeof padding === 'boolean' ? 'md' : padding) : 'none';
  
  const classes = cn(
    // Base content styles
    'relative w-full h-full box-border scrollbar-thin',
    'bg-md-background text-md-on-background',
    // Padding variants
    {
      'p-0': paddingValue === 'none',
      'p-sm': paddingValue === 'sm',
      'p-md': paddingValue === 'md',
      'p-lg': paddingValue === 'lg',
      'p-xl': paddingValue === 'xl',
    },
    // Centering
    centered && 'mx-auto',
    // Scrolling
    !scrollable && 'overflow-hidden',
    // Variant-specific styles - zachowuję w SCSS dla complex logic
    styles[`content--variant-${variant}`],
    className
  );

  const contentStyle = {
    ...style,
    ...(maxWidth && {
      maxWidth: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
    }),
  };

  return (
    <main className={classes} style={contentStyle} aria-label={ariaLabel} role="main">
      {children}
    </main>
  );
}
