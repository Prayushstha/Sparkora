import { deliveries, payments } from '../../data/checkout';
import { resolveLine, validQuantity, type CartLine } from '../../features/cart/cart';
import type { Delivery, Order, OrderItem, Payment } from '../../types/order';
import type { Product } from '../../types/product';

export function orderItems(lines: CartLine[]): OrderItem[] {
  return lines.map(({ product, variant, quantity }) => ({
    slug: product.slug,
    size: variant.size,
    quantity,
    unitPrice: variant.priceNpr,
  }));
}

export function simulateOrder(
  products: Product[],
  lines: CartLine[],
  delivery: Delivery,
  payment: Payment,
): Order {
  const items = orderItems(lines);
  if (
    !items.length ||
    items.some(({ slug, size, quantity, unitPrice }) => {
      const current = resolveLine(products, slug, size, quantity);
      return !current || current.variant.priceNpr !== unitPrice;
    })
  )
    throw new Error('Invalid order selection');

  return {
    reference: `SPK-${Date.now().toString(36).toUpperCase()}`,
    status: 'Simulated',
    items,
    delivery,
    payment,
  };
}

function isItem(item: unknown): item is OrderItem {
  return (
    !!item &&
    typeof item === 'object' &&
    'slug' in item &&
    typeof item.slug === 'string' &&
    'size' in item &&
    typeof item.size === 'string' &&
    'quantity' in item &&
    typeof item.quantity === 'number' &&
    validQuantity(item.quantity) &&
    'unitPrice' in item &&
    typeof item.unitPrice === 'number' &&
    Number.isSafeInteger(item.unitPrice) &&
    item.unitPrice >= 0
  );
}

// Only the non-personal receipt travels with the confirmation history entry.
export function readReceipt(state: unknown): Order | undefined {
  if (
    !state ||
    typeof state !== 'object' ||
    !('reference' in state) ||
    typeof state.reference !== 'string' ||
    !/^SPK-[A-Z0-9]+$/.test(state.reference) ||
    !('items' in state) ||
    !Array.isArray(state.items) ||
    !state.items.length ||
    !state.items.every(isItem) ||
    !('delivery' in state) ||
    !('payment' in state)
  )
    return;
  const delivery = deliveries.find((option) => option.id === state.delivery);
  const payment = payments.find((option) => option.id === state.payment);
  if (!delivery || !payment) return;
  return { reference: state.reference, status: 'Simulated', items: state.items, delivery, payment };
}
