import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { QuantitySelector } from '../../components/ui/QuantitySelector';
import type { Product } from '../../types/product';
import { AddToBag } from './ProductCard';
import { price, sizes } from './samples';

export function PurchaseOptions({ product }: { product: Product }) {
  const [params] = useSearchParams();
  const [selected, setSelected] = useState(() =>
    Math.max(
      0,
      sizes(product).findIndex((option) => option.size === params.get('size')),
    ),
  );
  const [quantity, setQuantity] = useState(1);
  const variants = sizes(product);
  const variant = variants[selected];
  const buyQuery = new URLSearchParams({
    buy: product.slug,
    size: variant.size,
    quantity: String(quantity),
  });
  return (
    <>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="text-xl font-semibold">{price(variant)}</p>
        <p className={variant.inStock ? 'text-success' : 'text-danger'}>
          {variant.inStock ? 'In stock' : 'Out of stock'}
        </p>
      </div>
      <p className="mt-1 text-xs text-muted">Sample price and availability</p>
      <p className="my-5 leading-relaxed text-muted">{product.description}</p>
      {variants.length === 1 ? (
        <p className="text-sm font-semibold">Size · {variant.size}</p>
      ) : (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Size</legend>
          <div className="flex gap-2">
            {variants.map((item, i) => (
              <label
                key={item.size}
                className="flex min-h-control cursor-pointer items-center gap-2 rounded-control border border-border px-4 text-sm has-checked:border-primary"
              >
                <input
                  type="radio"
                  name="size"
                  value={item.size}
                  checked={selected === i}
                  onChange={() => {
                    setSelected(i);
                    setQuantity(1);
                  }}
                />
                {item.size}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex gap-3">
          {variant.inStock && (
            <QuantitySelector label={product.name} quantity={quantity} onChange={setQuantity} />
          )}
          <AddToBag product={product} variant={variant} quantity={quantity} />
        </div>
        {variant.inStock && (
          <Link
            to={`/checkout?${buyQuery}`}
            className="flex min-h-control items-center justify-center rounded-control border border-primary text-sm font-semibold text-primary transition-colors hover:bg-background"
          >
            Buy now
          </Link>
        )}
      </div>
    </>
  );
}
