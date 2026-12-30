import type { deliveries, payments } from '../data/checkout';

export type Delivery = (typeof deliveries)[number];
export type Payment = (typeof payments)[number];

export interface OrderItem {
  slug: string;
  size: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  reference: string;
  items: OrderItem[];
  delivery: Delivery;
  payment: Payment;
  status: 'Simulated';
}
