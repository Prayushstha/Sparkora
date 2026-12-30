import { Menu, Moon, Search, Sparkles, Sun, UserRound, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  theme: boolean;
  onToggleTheme: () => void;
}

export function SiteHeader({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const ThemeIcon = theme ? Sun : Moon;
  const MenuIcon = menuOpen ? X : Menu;

  return (
    <header className="m-2 rounded-panel border border-border bg-surface text-foreground shadow-surface sm:m-4">
      <div className="flex flex-wrap items-center gap-2 p-3 sm:gap-4 lg:flex-nowrap lg:gap-2 lg:py-4 xl:gap-4">
        <div className="flex items-center gap-2 font-display text-3xl font-semibold tracking-tight">
          <Sparkles className="text-primary" aria-hidden="true" />
          Sparkora
        </div>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${menuOpen ? 'flex' : 'hidden'} order-2 w-full flex-col gap-1 border-t border-border pt-2 text-left text-sm font-medium sm:flex-row sm:justify-center lg:order-0 lg:flex lg:w-auto lg:flex-1 lg:border-0 lg:pt-0 xl:gap-3`}
        >
          <a
            href="/"
            aria-current="page"
            className="rounded-control bg-primary px-2 py-2 text-on-primary xl:px-3"
          >
            Home
          </a>
          {['About us', 'Products', 'FAQs', 'Contact Us'].map((label) => (
            <span key={label} className="px-2 py-2 whitespace-nowrap xl:px-3">
              {label}
            </span>
          ))}
        </nav>

        <label className="field order-1 sm:order-0 sm:ml-auto sm:w-52 lg:ml-0 lg:w-44 xl:w-56">
          <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search"
            placeholder="Search..."
            className="w-full min-w-0 flex-1"
          />
        </label>

        <div className="ml-auto flex items-center gap-1 sm:ml-0 sm:gap-2">
          <button
            type="button"
            aria-label={theme ? 'Use light theme' : 'Use dark theme'}
            className="icon-button"
            onClick={onToggleTheme}
          >
            <ThemeIcon size={21} />
          </button>
          <span className="grid size-control place-items-center">
            <UserRound size={21} aria-label="Profile" />
          </span>
          <button
            type="button"
            aria-controls="main-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="icon-button lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
