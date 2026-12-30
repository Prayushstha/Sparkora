import { Check, Plus } from 'lucide-react';
import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/product';
import { ProductImage } from './ProductImage';
import { AddSampleContext, price } from './samples';

export function AddSample({ product }: { product: Product }) {
  const add = useContext(AddSampleContext);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const timeout = window.setTimeout(() => setAdded(false), 1500);
    return () => window.clearTimeout(timeout);
  }, [added]);
  if (!add) throw new Error('Missing sample bag provider');
  if (!product.inStock)
    return (
      <button type="button" className="button w-full px-1" disabled>
        Out of stock
      </button>
    );
  const Icon = added ? Check : Plus;
  return (
    <button
      className="button w-full px-2"
      type="button"
      aria-label={`Add ${product.name} to bag`}
      onClick={() => {
        add(product);
        setAdded(true);
      }}
    >
      <Icon size={16} aria-hidden="true" />
      {added ? 'Added' : 'Add to bag'}
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex min-w-0 flex-col">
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
      <AddSample product={product} />
    </article>
  );
}
