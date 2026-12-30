import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { AuthField } from './AuthField';
import { validateAuth, type AuthMode, type AuthErrors } from './validation';

const actions = {
  login: 'Sign in',
  register: 'Create account',
  recover: 'Continue to demo reset',
  reset: 'Simulate password reset',
};

interface AuthFormProps {
  mode: AuthMode;
  onSuccess: (name?: string) => void;
}

export function AuthForm({ mode, onSuccess }: AuthFormProps) {
  const [errors, setErrors] = useState<AuthErrors>({});
  const confirm = mode === 'register' || mode === 'reset';

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const issues = validateAuth(mode, values);
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const name = mode === 'register' ? String(values.get('name')).trim() : undefined;
    form.reset();
    onSuccess(name);
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      autoComplete="off"
      className="mt-7 space-y-5"
      onChange={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement) {
          setErrors((current) => ({
            ...current,
            [field.name]: undefined,
            ...(field.name === 'password' ? { confirm: undefined } : {}),
          }));
        }
      }}
    >
      {mode === 'register' && <AuthField name="name" label="Full name" error={errors.name} />}
      {mode !== 'reset' && <AuthField name="email" label="Email address" error={errors.email} />}
      {mode !== 'recover' && (
        <AuthField
          name="password"
          label={mode === 'reset' ? 'New password' : 'Password'}
          error={errors.password}
        />
      )}
      {confirm && <AuthField name="confirm" label="Confirm password" error={errors.confirm} />}
      {mode === 'login' && (
        <div className="text-right">
          <Link
            className="text-sm font-semibold text-primary underline underline-offset-4"
            to="/forgot-password"
          >
            Forgot password?
          </Link>
        </div>
      )}
      <button type="submit" className="button w-full">
        {actions[mode]}
      </button>
    </form>
  );
}
