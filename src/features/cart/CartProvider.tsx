import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import type { Product } from '../../types/product';
import { loadCart, saveCart, mergeLine, validQuantity, type CartLine } from './cart';
import { CartContext } from './useCart';
import { CartDrawer } from './CartDrawer';

export function CartProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  const [lines, setLines] = useState(() => loadCart(products));
  const [temporary, setTemporary] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const { key } = useLocation();
  useEffect(() => {
    drawer.current?.close();
  }, [key]);
  function commitLines(next: CartLine[]) {
    setLines(next);
    try {
      saveCart(next);
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  function openBag() {
    drawer.current?.showModal();
  }
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  return (
    <CartContext.Provider
      value={{
        lines,
        count,
        openBag,
        clear: () => commitLines([]),
        add(line) {
          commitLines(mergeLine(lines, line));
          openBag();
        },
        update(line, quantity) {
          if (validQuantity(quantity))
            commitLines(lines.map((item) => (item === line ? { ...item, quantity } : item)));
        },
        remove(line) {
          commitLines(lines.filter((item) => item !== line));
        },
      }}
    >
      {children}
      <CartDrawer drawer={drawer} temporary={temporary} />
    </CartContext.Provider>
  );
}
