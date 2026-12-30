import { MapPin, Clock, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useBranches } from '../../features/branches/useBranches';

export function StoresPage() {
  const { branches } = useBranches();
  const [search, setSearch] = useState('');
  const results = branches.filter((row) =>
    (row.name + ' ' + row.location).toLowerCase().includes(search.trim().toLowerCase()),
  );
  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 px-gutter py-section">
      <title>Our stores · Sparkora</title>
      <h1>Our stores</h1>
      <p className="mt-3 text-muted">
        These are fictional branches. Actual locations and opening hours await confirmation.
      </p>
      <label className="mt-7 block max-w-md text-sm font-semibold">
        Search by branch or city
        <input
          type="search"
          className="field mt-2 font-normal"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      <ul className="my-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {results.map((branch) => (
          <li
            key={branch.id}
            className="space-y-4 rounded-panel border border-border bg-surface p-6 text-sm break-words"
          >
            <span className="text-xs font-bold tracking-widest text-primary uppercase">
              Sample branch
            </span>
            <h2 className="mt-2 text-subheading">{branch.name}</h2>
            <p className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0" />
              {branch.location}
            </p>
            <p className="flex items-center gap-3">
              <Clock size={17} />
              {branch.hours ?? 'Hours pending confirmation'}
            </p>
            <p className="flex items-center gap-3">
              <Phone size={17} />
              {branch.contact ?? 'Contact details pending'}
            </p>
            <Link
              className="inline-block font-semibold underline underline-offset-4"
              to={'/contact?branch=' + branch.id}
            >
              Ask about this branch
            </Link>
          </li>
        ))}
      </ul>
      {!results.length && (
        <p role="status">
          No matching branches.{' '}
          <button className="cursor-pointer underline" onClick={() => setSearch('')}>
            Clear search
          </button>
        </p>
      )}
    </section>
  );
}
