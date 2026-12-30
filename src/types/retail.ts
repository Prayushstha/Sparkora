import type { Product } from './product';

export type RetailProduct = Pick<
  Product,
  'slug' | 'name' | 'brand' | 'category' | 'priceNpr' | 'size' | 'photo'
>;
export interface Stock {
  units: number;
  listed: boolean;
  price?: number;
}
export type OrderStatus = 'Pending' | 'Processing' | 'Delivered' | 'Cancelled';
export interface RetailOrder {
  id: string;
  branch: string;
  date: string;
  product: string;
  quantity: number;
  unitPrice: number;
  status: OrderStatus;
}
export interface RetailData {
  staff: Employee[];
  products: RetailProduct[];
  stock: Record<string, Stock>;
  orders: RetailOrder[];
}

export type Role = 'Manager' | 'Seller' | 'Stock clerk';
export interface Employee {
  id: string;
  name: string;
  branch: string;
  role: Role;
}
