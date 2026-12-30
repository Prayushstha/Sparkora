import { useAuth } from '../../features/auth/useAuth';
import { CircleCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { OrderSummary } from '../../features/checkout/OrderSummary';
import { readReceipt } from '../../services/orderService';

export function OrderConfirmationPage() {
  const { session } = useAuth();
  const order = readReceipt(useLocation().state);
  return (
    <section className="mx-auto w-full max-w-3xl px-gutter py-12">
      <title>Order confirmation · Sparkora</title>
      {order ? (
        <>
          <div className="text-center">
            <CircleCheck
              className="mx-auto mb-4 text-success"
              size={42}
              strokeWidth={1.4}
              aria-hidden="true"
            />
            <h1>Order simulation complete</h1>
            <p className="mt-3 text-muted">No real order was submitted. No payment was taken.</p>
          </div>
          <div className="mt-8 rounded-panel bg-surface p-5 sm:p-8">
            <dl className="mb-6 grid gap-4 border-b border-border pb-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted">Order reference</dt>
                <dd className="font-semibold">{order.reference}</dd>
              </div>
              <div>
                <dt className="text-muted">Status</dt>
                <dd className="font-semibold text-success">{order.status}</dd>
              </div>
              <div>
                <dt className="text-muted">Payment method</dt>
                <dd className="font-semibold">{order.payment.label}</dd>
              </div>
            </dl>
            <OrderSummary items={order.items} delivery={order.delivery} />
          </div>
        </>
      ) : (
        <div className="text-center">
          <h1>No order to display</h1>
          <p className="mt-4 text-muted">
            Complete a simulated checkout to see a confirmation here.
          </p>
        </div>
      )}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
        {order && session?.orders.some((item) => item.reference === order.reference) && (
          <Link className="underline underline-offset-4" to={`/account/orders/${order.reference}`}>
            View order
          </Link>
        )}
        <Link className="button" to="/shop">
          Return to shop
        </Link>
      </div>
    </section>
  );
}
