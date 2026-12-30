import { Heart, House, LogOut, MapPin, Package, Settings } from 'lucide-react';
import { NavLink, Navigate, Outlet, useLocation, useOutletContext } from 'react-router';
import { useAuth } from '../features/auth/useAuth';
import type { Storefront } from '../features/products/useStorefront';

const links = [
  { path: '/account', label: 'Overview', icon: House },
  { path: '/account/orders', label: 'My orders', icon: Package },
  { path: '/account/addresses', label: 'Saved addresses', icon: MapPin },
  { path: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { path: '/account/settings', label: 'Settings', icon: Settings },
];

export function AccountLayout() {
  const { session, signOut } = useAuth();
  const { pathname } = useLocation();
  const storefront = useOutletContext<Storefront>();
  if (!session) return <Navigate to="/login" replace state={{ returnTo: pathname }} />;
  return (
    <div className="min-w-0 self-stretch bg-surface">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-gutter py-7 md:py-14 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
        <aside className="border-b border-border pb-5 lg:border-r lg:border-b-0 lg:pr-5">
          <p className="mb-4 font-display text-3xl font-semibold text-secondary">My account</p>
          <nav
            aria-label="Account"
            className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1"
          >
            {links.map(({ path, label, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/account'}
                className="flex min-h-control items-center gap-2 rounded-control px-2 text-sm hover:bg-background aria-[current=page]:bg-background aria-[current=page]:font-bold sm:px-3"
              >
                <Icon size={17} className="shrink-0" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
            <button
              onClick={signOut}
              className="flex min-h-control cursor-pointer items-center gap-2 rounded-control px-2 text-sm hover:bg-background sm:px-3 lg:mt-4"
            >
              <LogOut size={17} />
              Sign out
            </button>
          </nav>
          <p className="mt-5 hidden text-xs leading-relaxed text-muted lg:block">
            Demo changes last until you sign out or refresh.
          </p>
        </aside>
        <section className="min-w-0">
          <Outlet context={storefront} />
          <p className="mt-8 text-xs text-muted lg:hidden">
            Demo changes last until you sign out or refresh.
          </p>
        </section>
      </div>
    </div>
  );
}
