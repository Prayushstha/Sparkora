import { useState, type FormEvent } from 'react';
import { permissions } from '../../services/retailService';
import { useRetail } from '../../features/retail/useRetail';
import { EditorActions, Filter, Search, Table } from '../../features/retail/Controls';
import type { Role } from '../../types/retail';

const roles = Object.keys(permissions) as Role[];
export function StaffPage() {
  const { branches, branchId, data, setData } = useRetail();
  const [edit, setEdit] = useState('');
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [notice, setNotice] = useState('');
  const selected = data.staff.find((row) => row.id === edit);
  const rows = data.staff.filter(
    (person) =>
      (!branchId || person.branch === branchId) &&
      (!role || person.role === role) &&
      person.name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nextRole = roles.find((item) => item === form.get('role'));
    const branch = branches.find((row) => row.id === form.get('assignment'));
    if (!branch || !nextRole) return;
    setData((current) => ({
      ...current,
      staff: current.staff.map((person) =>
        person.id === edit ? { ...person, role: nextRole, branch: branch.id } : person,
      ),
    }));
    setNotice(selected?.name + ' assigned to ' + branch.name + ' as ' + nextRole + '.');
    setEdit('');
  }
  return (
    <>
      <p>Permissions illustrate sample roles only. All demo routes are open.</p>
      {selected ? (
        <form className="panel editor" onSubmit={save}>
          <h2>{selected.name}</h2>
          <label>
            Assigned branch
            <select className="field" name="assignment" defaultValue={selected.branch}>
              {branches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Role
            <select className="field" name="role" defaultValue={selected.role}>
              {roles.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <EditorActions cancel={() => setEdit('')} />
        </form>
      ) : (
        <>
          {notice && (
            <p role="status" className="break-words">
              {notice}
            </p>
          )}
          <div className="filters">
            <Search value={search} change={setSearch} />
            <Filter label="Roles" options={roles} value={role} change={setRole} />
          </div>
          <Table
            headers={['Employee', 'Branch', 'Role', 'Sample permissions', 'Action']}
            empty={!rows.length}
          >
            {rows.map((person) => (
              <tr key={person.id}>
                <td>{person.name}</td>
                <td>{branches.find((branch) => branch.id === person.branch)?.name}</td>
                <td>{person.role}</td>
                <td>{permissions[person.role]}</td>
                <td>
                  <button className="action" onClick={() => setEdit(person.id)}>
                    Assign
                  </button>
                </td>
              </tr>
            ))}
          </Table>
        </>
      )}
    </>
  );
}
