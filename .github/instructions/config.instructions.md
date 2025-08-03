---
applyTo: '**'
---

# Preact Aurora UI - Project Configuration & Migration Guidelines

## 📋 Project Overview

**Preact Aurora UI** is a comprehensive Material Design 3 component library built with Preact, TypeScript, and currently undergoing migration from SCSS Modules to Tailwind CSS 3.

- **Framework**: Preact 10.x + TypeScript
- **Design System**: Material Design 3 (MD3)
- **Styling**: Hybrid SCSS + Tailwind CSS 3 (migration in progress)
- **Build**: Vite + PostCSS
- **Testing**: Vitest + Testing Library + Playwright
- **Documentation**: Storybook

## 🚀 Current Migration Status (August 2025)

### ✅ Completed Milestones:
- **Milestone 1**: Layout Components (DocsLayout, Grid, Content, Header) - 100% Complete
- **Milestone 2**: Form Components - 50% Complete
  - ✅ Button: Full Tailwind migration
  - ✅ Switch: Full Tailwind migration
  - ⏳ TextField: In progress
  - ⏳ Select: In progress

### 🔄 Migration Strategy: Hybrid SCSS + Tailwind
- **Tailwind**: Utility classes, spacing, colors, typography, responsive design
- **SCSS**: Complex animations, component-specific logic, dark theme variants
- **Preserve**: All Material Design 3 CSS custom properties (`--md-sys-color-*`)

## 🎨 Design System Configuration

### Material Design 3 Integration
```js
// tailwind.config.js - MD3 Color System
module.exports = {
  theme: {
    extend: {
      colors: {
        // MD3 Color tokens mapped to CSS custom properties
        'md-primary': 'var(--md-sys-color-primary)',
        'md-on-primary': 'var(--md-sys-color-on-primary)',
        'md-primary-container': 'var(--md-sys-color-primary-container)',
        'md-secondary': 'var(--md-sys-color-secondary)',
        'md-surface': 'var(--md-sys-color-surface)',
        'md-on-surface': 'var(--md-sys-color-on-surface)',
        'md-outline': 'var(--md-sys-color-outline)',
        'md-background': 'var(--md-sys-color-background)',
        'md-error': 'var(--md-sys-color-error)',
        // ... full MD3 palette
      },
      spacing: {
        // MD3 Spacing scale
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
        'headline-large': ['var(--md-sys-typescale-headline-large-size)', 'var(--md-sys-typescale-headline-large-line-height)'],
        'title-large': ['var(--md-sys-typescale-title-large-size)', 'var(--md-sys-typescale-title-large-line-height)'],
        'body-large': ['var(--md-sys-typescale-body-large-size)', 'var(--md-sys-typescale-body-large-line-height)'],
        'label-large': ['var(--md-sys-typescale-label-large-size)', 'var(--md-sys-typescale-label-large-line-height)'],
        // ... full MD3 typography
      }
    }
  }
}
```

### Custom Tailwind Utilities
```scss
// src/styles/tailwind.scss
@layer utilities {
  .glass-morphism {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .scrollbar-thin {
    scrollbar-width: thin;
    scrollbar-color: var(--md-sys-color-outline-variant) transparent;
  }
  
  .truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
```

## 🧩 Component Architecture Guidelines

### File Structure (Each component folder)
```
src/components/ComponentName/
├── ComponentName.tsx          # Main component (Preact + TypeScript)
├── ComponentName.module.scss  # SCSS Module (legacy/complex styles)
├── ComponentName.test.tsx     # Unit tests (Vitest + Testing Library)
├── ComponentName.stories.tsx  # Storybook documentation
├── types.ts                   # TypeScript interfaces
├── hooks.ts                   # Custom hooks (if needed)
└── index.ts                   # Exports
```

