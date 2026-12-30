import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router';
import { AuthForm } from '../../features/auth/AuthForm';
import { useAuth } from '../../features/auth/useAuth';
import type { AuthMode } from '../../features/auth/validation';

const screens = {
  login: {
    title: 'Welcome back',
    description:
      'Use any fictional email and a made-up password of at least 8 characters for this demo.',
  },
  register: {
    title: 'Create an account',
    description:
      'Use a fictional name, email and password of at least 8 characters. This demo lasts until you sign out or refresh.',
  },
  recover: {
    title: 'Forgot password?',
    description: 'Enter a fictional email to preview password recovery. No email will be sent.',
  },
  reset: {
    title: 'Choose a new password',
    description: 'Use at least 8 characters. This simulation won’t change or save a real password.',
  },
  complete: {
    title: 'Reset simulated',
    description: 'No password was saved. You can now return to the demo sign-in.',
  },
};

export function AuthPage({ mode }: { mode: Exclude<AuthMode, 'reset'> }) {
  const { session, signIn } = useAuth();
  const { state } = useLocation();
  const returnTo =
    typeof state?.returnTo === 'string' &&
    /^\/account(?:\/(?:orders(?:\/[\w-]+)?|addresses|wishlist|settings))?$/.test(state.returnTo)
      ? state.returnTo
      : '/account';
  const save =
    returnTo === '/account/wishlist' && typeof state?.save === 'string' ? state.save : undefined;
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<AuthMode | 'complete'>(mode);
  useEffect(() => {
    if (step !== mode) heading.current?.focus();
  }, [mode, step]);
  if (session) return <Navigate to={returnTo} replace />;

  function success(name?: string) {
    if (step === 'recover' || step === 'reset') {
      setStep(step === 'recover' ? 'reset' : 'complete');
      return;
    }
    signIn(name, save);
  }
  const screen = screens[step];
  return (
    <section className="mx-auto w-full max-w-xl min-w-0 px-4 py-10 sm:py-16">
      <title>{screen.title} · Sparkora</title>
      <div className="rounded-panel border border-border bg-surface px-5 py-8 sm:p-12">
        <h1
          ref={heading}
          tabIndex={-1}
          className="scroll-mt-32 text-section text-secondary focus:outline-none"
        >
          {screen.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">{screen.description}</p>
        {save && (
          <p className="mt-3 text-sm text-primary">Sign in to save this item to your wishlist.</p>
        )}
        {step !== 'complete' && <AuthForm key={step} mode={step} onSuccess={success} />}
        <p className="mt-6 border-t border-border pt-5 text-center text-sm">
          {step === 'login'
            ? 'New to Sparkora? '
            : step === 'register'
              ? 'Already have an account? '
              : ''}
          <Link
            className="font-semibold text-primary underline underline-offset-4"
            state={{ returnTo, save }}
            to={step === 'login' ? '/register' : '/login'}
          >
            {step === 'login'
              ? 'Create an account'
              : step === 'register'
                ? 'Sign in'
                : 'Back to sign in'}
          </Link>
        </p>
      </div>
    </section>
  );
}
