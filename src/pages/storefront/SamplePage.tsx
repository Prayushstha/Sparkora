import { Link, useParams } from 'react-router';
import { AddSample } from '../../features/products/ProductCard';
import { price } from '../../features/products/samples';
import { ProductImage } from '../../features/products/ProductImage';
import { useStorefront } from '../../features/products/useStorefront';
import { NotFoundPage } from '../errors/NotFoundPage';
import { CataloguePage } from './CataloguePage';
import { HomePage } from '../homepage/homepage';

export function SamplePage({ home = false }: { home?: boolean }) {
  const { slug } = useParams();
  const { data, failed } = useStorefront();
  if (failed)
    return (
      <p className="feedback text-center" role="alert">
        Unable to load the storefront. Please refresh.
      </p>
    );
  if (!data)
    return (
      <p className="feedback text-center" role="status">
        Loading samples…
      </p>
    );
  if (!data.products.length)
    return (
      <p className="feedback" data-state="empty">
        No products available.
      </p>
    );
  if (home) return <HomePage data={data} />;
  if (slug) {
    const product = data.products.find((item) => item.slug === slug);
    if (!product) return <NotFoundPage />;
    return (
      <section className="mx-auto grid w-full max-w-5xl items-center gap-9 px-gutter py-12 md:grid-cols-2">
        <title>{product.name} · Sparkora</title>
        <div className="aspect-square">
          <ProductImage product={product} eager />
        </div>
        <div>
          <p className="mb-3 text-sm text-muted">{product.brand} · Sample product</p>
          <h1>{product.name}</h1>
          <p className="my-5">{product.description}</p>
          <p className="mb-6">
            Sample price · {price(product)} / {product.size}
          </p>
          <AddSample product={product} />
          <Link className="mt-6 inline-block underline" to={`/shop/${product.category.slug}`}>
            Shop {product.category.name.toLowerCase()}
          </Link>
        </div>
      </section>
    );
  }
  return <CataloguePage data={data} />;
}
