import { render } from 'preact';

import { App } from './app';
import { initTheme } from './components/ThemeProvider/themeInit';
import './styles/tailwind.scss'; // Nowy główny plik stylów z Tailwind
import './components/styles/global.scss'; // Zachowuję dla dodatkowych stylów

// Zapobiegnij flickerowi theme'a przed renderowaniem aplikacji
initTheme({
  defaultTheme: { mode: 'auto' },
  storageKey: 'aurora-ui-theme',
});

render(<App />, document.getElementById('app')!);
