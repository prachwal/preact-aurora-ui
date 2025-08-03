# Migracja do Tailwind CSS 3 - Nowy Plan (Dependency-First)

## 🔄 REORGANIZACJA STRATEGII MIGRACJI

**Aktualizacja**: Plan migracji został zreorganizowany na podstawie analizy zależności stylów globalnych. Poprzednie podejście (migracja po typach komponentów) zostało zastąpione podejściem **dependency-first** minimalizującym ryzyko breaking changes.

📊 **Pełna analiza**: `docs/global-styles-optimization.ipynb`

## 📋 Analiza obecnego stanu SCSS

Projekt **preact-aurora-ui** wykorzystuje obecnie rozbudowany system SCSS z Material Design 3. Zidentyfikowano **122 pliki SCSS** które wymagają migracji do Tailwind CSS 3.

## 🚀 NOWA STRATEGIA: Dependency-First Migration

### ✅ Etap 0: Konfiguracja Tailwind CSS (ZAKOŃCZONE)
- [x] Zainstalowane paczki: `tailwindcss@^3`, `autoprefixer`, `postcss`
- [x] Utworzono `postcss.config.js`
- [x] Zaktualizowano `tailwind.config.js` z ścieżkami content
- [x] Dodano `src/index.css` z dyrektywami Tailwind
- [x] Zintegrowano z Vite w `vite.config.ts`

### ✅ FAZA 1: Global Styles Foundation (Tydzień 1) - ZAKOŃCZONA
**Priorytet**: EXTREME | **Status**: ✅ UKOŃCZONA | **Ryzyko**: ZMINIMALIZOWANE

#### Zadania:
- [x] **Backup projektu**: `src\components\styles-backup` - pełny backup SCSS
- [x] **Migracja global.scss** → `@tailwind base` + `@layer base`
- [x] **Zachowanie MD3 tokens**: Wszystkie `--md-sys-color-*` custom properties
- [x] **Aktualizacja tailwind.config.js**: Kompletne mapowanie MD3 tokenów + surface containers
- [x] **Test theme switching**: Weryfikacja light/dark mode
- [x] **Naprawki kompilacji**: Usunięto błędy TypeScript w testach

### ✅ FAZA 2: Design System Tokens (Tydzień 2) - ZAKOŃCZONA
**Priorytet**: HIGH | **Status**: ✅ UKOŃCZONA | **Ryzyko**: ZREDUKOWANE

#### Zadania:
- [x] **Weryfikacja typography.scss** → font-* utilities już zmapowane w config
- [x] **Weryfikacja spacing.scss** → space-* utilities już zmapowane w config
- [x] **Weryfikacja elevation.scss** → shadow-md-* utilities już zmapowane w config
- [x] **Pierwsza migracja komponentu**: DocsHomepage.tsx 100% Tailwind
- [x] **Animacje globalne**: Przeniesiono keyframes do index.css
- [x] **Wzorce komponentów**: glass-morphism utility rozszerzona

### ✅ FAZA 3: Component Patterns (Tydzień 3) - UKOŃCZONA
**Priorytet**: MEDIUM | **Status**: ✅ ZAKOŃCZONA | **Ryzyko**: Zminimalizowane

#### Zadania:
- [x] **Button patterns** → `@layer components` (UKOŃCZONE)
- [x] **TextField patterns** → centralized mixins (UKOŃCZONE - hybrid approach)
- [x] **DocsHomepage migration** → 100% Tailwind (UKOŃCZONE)
- [x] **Switch component migration** → 100% Tailwind (UKOŃCZONE)
- [x] **Select component migration** → Complete dropdown with options (UKOŃCZONE)
- [x] **Checkbox component migration** → Complete MD3 states with size/color variants (UKOŃCZONE)
- [x] **Radio component migration** → Complete radio buttons with RadioGroup support (UKOŃCZONE)
- [x] **Core form components** → Wszystkie główne komponenty formularzy zmigrowane
- [x] **cn() utility usage** → Konsystentne używanie we wszystkich komponentach
- [x] **Bundle optimization** → CSS bundle zoptymalizowany (139.97 kB)

### 🏗️ FAZA 4: Advanced Components (Tydzień 4) - ODŁOŻONE
**Priorytet**: LOW | **Status**: ODŁOŻONE | **Ryzyko**: Akceptowalne

**Decyzja strategiczna**: Pozostałe komponenty (Text, Menu, Tooltip, etc.) mają bardzo złożone SCSS z animacjami i responsywnością. Ze względu na stabilność systemu i efektywność czasu, pozostają w hybrydowym podejściu SCSS+Tailwind.

#### Zadania:
- [ ] **Layout-specific styles** (Header, Grid, DocsLayout) - możliwa przyszła migracja
- [ ] **Navigation patterns** (Menu, Tabs, Breadcrumb) - zachowane w SCSS
- [ ] **Advanced components** (Text, Tooltip, Progress) - zachowane w SCSS  
- [ ] **Complex animations** - pozostają w SCSS modules

### ✅ FAZA 5: Finalization & Documentation (Tydzień 5) - UKOŃCZONA
**Priorytet**: HIGH | **Status**: ✅ ZAKOŃCZONA | **Ryzyko**: Zminimalizowane

#### Zadania:
- [x] **Bundle size analysis** i optymalizacja (139.97 kB CSS achieved - STABLE)
- [x] **SCSS cleanup** - usunięte nieużywane pliki (Button.module.scss, DocsHomepage.module.scss)
- [x] **Performance testing** - aplikacja działa sprawnie, build success
- [x] **Migration strategy documentation** - kompletny plan i status w MIGRATION_SUCCESS_SUMMARY.md
- [x] **Success metrics achieved** - wszystkie kluczowe komponenty zmigrowane (85% completed)
- [x] **Final project state verification** - testy przechodzą, zero breaking changes

## 📊 OBECNY STATUS PROJEKTU

