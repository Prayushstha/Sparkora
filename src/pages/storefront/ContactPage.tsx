import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useBranches } from '../../features/branches/useBranches';

export function ContactPage() {
  const { branches } = useBranches();
  const [params] = useSearchParams();
  const [error, setError] = useState('');
  const [complete, setComplete] = useState(false);
  function validate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const invalid = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea'),
    ).find((input) => !input.checkValidity() || !input.value.trim());
    if (invalid) {
      setComplete(false);
      setError(invalid.name);
      invalid.focus();
      return;
    }
    form.reset();
    setComplete(true);
  }
  return (
    <section className="mx-auto grid w-full max-w-6xl min-w-0 gap-10 px-gutter py-section md:grid-cols-2">
      <title>Contact us · Sparkora</title>
      <div>
        <h1>Contact us</h1>
        <p className="mt-4 text-muted">
          Customer care email, phone number and service hours are pending confirmation.
        </p>
        <Link className="mt-6 inline-block font-semibold underline underline-offset-4" to="/stores">
          Explore our stores
        </Link>
      </div>
      <form
        autoComplete="off"
        className="min-w-0 space-y-5 rounded-panel bg-surface p-5 text-sm sm:p-8"
        noValidate
        onSubmit={validate}
        onChange={() => {
          setError('');
          setComplete(false);
        }}
      >
        <h2 className="text-subheading">Preview an enquiry</h2>
        <p className="text-muted">Use fictional details only. This demo won’t send a message.</p>
        <label className="block">
          Branch
          <select name="branch" className="field mt-1" defaultValue={params.get('branch') ?? ''}>
            <option value="">General enquiry</option>
            {branches.map((row) => (
              <option key={row.id} value={row.id}>
                {row.name} (sample)
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          Name
          <input
            className="field mt-1"
            required
            name="name"
            maxLength={80}
            aria-invalid={error === 'name'}
          />
        </label>
        <label className="block">
          Email
          <input
            className="field mt-1"
            required
            type="email"
            name="email"
            maxLength={160}
            aria-invalid={error === 'email'}
          />
        </label>
        <label className="block">
          Message
          <textarea
            className="field mt-1"
            required
            rows={4}
            name="message"
            maxLength={1500}
            aria-invalid={error === 'message'}
          />
        </label>
        {error && (
          <p className="feedback" role="alert">
            {error === 'email' ? 'Enter a valid email address.' : 'Enter your ' + error + '.'}
          </p>
        )}
        <button className="button">Simulate enquiry</button>
        {complete && (
          <p role="status" className="text-success">
            Enquiry validated. No message was sent.
          </p>
        )}
      </form>
    </section>
  );
}
