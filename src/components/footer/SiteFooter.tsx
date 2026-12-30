import { MapPin } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import { pages } from '../../constants/navigation';

const groups = [
  { heading: 'Explore', links: [pages.shop, pages.brands, pages.about] },
  { heading: 'Customer care', links: [pages.account, pages.contact, pages.policies] },
];

export function SiteFooter() {
  return (
    <footer className="bg-footer px-gutter pt-10 pb-6 text-sm text-on-footer lg:pt-14">
      <div className="grid grid-cols-2 gap-x-5 gap-y-8 pb-9 lg:grid-cols-[2fr_1fr_1.3fr_1.3fr]">
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="font-display text-4xl font-semibold tracking-tight">
            Sparkora
          </Link>
          <p className="mt-2 text-on-footer/80">Multi-brand beauty retailer</p>
        </div>
        {groups.map(({ heading, links }) => (
          <nav key={heading} aria-label={heading} className="flex flex-col items-start">
            <h2 className="mb-3 font-sans text-sm font-bold">{heading}</h2>
            {links.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                className="py-2 text-on-footer/85 underline-offset-4 hover:underline aria-[current=page]:underline"
              >
                {label}
              </NavLink>
            ))}
          </nav>
        ))}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-3 font-sans text-sm font-bold">Visit Sparkora</h2>
          <Link
            className="inline-flex items-center gap-2 py-2 underline-offset-4 hover:underline"
            to={pages.stores.path}
          >
            <MapPin size={16} aria-hidden="true" />
            Our stores
          </Link>
          <p className="mt-1 max-w-64 text-sm leading-relaxed text-on-footer/80">
            Branch locations and contact details are awaiting confirmation.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-on-footer/25 pt-5 text-xs text-on-footer/80">
        <small className="text-xs">© {new Date().getFullYear()} Sparkora</small>
        <Link className="underline" to="/admin">
          Admin demo
        </Link>
        <Link className="underline" to="/seller">
          Seller demo
        </Link>
      </div>
    </footer>
  );
}