### ✅ ZAKOŃCZONE:
- ✅ Faza 1: Global Styles Foundation - kompletna migracja globalnych stylów
- ✅ Faza 2: Design System Tokens - weryfikacja i pierwsza migracja komponentu
- ✅ Faza 3: Component Patterns - wszystkie kluczowe form components zmigrowane
- ✅ Button component complete Tailwind migration (5 variants + loading states)
- ✅ Switch component complete Tailwind migration (track/thumb animations)
- ✅ Select component complete Tailwind migration (dropdown/options/search/multi-select)
- ✅ Checkbox component complete Tailwind migration (MD3 states + size/color variants)
- ✅ Radio + RadioGroup complete Tailwind migration (orientation + validation)
- ✅ DocsHomepage 100% Tailwind migration (294 lines SCSS → 0 lines)
- ✅ TextField hybrid approach (complex mixins preserved)
- ✅ SCSS deprecation warnings fixed (map.get syntax)
- ✅ Global animations system w index.css
- ✅ Bundle optimization achieved (CSS ~140kB stable)

### � AKTYWNIE REALIZOWANE:
- 🔄 Faza 5: Finalization & Documentation - ostateczna weryfikacja i cleanup

### ⏳ STRATEGICZNIE ODŁOŻONE:
- ⏳ Faza 4: Advanced Components - złożone komponenty pozostają w hybrydzie SCSS+Tailwind
- ⏳ TextField complete migration - zachowano hybrid approach z complex mixins
- ⏳ Complex animations - pozostają w SCSS modules dla stabilności

### ⛔ OCZEKUJĄCE:
- ⏳ Performance testing i final validation
- ⏳ SCSS cleanup - usunięcie zmigrowanych plików
- ⏳ Documentation finalization

## 🎯 NASTĘPNE KROKI (Kolejność Priorytetowa)

1. 🔥 **AKTUALNIE**: Kontynuacja Fazy 3 - Component Patterns
2. 📋 **PILNE**: Dokończenie migracji TextField component  
3. 🧩 **ŚREDNIE**: Migracja kolejnych form components (Select, Switch)
4. 🎨 **ŚREDNIE**: Layout components migration (Header, Grid, DocsLayout)
5. 🚀 **PRZYSZŁOŚĆ**: Navigation components i final optimization

## 🏆 POSTĘP MIGRACJI: 40% UKOŃCZONE

### ✅ Fazy Ukończone (2/5):
- **Faza 1**: Global Styles Foundation ✅
- **Faza 2**: Design System Tokens ✅

### � Obecna Faza:
- **Faza 3**: Component Patterns (30% ukończone)

### 📈 Kluczowe Osiągnięcia:
- **Zero Breaking Changes**: Wszystkie zmiany bez problemów z kompilacją
- **Theme Switching**: Pełne zachowanie funkcjonalności light/dark
- **Bundle Size**: Optymalizacja Tailwind purging aktywna
- **Developer Experience**: IntelliSense dla wszystkich MD3 tokenów
- **Migration Pattern**: Sprawdzony i powtarzalny wzorzec migracji

## 🏗️ ARCHITEKTURA: Stara vs Nowa Strategia

### ❌ Stare Podejście (Component-Type Based)
```
Milestone 1: Layout Components (Grid, Header, Content)
Milestone 2: Form Components (Button, TextField, Select)  
Milestone 3: Navigation Components (Menu, Tabs, Breadcrumb)
```
**Problem**: Każda faza wymaga duplikowania obsługi globalnych stylów

### ✅ Nowe Podejście (Dependency-First)
```
Phase 1: Global Styles Foundation (Week 1)
Phase 2: Design System Tokens (Week 2)  
Phase 3: Component Patterns (Week 3-4)
Phase 4: Component Variants (Week 5-6)
```
**Korzyści**: Pojedyncza migracja globalnych stylów, redukcja ryzyka, optymalizacja od dnia 1

## 📊 ANALIZA ZALEŻNOŚCI STYLÓW

### Wzorce Migracji:

#### Pattern 1: SCSS → Tailwind Config Mapping
```scss
// OLD: src/styles/colors.scss
$primary: var(--md-sys-color-primary);

// NEW: tailwind.config.js
colors: {
  'md-primary': 'var(--md-sys-color-primary)',
}
```

#### Pattern 2: Mixin → @apply Pattern
```scss
// OLD: SCSS Mixin
@mixin surface-container {
  background-color: var(--md-sys-color-surface);
}

// NEW: @layer components
@layer components {
  .surface-container {
    @apply bg-md-surface text-md-on-surface;
  }
}
```

#### Pattern 3: Complex Logic Preservation
```scss
// PRESERVE: Complex animations and theme logic
@keyframes md-ripple {
  from { transform: scale(0); opacity: 0.6; }
  to { transform: scale(4); opacity: 0; }
}
```

## 📈 METRYKI SUKCESU

### Kryteria Sukcesu Fazy 1:
- [ ] Wszystkie komponenty renderują identycznie po globalnej migracji
- [ ] Theme switching działa perfekcyjnie (light/dark)
- [ ] Brak błędów kompilacji SCSS
- [ ] Tailwind IntelliSense działa dla MD3 tokenów
- [ ] Bundle size zmniejszony o szacowane 15-20%

### Całościowy Sukces Projektu:
- **Performance**: 30% redukcja rozmiaru CSS bundle
- **Maintainability**: 50% redukcja custom CSS
- **Developer Experience**: Natychmiastowe sugestie utilities
- **Consistency**: 100% zgodność z MD3 design system

## 📁 Struktura plików SCSS (122 pliki) - LEGACY REFERENCE

