import { useState } from 'react';
import { useAuth } from '../auth/useAuth';
const sections = [
  {
    title: 'Contact information',
    fields: [
      { name: 'name', label: 'Full name', type: 'text' },
      { name: 'phone', label: 'Phone number', type: 'tel' },
      { name: 'email', label: 'Email address', type: 'email' },
    ],
  },
  {
    title: 'Delivery address',
    fields: [
      { name: 'address', label: 'Street address or area', type: 'text' },
      { name: 'city', label: 'City or municipality', type: 'text' },
      { name: 'district', label: 'District', type: 'text' },
    ],
  },
] as const;

export type FieldName = (typeof sections)[number]['fields'][number]['name'];
export type Errors = Partial<Record<FieldName | 'payment', string>>;

export function CustomerFields({ errors }: { errors: Errors }) {
  const addresses = useAuth().session?.addresses ?? [];
  const [addressId, setAddressId] = useState('');
  const saved = addresses.find((entry) => entry.id === addressId);
  return (
    <>
      {sections.map(({ title, fields }) => (
        <fieldset key={title} className="grid min-w-0 gap-5 sm:grid-cols-2">
          <legend className="mb-5 font-display text-subheading font-semibold">{title}</legend>
          {title === 'Delivery address' && addresses.length > 0 && (
            <label className="text-sm font-medium sm:col-span-2">
              Saved address
              <select
                className="field mt-1.5"
                name="savedAddress"
                value={addressId}
                onChange={(event) => setAddressId(event.target.value)}
              >
                <option value="">Enter a new address</option>
                {addresses.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.label} · {entry.city}
                  </option>
                ))}
              </select>
            </label>
          )}
          {fields.map(({ name, label, type }) => {
            const error = errors[name];
            return (
              <div
                key={name + (title === 'Delivery address' ? addressId : '')}
                className={name === 'name' || name === 'address' ? 'sm:col-span-2' : ''}
              >
                <label htmlFor={name} className="text-sm font-medium">
                  {label}
                  {name === 'email' && ' (optional)'}
                </label>
                <input
                  defaultValue={
                    name === 'address' || name === 'city' || name === 'district'
                      ? saved?.[name]
                      : undefined
                  }
                  id={name}
                  name={name}
                  type={type}
                  required={name !== 'email'}
                  maxLength={160}
                  className="field mt-1.5 scroll-mt-36"
                  aria-invalid={!!error}
                  aria-describedby={error ? `${name}-error` : undefined}
                />
                {error && (
                  <p className="feedback mt-2" role="alert" id={`${name}-error`}>
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </fieldset>
      ))}
    </>
  );
}
