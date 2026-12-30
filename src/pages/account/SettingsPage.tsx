import { useState, type FormEvent } from 'react';
import { deliveries } from '../../data/checkout';
import { useAccount } from '../../features/auth/useAuth';

export function SettingsPage() {
  const { account, updateAccount } = useAccount();
  const [status, setStatus] = useState<'idle' | 'error' | 'saved'>('idle');
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const displayName = String(form.get('displayName') ?? '').trim();
    if (!/\p{L}/u.test(displayName)) {
      setStatus('error');
      event.currentTarget.querySelector('input')?.focus();
      return;
    }
    const delivery = deliveries.find((option) => option.id === form.get('delivery'));
    if (!delivery) return;
    updateAccount({ displayName, delivery });
    setStatus('saved');
  }
  return (
    <>
      <title>Settings · Sparkora</title>
      <h1 className="text-section">Settings</h1>
      <p className="mt-2 text-sm text-muted">Use a fictional display name for this demo.</p>
      <form
        className="mt-7 max-w-lg space-y-5"
        autoComplete="off"
        onSubmit={save}
        noValidate
        onChange={() => setStatus('idle')}
      >
        <label className="block text-sm font-semibold">
          Display name
          <input
            className="field mt-2 font-normal"
            name="displayName"
            maxLength={80}
            defaultValue={account.displayName}
            required
            aria-invalid={status === 'error'}
            aria-describedby={status === 'error' ? 'name-error' : undefined}
          />
        </label>
        {status === 'error' && (
          <p id="name-error" className="feedback" role="alert">
            Enter a display name using letters.
          </p>
        )}
        <label className="block text-sm font-semibold">
          Preferred delivery
          <select
            className="field mt-2 font-normal"
            name="delivery"
            defaultValue={account.delivery.id}
          >
            {deliveries.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <button className="button" type="submit">
          Save changes
        </button>
        {status === 'saved' && (
          <p role="status" className="text-sm text-success">
            Settings saved for this session.
          </p>
        )}
      </form>
    </>
  );
}