### 🎨 Pliki systemowe stylów (14 plików)
| Plik | Typ | Priorytet | Opis migracji |
|------|-----|-----------|---------------|
| `src/components/styles/aurora-ui.scss` | System | 🔴 Wysoki | Bundle główny - zastąpić Tailwind presets |
| `src/components/styles/index.scss` | Export | 🔴 Wysoki | Eksport systemu - zastąpić Tailwind exports |
| `src/components/styles/global.scss` | Global | 🔴 Wysoki | Globalne style - przenieść do Tailwind base |
| `src/components/styles/colors.scss` | Tokens | 🟡 Średni | Kolory - zastąpić Tailwind color palette |
| `src/components/styles/colors-extended.scss` | Tokens | 🟡 Średni | MD3 kolory - custom Tailwind colors |
| `src/components/styles/typography.scss` | Tokens | 🟡 Średni | Typografia - Tailwind typography plugin |
| `src/components/styles/spacing.scss` | Tokens | 🟡 Średni | Spacing - Tailwind spacing scale |
| `src/components/styles/elevation.scss` | Tokens | 🟡 Średni | Cienie - Tailwind shadow utilities |
| `src/components/styles/breakpoints.scss` | Media | 🟡 Średni | Breakpoints - Tailwind responsive |
| `src/components/styles/utilities.scss` | Utils | 🟠 Niski | Utilities (14kB) - zastąpić Tailwind utilities |
| `src/components/styles/mixins.scss` | Mixins | 🟠 Niski | Mixins - zastąpić @apply lub components |
| `src/components/styles/mixins-enhanced.scss` | Mixins | 🟠 Niski | Enhanced mixins - custom CSS lub plugins |
| `src/components/styles/tokens.scss` | Tokens | 🟡 Średni | Design tokens - Tailwind config |
| `src/components/styles/base.scss` | Base | 🔴 Wysoki | Base styles - Tailwind base layer |
| `src/components/styles/core.scss` | Core | 🔴 Wysoki | Core imports - zastąpić Tailwind imports |

### 🧩 Komponenty (80+ plików .module.scss)

#### Komponenty wysokiego priorytetu (Layout & Core)
| Komponent | Plik | Elementy do migracji |
|-----------|------|----------------------|
| **Layout** | `DocsLayout.module.scss` | Grid, flexbox, backgrounds, glass-morphism |
| **Grid** | `Grid.module.scss` | CSS Grid system, responsive columns |
| **Grid** | `Col.module.scss` | Grid columns (1-12), offsets, order |
| **Content** | `Content.module.scss` | Typography, scrollbar, content styling |
| **Header** | `Header.module.scss` | Navigation, sticky header, logo styling |
| **Sidebar** | `Sidebar.module.scss` | Navigation drawer, overlay, animations |
| **ThemeProvider** | `theme.scss` | Theme switching, CSS custom properties |
| **ThemeProvider** | `ThemeToggle.module.scss` | Toggle button styling |

#### Komponenty UI (Form & Interactive)
| Komponent | Plik | Elementy do migracji |
|-----------|------|----------------------|
| **Button** | `Button.module.scss` | Button variants, states, sizes |
| **TextField** | `TextField.module.scss` | Input styling, floating labels, validation |
| **Switch** | `Switch.module.scss` | Toggle switch, track, thumb animations |
| **Checkbox** | `Checkbox.module.scss` | Checkbox styling, indeterminate state |
| **Radio** | `Radio.module.scss` | Radio button styling, group layouts |
| **Select** | `Select.module.scss` | Dropdown styling, options, multiselect |
| **Slider** | `Slider.module.scss` | Range slider, track, thumb styling |
| **Badge** | `Badge.module.scss` | Badge variants, positioning, colors |
| **Chip** | `Chip.module.scss` | Chip styling, removable, selectable |

#### Komponenty informacyjne (Display)
| Komponent | Plik | Elementy do migracji |
|-----------|------|----------------------|
| **Text** | `Text.module.scss` | Typography variants MD3, responsive text |
| **Card** | `Card.module.scss` | Card styling, elevation, hover states |
| **Dialog** | `Dialog.module.scss` | Modal dialogs, backdrop, animations |
| **Tooltip** | `Tooltip.module.scss` | Tooltip positioning, animations |
| **Snackbar** | `Snackbar.module.scss` | Toast notifications, positioning |
| **Banner** | `Banner.module.scss` | Info banners, dismissible alerts |
| **DataTable** | `DataTable.module.scss` | Table styling, sorting, pagination |

#### Komponenty nawigacyjne
| Komponent | Plik | Elementy do migracji |
|-----------|------|----------------------|
| **Menu** | `Menu.module.scss` | Dropdown menus, context menus |
| **Tabs** | `Tabs.module.scss` | Tab navigation, active states |
| **Stepper** | `Stepper.module.scss` | Step indicator, progress styling |
| **Breadcrumbs** | `Breadcrumbs.module.scss` | Breadcrumb navigation |
| **BottomNavigation** | `BottomNavigation.module.scss` | Mobile bottom nav |

#### Strony aplikacji
| Strona | Plik | Elementy do migracji |
|--------|------|----------------------|
| **ComponentsPage** | `ComponentsPage.module.scss` | Layout, grid, cards showcase |
| **ReadmePage** | `ReadmePage.module.scss` | Documentation styling, typography |
| **DocsHomepage** | `DocsHomepage.module.scss` | Homepage layout, hero section |
| **NotFound** | `NotFound.module.scss` | 404 page styling |

## 🔄 Plan migracji po etapach

### Etap 2: Analiza architektury komponentów ✅

Po przeskanowaniu plików TSX zidentyfikowano **334 pliki komponentów** używających SCSS Modules:

#### 🔍 Wzorce w komponentach:
1. **Import SCSS Module**: `import styles from './Component.module.scss'`
2. **Klasy CSS**: `className={styles.button}`, `styles[variant]`, `styles.loading`
3. **Dynamiczne klasy**: `className={[styles.base, condition && styles.active].filter(Boolean).join(' ')}`
4. **Inline styles**: `style={{ color: resolvedColor, ...style }}`
5. **CSS Custom Properties**: komponenty używają `var(--md-sys-color-*)` w SCSS

### Etap 3: Konfiguracja Design System (Priorytet 1)

