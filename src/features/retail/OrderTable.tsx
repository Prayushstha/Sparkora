import { Link } from 'react-router';
import { useRetail } from './useRetail';
import { Table } from './Controls';
import { formatNpr } from '../products/samples';
import type { RetailOrder } from '../../types/retail';

export function OrderTable({ rows }: { rows: RetailOrder[] }) {
  const { base, branches } = useRetail();
  return (
    <Table headers={['Order', 'Date', 'Branch', 'Total', 'Status']} empty={!rows.length}>
      {rows.map((row) => (
        <tr key={row.id}>
          <td>
            <Link className="action" to={base + '/orders/' + row.id}>
              {row.id}
            </Link>
          </td>
          <td>{row.date}</td>
          <td>{branches.find((branch) => branch.id === row.branch)?.name}</td>
          <td>{formatNpr(row.unitPrice * row.quantity)}</td>
          <td>
            <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold">
              {row.status}
            </span>
          </td>
        </tr>
      ))}
    </Table>
  );
}
