import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="px-gutter py-section text-center">
      <title>Page not found · Sparkora</title>
      <h1>404 — Page not found</h1>
      <Link className="button mt-6" to="/">
        Return home
      </Link>
    </section>
  );
}
