import { WishlistButton } from '../../features/account/WishlistButton';
import { ChevronRight, Plus } from 'lucide-react';
import { Link } from 'react-router';
import { ProductCard } from '../../features/products/ProductCard';
import { ProductGallery } from '../../features/products/ProductGallery';
import { PurchaseOptions } from '../../features/products/PurchaseOptions';
import type { Storefront } from '../../features/products/useStorefront';
import type { Product } from '../../types/product';

interface ProductPageProps {
  product: Product;
  products: Product[];
  reviews: Storefront['productReviews'];
}

function ProductInformation({ product }: { product: Product }) {
  const sections = [
    {
      title: 'Product details',
      content: (
        <dl className="space-y-2">
          <div className="flex justify-between">
            <dt>Brand</dt>
            <dd>{product.brand}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Category</dt>
            <dd>{product.category.name}</dd>
          </div>
          {product.finish && (
            <div className="flex justify-between">
              <dt>Finish</dt>
              <dd>{product.finish}</dd>
            </div>
          )}
        </dl>
      ),
    },
    { title: 'How to use', content: product.directions },
    { title: 'Ingredients', content: product.ingredients },
    {
      title: 'Delivery & returns',
      content:
        'Delivery areas, fees, timelines and return terms are pending confirmation. This preview does not place orders.',
    },
  ];
  return (
    <div className="mt-7 border-t border-border text-sm">
      {sections.map(
        ({ title, content }) =>
          content && (
            <details key={title} className="group border-b border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold">
                {title}
                <Plus size={17} className="group-open:rotate-45" aria-hidden="true" />
              </summary>
              <div className="pb-4 text-muted">{content}</div>
            </details>
          ),
      )}
    </div>
  );
}

export function ProductPage({ product, products, reviews }: ProductPageProps) {
  const related = products
    .filter(
      (item) =>
        item.slug !== product.slug &&
        (item.category.slug === product.category.slug || item.brand === product.brand),
    )
    .slice(0, 4);
  const comments = reviews.filter((item) => item.slug === product.slug);
  return (
    <div className="min-w-0 bg-surface">
      <title>{product.name} · Sparkora</title>
      <div className="mx-auto max-w-[94rem] px-gutter">
        <nav
          className="flex flex-wrap items-center gap-2 py-5 text-xs text-muted md:py-8 md:text-sm"
          aria-label="Breadcrumb"
        >
          <Link to="/shop" className="hover:underline">
            Shop
          </Link>
          <ChevronRight size={14} />
          <Link className="hover:underline" to={`/shop/${product.category.slug}`}>
            {product.category.name}
          </Link>
          <ChevronRight size={14} />
          <span aria-current="page">{product.name}</span>
        </nav>
        <div className="grid items-start gap-6 pb-12 md:grid-cols-2 md:gap-10 lg:gap-20">
          <ProductGallery product={product} />
          <section className="min-w-0 lg:pt-5">
            <p className="mb-3 text-sm font-semibold tracking-wider text-primary">
              {product.brand} · {product.category.name}
            </p>
            <div className="flex items-start justify-between gap-2">
              <h1 className="min-w-0 break-words text-secondary">{product.name}</h1>
              <WishlistButton product={product} />
            </div>
            <PurchaseOptions product={product} />
            <ProductInformation product={product} />
          </section>
        </div>
      </div>
      <section className="bg-background px-gutter py-10 text-center">
        <h2 className="text-subheading">Product reviews</h2>
        {comments.length ? (
          <>
            <p className="mt-2 text-xs text-muted">Fictional reviews for demonstration</p>
            {comments.map((comment) => (
              <figure key={comment.author} className="mx-auto mt-5 max-w-xl">
                <blockquote>“{comment.text}”</blockquote>
                <figcaption className="mt-3 text-sm font-semibold">{comment.author}</figcaption>
              </figure>
            ))}
          </>
        ) : (
          <p className="mt-3 text-muted">No sample reviews for this item.</p>
        )}
      </section>
      {related.length > 0 && (
        <section className="mx-auto max-w-[94rem] px-gutter py-14">
          <h2 className="mb-7">Related products</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-7">
            {related.map((item) => (
              <ProductCard product={item} key={item.slug} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