### Component Template (Post-Migration)
```tsx
import type { ComponentChildren, JSX } from 'preact';
import { forwardRef } from 'preact/compat';

import { cn } from '../../utils/classNames';
import styles from './ComponentName.module.scss'; // Only if complex logic needed

export interface ComponentProps {
  children?: ComponentChildren;
  className?: string;
  style?: JSX.CSSProperties;
  
  // Material Design 3 variants
  variant?: 'filled' | 'outlined' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  
  // Accessibility
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export const ComponentName = forwardRef<HTMLElement, ComponentProps>(
  ({
    children,
    className,
    style,
    variant = 'filled',
    size = 'medium',
    disabled = false,
    'aria-label': ariaLabel,
    ...rest
  }, ref) => {
    
    const classes = cn(
      // Base styles with Tailwind
      'inline-flex items-center justify-center',
      'font-system transition-colors duration-200',
      'focus-visible:outline-2 focus-visible:outline-md-primary',
      
      // Size variants
      {
        'h-8 px-md text-sm': size === 'small',
        'h-10 px-lg text-base': size === 'medium',
        'h-12 px-xl text-lg': size === 'large',
      },
      
      // Variant styles (Material Design 3)
      {
        'bg-md-primary text-md-on-primary hover:bg-md-primary/90': variant === 'filled',
        'border border-md-outline text-md-primary hover:bg-md-primary/10': variant === 'outlined',
        'text-md-primary hover:bg-md-primary/10': variant === 'text',
      },
      
      // State styles
      {
        'opacity-[0.38] cursor-not-allowed pointer-events-none': disabled,
      },
      
      // Complex animations/logic - keep in SCSS if needed
      styles.complexAnimation,
      
      className
    );

    return (
      <element
        {...rest}
        ref={ref}
        className={classes}
        style={style}
        aria-label={ariaLabel}
        disabled={disabled}
      >
        {children}
      </element>
    );
  }
);

ComponentName.displayName = 'ComponentName';
```

### Class Name Utility
```tsx
// src/utils/classNames.ts
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines clsx for conditional classes with tailwind-merge for conflicting classes
 */
export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

// Usage examples:
cn('px-2 py-1', 'px-4') // → 'py-1 px-4' (px-4 overrides px-2)
cn('bg-red-500', { 'bg-blue-500': isActive }) // → conditional classes
cn('text-sm', size === 'large' && 'text-lg') // → conditional sizing
```

## 🧪 Testing Guidelines

### Component Tests (Vitest + Testing Library)
```tsx
import { render, screen } from '@testing-library/preact';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ComponentName } from './ComponentName';
import '@testing-library/jest-dom';

describe('ComponentName', () => {
  it('renders with correct MD3 styling', () => {
    render(<ComponentName variant="filled">Test</ComponentName>);
    
    const element = screen.getByRole('button');
    expect(element).toHaveClass('bg-md-primary', 'text-md-on-primary');
  });

  it('handles user interactions', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    
    render(<ComponentName onClick={handleClick}>Click me</ComponentName>);
    
    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalled();
  });

  // ALWAYS use userEvent for user interactions (not fireEvent)
  it('handles keyboard navigation', async () => {
    const user = userEvent.setup();
    render(<ComponentName>Test</ComponentName>);
    
    const element = screen.getByRole('button');
    await user.tab(); // Focus
    await user.keyboard('{Enter}'); // Activate
    
    expect(element).toHaveFocus();
  });
});
```

### Testing Rules:
- **ALWAYS use `userEvent` and `async/await`** for user interactions
- **NO `fireEvent`** for user interactions (focus, blur, click, keyboard)
- Test Material Design 3 classes and behavior
- Test accessibility features (ARIA, keyboard navigation)
- Test theme switching if applicable

## 🎯 Migration Guidelines

