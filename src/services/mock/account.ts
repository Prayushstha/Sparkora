import { sampleOrders } from '../../data/account';
import { deliveries } from '../../data/checkout';
import type { CustomerAccount } from '../../types/account';

export function createDemoAccount(name?: string): CustomerAccount {
  return {
    displayName: name || 'Demo customer',
    delivery: deliveries[0],
    orders: [...sampleOrders],
    addresses: [],
    wishlist: [],
  };
}