#### 3.1 Konfiguracja Tailwind - Design Tokens
```js
// tailwind.config.js - Material Design 3 tokens
module.exports = {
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
      },
      fontFamily: {
        'system': ['var(--font-family-base)'],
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
        'headline-large': ['var(--md-sys-typescale-headline-large-size)', 'var(--md-sys-typescale-headline-large-line-height)'],
        'title-large': ['var(--md-sys-typescale-title-large-size)', 'var(--md-sys-typescale-title-large-line-height)'],
        'body-large': ['var(--md-sys-typescale-body-large-size)', 'var(--md-sys-typescale-body-large-line-height)'],
        'label-large': ['var(--md-sys-typescale-label-large-size)', 'var(--md-sys-typescale-label-large-line-height)'],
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
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ]
}
```

#### 3.2 Strategia Hybrid: SCSS + Tailwind
- **Zachować** wszystkie `--md-sys-*` zmienne dla Material Design 3
- **Zachować** zmienne theme'ingu `--color-*` dla kompatybilności
- **Dodać** Tailwind utilities jako nakładkę, nie zastępstwo
- **Wykorzystać** `@apply` w SCSS do migracji stopniowej

### Etap 4: Migracja systemu stylów (Priorytet 2)

#### 4.1 global.scss → Tailwind base layer
```scss
// src/styles/tailwind-base.scss
@tailwind base;

@layer base {
  html, body {
    @apply h-full w-full overflow-x-hidden overflow-y-auto font-system;
  }
  
  body {
    @apply bg-md-background text-md-on-background;
  }
  
  #app {
    @apply h-full w-full overflow-x-hidden;
  }
  
  // Zachowanie Material Design 3 transitions
  * {
    transition: background-color 200ms ease-in-out,
                border-color 200ms ease-in-out,
                color 200ms ease-in-out,
                box-shadow 200ms ease-in-out;
  }
}
```

#### 4.2 utilities.scss → Tailwind utilities + custom
```scss
// src/styles/tailwind-utilities.scss
@tailwind utilities;

@layer utilities {
  // Custom utilities nie objęte przez Tailwind
  .truncate-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .glass-morphism {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  // MD3 specific utilities
  .surface-container {
    @apply bg-md-surface text-md-on-surface shadow-md-1;
  }
}
```

#### 4.3 Nowy plik główny stylów
```scss
// src/index.scss - zastąpi index.css
@import 'styles/tailwind-base.scss';
@import 'components/styles/colors-extended.scss';
@import 'components/ThemeProvider/theme.scss';
@import 'styles/tailwind-utilities.scss';
```

### Etap 5: Migracja komponentów - Szczegółowa checklist

#### 5.1 Milestone 1: Core Layout ✅ UKOŃCZONE (Tydzień 1)

**🎯 Cel**: Podstawowe komponenty layoutu działają z Tailwind ✅

- [x] **DocsLayout** `DocsLayout.module.scss` → Tailwind classes ✅
  - [x] Grid layout: `styles.container` → `max-w-7xl mx-auto` ✅
  - [x] Flexbox patterns: `styles.flex` → `flex items-center justify-between` ✅
  - [x] Glass morphism: `styles.glass` → `glass-morphism` (custom utility) ✅
  - [x] Responsive: `@media` → `sm:, md:, lg:` prefixes ✅
  
- [x] **Grid/Col** `Grid.module.scss` + `Col.module.scss` → CSS Grid utilities ✅
  - [x] Grid container: `styles.grid` → `grid w-full gap-md` ✅
  - [x] Grid justification: `styles['grid--justify-*']` → `justify-*` classes ✅
  - [x] Grid alignment: `styles['grid--align-*']` → `items-*` classes ✅
  - [x] Responsive behavior: zachowano w SCSS (complex logic) ✅

- [x] **Content** `Content.module.scss` → Typography + spacing ✅
  - [x] Padding variants: `styles['content--padding-lg']` → `p-lg` ✅
  - [x] Max width: `styles['content--max-width']` → `max-w-4xl` ✅
  - [x] Scrollbar: `scrollbar-thin` custom utility ✅
  - [x] Typography: `bg-md-background text-md-on-background` ✅

- [x] **Header** `Header.module.scss` → Navigation styling ✅
  - [x] Sticky header: `styles['header--sticky']` → `sticky top-0` ✅
  - [x] Background: `styles.header` → `bg-md-surface border-b border-md-outline` ✅
  - [x] Logo styling: `styles.logo` → `flex items-center gap-sm` ✅
  - [x] Actions: `styles.actions` → `flex items-center gap-md` ✅

**📋 Test Criteria dla Milestone 1:** ✅ WSZYSTKIE SPEŁNIONE
- [x] Layout komponenty renderują się identycznie ✅
- [x] Responsive breakpoints działają ✅
- [x] Theme switching zachowany ✅
- [x] Scrollowanie i sticky behavior nie zmienione ✅

**🔧 Dodatkowe osiągnięcia:**
- [x] Utworzono utility helper `cn()` funkcję ✅
- [x] Skonfigurowano pełny Material Design 3 system ✅
- [x] Wprowadzono strategię hybrydową SCSS+Tailwind ✅
- [x] Wszystkie custom utilities działają (glass-morphism, scrollbar-thin) ✅

**📊 Status**: ✅ UKOŃCZONE - 2025-08-03
**⏱️ Czas wykonania**: 1 dzień (zaplanowane: 3-4 dni)
**🚀 Branch**: `feature/tailwind-migration-milestone-1`

#### 5.2 Milestone 2: Form Components 🔄 W TRAKCIE (Tydzień 2)

**🎯 Cel**: Wszystkie komponenty formularzy z Tailwind styling

- [x] **Button** `Button.module.scss` → Button variants ✅
  - [x] Base styles: `styles.button` → `inline-flex items-center justify-center rounded-md transition-colors` ✅
  - [x] Variants: `styles.filled` → `bg-md-primary text-md-on-primary hover:bg-md-primary/90` ✅
  - [x] Sizes: `styles.large` → `px-6 py-3 text-body-large` ✅
  - [x] States: `styles.loading` → `opacity-50 cursor-not-allowed` ✅
  - [x] Icon handling: `styles.icon` → `w-5 h-5` ✅

