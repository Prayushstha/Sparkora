import { useState } from 'react';
import './App.css';
import { SiteHeader } from './components/header/header';
import { toggleTheme } from './styles/theme';

function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  return <SiteHeader theme={isDark} onToggleTheme={() => setIsDark(toggleTheme() === 'dark')} />;
}
export default App;
