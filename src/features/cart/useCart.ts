import { createContext, useContext } from 'react';
import type { CartLine } from './cart';

interface CartState {
  lines: CartLine[];
  count: number;
  openBag: () => void;
  clear: () => void;
  add: (line: CartLine) => void;
  update: (line: CartLine, quantity: number) => void;
  remove: (line: CartLine) => void;
}

export const CartContext = createContext<CartState | null>(null);

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('CartProvider is required');
  return cart;
}
