import { useState, type FormEvent } from 'react';
import { useRetail } from '../../features/retail/useRetail';
import { EditorActions, Filter, Search, Table } from '../../features/retail/Controls';
import { lowLimit } from '../../services/retailService';

function stockLabel(units: number) {
  return !units ? 'Out of stock' : units <= lowLimit ? 'Low stock' : 'In stock';
}
export function InventoryPage() {
  const { inventory, setData } = useRetail();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [edit, setEdit] = useState('');
  const selected = inventory.find((row) => row.key === edit);
  const rows = inventory.filter(
    ({ product, stock, branch }) =>
      (!status || stockLabel(stock.units) === status) &&
      [product.name, product.brand, branch.name]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    const units = Number(new FormData(event.currentTarget).get('units'));
    setData((data) => ({
      ...data,
      stock: { ...data.stock, [edit]: { ...selected.stock, units } },
    }));
    setEdit('');
  }
  if (selected)
    return (
      <form className="panel editor" onSubmit={save}>
        <h2>Adjust stock</h2>
        <p>
          {selected.product.name} · {selected.branch.name}
        </p>
        <label>
          New quantity
          <input
            type="number"
            className="field"
            name="units"
            defaultValue={selected.stock.units}
            required
            min={0}
            max={99999}
          />
        </label>
        <EditorActions cancel={() => setEdit('')} />
      </form>
    );
  return (
    <>
      <div className="filters">
        <Search value={search} change={setSearch} />
        <Filter
          label="Stock levels"
          options={['Out of stock', 'Low stock', 'In stock']}
          value={status}
          change={setStatus}
        />
      </div>
      <p>
        {rows.length} records · Low stock at {lowLimit} units or fewer
      </p>
      <Table headers={['Product', 'Branch', 'Units', 'Stock level', 'Action']} empty={!rows.length}>
        {rows.map(({ key, product, branch, stock }) => (
          <tr key={key}>
            <td>
              {product.name} · {product.size}
            </td>
            <td>{branch.name}</td>
            <td>{stock.units}</td>
            <td className={stock.units <= lowLimit ? 'font-semibold text-danger' : 'text-success'}>
              {stockLabel(stock.units)}
            </td>
            <td>
              <button className="action" onClick={() => setEdit(key)}>
                Adjust
              </button>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
