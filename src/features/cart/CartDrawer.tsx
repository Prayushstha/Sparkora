import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useRef, type RefObject } from 'react';
import './drawer.css';
import { Link } from 'react-router';
import { QuantitySelector } from '../../components/ui/QuantitySelector';
import { ProductImage } from '../products/ProductImage';
import { price, formatNpr } from '../products/samples';
import { lineKey, subtotal, type CartLine } from './cart';
import { useCart } from './useCart';

function BagItem({ line, onRemove }: { line: CartLine; onRemove: () => void }) {
  const { product, variant, quantity } = line;
  const { update } = useCart();
  const label = `${product.name}, ${variant.size}`;
  return (
    <li className="flex items-start gap-3 border-b border-border py-6 sm:gap-5">
      <div className="size-16 shrink-0 sm:size-24">
        <ProductImage product={product} compact />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted">{product.brand}</p>
        <Link
          className="mt-1 inline-block font-semibold hover:underline"
          to={`/product/${product.slug}?${new URLSearchParams({ size: variant.size })}`}
        >
          {product.name}
        </Link>
        <p className="mt-1 text-sm text-muted">
          {variant.size} · {price(variant)} each
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <QuantitySelector
            label={label}
            quantity={quantity}
            onChange={(value) => update(line, value)}
          />
          <button
            type="button"
            aria-label={`Remove ${label}`}
            className="min-h-control cursor-pointer text-sm underline underline-offset-4"
            onClick={onRemove}
          >
            Remove
          </button>
        </div>
        <p className="mt-2 text-sm font-semibold">{formatNpr(variant.priceNpr * quantity)}</p>
      </div>
    </li>
  );
}

export function CartDrawer({
  drawer,
  temporary,
}: {
  drawer: RefObject<HTMLDialogElement | null>;
  temporary: boolean;
}) {
  const { lines, count, remove } = useCart();
  const closeButton = useRef<HTMLButtonElement>(null);
  const close = () => drawer.current?.close();
  return (
    <dialog
      ref={drawer}
      aria-labelledby="bag-heading"
      className="bag-drawer ml-auto h-dvh max-h-dvh w-screen max-w-full bg-surface text-foreground backdrop:bg-scrim sm:max-w-lg"
    >
      <div className="flex h-full flex-col px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-border py-4">
          <h2 id="bag-heading" className="text-3xl">
            Shopping bag ({count})
          </h2>
          <button
            ref={closeButton}
            className="icon-button"
            aria-label="Close shopping bag"
            onClick={close}
          >
            <X size={21} />
          </button>
        </div>
        {temporary && (
          <p role="status" className="py-2 text-sm text-danger">
            Storage unavailable. Changes may be lost on refresh.
          </p>
        )}
        {lines.length ? (
          <>
            <ul className="min-h-0 flex-1 overflow-y-auto px-1">
              {lines.map((line) => (
                <BagItem
                  key={lineKey(line.product, line.variant)}
                  line={line}
                  onRemove={() => {
                    remove(line);
                    closeButton.current?.focus();
                  }}
                />
              ))}
            </ul>
            <div className="border-t border-border py-4">
              <p className="flex justify-between font-semibold" aria-live="polite">
                Subtotal <span>{formatNpr(subtotal(lines))}</span>
              </p>
              <p className="mt-1 mb-4 text-sm text-muted">
                Sample prices · Delivery calculated at checkout
              </p>
              <Link className="button w-full" to="/checkout">
                Checkout <ArrowRight size={17} />
              </Link>
              <button
                className="mt-1 min-h-control w-full cursor-pointer text-sm font-semibold underline underline-offset-4"
                onClick={close}
              >
                Continue shopping
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-5">
            <ShoppingBag size={36} strokeWidth={1.3} aria-hidden="true" />
            <p>Your shopping bag is empty.</p>
            <Link to="/shop" className="button">
              Continue shopping
            </Link>
          </div>
        )}
      </div>
    </dialog>
  );
}