### Migration Checklist Per Component:
1. **Analyze SCSS** - Identify utility classes vs complex logic
2. **Import cn utility** - `import { cn } from '../../utils/classNames'`
3. **Replace class arrays** - Convert to `cn()` calls with conditional objects
4. **Map SCSS classes to Tailwind**:
   - Spacing: `styles.padding` → `p-md`
   - Colors: `styles.primary` → `bg-md-primary text-md-on-primary`
   - Typography: `styles.title` → `text-title-large font-medium`
   - Layout: `styles.flex` → `flex items-center justify-between`
5. **Preserve complex logic in SCSS** - Animations, theme variants, complex states
6. **Test thoroughly** - Visual regression, functionality, accessibility
7. **Update tests** - Remove `styles.*` references, test Tailwind classes

### Material Design 3 Class Mapping:
| SCSS Pattern | Tailwind Equivalent | Notes |
|--------------|--------------------|---------| 
| `background-color: var(--md-sys-color-primary)` | `bg-md-primary` | Use MD3 tokens |
| `color: var(--md-sys-color-on-primary)` | `text-md-on-primary` | Contrast colors |
| `padding: var(--space-md)` | `p-md` | Use spacing scale |
| `font-size: var(--md-sys-typescale-body-large-size)` | `text-body-large` | Typography scale |
| `box-shadow: var(--md-sys-elevation-level1)` | `shadow-md-1` | Elevation system |
| `border-radius: 12px` | `rounded-md` | Standard radius |
| `transition: all 0.2s ease` | `transition-all duration-200` | Smooth transitions |

### Hybrid Strategy Decision Matrix:
| Style Type | Use Tailwind | Keep SCSS | Reason |
|------------|-------------|------------|---------|
| Spacing, padding, margin | ✅ | ❌ | Simple utilities |
| Colors (MD3 tokens) | ✅ | ❌ | Tailwind config mapped |
| Typography | ✅ | ❌ | Typography scale |
| Simple layouts (flex, grid) | ✅ | ❌ | Tailwind utilities |
| Hover/focus states | ✅ | ❌ | Built-in variants |
| Complex animations | ❌ | ✅ | Keyframes, complex timing |
| Theme switching logic | ❌ | ✅ | CSS custom properties |
| Component-specific variants | ❌ | ✅ | Complex conditional logic |
| Browser-specific hacks | ❌ | ✅ | Vendor prefixes |

## 🔧 Development Environment

### Operating System & Shell:
- **OS**: Windows 11
- **Shell**: PowerShell 5.1+ (Windows PowerShell)
- **Terminal Commands**: Use PowerShell syntax for all terminal operations
- **File Paths**: Use Windows-style paths (`c:\Users\...`) but respect cross-platform compatibility

### Required Tools:
- **Node.js**: 18+ (LTS recommended)
- **Package Manager**: npm (used in project)
- **VS Code**: Recommended with extensions:
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features
  - Preact snippets

### Build Commands:
```bash
npm run dev          # Development server (Vite)
npm run build        # Production build
npm run preview      # Preview production build
npm run test         # Run unit tests (Vitest)
npm run test:ui      # Vitest UI mode
npm run storybook    # Storybook development
npm run lint         # ESLint check
npm run type-check   # TypeScript check
```

### PowerShell Commands:
```powershell
# File operations
Remove-Item "path\to\file" -Force
Move-Item "source\path" "dest\path"
Copy-Item "source\path" "dest\path"

# Multiple commands on one line (use semicolon)
npm run build; npm run preview

# Directory navigation
Set-Location "c:\Users\PRachwal\code\preact-aurora-ui"
```

### Development Server:
- **URL**: http://localhost:5173 (or next available port)
- **Hot Reload**: Enabled for `.tsx`, `.scss`, `.css` files
- **Theme Testing**: Use theme toggle for light/dark mode testing

## 📝 Code Quality Standards

### TypeScript:
- **Strict mode**: Enabled
- **Interface exports**: Always export component interfaces
- **Props destructuring**: Use destructuring with defaults
- **Ref forwarding**: Use `forwardRef` for DOM elements

