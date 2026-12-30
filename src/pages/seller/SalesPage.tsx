import { useState } from 'react';
import { useRetail } from '../../features/retail/useRetail';
import { Table } from '../../features/retail/Controls';
import { BranchPerformance } from '../../features/retail/BranchPerformance';
import { SalesChart } from '../../features/retail/SalesChart';
import { formatNpr } from '../../features/products/samples';
import { revenue, statuses } from '../../services/retailService';

export function SalesPage() {
  const { admin, orders, data } = useRetail();
  const [days, setDays] = useState(7);
  const period = orders.filter((row) => Number(row.date.slice(-2)) > 30 - days);
  const performance = data.products
    .map((product) => {
      const sold = period.filter(
        (row) => row.product === product.slug && row.status === 'Delivered',
      );
      return {
        product,
        units: sold.reduce((sum, row) => sum + row.quantity, 0),
        total: revenue(sold),
      };
    })
    .filter((row) => row.units)
    .sort((a, b) => b.total - a.total);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong className="text-xl">{formatNpr(revenue(period))} in sales</strong>
        <select
          className="field max-w-56"
          aria-label="Sales period"
          value={days}
          onChange={(event) => setDays(Number(event.target.value))}
        >
          <option value={7}>24–30 December</option>
          <option value={30}>1–30 December</option>
        </select>
      </div>
      <SalesChart orders={period} days={days} />
      {admin && <BranchPerformance orders={period} />}
      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <section className="min-w-0">
          <h2 className="mb-4">Product performance</h2>
          <Table headers={['Product', 'Units sold', 'Revenue']} empty={!performance.length}>
            {performance.map((row) => (
              <tr key={row.product.slug}>
                <td>{row.product.name}</td>
                <td>{row.units}</td>
                <td>{formatNpr(row.total)}</td>
              </tr>
            ))}
          </Table>
        </section>
        <section className="panel self-start">
          <h2>Orders by status</h2>
          {statuses.map((status) => (
            <p key={status} className="mt-4 flex justify-between">
              {status}
              <strong>{period.filter((row) => row.status === status).length}</strong>
            </p>
          ))}
        </section>
      </div>
    </>
  );
}
