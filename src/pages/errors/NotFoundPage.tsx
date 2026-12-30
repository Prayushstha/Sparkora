import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <main className="px-gutter py-section text-center">
      <h1>404 — Page not found</h1>
      <Link className="button mt-6" to="/">
        Return home
      </Link>
    </main>
  );
}
