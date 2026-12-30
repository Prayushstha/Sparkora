import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { OrderList } from '../../features/account/OrderList';
import { useAccount } from '../../features/auth/useAuth';

export function SessionPage() {
  const { account } = useAccount();
  return (
    <>
      <title>My account · Sparkora</title>
      <h1 className="text-section break-words text-secondary">Welcome, {account.displayName}</h1>
      <p className="mt-2 text-sm text-muted">Demo account · {account.delivery.label} preferred</p>
      <div className="my-8 grid gap-4 sm:grid-cols-2">
        <Link
          className="flex min-h-20 items-center justify-between rounded-control bg-background px-5 font-semibold"
          to="/account/wishlist"
        >
          Wishlist ({account.wishlist.length})<ArrowUpRight size={18} />
        </Link>
        <Link
          className="flex min-h-20 items-center justify-between rounded-control bg-background px-5 font-semibold"
          to="/account/addresses"
        >
          Saved addresses ({account.addresses.length})<ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-subheading">Recent orders</h2>
        <Link to="/account/orders" className="text-sm underline underline-offset-4">
          View all
        </Link>
      </div>
      <OrderList orders={account.orders.slice(0, 2)} />
      <Link to="/shop" className="button mt-8">
        Continue shopping
      </Link>
    </>
  );
}
