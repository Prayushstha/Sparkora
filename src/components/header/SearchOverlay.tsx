import { ArrowUpRight, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { pages } from '../../constants/navigation';

export function SearchOverlay() {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const matches = Object.values(pages).filter(({ label, title }) =>
    `${label} ${title}`.toLowerCase().includes(term),
  );
  return (
    <div role="search">
      <label className="field">
        <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
        <input
          type="search"
          aria-label="Search pages"
          placeholder="Search pages"
          className="min-w-0 flex-1"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <p role="status" className="feedback mt-4">
        {matches.length
          ? `${matches.length} ${matches.length === 1 ? 'page' : 'pages'}`
          : 'No pages found. Try a different name.'}
      </p>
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
    </div>
  );
}
