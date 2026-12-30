import { ArrowUpRight, Droplets, Brush, Wind, Flower2 } from 'lucide-react';
import { Link } from 'react-router';
import type { Product, Category } from '../../types/product';
import { ProductCard, AddToBag } from '../products/ProductCard';
import { ProductImage } from '../products/ProductImage';
import { price } from '../products/samples';

const icons = { skincare: Droplets, makeup: Brush, haircare: Wind, fragrance: Flower2 };

export function CategorySection({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-[108rem] px-gutter pt-14">
      <h2>Shop by category</h2>
      <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-6">
        {categories.map(({ slug, name }) => {
          const Icon = icons[slug];
          return (
            <Link
              key={slug}
              to={`/shop/${slug}`}
              className="group flex flex-wrap items-center gap-2 border-y border-border py-6 text-primary transition-colors hover:border-primary lg:gap-4"
            >
              <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
              <span className="font-display text-xl font-semibold text-secondary lg:text-3xl">
                {name}
              </span>
              <ArrowUpRight size={16} className="ml-auto hidden sm:block" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function PopularProducts({ products }: { products: Product[] }) {
  return (
    <section className="mx-auto max-w-[108rem] px-gutter py-section">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2>Popular products</h2>
          <p className="mt-2 text-sm text-muted">Sample products and prices</p>
        </div>
        <Link
          className="inline-flex min-h-control items-center text-sm font-semibold underline underline-offset-4"
          to="/shop"
        >
          View all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 lg:gap-7">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}

export function ProductSpotlight({ product }: { product: Product }) {
  return (
    <section className="grid items-center gap-7 bg-background px-gutter py-14 md:grid-cols-[1fr_1.2fr_1fr] lg:gap-14">
      <div>
        <p className="mb-4 text-sm font-semibold text-primary">Product spotlight · Sample</p>
        <h2>{product.name}</h2>
        <p className="mt-4 text-muted">{product.description}</p>
      </div>
      <div className="aspect-square">
        <ProductImage product={product} />
      </div>
      <div>
        <dl className="mb-6 text-sm">
          {[
            ['Brand', product.brand],
            product.finish ? ['Finish', product.finish] : ['Category', product.category.name],
            ['Size', product.size],
            ['Sample price', price(product)],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3 border-b border-border py-3">
              <dt className="text-muted">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <AddToBag product={product} />
      </div>
    </section>
  );
}
