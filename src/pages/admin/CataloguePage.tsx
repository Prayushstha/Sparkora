import { useState, type FormEvent } from 'react';
import { useRetail } from '../../features/retail/useRetail';
import { EditorActions, Filter, Search, Table } from '../../features/retail/Controls';
import { formatNpr } from '../../features/products/samples';
import { categories } from '../../services/retailService';
import type { RetailProduct } from '../../types/retail';

const groups = Object.values(categories);
export function CataloguePage() {
  const { data, setData } = useRetail();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [edit, setEdit] = useState<RetailProduct | null>();
  const [error, setError] = useState('');
  const brands = [...new Set(data.products.map((product) => product.brand))].sort();
  const rows = data.products.filter(
    (product) =>
      (!category || product.category.name === category) &&
      (!brand || brand === product.brand) &&
      product.name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key)).trim();
    const group = groups.find((row) => row.slug === value('category'));
    if (!group || !value('name') || !value('brand') || !value('size')) {
      setError('Complete all product details.');
      return;
    }
    const product: RetailProduct = {
      ...edit,
      slug: edit?.slug ?? 'demo-' + (data.products.length + 1),
      name: value('name'),
      brand: value('brand'),
      category: group,
      size: value('size'),
      priceNpr: Number(value('price')),
    };
    setData((current) => ({
      ...current,
      products: edit
        ? current.products.map((row) => (row.slug === edit.slug ? product : row))
        : [product, ...current.products],
    }));
    setEdit(undefined);
    setSearch('');
    setBrand('');
    setCategory('');
    setError('');
  }
  if (edit !== undefined)
    return (
      <form className="panel editor" onSubmit={save}>
        <h2>{edit ? 'Edit global product' : 'Add product'}</h2>
        <label>
          Product name
          <input className="field" name="name" defaultValue={edit?.name} maxLength={80} required />
        </label>
        <label>
          Brand
          <input
            className="field"
            name="brand"
            defaultValue={edit?.brand}
            list="brands"
            maxLength={48}
            required
          />
        </label>
        <datalist id="brands">
          {brands.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
        <label>
          Category
          <select className="field" name="category" defaultValue={edit?.category.slug}>
            {groups.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Size
          <input className="field" name="size" defaultValue={edit?.size} maxLength={30} required />
        </label>
        <label>
          Catalogue price (NPR)
          <input
            type="number"
            className="field"
            name="price"
            defaultValue={edit?.priceNpr}
            required
            min={1}
            max={9999999}
          />
        </label>
        {error && (
          <p role="alert" className="feedback">
            {error}
          </p>
        )}
        <EditorActions
          cancel={() => {
            setEdit(undefined);
            setError('');
          }}
        />
      </form>
    );
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p>Global catalogue · New products start unlisted with zero stock.</p>
        <button className="button" onClick={() => setEdit(null)}>
          Add product
        </button>
      </div>
      <div className="filters">
        <Search value={search} change={setSearch} />
        <Filter
          label="Categories"
          options={groups.map((row) => row.name)}
          value={category}
          change={setCategory}
        />
        <Filter label="Brands" options={brands} value={brand} change={setBrand} />
      </div>
      <Table
        headers={['Product', 'Brand', 'Category', 'Catalogue price', 'Action']}
        empty={!rows.length}
      >
        {rows.map((product) => (
          <tr key={product.slug}>
            <td>
              {product.name} · {product.size}
            </td>
            <td>{product.brand}</td>
            <td>{product.category.name}</td>
            <td>{formatNpr(product.priceNpr)}</td>
            <td>
              <button className="action" onClick={() => setEdit(product)}>
                Edit
              </button>
            </td>
          </tr>
        ))}
      </Table>
    </>
  );
}
