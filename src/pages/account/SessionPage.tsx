import { Link, Navigate } from 'react-router';
import { useAuth } from '../../features/auth/useAuth';

export function SessionPage() {
  const { session, signOut } = useAuth();
  if (!session) return <Navigate to="/login" replace />;
  return (
    <section className="mx-auto max-w-2xl min-w-0 px-gutter py-section text-center">
      <title>My account · Sparkora</title>
      <h1 className="break-words text-secondary">Welcome, {session.displayName}</h1>
      <p className="mt-4 text-muted">
        You’re signed in to a demo session. Refreshing the page signs you out.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
        <Link to="/shop" className="button">
          Continue shopping
        </Link>
        <button
          type="button"
          className="min-h-control cursor-pointer text-sm font-semibold underline underline-offset-4"
          onClick={signOut}
        >
          Sign out
        </button>
      </div>
    </section>
  );
}
