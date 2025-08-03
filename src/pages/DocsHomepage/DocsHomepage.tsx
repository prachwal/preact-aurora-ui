import type { ComponentChildren } from 'preact';
import type { JSX } from 'preact/jsx-runtime';

import { Button } from '../../components/Button';
import { Switch } from '../../components/Switch';
import { TextField } from '../../components/TextField';
import { DocsLayout } from '../../components/DocsLayout';
import { cn } from '../../utils/classNames';
import styles from './DocsHomepage.module.scss';

export interface StatsItem {
  number: string;
  label: string;
}

export interface CardItem {
  title: string;
  description: string;
  link: string;
  buttonText: string;
  icon?: string;
}

export interface DocsHomepageProps {
  children?: ComponentChildren;
  className?: string;
  style?: JSX.CSSProperties;
  'aria-label'?: string;

  // Enhanced props for docs content
  title?: string;
  subtitle?: string;
  stats?: StatsItem[];
  cards?: CardItem[];
  footerText?: string;
}

/**
 * DocsHomepage – strona główna dokumentacji Aurora UI
 *
 * @param title - Główny tytuł strony
 * @param subtitle - Podtytuł strony
 * @param stats - Lista statystyk do wyświetlenia
 * @param cards - Lista kart z linkami do sekcji dokumentacji
 * @param footerText - Tekst stopki
 */
