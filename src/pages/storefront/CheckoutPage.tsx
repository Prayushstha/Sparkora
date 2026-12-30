import { useAuth } from '../../features/auth/useAuth';
import { ArrowRight } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useOutletContext, useSearchParams } from 'react-router';
import { deliveries, payments } from '../../data/checkout';
import { resolveLine } from '../../features/cart/cart';
import { useCart } from '../../features/cart/useCart';
import { CustomerFields, type Errors } from '../../features/checkout/CustomerFields';
import { CheckoutOptions } from '../../features/checkout/CheckoutOptions';
import { OrderSummary } from '../../features/checkout/OrderSummary';
import { validateFields } from '../../features/checkout/validation';
import type { Storefront } from '../../features/products/useStorefront';
import { orderItems, simulateOrder } from '../../services/orderService';
import type { Delivery } from '../../types/order';

export function CheckoutPage() {
  const { session, updateAccount } = useAuth();
  const { products } = useOutletContext<Storefront>();
  const { lines, openBag, clear } = useCart();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const direct = params.has('buy');
  const item = resolveLine(
    products,
    params.get('buy'),
    params.get('size'),
    Number(params.get('quantity')),
  );
  const selection = direct ? (item ? [item] : []) : lines;
  const [delivery, setDelivery] = useState<Delivery>(session?.delivery ?? deliveries[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const submitted = useRef(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitted.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const issues = validateFields(values);
    const payment = payments.find((option) => option.id === values.get('payment'));
    if (!payment) issues.payment = 'Choose a payment method.';
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first || !payment) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    submitted.current = true;
    try {
      const order = simulateOrder(products, selection, delivery, payment);
      if (session)
        updateAccount({
          orders: [
            { ...order, placedAt: new Date().toISOString(), stage: 'Placed' },
            ...session.orders,
          ],
        });
      navigate('/order-confirmation', {
        replace: true,
        state: {
          reference: order.reference,
          items: order.items,
          delivery: delivery.id,
          payment: payment.id,
        },
      });
      if (!direct) clear();
    } catch {
      submitted.current = false;
      setFailed(true);
    }
  }

  if (!selection.length)
    return (
      <section className="px-gutter py-section text-center">
        <title>Checkout · Sparkora</title>
        <h1>{direct ? 'This selection is unavailable.' : 'Your shopping bag is empty.'}</h1>
        <Link className="button mt-6" to="/shop">
          Continue shopping
        </Link>
      </section>
    );

  return (
    <div className="min-w-0 bg-surface">
      <title>Checkout · Sparkora</title>
      <div className="mx-auto max-w-7xl px-gutter py-10 lg:py-14">
        <h1>Checkout</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Simulation only. Use fictional details. Prices and delivery fees are examples. No order
          will be sent or payment collected.
        </p>
        <form
          autoComplete="off"
          noValidate
          onSubmit={submit}
          onChange={(event) => {
            const field = event.target;
            if (field instanceof HTMLSelectElement && field.name === 'savedAddress')
              setErrors((current) => ({
                ...current,
                address: undefined,
                city: undefined,
                district: undefined,
              }));
            if (field instanceof HTMLInputElement && Object.hasOwn(errors, field.name)) {
              setErrors((current) => ({ ...current, [field.name]: undefined }));
            }
          }}
          className="mt-9 grid items-start gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-16"
        >
          <div className="min-w-0 space-y-9">
            <CustomerFields errors={errors} />
            <CheckoutOptions
              delivery={delivery}
              selectDelivery={setDelivery}
              paymentError={errors.payment}
            />
          </div>
          <aside className="min-w-0 rounded-panel bg-background p-5 sm:p-8 lg:sticky lg:top-28">
            <OrderSummary items={orderItems(selection)} delivery={delivery} />
            {failed && (
              <p role="alert" className="feedback mt-4">
                The selection is no longer available. Review your products and try again.
              </p>
            )}
            <button className="button mt-6 w-full" type="submit">
              Place simulated order <ArrowRight size={17} aria-hidden="true" />
            </button>
            <div className="mt-3 text-center text-sm underline underline-offset-4">
              {direct && item ? (
                <Link
                  to={`/product/${item.product.slug}?${new URLSearchParams({ size: item.variant.size })}`}
                >
                  Return to product
                </Link>
              ) : (
                <button type="button" className="min-h-control cursor-pointer" onClick={openBag}>
                  Edit shopping bag
                </button>
              )}
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
