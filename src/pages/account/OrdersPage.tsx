import { orderDate } from '../../features/account/orderDate';
import { Check } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { OrderList } from '../../features/account/OrderList';
import { useAccount } from '../../features/auth/useAuth';
import { OrderSummary } from '../../features/checkout/OrderSummary';
import type { OrderStage } from '../../types/account';

const stages: OrderStage[] = ['Placed', 'Processing', 'Shipped', 'Delivered'];

export function OrdersPage() {
  const { account } = useAccount();
  const { orderId } = useParams();
  if (!orderId)
    return (
      <>
        <title>My orders · Sparkora</title>
        <h1 className="text-section">My orders</h1>
        <p className="mt-2 mb-6 text-sm text-muted">
          Sample orders and purchases simulated during this visit.
        </p>
        <OrderList orders={account.orders} />
      </>
    );
  const order = account.orders.find((item) => item.reference === orderId);
  if (!order)
    return (
      <>
        <title>Order unavailable · Sparkora</title>
        <h1 className="text-section">Order unavailable</h1>
        <p className="my-5">This reference is not part of the current demo session.</p>
        <Link className="button" to="/account/orders">
          View my orders
        </Link>
      </>
    );
  const current = stages.indexOf(order.stage);
  return (
    <>
      <title>{order.reference} · Sparkora</title>
      <Link className="text-sm underline underline-offset-4" to="/account/orders">
        Back to orders
      </Link>
      <h1 className="mt-5 text-section">{order.reference}</h1>
      <p className="mt-2 text-sm text-muted">
        {orderDate(order.placedAt)} · {order.payment.label}
      </p>
      <section className="my-7 rounded-panel bg-background p-5 sm:p-8">
        <h2 className="text-subheading">Simulated tracking</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-4" aria-label="Order progress">
          {stages.map((stage, index) => (
            <li
              key={stage}
              className="flex items-center gap-2 text-sm"
              aria-current={index === current ? 'step' : undefined}
            >
              <span
                aria-hidden="true"
                className={`grid size-6 shrink-0 place-items-center rounded-full border text-xs ${index <= current ? 'border-primary bg-primary text-on-primary' : 'border-control'}`}
              >
                {index <= current ? <Check size={14} /> : index + 1}
              </span>
              <span className={index === current ? 'font-bold' : 'text-muted'}>
                {stage}
                <span className="sr-only">
                  {index < current ? ' completed' : index > current ? ' pending' : ''}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      <OrderSummary items={order.items} delivery={order.delivery} />
    </>
  );
}
