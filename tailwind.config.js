/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './src/**/*.scss',
  ],
  theme: {
    extend: {
      colors: {
        // MD3 Color System - mapowanie na CSS custom properties
        'md-primary': 'var(--md-sys-color-primary)',
        'md-on-primary': 'var(--md-sys-color-on-primary)',
        'md-primary-container': 'var(--md-sys-color-primary-container)',
        'md-on-primary-container': 'var(--md-sys-color-on-primary-container)',
        'md-secondary': 'var(--md-sys-color-secondary)',
        'md-on-secondary': 'var(--md-sys-color-on-secondary)',
        'md-secondary-container': 'var(--md-sys-color-secondary-container)',
        'md-on-secondary-container': 'var(--md-sys-color-on-secondary-container)',
        'md-tertiary': 'var(--md-sys-color-tertiary)',
        'md-on-tertiary': 'var(--md-sys-color-on-tertiary)',
        'md-surface': 'var(--md-sys-color-surface)',
        'md-on-surface': 'var(--md-sys-color-on-surface)',
        'md-surface-variant': 'var(--md-sys-color-surface-variant)',
        'md-on-surface-variant': 'var(--md-sys-color-on-surface-variant)',
        'md-outline': 'var(--md-sys-color-outline)',
        'md-outline-variant': 'var(--md-sys-color-outline-variant)',
        'md-background': 'var(--md-sys-color-background)',
        'md-on-background': 'var(--md-sys-color-on-background)',
        'md-error': 'var(--md-sys-color-error)',
        'md-on-error': 'var(--md-sys-color-on-error)',
        'md-error-container': 'var(--md-sys-color-error-container)',
        'md-on-error-container': 'var(--md-sys-color-on-error-container)',
        // Surface container colors
        'md-surface-dim': 'var(--md-sys-color-surface-dim)',
        'md-surface-bright': 'var(--md-sys-color-surface-bright)',
        'md-surface-container-lowest': 'var(--md-sys-color-surface-container-lowest)',
        'md-surface-container-low': 'var(--md-sys-color-surface-container-low)',
        'md-surface-container': 'var(--md-sys-color-surface-container)',
        'md-surface-container-high': 'var(--md-sys-color-surface-container-high)',
        'md-surface-container-highest': 'var(--md-sys-color-surface-container-highest)',
      },
      fontFamily: {
        'system': ['var(--font-family-base)', 'system-ui', 'sans-serif'],
      },
      spacing: {
        // MD3 Spacing scale - zachowanie istniejących tokenów
        'xs': 'var(--space-xs)',    // 4px
        'sm': 'var(--space-sm)',    // 8px
        'md': 'var(--space-md)',    // 16px
        'lg': 'var(--space-lg)',    // 24px
        'xl': 'var(--space-xl)',    // 32px
        '2xl': 'var(--space-2xl)',  // 48px
        '3xl': 'var(--space-3xl)',  // 64px
      },
      fontSize: {
        // MD3 Typography scale
        'display-large': ['var(--md-sys-typescale-display-large-size)', 'var(--md-sys-typescale-display-large-line-height)'],
        'display-medium': ['var(--md-sys-typescale-display-medium-size)', 'var(--md-sys-typescale-display-medium-line-height)'],
        'display-small': ['var(--md-sys-typescale-display-small-size)', 'var(--md-sys-typescale-display-small-line-height)'],
        'headline-large': ['var(--md-sys-typescale-headline-large-size)', 'var(--md-sys-typescale-headline-large-line-height)'],
        'headline-medium': ['var(--md-sys-typescale-headline-medium-size)', 'var(--md-sys-typescale-headline-medium-line-height)'],
        'headline-small': ['var(--md-sys-typescale-headline-small-size)', 'var(--md-sys-typescale-headline-small-line-height)'],
        'title-large': ['var(--md-sys-typescale-title-large-size)', 'var(--md-sys-typescale-title-large-line-height)'],
        'title-medium': ['var(--md-sys-typescale-title-medium-size)', 'var(--md-sys-typescale-title-medium-line-height)'],
        'title-small': ['var(--md-sys-typescale-title-small-size)', 'var(--md-sys-typescale-title-small-line-height)'],
        'body-large': ['var(--md-sys-typescale-body-large-size)', 'var(--md-sys-typescale-body-large-line-height)'],
        'body-medium': ['var(--md-sys-typescale-body-medium-size)', 'var(--md-sys-typescale-body-medium-line-height)'],
        'body-small': ['var(--md-sys-typescale-body-small-size)', 'var(--md-sys-typescale-body-small-line-height)'],
        'label-large': ['var(--md-sys-typescale-label-large-size)', 'var(--md-sys-typescale-label-large-line-height)'],
        'label-medium': ['var(--md-sys-typescale-label-medium-size)', 'var(--md-sys-typescale-label-medium-line-height)'],
        'label-small': ['var(--md-sys-typescale-label-small-size)', 'var(--md-sys-typescale-label-small-line-height)'],
      },
      boxShadow: {
        // MD3 Elevation system
        'md-0': 'var(--md-sys-elevation-level0)',
        'md-1': 'var(--md-sys-elevation-level1)',
        'md-2': 'var(--md-sys-elevation-level2)',
        'md-3': 'var(--md-sys-elevation-level3)',
        'md-4': 'var(--md-sys-elevation-level4)',
        'md-5': 'var(--md-sys-elevation-level5)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '28px',
      },
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ],
}

