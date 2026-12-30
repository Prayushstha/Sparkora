import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import type { AuthFieldName } from './validation';

interface AuthFieldProps {
  name: AuthFieldName;
  label: string;
  error?: string;
}

export function AuthField({ name, label, error }: AuthFieldProps) {
  const [visible, setVisible] = useState(false);
  const secret = name === 'password' || name === 'confirm';
  const Icon = visible ? EyeOff : Eye;
  const id = `auth-${name}`;
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold" htmlFor={id}>
        {label}
      </label>
      <div className="field py-0 pr-1">
        <input
          id={id}
          name={name}
          type={secret && !visible ? 'password' : name === 'email' ? 'email' : 'text'}
          required
          maxLength={name === 'name' ? 80 : 254}
          autoComplete={secret ? 'new-password' : 'off'}
          spellCheck={false}
          className="min-h-control min-w-0 flex-1 scroll-mt-36"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {secret && (
          <button
            type="button"
            className="icon-button shrink-0 text-muted"
            aria-label={`${visible ? 'Hide' : 'Show'} ${name === 'confirm' ? 'confirmation password' : label.toLowerCase()}`}
            aria-controls={id}
            onClick={() => setVisible(!visible)}
          >
            <Icon size={19} aria-hidden="true" />
          </button>
        )}
      </div>
      {error && (
        <p className="feedback mt-2" role="alert" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
