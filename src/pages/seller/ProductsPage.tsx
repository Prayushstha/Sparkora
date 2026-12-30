import { useState, type FormEvent } from 'react';
import { useRetail } from '../../features/retail/useRetail';
import { EditorActions, Filter, Search, Table } from '../../features/retail/Controls';
import { formatNpr } from '../../features/products/samples';
import { categories } from '../../services/retailService';

export function ProductsPage() {
  const { inventory, setData } = useRetail();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [edit, setEdit] = useState('');
  const selected = inventory.find((row) => row.key === edit);
  const rows = inventory.filter(
    ({ product }) =>
      (!category || product.category.name === category) &&
      (product.name + ' ' + product.brand).toLowerCase().includes(search.trim().toLowerCase()),
  );
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    const form = new FormData(event.currentTarget);
    const price = Number(form.get('price'));
    const listed = form.has('listed');
    setData((data) => ({
      ...data,
      stock: {
        ...data.stock,
        [edit]: {
          ...selected.stock,
          price: price === selected.product.priceNpr ? undefined : price,
          listed,
        },
      },
    }));
    setEdit('');
  }
  if (selected)
    return (
      <form className="panel editor" onSubmit={save}>
        <h2>Edit branch product</h2>
        <p>
          {selected.product.name} · {selected.branch.name}
        </p>
        <label>
          Branch price (NPR)
          <input
            type="number"
            className="field"
            name="price"
            defaultValue={selected.stock.price ?? selected.product.priceNpr}
            required
            min={1}
            max={9999999}
          />
        </label>
        <p>
          Enter the catalogue price of {formatNpr(selected.product.priceNpr)} to follow global
          pricing.
        </p>
        <label>
          <input type="checkbox" name="listed" defaultChecked={selected.stock.listed} /> Listed for
          sale
        </label>
        <p className="text-muted">Availability also requires stock.</p>
        <EditorActions cancel={() => setEdit('')} />
      </form>
    );
  return (
    <>
      <div className="filters">
        <Search value={search} change={setSearch} />
        <Filter
          label="Categories"
          options={Object.values(categories).map((item) => item.name)}
          value={category}
          change={setCategory}
        />
      </div>
      <Table
        headers={['Product', 'Category', 'Branch price', 'Availability', 'Action']}
        empty={!rows.length}
      >
        {rows.map(({ key, product, stock }) => (
          <tr key={key}>
            <td>
              <strong>{product.name}</strong>
              <p className="text-xs text-muted">
                {product.brand} · {product.size}
              </p>
            </td>
            <td>{product.category.name}</td>
            <td>{formatNpr(stock.price ?? product.priceNpr)}</td>
            <td>{!stock.listed ? 'Unlisted' : stock.units ? 'Available' : 'Out of stock'}</td>
            <td>
              <button className="action" onClick={() => setEdit(key)}>
                Edit
              </button>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
