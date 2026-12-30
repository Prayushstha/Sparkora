import { useRetail } from './useRetail';
import { Table } from './Controls';
import { formatNpr } from '../products/samples';
import { revenue } from '../../services/retailService';
import type { RetailOrder } from '../../types/retail';

export function BranchPerformance({ orders }: { orders: RetailOrder[] }) {
  const { scope, data, inventory } = useRetail();
  const rows = scope
    .map((branch) => {
      const local = orders.filter((row) => row.branch === branch.id);
      return {
        branch,
        amount: revenue(local),
        count: local.length,
        staff: data.staff.filter((person) => person.branch === branch.id).length,
        units: inventory.reduce(
          (sum, row) => sum + (row.branch.id === branch.id ? row.stock.units : 0),
          0,
        ),
      };
    })
    .sort((a, b) => b.amount - a.amount);
  const max = Math.max(1, ...rows.map((row) => row.amount));
  return (
    <section>
      <h2 className="mb-4">Branch performance</h2>
      <Table
        headers={['Branch', 'Delivered revenue', 'Orders', 'Units on hand', 'Staff']}
        empty={!rows.length}
      >
        {rows.map(({ branch, amount, count, staff, units }) => (
          <tr key={branch.id}>
            <td>{branch.name}</td>
            <td>
              {formatNpr(amount)}
              <div className="mt-1 h-1.5 rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: (amount / max) * 100 + '%' }}
                />
              </div>
            </td>
            <td>{count}</td>
            <td>{units}</td>
            <td>{staff}</td>
          </tr>
        ))}
      </Table>
    </section>
  );
}
