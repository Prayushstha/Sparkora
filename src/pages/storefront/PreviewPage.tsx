import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { pages, type Page } from '../../constants/navigation';

export function PreviewPage({ page }: { page: Page }) {
  const related = page === pages.home ? pages.about : pages.home;
  return (
    <section className="mx-auto max-w-2xl px-gutter py-section text-center">
      <title>{page === pages.home ? 'Sparkora' : `${page.title} · Sparkora`}</title>
      <h1>{page.title}</h1>
      <p className="mt-4 text-muted">{page.description}</p>
      <Link
        className="mt-5 inline-flex min-h-control items-center gap-1 text-sm font-semibold text-primary underline underline-offset-4"
        to={related.path}
      >
        {related === pages.home ? 'Return home' : related.title}
        <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