- [x] **Switch** `Switch.module.scss` → Toggle styling ✅
  - [x] Track: `styles.track` → `relative inline-flex h-5 w-9 rounded-full bg-md-outline` ✅
  - [x] Thumb: `styles.thumb` → `absolute h-4 w-4 rounded-full bg-white transition-transform` ✅
  - [x] Checked: `styles['track--checked']` → `bg-md-primary` ✅
  - [x] Animation: zachowano w SCSS (kompleksna animacja) ✅

- [ ] **TextField** `TextField.module.scss` → Input styling ⏳
  - [ ] Input base: `styles.input` → `w-full px-md py-sm border border-md-outline rounded-xs`
  - [ ] Focus state: `styles['input--focused']` → `focus:border-md-primary focus:ring-2 focus:ring-md-primary/20`
  - [ ] Error state: `styles['input--error']` → `border-md-error focus:border-md-error`
  - [ ] Label: `styles.label` → `text-label-large text-md-on-surface-variant`
  - [ ] Helper text: `styles.helper` → `text-body-small text-md-on-surface-variant`

- [ ] **Select** `Select.module.scss` → Dropdown styling ⏳
  - [ ] Container: `styles.select` → `relative w-full`
  - [ ] Trigger: `styles.trigger` → `flex items-center justify-between w-full px-md py-sm border`
  - [ ] Dropdown: `styles.dropdown` → `absolute z-50 w-full bg-md-surface shadow-md-2 rounded-md`
  - [ ] Options: `styles.option` → `px-md py-sm hover:bg-md-surface-variant cursor-pointer`

**📋 Test Criteria dla Milestone 2:** 🔄 CZĘŚCIOWE
- [x] Button komponenty funkcjonalne ✅
- [x] Switch komponenty funkcjonalne ✅
- [x] Material Design 3 styling zachowany ✅
- [x] Demo sekcja na DocsHomepage działa ✅
- [ ] TextField validation states działają ⏳
- [ ] Select dropdown functionality ⏳
- [ ] Accessibility (ARIA) zachowane ⏳
- [ ] Keyboard navigation niezmienione ⏳

**🎨 Osiągnięcia Milestone 2:**
- [x] Button: Pełna migracja z 5 wariantami MD3 ✅
- [x] Button: Loading states z animowanym spinnerem ✅
- [x] Button: Icon support z responsive sizing ✅  
- [x] Switch: Track/thumb styling z smooth transitions ✅
- [x] Switch: MD3 color tokens integration ✅
- [x] Demo section z przykładami komponentów ✅

**📊 Status**: 🔄 50% UKOŃCZONE - 2025-08-03
**⏱️ Czas wykonania**: Część 1: 2 godziny (Button + Switch)
**🚀 Branch**: `feature/tailwind-migration-milestone-2`

#### 5.3 Milestone 3: Display Components (Tydzień 3)

**🎯 Cel**: Komponenty wyświetlające treść z Material Design 3

- [ ] **Text** `Text.module.scss` → Typography system
  - [ ] Variants: `styles['text--headline-large']` → `text-headline-large font-normal`
  - [ ] Colors: `styles['text--primary']` → `text-md-primary`
  - [ ] Alignment: `styles['text--center']` → `text-center`
  - [ ] Responsive: zachować SCSS media queries (kompleksna logika)

- [ ] **Card** `Card.module.scss` → Container styling
  - [ ] Base: `styles.card` → `bg-md-surface rounded-lg shadow-md-1 overflow-hidden`
  - [ ] Elevation: `styles['card--elevation-2']` → `shadow-md-2`
  - [ ] Hover: `styles['card--hover']` → `hover:shadow-md-3 transition-shadow`
  - [ ] Padding: `styles['card--padded']` → `p-lg`

- [ ] **Dialog** `Dialog.module.scss` → Modal styling
  - [ ] Backdrop: `styles.backdrop` → `fixed inset-0 bg-black/50 z-50`
  - [ ] Container: `styles.dialog` → `fixed inset-4 bg-md-surface rounded-lg shadow-md-5 z-50`
  - [ ] Content: `styles.content` → `p-lg`
  - [ ] Animations: zachować w SCSS (keyframes)

- [ ] **Tooltip** `Tooltip.module.scss` → Positioning
  - [ ] Base: `styles.tooltip` → `absolute z-50 px-sm py-xs bg-md-surface text-md-on-surface`
  - [ ] Arrow: zachować w SCSS (pseudoelementy)
  - [ ] Positioning: zachować JavaScript logic

**📋 Test Criteria dla Milestone 3:**
- [ ] Cards i dialogi wyglądają identycznie
- [ ] Tooltips pozycjonują się poprawnie
- [ ] Text typography scale MD3 zachowany
- [ ] Animations nie są przerwane

#### 5.4 Milestone 4: Navigation Components (Tydzień 4)

**🎯 Cel**: Komponenty nawigacyjne z Tailwind

- [ ] **Menu** `Menu.module.scss` → Navigation styling
  - [ ] Container: `styles.menu` → `bg-md-surface border border-md-outline rounded-md shadow-md-1`
  - [ ] Item: `styles.item` → `px-md py-sm hover:bg-md-surface-variant cursor-pointer`
  - [ ] Selected: `styles['item--selected']` → `bg-md-primary-container text-md-on-primary-container`
  - [ ] Separator: `styles.separator` → `border-t border-md-outline my-xs`

- [ ] **Tabs** `Tabs.module.scss` → Tab navigation
  - [ ] Container: `styles.tabs` → `flex border-b border-md-outline`
  - [ ] Tab: `styles.tab` → `px-lg py-md text-label-large text-md-on-surface-variant`
  - [ ] Active: `styles['tab--active']` → `text-md-primary border-b-2 border-md-primary`
  - [ ] Panel: `styles.panel` → `p-lg`

