import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import './App.css';
import { SiteFooter } from './components/footer/SiteFooter';
import { SiteHeader } from './components/header/header';
import { AddSampleContext } from './features/products/samples';
import { toggleTheme } from './styles/theme';
import type { Product } from './types/product';

function App() {
  const [samples, setSamples] = useState<Product[]>([]);
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const { key } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previousKey = useRef(key);

  useEffect(() => {
    if (previousKey.current === key) return;
    previousKey.current = key;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [key]);

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-surface focus:p-3"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader
        samples={samples}
        theme={isDark}
        onToggleTheme={() => setIsDark(toggleTheme() === 'dark')}
      />
      <main
        id="main"
        ref={main}
        tabIndex={-1}
        className="grid flex-1 scroll-mt-24 items-center focus:outline-none"
      >
        <AddSampleContext.Provider value={(product) => setSamples((items) => [...items, product])}>
          <Outlet />
        </AddSampleContext.Provider>
        <p className="sr-only" role="status">
          {samples.length > 0 &&
            `${samples.at(-1)?.name} added to bag. Quantity ${samples.length}.`}
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
export default App;
