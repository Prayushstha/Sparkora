import { ChevronRight, Search, X } from 'lucide-react';
import { Link, useLocation, useMatch, useNavigate, useParams, useSearchParams } from 'react-router';
import {
  catalogueUrl,
  clearFilters,
  getResults,
  readFilters,
  sortLabels,
  type Filters,
} from '../../features/catalogue/catalogue';
import { FilterForm, MobileFilters } from '../../features/catalogue/Filters';
import { ProductCard } from '../../features/products/ProductCard';
import type { Storefront } from '../../features/products/useStorefront';
import { NotFoundPage } from '../errors/NotFoundPage';

export function CataloguePage({ data }: { data: Storefront }) {
  const { category } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const search = Boolean(useMatch('/search'));
  const { key } = useLocation();
  const filters = readFilters(params, category);
  const selected = data.categories.find((item) => item.slug === filters.category);
  if (filters.category && !selected) return <NotFoundPage />;
  const heading = search ? 'Search results' : (selected?.name ?? 'Shop all');
  const { items, total, page, pages } = getResults(data.products, filters);
  const url = (changes: Partial<Filters>) =>
    catalogueUrl({ ...filters, page: 1, ...changes }, search);
  const apply = (changes: Partial<Filters>) => navigate(url(changes));
  const formProps = {
    categories: data.categories,
    brands: [...new Set(data.products.map((item) => item.brand))].sort(),
    filters,
    apply,
  };
  const chips: { label: string; remove: Partial<Filters> }[] = [];
  if (selected) chips.push({ label: selected.name, remove: { category: '' } });
  for (const brand of new Set(filters.brands))
    chips.push({ label: brand, remove: { brands: filters.brands.filter((b) => b !== brand) } });
  if (filters.min || filters.max)
    chips.push({
      label: `NPR ${filters.min || '0'} – ${filters.max || 'Any'}`,
      remove: { min: '', max: '' },
    });
  if (filters.stock)
    chips.push({
      label: filters.stock === 'in' ? 'In stock' : 'Out of stock',
      remove: { stock: '' },
    });
  return (
    <div className="min-w-0 self-stretch bg-surface">
      <title>{heading} · Sparkora</title>
      <CatalogueBanner key={key} heading={heading} filters={filters} search={search} />
      <div className="grid gap-9 px-gutter py-7 lg:grid-cols-[15rem_minmax(0,1fr)] xl:gap-14">
        <aside aria-label="Product filters" className="hidden border-r border-border pr-6 lg:block">
          <h2 className="mb-6 flex min-h-control items-center gap-3 text-subheading">Filters</h2>
          <FilterForm key={key} {...formProps} />
        </aside>
        <section className="min-w-0" aria-label="Products">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <MobileFilters key={key} {...formProps} />
            <p
              role="status"
              className="order-last w-full min-w-0 text-sm break-words text-muted sm:order-none sm:w-auto"
            >
              {total} {total === 1 ? 'product' : 'products'}
              {filters.query && ` for “${filters.query}”`}
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="hidden md:inline">Sort by</span>
              <select
                aria-label="Sort by"
                className="field w-auto py-1 pl-2 text-sm"
                value={filters.sort}
                onChange={(event) => apply({ sort: event.target.value })}
              >
                {Object.entries(sortLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="my-5 flex flex-wrap items-center gap-2 text-sm empty:mb-0">
            {filters.query && (
              <Link
                className="inline-flex items-center gap-1 underline"
                to={catalogueUrl({ ...filters, query: '', page: 1 }, false)}
              >
                Clear search
                <X size={14} />
              </Link>
            )}
            {chips.map(({ label, remove }, index) => (
              <Link
                key={index}
                className="inline-flex max-w-full items-center gap-2 rounded-control bg-background px-3 py-2 break-all"
                aria-label={`Remove ${label}`}
                to={url(remove)}
              >
                {label}
                <X size={14} />
              </Link>
            ))}
            {chips.length > 0 && (
              <Link className="px-2 underline" to={url(clearFilters)}>
                Clear filters
              </Link>
            )}
          </div>
          {total === 0 ? (
            <div className="feedback" data-state="empty">
              <h2 className="text-foreground">No products found</h2>
              <p className="my-5">Try another name or remove a filter.</p>
              <Link className="button" to="/shop">
                View all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:gap-x-7">
              {items.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-10 flex justify-center gap-2">
              {Array.from({ length: pages }, (_, i) => (
                <Link
                  key={i}
                  aria-label={`Page ${i + 1}`}
                  aria-current={page === i + 1 ? 'page' : undefined}
                  className="icon-button border border-border aria-[current=page]:bg-primary aria-[current=page]:text-on-primary"
                  to={url({ page: i + 1 })}
                >
                  {i + 1}
                </Link>
              ))}
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}

function CatalogueBanner({
  heading,
  filters,
  search,
}: {
  heading: string;
  filters: Filters;
  search: boolean;
}) {
  const navigate = useNavigate();
  return (
    <section className="flex flex-wrap items-end justify-between gap-5 bg-background px-gutter py-8">
      <div>
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <ChevronRight size={14} />
          {(filters.category || search) && (
            <>
              <Link to="/shop" className="hover:underline">
                Shop
              </Link>
              <ChevronRight size={14} />
            </>
          )}
          <span aria-current="page">{heading}</span>
        </nav>
        <h1>{heading}</h1>
        <p className="mt-2 text-sm text-muted">
          Preview catalogue · Sample prices and availability
        </p>
      </div>
      <form
        role="search"
        className="field max-w-md py-0 pr-1"
        onSubmit={(event) => {
          event.preventDefault();
          const query = String(new FormData(event.currentTarget).get('q')).trim();
          navigate(catalogueUrl({ ...filters, query, page: 1 }, Boolean(query)));
        }}
      >
        <input
          className="min-w-0 flex-1 py-2"
          type="search"
          name="q"
          aria-label="Search products and brands"
          placeholder="Search products and brands"
          defaultValue={filters.query}
        />
        <button className="icon-button" aria-label="Submit search">
          <Search size={19} />
        </button>
      </form>
    </section>
  );
}
