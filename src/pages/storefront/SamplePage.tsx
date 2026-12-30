import { useLocation, useOutletContext, useParams } from 'react-router';
import type { Storefront } from '../../features/products/useStorefront';
import { ProductPage } from './ProductPage';
import { NotFoundPage } from '../errors/NotFoundPage';
import { CataloguePage } from './CataloguePage';
import { HomePage } from '../homepage/homepage';

export function SamplePage({ home = false }: { home?: boolean }) {
  const { key } = useLocation();
  const { slug } = useParams();
  const data = useOutletContext<Storefront>();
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
      <ProductPage
        key={key}
        product={product}
        products={data.products}
        reviews={data.productReviews}
      />
    );
  }
  return <CataloguePage data={data} />;
}
