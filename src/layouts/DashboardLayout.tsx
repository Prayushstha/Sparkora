import { RetailContext } from '../features/retail/useRetail';
import { useState, useContext } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router';
import {
  LayoutDashboard,
  Boxes,
  ClipboardList,
  ChartColumn,
  Package,
  Menu,
  ChevronDown,
  Store,
  UserRound,
  Users,
} from 'lucide-react';
import { useBranches } from '../features/branches/useBranches';

const sellerLinks = [
  { path: '', title: 'Overview', icon: LayoutDashboard },
  { path: 'products', title: 'Products', icon: Package },
  { path: 'inventory', title: 'Inventory', icon: Boxes },
  { path: 'orders', title: 'Orders', icon: ClipboardList },
  { path: 'sales', title: 'Sales', icon: ChartColumn },
];
export function DashboardLayout({ admin = false }: { admin?: boolean }) {
  const { branches } = useBranches();
  const { orderId } = useParams();
  const retail = useContext(RetailContext);
  const [branchId, setBranchId] = useState(() =>
    admin
      ? ''
      : (retail?.data.orders.find((order) => order.id === orderId)?.branch ?? branches[0].id),
  );
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const base = admin ? '/admin' : '/seller';
  const role = admin ? 'Administration' : 'Seller';
  const links = admin
    ? [
        sellerLinks[0],
        { path: 'branches', title: 'Branches', icon: Store },
        ...sellerLinks.slice(1, 4),
        { path: 'staff', title: 'Staff', icon: Users },
        { path: 'analytics', title: 'Analytics', icon: ChartColumn },
      ]
    : sellerLinks;
  const { pathname } = useLocation();

  const navigate = useNavigate();
  const title = links.find((link) => link.path === pathname.split('/')[2])?.title ?? 'Overview';
  return (
    <div className="desk min-h-svh min-w-0 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)]">
      <title>{title + ' · ' + role + ' · Sparkora'}</title>
      <aside className="bg-footer px-4 py-5 text-on-footer lg:py-8">
        <div className="flex items-center justify-between px-2">
          <Link className="font-display text-4xl font-semibold" to={base}>
            Sparkora
          </Link>
          <button
            aria-label="Toggle navigation"
            aria-expanded={open}
            className="icon-button lg:hidden"
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </button>
        </div>
        <nav aria-label={role} className={(open ? 'block' : 'hidden') + ' mt-6 space-y-1 lg:block'}>
          {links.map(({ path, title, icon: Icon }) => (
            <NavLink
              key={path}
              end={!path}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-control px-3 py-3 hover:bg-on-footer/10 aria-[current=page]:bg-on-footer/15 aria-[current=page]:font-bold"
              to={path ? base + '/' + path : base}
            >
              <Icon size={18} />
              {title}
            </NavLink>
          ))}
          <Link
            className="mt-6 flex items-center gap-3 border-t border-on-footer/25 px-3 py-5"
            to="/"
          >
            <Store size={18} />
            Storefront
          </Link>
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="flex items-center justify-between gap-2 border-b border-border bg-surface px-4 py-3 sm:px-8">
          <div className="min-w-0">
            {admin && ['products', 'branches'].includes(pathname.split('/')[2]) ? (
              <strong>All branches</strong>
            ) : (
              <select
                aria-label="Branch"
                className="field max-w-64"
                value={branchId}
                onChange={(event) => {
                  setBranchId(event.target.value);
                  if (orderId) navigate(base + '/orders');
                }}
              >
                {admin && <option value="">All branches</option>}
                {branches.map((row) => (
                  <option key={row.id} value={row.id}>
                    {row.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div
            className="relative shrink-0"
            onKeyDown={(event) => {
              if (event.key === 'Escape') setMenu(false);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
            }}
          >
            <button
              className="flex min-h-control cursor-pointer items-center gap-2 font-semibold"
              aria-label="User menu"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              <UserRound size={18} />
              <span className="hidden sm:inline">Demo {role}</span>
              <ChevronDown size={15} />
            </button>
            {menu && (
              <div className="absolute right-0 z-10 grid w-52 gap-4 rounded-panel border border-border bg-surface p-5 shadow-surface">
                <strong>Demo {role}</strong>
                <Link to={admin ? '/seller' : '/admin'}>
                  {admin ? 'Seller demo' : 'Admin demo'}
                </Link>
                <Link to="/">Visit storefront</Link>
              </div>
            )}
          </div>
        </header>
        <div className="mx-auto max-w-[96rem] space-y-6 p-4 sm:p-8">
          <div>
            <nav aria-label="Breadcrumb" className="mb-2 flex flex-wrap gap-2 text-xs text-muted">
              <Link to={base}>{role}</Link> /{' '}
              <Link to={base + '/' + (pathname.split('/')[2] ?? '')}>{title}</Link>
              {orderId && ' / Order details'}
            </nav>
            <h1>{orderId ? 'Order details' : title}</h1>
            <p className="mt-2 text-xs text-muted">
              Sample data · December 2026 · Changes reset on refresh
            </p>
          </div>
          <Outlet key={branchId} context={{ branchId, admin }} />
        </div>
      </div>
    </div>
  );
}