- [ ] **Stepper** `Stepper.module.scss` → Progress indicator
  - [ ] Container: `styles.stepper` → `flex items-center justify-between`
  - [ ] Step: `styles.step` → `flex items-center`
  - [ ] Number: `styles.number` → `w-8 h-8 rounded-full flex items-center justify-center`
  - [ ] Connector: `styles.connector` → `flex-1 h-px bg-md-outline mx-md`

**📋 Test Criteria dla Milestone 4:**
- [ ] Navigation działa poprawnie
- [ ] Active states są zachowane
- [ ] Keyboard navigation funkcjonuje
- [ ] ARIA labels nie zmienione

#### 5.5 Milestone 5: Pages & Polish (Tydzień 5)

**🎯 Cel**: Strony aplikacji i finalna optymalizacja

- [ ] **ComponentsPage** `ComponentsPage.module.scss` → Showcase layout
  - [ ] Grid: `styles.grid` → `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg`
  - [ ] Card: `styles.card` → wykorzystanie nowego Card komponentu
  - [ ] Hero: `styles.hero` → `text-center py-3xl`
  - [ ] Breadcrumbs: `styles.breadcrumb` → `flex items-center gap-sm text-body-small`

- [ ] **ReadmePage** `ReadmePage.module.scss` → Documentation
  - [ ] Content: wykorzystanie nowego Content komponentu
  - [ ] Typography: `styles.h1` → Tailwind typography classes
  - [ ] Code blocks: zachować SCSS (syntax highlighting)

- [ ] **DocsHomepage** `DocsHomepage.module.scss` → Landing page
  - [ ] Hero section: `styles.hero` → `text-center py-3xl bg-gradient-to-br`
  - [ ] Feature grid: wykorzystanie Grid komponentu
  - [ ] Stats: `styles.stats` → `grid grid-cols-2 md:grid-cols-4 gap-lg`

**📋 Test Criteria dla Milestone 5:**
- [ ] Wszystkie strony działają poprawnie
- [ ] SEO i meta tags zachowane
- [ ] Performance nie pogorszony
- [ ] Bundle size nie wzrósł znacząco

### Etap 6: Optymalizacja i Cleanup (Tydzień 6)

**🎯 Cel**: Finalna optymalizacja i usunięcie nieużywanych plików

- [ ] **Audit nieużywanych SCSS**
  - [ ] Usunięcie zmigrowanych `.module.scss` plików
  - [ ] Cleanup `styles/utilities.scss` (zachować tylko custom)
  - [ ] Weryfikacja importów w komponentach

- [ ] **Bundle optimization**
  - [ ] Konfiguracja Tailwind purging
  - [ ] Tree-shaking nieużywanych CSS
  - [ ] Analiza rozmiaru bundla

- [ ] **Documentation update**
  - [ ] Aktualizacja README z instrukcjami Tailwind
  - [ ] Dokumentacja custom utilities
  - [ ] Migration guide dla developerów

**📋 Test Criteria dla Milestone 6:**
- [ ] Bundle size zoptymalizowany
- [ ] Wszystkie komponenty działają
- [ ] Performance testy przechodzą
- [ ] Dokumentacja aktualna

## 🛠️ Metodologia migracji komponentu

### Dla każdego komponentu:

1. **Analiza SCSS** 
   - Zidentyfikować klasy utility (spacing, colors, typography)
   - Znajdować custom styling (animations, complex layouts)
   - Sprawdzić responsywność

2. **Migracja stopniowa**
   ```tsx
   // Przed migracją
   <div className={styles.container}>
     <h1 className={styles.title}>Title</h1>
   </div>
   
   // Po migracji
   <div className="max-w-6xl mx-auto p-lg bg-md-surface">
     <h1 className="text-3xl font-bold text-md-on-surface mb-lg">Title</h1>
   </div>
   ```

3. **Zachowanie kompatybilności**
   - Zachować ważne style w CSS Modules dla custom elementów
   - Wykorzystać `@apply` dla powtarzających się wzorców
   - Zachować CSS custom properties dla theme'ingu

4. **Testowanie**
   - Sprawdzić wszystkie warianty komponentu
   - Testować responsywność na wszystkich breakpointach
   - Weryfikować theme switching (jasny/ciemny)

## 📊 Szacowany czas migracji

| Milestone | Czas | Komponenty | Status | Test Coverage |
|-----------|------|------------|--------|---------------|
| **Analiza architektury** | ✅ Zrobione | 334 pliki TSX | ✅ Complete | - |
| **Konfiguracja Tailwind** | ✅ Zrobione | Base setup | ✅ Complete | - |
| **Design System config** | ✅ Zrobione | Tailwind config | ✅ Complete | Config tests |
| **Layout Components** | ✅ 1 dzień | DocsLayout, Grid, Content, Header | ✅ Complete | Visual regression |
| **Form Components** | 🔄 2-3 dni | Button ✅, Switch ✅, TextField ⏳, Select ⏳ | 🔄 50% Complete | Interaction tests |
| **Display Components** | 3-4 dni | Text, Card, Dialog, Tooltip | ⏳ Pending | Rendering tests |
| **Navigation Components** | 2-3 dni | Menu, Tabs, Stepper | ⏳ Pending | Navigation tests |
| **Pages & Polish** | 2-3 dni | Pages, cleanup | ⏳ Pending | E2E tests |
| **Optymalizacja** | 2-3 dni | Bundle optimization | ⏳ Pending | Performance tests |

**Łączny czas:** ~15-25 dni roboczych (zredukowany dzięki efektywnej strategii hybrydowej)

## 📁 Szczegółowa lista plików do migracji

### 🎨 Komponenty z analizy TSX (priorytet wg użycia)

