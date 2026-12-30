import { ArrowUpRight, Search, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { pages } from '../../constants/navigation';
import { matchesSearch } from '../../features/catalogue/catalogue';
import { useStorefront } from '../../features/products/useStorefront';

export function SearchOverlay() {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { data, failed } = useStorefront();
  const term = query.trim().toLowerCase();
  const matches = Object.values(pages).filter(({ label, title }) =>
    `${label} ${title}`.toLowerCase().includes(term),
  );
  const products = data?.products.filter((item) => matchesSearch(item, term)) ?? [];
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        navigate(term ? `/search?${new URLSearchParams({ q: query.trim() })}` : '/shop');
      }}
    >
      <div className="field gap-0 py-0 pr-1">
        <input
          ref={input}
          type="search"
          aria-label="Search products, brands and pages"
          placeholder="Products, brands or pages"
          className="min-w-0 flex-1 py-2"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button
            type="button"
            className="icon-button"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              input.current?.focus();
            }}
          >
            <X size={16} />
          </button>
        )}
        <button type="submit" className="icon-button" aria-label="Submit search">
          <Search size={18} />
        </button>
      </div>
      {term && (
        <>
          <p role="status" className="feedback mt-4">
            {failed
              ? 'Products could not be loaded.'
              : !data
                ? 'Searching…'
                : products.length
                  ? `${products.length} matching ${products.length === 1 ? 'product' : 'products'}`
                  : 'No products found. Try another name or brand.'}
          </p>
          {products.slice(0, 4).map((product) => (
            <Link
              key={product.slug}
              className="flex min-h-control items-center justify-between gap-4 border-b border-border py-2 text-sm hover:underline"
              to={`/product/${product.slug}`}
            >
              {product.name}
              <span className="text-xs text-muted">{product.brand}</span>
            </Link>
          ))}
          {products.length > 0 && <button className="button mt-4 w-full">View all results</button>}
        </>
      )}
      {matches.length > 0 && <p className="feedback mt-5">Pages</p>}
      {matches.map(({ path, label }) => (
        <Link
          key={path}
          to={path}
          className="flex min-h-control items-center justify-between border-b border-border text-sm hover:underline"
        >
          {label}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      ))}
    </form>
  );
}
