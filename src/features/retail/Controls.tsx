import type { ReactNode } from 'react';
export function Table({
  headers,
  children,
  empty,
}: {
  headers: string[];
  children: ReactNode;
  empty: boolean;
}) {
  return (
    <div tabIndex={0} className="overflow-x-auto rounded-panel border border-border bg-surface">
      <table>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
      {empty && <p className="p-5 text-muted">No matching records.</p>}
    </div>
  );
}
export function Filter({
  label,
  options,
  value,
  change,
}: {
  label: string;
  options: string[];
  value: string;
  change: (value: string) => void;
}) {
  return (
    <select
      className="field"
      aria-label={label}
      value={value}
      onChange={(event) => change(event.target.value)}
    >
      <option value="">All {label.toLowerCase()}</option>
      {options.map((item) => (
        <option key={item}>{item}</option>
      ))}
    </select>
  );
}
export function Search({ value, change }: { value: string; change: (text: string) => void }) {
  return (
    <input
      type="search"
      aria-label="Search records"
      className="field"
      placeholder="Search records"
      value={value}
      onChange={(event) => change(event.target.value)}
    />
  );
}
export function EditorActions({ cancel }: { cancel: () => void }) {
  return (
    <div className="flex gap-5">
      <button className="button">Save changes</button>
      <button type="button" className="action" onClick={cancel}>
        Cancel
      </button>
    </div>
  );
}
