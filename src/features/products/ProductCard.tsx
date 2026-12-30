import { WishlistButton } from '../account/WishlistButton';
import { Plus } from 'lucide-react';
import { useCart } from '../cart/useCart';
import { quantityLimit, lineKey } from '../cart/cart';
import { Link } from 'react-router';
import type { Product, ProductVariant } from '../../types/product';
import { ProductImage } from './ProductImage';
import { price } from './samples';

export function AddToBag({
  product,
  variant = product,
  quantity = 1,
}: {
  product: Product;
  variant?: ProductVariant;
  quantity?: number;
}) {
  const { lines, add } = useCart();
  const existing = lines.find(
    (line) => lineKey(line.product, line.variant) === lineKey(product, variant),
  );
  const exceeds = (existing?.quantity ?? 0) + quantity > quantityLimit;
  if (!variant.inStock || exceeds)
    return (
      <button type="button" className="button w-full px-1" disabled>
        {exceeds ? 'Bag limit reached' : 'Out of stock'}
      </button>
    );
  return (
    <button
      className="button w-full px-2"
      type="button"
      aria-label={`Add ${product.name} to bag`}
      onClick={() => add({ product, variant, quantity })}
    >
      <Plus size={16} aria-hidden="true" />
      Add to bag
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="relative flex min-w-0 flex-col">
      <Link className="group flex flex-1 flex-col" to={`/product/${product.slug}`}>
        <div className="relative aspect-square w-full shrink-0">
          <div className="absolute inset-0">
            <ProductImage product={product} />
          </div>
        </div>
        <p className="mt-5 text-xs font-medium text-muted">{product.brand}</p>
        <h3 className="mt-1 font-sans text-base leading-snug font-semibold underline-offset-4 group-hover:underline">
          {product.name}
        </h3>
        <p className="mt-auto flex flex-wrap justify-between gap-x-2 pt-3 pb-4 text-sm">
          {price(product)} <span className="text-muted">{product.size}</span>
        </p>
      </Link>
      <div className="absolute top-2 right-2">
        <WishlistButton product={product} />
      </div>{' '}
      <AddToBag product={product} />
    </article>
  );
}
