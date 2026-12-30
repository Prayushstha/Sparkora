import { useState, type FormEvent } from 'react';
import { useBranches } from '../../features/branches/useBranches';
import { useRetail } from '../../features/retail/useRetail';
import { EditorActions, Search } from '../../features/retail/Controls';
import { formatNpr } from '../../features/products/samples';
import { revenue } from '../../services/retailService';
import type { Branch } from '../../types/branch';

export function BranchesPage() {
  const { branches, saveBranch } = useBranches();
  const { data } = useRetail();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Branch | null>();
  const [error, setError] = useState('');
  const rows = branches.filter((row) =>
    (row.name + ' ' + row.location).toLowerCase().includes(search.trim().toLowerCase()),
  );
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name')).trim();
    const location = String(form.get('location')).trim();
    if (!name || !location) {
      setError('Enter a branch name and city.');
      return;
    }
    if (
      branches.some(
        (row) => row.id !== editing?.id && row.name.toLowerCase() === name.toLowerCase(),
      )
    ) {
      setError('Choose a unique branch name.');
      return;
    }
    saveBranch({
      ...editing,
      id: editing?.id ?? 'sample-' + (branches.length + 1),
      name,
      location,
    });
    setEditing(undefined);
    setSearch('');
    setError('');
  }
  if (editing !== undefined)
    return (
      <form className="panel editor" onSubmit={save}>
        <h2>{editing ? 'Edit branch' : 'Add branch'}</h2>
        <p>Use fictional names and cities. These appear in the store locator during this visit.</p>
        <label>
          Branch name
          <input
            className="field"
            name="name"
            defaultValue={editing?.name}
            required
            maxLength={48}
          />
        </label>
        <label>
          City
          <input
            className="field"
            name="location"
            defaultValue={editing?.location}
            required
            maxLength={48}
          />
        </label>
        {error && (
          <p className="feedback" role="alert">
            {error}
          </p>
        )}
        <EditorActions
          cancel={() => {
            setEditing(undefined);
            setError('');
          }}
        />
      </form>
    );
  return (
    <>
      <div className="flex flex-wrap gap-4">
        <div className="min-w-0 flex-1 basis-52">
          <Search value={search} change={setSearch} />
        </div>
        <button className="button" onClick={() => setEditing(null)}>
          Add branch
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((row) => {
          const orders = data.orders.filter((item) => item.branch === row.id);
          return (
            <section className="panel space-y-3 break-words" key={row.id}>
              <h2>{row.name}</h2>
              <p>{row.location} · Sample branch</p>
              <details>
                <summary className="action">Branch details</summary>
                <p>
                  {data.staff.filter((person) => person.branch === row.id).length} staff members
                </p>
                <p>
                  {orders.length} orders · {formatNpr(revenue(orders))} delivered
                </p>
                <p>{row.hours ?? 'Hours pending confirmation'}</p>
                <p>{row.contact ?? 'Contact details pending'}</p>
              </details>
              <button className="action" onClick={() => setEditing(row)}>
                Edit branch
              </button>
            </section>
          );
        })}
      </div>
      {!rows.length && <p>No matching branches.</p>}
    </>
  );
}