export function DocsHomepage({
  children,
  className = '',
  style,
  'aria-label': ariaLabel = 'Aurora UI Documentation Homepage',
  title = '🌟 Aurora UI',
  subtitle = 'Modern Material Design 3 components for Preact applications',
  stats = [
    { number: '34', label: 'Components' },
    { number: '✅', label: 'Complete' },
    { number: 'v0.0.13', label: 'Version' },
    { number: 'MD3', label: 'Design System' },
  ],
  cards = [
    {
      title: '📚 Documentation',
      description: 'Complete documentation for all 34 components with examples, API reference, accessibility guidelines, and testing patterns.',
      link: '/docs/readme',
      buttonText: 'View Documentation',
      icon: '📚',
    },
    {
      title: '🧩 Components',
      description: 'Explore all available components from buttons and forms to advanced data tables and navigation systems.',
      link: '/docs/components',
      buttonText: 'Browse Components',
      icon: '🧩',
    },
    {
      title: '🎨 Storybook',
      description: 'Interactive component playground with all variants, states, and customization options.',
      link: '/storybook',
      buttonText: 'Open Storybook',
      icon: '🎨',
    },
    {
      title: '🚀 Quick Start',
      description: 'Get started with Aurora UI in minutes using our zero-config AuroraProvider setup.',
      link: '/docs/quick-start',
      buttonText: 'Quick Start Guide',
      icon: '🚀',
    },
    {
      title: '💻 GitHub',
      description: 'Source code, issues, and contributions. Built with Preact, TypeScript, and Material Design 3.',
      link: 'https://github.com/prachwal/preact-aurora-ui',
      buttonText: 'View on GitHub',
      icon: '💻',
    },
    {
      title: '📦 NPM Package',
      description: 'Install Aurora UI in your project and start building beautiful applications.',
      link: 'https://www.npmjs.com/package/preact-aurora-ui',
      buttonText: 'NPM Package',
      icon: '📦',
    },
  ],
  footerText = '© 2025 Aurora UI • Built with ❤️ for the Preact community',
}: DocsHomepageProps) {
  return (
    <DocsLayout
      className={className}
      style={style}
      aria-label={ariaLabel}
      backgroundVariant="homepage"
    >
      <section className={cn(
        'text-center mb-3xl pt-2xl',
        'animate-[heroFadeIn_1s_cubic-bezier(0.4,0,0.2,1)]',
        styles.hero // Zachowuję dla animacji keyframes
      )}>
        <h1 className={cn(
          'text-4xl font-bold mb-lg leading-tight',
          'text-shadow-[2px_2px_4px_rgba(0,0,0,0.3)]',
          styles.title // Zachowuję dla custom shadow
        )}>{title}</h1>
        <p className={cn(
          'text-xl font-normal opacity-90 leading-relaxed m-0',
          styles.subtitle
        )}>{subtitle}</p>
      </section>

      {stats.length > 0 && (
        <section className={cn(
          'grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-lg mb-3xl',
          'animate-[statsSlideIn_0.6s_cubic-bezier(0.4,0,0.2,1)_0.2s_both]',
          styles.stats // Zachowuję dla animacji
        )}>
          {stats.map((stat, index) => (
            <div key={index} className={cn(
              'glass-morphism rounded-md p-xl text-center',
              'border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.1)]',
              'transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]',
              'hover:translate-y-[-4px] hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)]',
              styles.stat // Zachowuję dla dark theme
            )}>
              <div className={cn(
                'text-3xl font-bold mb-xs leading-none',
                styles.statNumber
              )}>{stat.number}</div>
              <div className={cn(
                'text-sm opacity-80 uppercase tracking-wide font-medium',
                styles.statLabel
              )}>{stat.label}</div>
            </div>
          ))}
        </section>
      )}

      <section className={cn(
        'grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-xl mb-3xl',
        'animate-[cardsSlideIn_0.8s_cubic-bezier(0.4,0,0.2,1)_0.4s_both]',
        styles.cards // Zachowuję dla animacji
      )}>
        {cards.map((card, index) => (
          <div key={index} className={cn(
            'glass-morphism rounded-md p-2xl flex flex-col h-full',
            'border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.1)]',
            'transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]',
            'hover:translate-y-[-8px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)]',
            'hover:border-white/50',
            styles.card // Zachowuję dla dark theme i complex animations
          )}>
            <h3 className={cn(
              'text-xl font-semibold mb-md text-md-on-surface flex items-center gap-sm',
              styles.cardTitle
            )}>
              {card.icon && <span className={cn(
                'text-2xl',
                styles.cardIcon
              )}>{card.icon}</span>}
              {card.title}
            </h3>
            <p className={cn(
              'text-body-medium text-md-on-surface-variant leading-relaxed mb-lg flex-grow',
              styles.cardDescription
            )}>{card.description}</p>
            <Button
              href={card.link}
              variant="filled"
              size="medium"
              target={card.link.startsWith('http') ? '_blank' : undefined}
              rel={card.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="mt-auto" // Push button to bottom of card
            >
              {card.buttonText}
            </Button>
          </div>
        ))}
      </section>

      {/* Demo section for Milestone 2 components */}
      <section className={cn(
        'mb-3xl p-lg bg-md-surface rounded-lg border border-md-outline'
      )}>
        <h2 className="text-title-large font-medium mb-lg text-md-on-surface">
          🎯 Milestone 2: Form Components Demo
        </h2>
        <div className="flex flex-wrap gap-lg items-center">
          <Button variant="filled" size="small">Small Button</Button>
          <Button variant="filled" size="medium">Medium Button</Button>
          <Button variant="filled" size="large">Large Button</Button>
          <Button variant="outlined" size="medium">Outlined</Button>
          <Button variant="text" size="medium">Text Button</Button>
          <Button variant="filled" size="medium" loading>Loading...</Button>
        </div>
        <div className="flex flex-wrap gap-lg items-center mt-lg">
          <Switch label="Small Switch" size="small" defaultChecked />
          <Switch label="Medium Switch" size="medium" />
          <Switch label="Large Switch" size="large" defaultChecked />
          <Switch label="Disabled Switch" disabled />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg mt-lg">
          <TextField 
            label="Outlined TextField" 
            variant="outlined" 
            placeholder="Enter text..." 
            helperText="This is a helper text"
          />
          <TextField 
            label="Filled TextField" 
            variant="filled" 
            placeholder="Filled variant"
          />
          <TextField 
            label="Standard TextField" 
            variant="standard" 
            placeholder="Standard variant"
          />
          <TextField 
            label="Required Field" 
            variant="outlined" 
            required 
            placeholder="This field is required"
          />
          <TextField 
            label="Error State" 
            variant="outlined" 
            error 
            value="Invalid input"
            helperText="This field has an error"
          />
          <TextField 
            label="With Icons" 
            variant="outlined" 
            startIcon={<span>🔍</span>}
            endIcon={<span>👁️</span>}
            placeholder="Search with icons"
          />
          <TextField 
            label="Clearable Field" 
            variant="outlined" 
            clearable 
            defaultValue="Clear me"
            placeholder="Clearable input"
          />
          <TextField 
            label="Character Count" 
            variant="outlined" 
            maxLength={50}
            showCharacterCount
            placeholder="Type up to 50 characters"
          />
          <TextField 
            label="Multiline TextField" 
            variant="outlined" 
            multiline 
            rows={3}
            placeholder="Enter multiple lines..."
            helperText="This is a textarea"
          />
        </div>
      </section>

      {children}

      <footer className={cn(
        'text-center pt-3xl mt-3xl border-t border-md-outline-variant',
        'text-body-medium text-md-on-surface-variant',
        styles.footer
      )}>
        <p className="m-0">{footerText}</p>
      </footer>
    </DocsLayout>
  );
}
