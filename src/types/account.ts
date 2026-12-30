import type { Delivery, Order } from './order';

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
  city: string;
  district: string;
}

export type OrderStage = 'Placed' | 'Processing' | 'Shipped' | 'Delivered';
export interface AccountOrder extends Order {
  placedAt: string;
  stage: OrderStage;
}

export interface CustomerAccount {
  displayName: string;
  delivery: Delivery;
  orders: AccountOrder[];
  addresses: SavedAddress[];
  wishlist: string[];
}
