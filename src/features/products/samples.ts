import { createContext } from 'react';
import type { Product } from '../../types/product';

export const AddSampleContext = createContext<((product: Product) => void) | null>(null);
export function price(product: Product) {
  return `NPR ${product.priceNpr.toLocaleString('en-US')}`;
}
