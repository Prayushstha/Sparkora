import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router';
import { useRetail } from '../../features/retail/useRetail';
import { Filter, Search } from '../../features/retail/Controls';
import { OrderTable } from '../../features/retail/OrderTable';
import { statuses } from '../../services/retailService';
import { formatNpr } from '../../features/products/samples';

export function RetailOrdersPage() {
  const { orders, data, setData, branches, base } = useRetail();
  const { orderId } = useParams();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [saved, setSaved] = useState('');
  const rows = orders.filter(
    (row) =>
      (!status || row.status === status) &&
      row.id.toLowerCase().includes(search.trim().toLowerCase()),
  );
  if (!orderId)
    return (
      <>
        <div className="filters">
          <Search value={search} change={setSearch} />
          <Filter label="Statuses" options={statuses} value={status} change={setStatus} />
        </div>
        <OrderTable rows={rows} />
      </>
    );
  const order = orders.find((row) => row.id === orderId);
  function update(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('status');
    const next = statuses.find((item) => item === value);
    if (!next) return;
    setData((current) => ({
      ...current,
      orders: current.orders.map((row) => (row.id === orderId ? { ...row, status: next } : row)),
    }));
    setSaved(orderId ?? '');
  }
  return (
    <>
      <Link className="action" to={base + '/orders'}>
        Back to orders
      </Link>
      {order ? (
        <form key={order.id} className="panel editor mt-5" onSubmit={update}>
          <h2>{order.id}</h2>
          <p>
            {branches.find((row) => row.id === order.branch)?.name} · {order.date}
          </p>
          <p>
            {data.products.find((product) => product.slug === order.product)?.name} ·{' '}
            {order.quantity} × {formatNpr(order.unitPrice)}
          </p>
          <strong>Total {formatNpr(order.quantity * order.unitPrice)}</strong>
          <label>
            Order status
            <select
              className="field"
              name="status"
              onChange={() => setSaved('')}
              defaultValue={order.status}
            >
              {statuses.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <button className="button">Update status</button>
          {saved === order.id && <p role="status">Order updated to {order.status}.</p>}
        </form>
      ) : (
        <p>Order unavailable in this branch selection.</p>
      )}
    </>
  );
}
