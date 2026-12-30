import { useOutletContext } from 'react-router';
import type { Delivery, OrderItem } from '../../types/order';
import { ProductImage } from '../products/ProductImage';
import { formatNpr } from '../products/samples';
import type { Storefront } from '../products/useStorefront';

export function OrderSummary({ items, delivery }: { items: OrderItem[]; delivery: Delivery }) {
  const { products } = useOutletContext<Storefront>();
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  return (
    <>
      <h2 className="text-subheading">Order summary</h2>
      <ul className="divide-y divide-border">
        {items.map(({ slug, size, quantity, unitPrice }) => {
          const product = products.find((item) => item.slug === slug);
          return (
            <li className="flex items-center gap-3 py-5" key={`${slug}:${size}`}>
              {product && (
                <div className="size-14 shrink-0 sm:size-20">
                  <ProductImage product={product} compact />
                </div>
              )}
              <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <p className="text-xs text-muted">{product?.brand}</p>
                  <p className="font-semibold">{product?.name ?? slug}</p>
                  <p className="text-muted">
                    {size} · Qty {quantity}
                  </p>
                </div>
                <span className="font-medium">{formatNpr(unitPrice * quantity)}</span>
              </div>
            </li>
          );
        })}
      </ul>
      <dl className="space-y-3 border-t border-border pt-5 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{formatNpr(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>{delivery.label}</dt>
          <dd>{formatNpr(delivery.fee)}</dd>
        </div>
        <div
          className="flex justify-between border-t border-border pt-4 text-lg font-semibold"
          aria-live="polite"
        >
          <dt>Total</dt>
          <dd>{formatNpr(subtotal + delivery.fee)}</dd>
        </div>
      </dl>
    </>
  );
}