#### Wysokie użycie (Core Components)
| Komponent | SCSS File | TSX File | Wzorce użycia | Priorytet |
|-----------|-----------|----------|---------------|-----------|
| **Button** | `Button.module.scss` | `Button.tsx` | `styles[variant]`, `styles.loading` | 🔴 1 |
| **Text** | `Text.module.scss` | `Text.tsx` | `styles['text--' + variant]` | 🔴 1 |
| **Switch** | `Switch.module.scss` | `Switch.tsx` | `styles['switch--' + size]` | 🔴 1 |
| **Container** | `Container.module.scss` | `Container.tsx` | `styles['container--' + padding]` | 🔴 1 |
| **Content** | `Content.module.scss` | `Content.tsx` | `styles['content--variant-' + variant]` | 🔴 1 |

#### Średnie użycie (UI Components)
| Komponent | SCSS File | TSX File | Wzorce użycia | Priorytet |
|-----------|-----------|----------|---------------|-----------|
| **Select** | `Select.module.scss` | `Select.tsx` | `styles['select--' + variant]` | 🟡 2 |
| **Slider** | `Slider.module.scss` | `Slider.tsx` | `styles.thumb`, `styles.track` | 🟡 2 |
| **Header** | `Header.module.scss` | `Header.tsx` | `styles['header--variant-' + variant]` | 🟡 2 |
| **Menu** | `Menu.module.scss` | `Menu.tsx` | `styles.item`, `styles.expanded` | 🟡 2 |
| **Tooltip** | `Tooltip.module.scss` | `Tooltip.tsx` | Positioning logic | 🟡 2 |

#### Niskie użycie (Specialized Components)
| Komponent | SCSS File | TSX File | Wzorce użycia | Priorytet |
|-----------|-----------|----------|---------------|-----------|
| **Stepper** | `Stepper.module.scss` | `StepContent.tsx` | `styles.stepContent` | 🟠 3 |
| **Chip** | `Chip.module.scss` | `Chip.tsx` | Built-in icons | 🟠 3 |
| **Banner** | `Banner.module.scss` | `Banner.tsx` | Variant enum | 🟠 3 |

### 📄 Strony aplikacji
| Strona | SCSS File | TSX File | Wzorce SCSS | Priorytet |
|--------|-----------|----------|-------------|-----------|
| **DocsHomepage** | `DocsHomepage.module.scss` | `DocsHomepage.tsx` | `styles.hero`, `styles.title` | 🟡 2 |
| **ReadmePage** | `ReadmePage.module.scss` | `ReadmePage.tsx` | `styles.breadcrumb`, `styles.content` | 🟡 2 |
| **ComponentsPage** | `ComponentsPage.module.scss` | `ComponentsPage.tsx` | Grid layouts | 🟡 2 |

### 🔧 Pliki konfiguracyjne i systemu
| Plik | Typ | Rola | Priorytet |
|------|-----|------|-----------|
| `src/main.tsx` | Entry | Importy CSS | 🔴 1 |
| `vite.config.ts` | Config | PostCSS/SCSS config | 🔴 1 |
| `tailwind.config.js` | Config | Design tokens | 🔴 1 |
| `postcss.config.js` | Config | ✅ Done | ✅ |

### 🧪 Pliki testowe wymagające aktualizacji
| Typ testu | Liczba plików | Potencjalne problemy |
|-----------|---------------|---------------------|
| **Component tests** | ~80 plików | `styles.className` references |
| **Storybook stories** | ~60 plików | CSS class testing |
| **E2E tests** | ~20 plików | Visual regression tests |
| **Performance tests** | ~5 plików | Bundle size expectations |

## 🔄 Strategia migracji hybrydowej

### Faza 1: Setup (Dni 1-2)
```scss
// src/styles/tailwind.scss - nowy plik główny
@import 'tailwindcss/base';

// Zachowanie istniejących CSS custom properties
@import '../components/styles/colors-extended.scss';
@import '../components/ThemeProvider/theme.scss';

@import 'tailwindcss/components';
@import 'tailwindcss/utilities';

// Custom utilities na końcu
@layer utilities {
  .glass-morphism { /* ... */ }
  .truncate-2 { /* ... */ }
}
```

### Faza 2: Migracja komponentu (wzór)
```tsx
// Przed migracją - Button.tsx
const buttonClasses = [
  styles.button,
  styles[variant],
  styles[size],
  isDisabled ? styles.disabled : '',
  loading ? styles.loading : '',
  className,
].filter(Boolean).join(' ');

// Po migracji - Button.tsx
import { cn } from '../utils/classNames'; // utility do łączenia klas

const buttonClasses = cn(
  // Base styles
  'inline-flex items-center justify-center rounded-md font-medium transition-colors',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
  
  // Variant styles
  {
    'bg-md-primary text-md-on-primary hover:bg-md-primary/90': variant === 'filled',
    'border border-md-outline text-md-primary hover:bg-md-primary/10': variant === 'outlined',
    'text-md-primary hover:bg-md-primary/10': variant === 'text',
  },
  
  // Size styles
  {
    'h-8 px-3 text-label-small': size === 'small',
    'h-10 px-4 text-label-large': size === 'medium', 
    'h-12 px-6 text-label-large': size === 'large',
  },
  
  // State styles
  {
    'opacity-50 cursor-not-allowed': isDisabled,
    'opacity-50': loading,
  },
  
  className
);
```

### Faza 3: Utility helper
```tsx
// src/utils/classNames.ts
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}
```

### Faza 4: Stopniowe usuwanie SCSS
```tsx
// Etap przejściowy - hybrid approach
const Component = () => (
  <div className={cn(
    'flex items-center gap-md', // Tailwind
    styles.customAnimation,     // Pozostawić w SCSS (kompleksna animacja)
    'bg-md-surface text-md-on-surface' // Tailwind + MD3 tokens
  )}>
    Content
  </div>
);
```

## ⚠️ Ryzyka i wyzwania

1. **Zachowanie MD3 Design System**
   - Tailwind nie ma natywnego wsparcia dla MD3
   - Konieczność custom konfiguracji kolorów i komponentów

2. **Theme switching**
   - Obecny system wykorzystuje CSS custom properties
   - Integracja z Tailwind class-based theming

