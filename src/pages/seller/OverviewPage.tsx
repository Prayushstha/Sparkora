import { Link } from 'react-router';
import { useRetail } from '../../features/retail/useRetail';
import { OrderTable } from '../../features/retail/OrderTable';
import { BranchPerformance } from '../../features/retail/BranchPerformance';
import { SalesChart } from '../../features/retail/SalesChart';
import { revenue, lowLimit } from '../../services/retailService';
import { formatNpr } from '../../features/products/samples';

export function OverviewPage() {
  const { admin, orders, inventory, scope, base, data } = useRetail();
  const alerts = inventory
    .filter((row) => row.stock.units <= lowLimit)
    .sort((a, b) => a.stock.units - b.stock.units);
  const stats = [
    ['Delivered sales', formatNpr(revenue(orders)), admin ? 'analytics' : 'sales'],
    ['Orders', orders.length, 'orders'],
    [admin ? 'Global products' : 'Products', data.products.length, 'products'],
    ['Units on hand', inventory.reduce((sum, row) => sum + row.stock.units, 0), 'inventory'],
  ];
  return (
    <>
      <p className="font-semibold break-words">
        {scope.length === 1
          ? scope[0].name + ' · ' + scope[0].location
          : scope.length + ' branches'}{' '}
        · 1–30 December
      </p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, path]) => (
          <Link key={label} to={base + '/' + path} className="panel hover:border-primary">
            <span className="text-muted">{label}</span>
            <strong className="mt-2 block text-xl">{value}</strong>
          </Link>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.8fr_1fr]">
        <SalesChart orders={orders} days={30} />
        <section className="panel">
          <h2>Stock alerts ({alerts.length})</h2>
          {alerts.slice(0, 4).map(({ product, branch, stock, key }) => (
            <div key={key} className="my-3 flex justify-between gap-3">
              <span className="min-w-0 break-words">
                {product.name}
                <small className="block text-muted">{branch.name}</small>
              </span>
              <strong className="text-danger">{stock.units}</strong>
            </div>
          ))}
          {!alerts.length && <p className="my-4">No low stock.</p>}
          <Link className="action" to={base + '/inventory'}>
            Review inventory
          </Link>
        </section>
      </div>
      {admin && <BranchPerformance orders={orders} />}
      <div className="flex justify-between">
        <h2>Recent orders</h2>
        <Link className="action" to={base + '/orders'}>
          View all
        </Link>
      </div>
      <OrderTable rows={orders.slice(0, 5)} />
    </>
  );
}
