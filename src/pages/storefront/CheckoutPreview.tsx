import { Link, useOutletContext, useSearchParams } from 'react-router';
import { lineKey, resolveLine, subtotal } from '../../features/cart/cart';
import { useCart } from '../../features/cart/useCart';
import { formatNpr } from '../../features/products/samples';
import type { Storefront } from '../../features/products/useStorefront';

export function CheckoutPreview() {
  const { products } = useOutletContext<Storefront>();
  const { lines, openBag } = useCart();
  const [params] = useSearchParams();
  const direct = params.has('buy');
  const item = resolveLine(
    products,
    params.get('buy'),
    params.get('size'),
    Number(params.get('quantity')),
  );
  const selection = direct ? (item ? [item] : []) : lines;

  return (
    <section className="mx-auto w-full max-w-2xl px-gutter py-section">
      <title>Checkout preview · Sparkora</title>
      <h1>Checkout preview</h1>
      <p className="my-5 text-muted">
        Sample prices only. Orders and payments are unavailable in this preview.
      </p>
      {selection.length ? (
        <>
          <ul>
            {selection.map(({ product, variant, quantity }) => (
              <li
                className="flex flex-wrap justify-between gap-2 border-b border-border py-4"
                key={lineKey(product, variant)}
              >
                <Link
                  className="hover:underline"
                  to={`/product/${product.slug}?${new URLSearchParams({ size: variant.size })}`}
                >
                  {product.name} · {variant.size} × {quantity}
                </Link>
                <span>{formatNpr(variant.priceNpr * quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="my-6 flex justify-between font-bold">
            Subtotal <span>{formatNpr(subtotal(selection))}</span>
          </p>
        </>
      ) : (
        <p className="my-6">
          {direct ? 'This selection is unavailable.' : 'Your shopping bag is empty.'}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-5">
        <Link className="button" to="/shop">
          Continue shopping
        </Link>
        <button type="button" className="min-h-control cursor-pointer underline" onClick={openBag}>
          View bag
        </button>
      </div>
    </section>
  );
}
