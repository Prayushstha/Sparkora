import { Menu, Moon, Search, ShoppingBag, Sun, UserRound, UserRoundCheck, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { pages } from '../../constants/navigation';
import { NavLinks } from './NavLinks';
import { useAuth } from '../../features/auth/useAuth';
import { useCart } from '../../features/cart/useCart';
import { SearchOverlay } from './SearchOverlay';

interface ThemeProps {
  theme: boolean;
  onToggleTheme: () => void;
}

const titles = { menu: 'Menu', search: 'Search Sparkora' };
type Panel = keyof typeof titles;

function ThemeButton({ theme, onToggleTheme }: ThemeProps) {
  const Icon = theme ? Sun : Moon;
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={theme ? 'Use light theme' : 'Use dark theme'}
      onClick={onToggleTheme}
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  );
}

function HeaderDialog({
  panel,
  onClose,
  ...themeProps
}: ThemeProps & { panel: Panel; onClose: () => void }) {
  const { session } = useAuth();
  const ref = useRef<HTMLDialogElement>(null);
  const { key } = useLocation();
  const openedAt = useRef(key);
  useEffect(() => {
    if (key !== openedAt.current) ref.current?.close();
  }, [key]);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    if (panel === 'search') dialog.querySelector('input')?.focus();
    return () => dialog.close();
  }, [panel]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="panel-title"
      className="m-auto max-h-[85dvh] w-[min(28rem,92vw)] rounded-panel bg-surface p-6 text-foreground shadow-surface backdrop:bg-scrim"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) ref.current?.close();
      }}
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-subheading" id="panel-title">
          {titles[panel]}
        </h2>
        <button
          className="icon-button"
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <X size={20} />
        </button>
      </div>
      {panel === 'menu' && (
        <>
          <NavLinks mobile />
          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <NavLink
              to={session ? pages.account.path : '/login'}
              className="flex min-h-control items-center gap-2 text-sm aria-[current=page]:underline"
            >
              <UserRound size={18} />
              {session ? 'My account' : 'Sign in'}
            </NavLink>
            <ThemeButton {...themeProps} />
          </div>
        </>
      )}
      {panel === 'search' && <SearchOverlay />}
    </dialog>
  );
}

function NavActions({
  openPanel,
  ...themeProps
}: ThemeProps & { openPanel: (panel: Panel) => void }) {
  const { session } = useAuth();
  const AccountIcon = session ? UserRoundCheck : UserRound;
  const { count: quantity, openBag } = useCart();
  return (
    <div className="flex items-center justify-self-end">
      <button
        className="icon-button"
        type="button"
        aria-label="Search"
        aria-haspopup="dialog"
        onClick={() => openPanel('search')}
      >
        <Search size={21} />
      </button>
      <NavLink
        className="icon-button hidden aria-[current=page]:bg-background lg:inline-flex"
        aria-label={session ? 'My account' : 'Sign in'}
        to={session ? pages.account.path : '/login'}
      >
        <AccountIcon size={21} />
      </NavLink>
      <button
        className="icon-button relative"
        type="button"
        aria-label={`Shopping bag, ${quantity} ${quantity === 1 ? 'item' : 'items'}`}
        aria-haspopup="dialog"
        onClick={openBag}
      >
        <ShoppingBag size={21} />
        <span
          aria-hidden="true"
          className="absolute top-0.5 right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[0.625rem] font-bold text-on-primary"
        >
          {quantity}
        </span>
      </button>
      <div className="ml-2 hidden border-l border-border pl-2 lg:flex">
        <ThemeButton {...themeProps} />
      </div>
    </div>
  );
}

export function SiteHeader(props: ThemeProps) {
  const [panel, setPanel] = useState<Panel | null>(null);

  return (
    <header className="storefront-header sticky top-0 z-30 border-b border-border bg-surface">
      <div className="grid min-h-18 grid-cols-[1fr_auto_1fr] items-center px-gutter lg:min-h-22">
        <button
          className="icon-button -ml-2 justify-self-start lg:hidden"
          aria-label="Open menu"
          aria-haspopup="dialog"
          type="button"
          onClick={() => setPanel('menu')}
        >
          <Menu size={22} />
        </button>
        <Link
          to="/"
          className="justify-self-center font-display text-3xl font-semibold tracking-tight text-secondary lg:justify-self-start lg:text-4xl"
        >
          Sparkora
        </Link>
        <NavLinks />
        <NavActions {...props} openPanel={setPanel} />
      </div>
      {panel && <HeaderDialog panel={panel} {...props} onClose={() => setPanel(null)} />}
    </header>
  );
}
