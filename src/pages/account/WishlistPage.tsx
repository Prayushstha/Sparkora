import { Link, useOutletContext } from 'react-router';
import { useAccount } from '../../features/auth/useAuth';
import { ProductCard } from '../../features/products/ProductCard';
import type { Storefront } from '../../features/products/useStorefront';

export function WishlistPage() {
  const { account } = useAccount();
  const { products } = useOutletContext<Storefront>();
  const saved = account.wishlist.flatMap((slug) =>
    products.filter((product) => product.slug === slug),
  );
  return (
    <>
      <title>Wishlist · Sparkora</title>
      <h1 className="text-section">Wishlist</h1>
      {saved.length ? (
        <>
          <p className="mt-2 mb-6 text-sm text-muted">Saved for this session · Sample prices</p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
            {saved.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-6 border-t border-border py-8">
          <p className="mb-5 text-muted">Use the heart on a product to save it here.</p>
          <Link className="button" to="/shop">
            Browse products
          </Link>
        </div>
      )}
    </>
  );
}
