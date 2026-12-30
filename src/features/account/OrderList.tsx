import { orderDate } from './orderDate';
import { ChevronRight } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';
import type { AccountOrder } from '../../types/account';
import type { Storefront } from '../products/useStorefront';
import { ProductImage } from '../products/ProductImage';
import { formatNpr } from '../products/samples';

export function OrderList({ orders }: { orders: AccountOrder[] }) {
  const { products } = useOutletContext<Storefront>();
  if (!orders.length)
    return (
      <p className="feedback" data-state="empty">
        No orders yet.
      </p>
    );
  return (
    <ul className="divide-y divide-border border-y border-border">
      {orders.map((order) => {
        const total = order.items.reduce<number>(
          (sum, item) => sum + item.quantity * item.unitPrice,
          order.delivery.fee,
        );
        return (
          <li key={order.reference}>
            <Link
              className="group flex items-center gap-3 py-5 sm:gap-5"
              to={`/account/orders/${order.reference}`}
            >
              <div className="flex shrink-0 -space-x-4">
                {order.items.slice(0, 2).map(({ slug, size }, index) => {
                  const product = products.find((item) => item.slug === slug);
                  return (
                    product && (
                      <div
                        className={`size-14 overflow-hidden border-2 border-surface sm:size-16 ${index ? 'hidden sm:block' : ''}`}
                        key={slug + size}
                      >
                        <ProductImage product={product} compact />
                      </div>
                    )
                  );
                })}
              </div>
              <div className="grid min-w-0 flex-1 gap-2 text-sm sm:grid-cols-2 sm:items-center">
                <div>
                  <p className="font-semibold group-hover:underline">{order.reference}</p>
                  <time className="text-muted" dateTime={order.placedAt}>
                    {orderDate(order.placedAt)}
                  </time>
                </div>
                <div className="flex flex-wrap gap-x-3 sm:block sm:text-right">
                  <p className="font-semibold">{formatNpr(total)}</p>
                  <p className="text-primary">{order.stage}</p>
                </div>
              </div>
              <span className="sr-only xl:not-sr-only xl:text-sm">View order</span>
              <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