### SCSS/CSS:
- **CSS Modules**: `.module.scss` for component-specific styles
- **Global styles**: Only in `src/styles/` directory
- **Custom properties**: Use `--md-sys-*` for MD3 tokens
- **BEM naming**: For SCSS classes (legacy)

### Accessibility:
- **ARIA attributes**: Always include when needed
- **Keyboard navigation**: Test with Tab, Enter, Space, Arrow keys
- **Focus management**: Use `focus-visible` classes
- **Screen reader**: Test with NVDA/JAWS when possible

### Performance:
- **Bundle size**: Monitor with `npm run build && npm run analyze`
- **Tree shaking**: Ensure imports are tree-shakeable
- **Lazy loading**: Use dynamic imports for large components
- **Memoization**: Use `memo()` for expensive computations

## 🔄 Theme System

### CSS Custom Properties (Preserved):
```scss
// Light theme
:root {
  --md-sys-color-primary: #6750a4;
  --md-sys-color-on-primary: #ffffff;
  --md-sys-color-surface: #fffbfe;
  --md-sys-color-on-surface: #1c1b1f;
}

// Dark theme
[data-theme='dark'] {
  --md-sys-color-primary: #d0bcff;
  --md-sys-color-on-primary: #381e72;
  --md-sys-color-surface: #141218;
  --md-sys-color-on-surface: #e6e1e5;
}
```

### Theme Usage in Components:
- **Background colors**: `bg-md-surface`, `bg-md-primary`
- **Text colors**: `text-md-on-surface`, `text-md-on-primary`
- **Border colors**: `border-md-outline`, `border-md-outline-variant`
- **Automatic switching**: CSS custom properties handle theme changes

## � Project Organization

### File Structure Guidelines:
- **Documentation files**: All checklists and implementation docs belong in `docs/` folder (not project root)
- **Component structure**: Each component in `src/components/ComponentName/` with consistent file organization
- **Example**: `docs/DASHBOARD_CHECKLIST.md`, `docs/TAILWIND_MIGRATION_CHECKLIST.md`

### Legacy SCSS Guidelines (Pre-Migration):

**Note**: These guidelines apply to components not yet migrated to Tailwind. Post-migration components follow the hybrid approach documented above.

#### SCSS Module Structure:
```scss
@use "../styles/core.scss" as *;

// Local variables based on global custom properties
$component-bg: var(--md-sys-color-primary);
$component-bg-hover: var(--md-sys-color-primary-container);
$component-text: var(--md-sys-color-on-primary);
$component-radius: 4px;
$component-padding: var(--space-sm) var(--space-lg);
```

#### Component File Organization:
```
src/components/ComponentName/
├── ComponentName.tsx          # Main component (TSX + TypeScript)
├── ComponentName.module.scss  # SCSS Module with @use imports
├── ComponentName.test.tsx     # Unit tests (Vitest + Testing Library)  
├── ComponentName.stories.tsx  # Storybook documentation
├── types.ts                   # TypeScript interfaces
├── hooks.ts                   # Custom hooks (if needed)
└── index.ts                   # Component exports
```

#### Global Style Variables:
- **Colors**: `src/styles/colors.scss`
- **Typography**: `src/styles/typography.scss` 
- **Spacing**: `src/styles/spacing.scss`
- **Theme switching**: CSS custom properties on `:root` and `[data-theme='dark']`

## �📚 Documentation

### Storybook:
- **Component stories**: Document all variants and states
- **Controls**: Interactive props for testing
- **Documentation**: Include usage examples and guidelines

### README Updates:
- **Migration progress**: Keep TAILWIND_MIGRATION_CHECKLIST.md updated
- **Component status**: Mark migrated components
- **Breaking changes**: Document any API changes (should be none)

---

*Last updated: August 3, 2025*
*Migration status: Milestone 2 (Form Components) - 75% Complete*
*Development Environment: Windows 11 + PowerShell*
