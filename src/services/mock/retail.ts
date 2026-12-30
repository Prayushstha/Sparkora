import { staff } from '../../data/staff';
import { products } from '../../data/products';
import type { Branch } from '../../types/branch';
import type { OrderStatus, RetailData, RetailOrder, Stock } from '../../types/retail';

export const statuses: OrderStatus[] = ['Pending', 'Processing', 'Delivered', 'Cancelled'];
export const lowLimit = 5;
export const stockKey = (branch: string, slug: string) => branch + ':' + slug;
export const emptyStock: Stock = { units: 0, listed: false };
export function createRetailData(branches: Branch[]): RetailData {
  const stock: RetailData['stock'] = {};
  const orders: RetailOrder[] = [];
  branches.forEach(({ id }, index) => {
    products.forEach((product, i) => {
      stock[stockKey(id, product.slug)] = {
        units: (i * 11 + index * 7 + 3) % 27,
        listed: product.inStock,
      };
    });
    for (let day = 30; day >= 1; day--) {
      const product = products[(day + index * 3) % products.length];
      orders.push({
        id: 'SO-' + (1000 + day * 10 + index),
        branch: id,
        date: '2026-12-' + String(day).padStart(2, '0'),
        product: product.slug,
        quantity: 1 + ((day + index) % 3),
        unitPrice: product.priceNpr,
        status:
          day === 30
            ? 'Pending'
            : day === 29
              ? 'Processing'
              : day % 9 === 0
                ? 'Cancelled'
                : 'Delivered',
      });
    }
  });
  return {
    products: [...products],
    staff: [...staff],
    stock,
    orders: orders.sort((a, b) => b.date.localeCompare(a.date)),
  };
}
export function revenue(orders: RetailOrder[]) {
  return orders.reduce(
    (sum, row) => sum + (row.status === 'Delivered' ? row.quantity * row.unitPrice : 0),
    0,
  );
}
