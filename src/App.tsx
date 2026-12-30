import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useMatch } from 'react-router';
import './App.css';
import { SiteFooter } from './components/footer/SiteFooter';
import { SiteHeader } from './components/header/header';
import type { CustomerAccount } from './types/account';
import { createDemoAccount } from './services/mock/account';
import { AuthContext } from './features/auth/useAuth';
import { CartProvider } from './features/cart/CartProvider';
import { useStorefront } from './features/products/useStorefront';
import { toggleTheme } from './styles/theme';

function App() {
  const { data, failed } = useStorefront();
  const [session, setSession] = useState<CustomerAccount | null>(null);
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const { key } = useLocation();
  const seller = useMatch('/seller/*');
  const admin = useMatch('/admin/*');
  const dashboard = seller || admin;
  const main = useRef<HTMLElement>(null);
  const previousKey = useRef(key);

  useEffect(() => {
    if (previousKey.current === key) return;
    previousKey.current = key;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [key]);

  if (failed)
    return (
      <p role="alert" className="feedback">
        Unable to load the storefront. Please refresh.
      </p>
    );
  if (!data)
    return (
      <p role="status" className="feedback">
        Loading storefront…
      </p>
    );
  return (
    <AuthContext.Provider
      value={{
        session,
        signIn: (name, save) => {
          const account = createDemoAccount(name);
          if (save && data.products.some((product) => product.slug === save))
            account.wishlist = [save];
          setSession(account);
        },
        updateAccount: (changes) =>
          setSession((current) => (current ? { ...current, ...changes } : null)),
        signOut: () => setSession(null),
      }}
    >
      <CartProvider products={data.products}>
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-surface focus:p-3"
          href="#main"
        >
          Skip to content
        </a>
        {!dashboard && (
          <SiteHeader theme={isDark} onToggleTheme={() => setIsDark(toggleTheme() === 'dark')} />
        )}
        <main
          id="main"
          ref={main}
          tabIndex={-1}
          className={
            dashboard
              ? 'min-w-0 flex-1 focus:outline-none'
              : 'grid flex-1 scroll-mt-24 items-center focus:outline-none'
          }
        >
          <Outlet context={data} />
        </main>
        {!dashboard && <SiteFooter />}
      </CartProvider>
    </AuthContext.Provider>
  );
}
export default App;
