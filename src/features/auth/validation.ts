export type AuthMode = 'login' | 'register' | 'recover' | 'reset';
export type AuthFieldName = 'name' | 'email' | 'password' | 'confirm';
export type AuthErrors = Partial<Record<AuthFieldName, string>>;

export function validateAuth(mode: AuthMode, values: FormData): AuthErrors {
  const errors: AuthErrors = {};
  const email = String(values.get('email') ?? '').trim();
  const password = String(values.get('password') ?? '');

  if (mode === 'register' && !/\p{L}/u.test(String(values.get('name') ?? ''))) {
    errors.name = 'Enter a name using letters.';
  }
  if (mode !== 'reset' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter an email address such as mira@example.test.';
  }
  if (mode !== 'recover' && (!password.trim() || password.length < 8)) {
    errors.password = 'Use at least 8 characters for your demo password.';
  }
  if (
    (mode === 'register' || mode === 'reset') &&
    (!values.get('confirm') || values.get('confirm') !== password)
  ) {
    errors.confirm = 'Enter the same password in both fields.';
  }
  return errors;
}