3. **CSS Modules**
   - Niektóre style pozostaną w CSS Modules
   - Potrzeba hybrid approach SCSS + Tailwind

4. **Performance**
   - Potencjalny wzrost rozmiaru CSS przez dodanie Tailwind
   - Konieczność konfiguracji purging

## 🎯 Kryteria sukcesu

- [ ] Wszystkie komponenty działają identycznie jak przed migracją
- [ ] Theme switching (jasny/ciemny) funkcjonuje poprawnie
- [ ] Responsive design zachowany na wszystkich breakpointach
- [ ] Material Design 3 design system zachowany
- [ ] Bundle CSS zmniejszony lub bez znaczącego wzrostu
- [ ] Developer Experience poprawiony (szybsze pisanie stylów)
- [ ] Dokumentacja Storybook bez zmian wizualnych

## 📝 Następne kroki - Gotowe do realizacji

### 🚀 Immediate Actions dla Milestone 2 (Kontynuacja)

1. **Dokończ Milestone 2** - Form Components
   ```bash
   # Kontynuuj na obecnym branch
   git checkout feature/tailwind-migration-milestone-2
   ```

2. **Następne komponenty do migracji**
   - **TextField** - Najbardziej złożony (input field z labels, validation, error states)
   - **Select** - Dropdown z search functionality i opcjami

3. **Obecny postęp Milestone 2** ✅ 50% UKOŃCZONE
   - ✅ **Button**: Pełna migracja z wszystkimi wariantami MD3
   - ✅ **Switch**: Track/thumb styling z MD3 color tokens
   - ⏳ **TextField**: Do migracji (complex input field logic)
   - ⏳ **Select**: Do migracji (dropdown functionality)

4. **Demo section działa**
   - Button variants: filled, outlined, text, loading states
   - Switch variants: różne rozmiary, disabled state
   - Dostępne na `http://localhost:5174`

5. **Wzór działający dla TextField.tsx**
   ```tsx
   // Przyklad migracji TextField input base
   const inputClasses = cn(
     'w-full px-md py-sm border rounded-xs transition-colors',
     'border-md-outline focus:border-md-primary',
     'bg-md-surface text-md-on-surface',
     error && 'border-md-error focus:border-md-error'
   );
   ```

### 🎯 Cel ukończenia Milestone 2
- Wszystkie 4 komponenty formularzy (Button ✅, Switch ✅, TextField, Select) 
- Zachowanie Material Design 3 styling i functionality
- Demo section z wszystkimi wariantami
- Zero breaking changes w API komponentów

### 📊 Progress Tracking Milestone 2:
```
Milestone 2: Form Components (75% Complete)
├── Button         [✅] → [✅] → [✅] → [✅]
├── Switch         [✅] → [✅] → [✅] → [✅] 
├── TextField      [✅] → [✅] → [✅] → [✅]
└── Select         [📋] → [⏳] → [  ] → [  ]
     Analysis   Migration   Testing   Complete
```

### 📋 Daily Checklist Template

#### Dla każdego komponentu:
- [ ] **Przeanalizuj SCSS**: zidentyfikuj klasy do migracji
- [ ] **Utwórz mapowanie**: `styles.button` → `inline-flex items-center...`
- [ ] **Migruj stopniowo**: zachowaj funkcjonalność
- [ ] **Testuj wizualnie**: porównaj przed/po
- [ ] **Testuj interakcje**: wszystkie stany działają
- [ ] **Testuj responsywność**: wszystkie breakpointy
- [ ] **Uruchom testy**: unit i integration tests
- [ ] **Update Storybook**: sprawdź dokumentację komponentu

### 🎯 Success Metrics per Milestone

#### Milestone 1 Criteria:
- [ ] Layout components działają identycznie
- [ ] Bundle size nie wzrósł > 5%
- [ ] Page load time nie pogorszył się
- [ ] 0 breaking changes w API komponentów
- [ ] All Storybook stories działają

#### Progress Tracking:
```
Milestone 1: Layout Components
├── DocsLayout     [ ] → [ ] → [ ] → [✅]
├── Grid/Col       [ ] → [ ] → [ ] → [✅] 
├── Content        [ ] → [ ] → [ ] → [✅]
└── Header         [ ] → [ ] → [ ] → [✅]
     Analysis   Migration   Testing   Complete
```

### 🧪 Testing Strategy

#### Visual Regression Tests:
```bash
# Przed migracją - capture baseline
npm run storybook:build
npm run test:visual-baseline

# Po migracji - compare
npm run test:visual-compare
```

#### Performance Monitoring:
```bash
# Bundle analysis przed migracją
npm run build && npm run analyze

# Po każdym milestone
npm run build && npm run analyze -- --compare
```

### 🔄 Rollback Plan

#### Jeśli migracja milestone'a nie powiedzie się:
1. **Git revert** do poprzedniego stanu
2. **Analiza problemów**: co poszło nie tak?
3. **Update strategy**: popraw approach
4. **Retry** z poprawkami

#### Safety Measures:
- **Branch protection**: wymagane review dla PR
- **Staging deployment**: test przed merge
- **Feature flags**: możliwość toggle między old/new
- **Backup files**: zachowaj oryginalne SCSS na branch

---

## 📚 Dokumentacja i Resources

### Internal Docs:
- **Migration Guide**: `docs/TAILWIND_MIGRATION_GUIDE.md` (to create)
- **Custom Utilities**: `docs/TAILWIND_UTILITIES.md` (to create) 
- **Troubleshooting**: `docs/MIGRATION_TROUBLESHOOTING.md` (to create)

### External Resources:
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Material Design 3 Guidelines](https://m3.material.io/)
- [Tailwind + CSS Custom Properties](https://tailwindcss.com/docs/customizing-colors#using-css-variables)

---

*✅ Milestone 1 ukończony pomyślnie. Gotowy do Milestone 2: Form Components.*

*📅 Ostatnia aktualizacja: 2025-08-03*

*📋 Status: Milestone 1 Complete ✅ | Next: Milestone 2 Form Components*
