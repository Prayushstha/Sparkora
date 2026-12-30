import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router';
import type { Product } from '../../types/product';
import { useAuth } from '../auth/useAuth';

export function WishlistButton({ product }: { product: Product }) {
  const { session, updateAccount } = useAuth();
  const navigate = useNavigate();
  const saved = session?.wishlist.includes(product.slug) ?? false;
  const label = saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`;
  function toggle() {
    if (!session) {
      navigate('/login', { state: { returnTo: '/account/wishlist', save: product.slug } });
      return;
    }
    updateAccount({
      wishlist: saved
        ? session.wishlist.filter((slug) => slug !== product.slug)
        : [product.slug, ...session.wishlist],
    });
  }
  return (
    <button
      type="button"
      className="icon-button shrink-0 rounded-full bg-surface text-primary shadow-surface"
      aria-pressed={saved}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <Heart size={19} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
    </button>
  );
}
