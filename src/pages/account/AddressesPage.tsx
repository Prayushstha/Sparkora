import { Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAccount } from '../../features/auth/useAuth';
import type { SavedAddress } from '../../types/account';

const fields = [
  { key: 'label', label: 'Address label' },
  { key: 'address', label: 'Street address or area' },
  { key: 'city', label: 'City or municipality' },
  { key: 'district', label: 'District' },
] as const;

function AddressForm({ entry, close }: { entry: SavedAddress | null; close: () => void }) {
  const { account, updateAccount } = useAccount();
  const [error, setError] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (field: string) => String(form.get(field) ?? '').trim();
    const invalid = fields.find(({ key }) =>
      key === 'address' ? value(key).length < 3 : !/\p{L}/u.test(value(key)),
    );
    if (invalid) {
      setError(invalid.key);
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${invalid.key}"]`)?.focus();
      return;
    }
    const saved = {
      id: entry?.id ?? String(Date.now()),
      label: value('label'),
      address: value('address'),
      city: value('city'),
      district: value('district'),
    };
    updateAccount({
      addresses: entry
        ? account.addresses.map((item) => (item.id === entry.id ? saved : item))
        : [...account.addresses, saved],
    });
    close();
  }
  return (
    <form
      className="mt-6 max-w-lg space-y-4"
      autoComplete="off"
      noValidate
      onSubmit={submit}
      onChange={() => setError('')}
    >
      <h2 className="text-subheading">{entry ? 'Edit address' : 'Add address'}</h2>
      {fields.map(({ key, label }) => (
        <div key={key}>
          <label className="block text-sm font-medium">
            {label}
            <input
              name={key}
              className="field mt-1 scroll-mt-36 font-normal"
              defaultValue={entry?.[key]}
              required
              maxLength={key === 'label' ? 40 : 160}
              aria-invalid={error === key}
              aria-describedby={error === key ? 'address-error' : undefined}
            />
          </label>
          {error === key && (
            <p role="alert" id="address-error" className="feedback mt-2">
              {key === 'address'
                ? 'Enter at least three characters.'
                : `Enter a valid ${label.toLowerCase()}.`}
            </p>
          )}
        </div>
      ))}
      <div className="flex gap-6">
        <button className="button">Save address</button>
        <button type="button" className="cursor-pointer text-sm underline" onClick={close}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export function AddressesPage() {
  const { account, updateAccount } = useAccount();
  const [editing, setEditing] = useState<SavedAddress | null | undefined>();
  const [removing, setRemoving] = useState<string>();
  return (
    <>
      <title>Saved addresses · Sparkora</title>
      <h1 className="text-section">Saved addresses</h1>
      <p className="mt-2 text-sm text-muted">
        Use fictional addresses only. Choose a saved address at checkout.
      </p>
      {editing !== undefined ? (
        <AddressForm entry={editing} close={() => setEditing(undefined)} />
      ) : (
        <>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {account.addresses.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div className="min-w-0 break-words">
                  <h2 className="text-subheading">{item.label}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {item.address}, {item.city}, {item.district}
                  </p>
                </div>
                {removing === item.id ? (
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span>Delete this address?</span>
                    <button
                      className="min-h-control cursor-pointer font-semibold text-danger"
                      onClick={() => {
                        updateAccount({
                          addresses: account.addresses.filter((address) => address.id !== item.id),
                        });
                        setRemoving(undefined);
                      }}
                    >
                      Confirm delete
                    </button>
                    <button
                      className="min-h-control cursor-pointer underline"
                      onClick={() => setRemoving(undefined)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-5 text-sm">
                    <button
                      className="min-h-control cursor-pointer underline"
                      onClick={() => {
                        setRemoving(undefined);
                        setEditing(item);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="min-h-control cursor-pointer text-danger"
                      onClick={() => setRemoving(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {!account.addresses.length && <p className="mt-6 text-muted">No saved addresses yet.</p>}
          <button
            className="button mt-6"
            onClick={() => {
              setRemoving(undefined);
              setEditing(null);
            }}
          >
            <Plus size={16} />
            Add address
          </button>
        </>
      )}
    </>
  );
}
