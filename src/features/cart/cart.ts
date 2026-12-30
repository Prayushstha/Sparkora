import type { Product, ProductVariant } from '../../types/product';
import { sizes } from '../products/samples';

export interface CartLine {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export const quantityLimit = 99;
const storageKey = 'sparkora.cart.v1';

export function lineKey(product: Product, variant: ProductVariant) {
  return `${product.slug}:${variant.size}`;
}

export function subtotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.variant.priceNpr * line.quantity, 0);
}

export function validQuantity(quantity: number) {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= quantityLimit;
}

export function resolveLine(
  products: Product[],
  slug: unknown,
  size: unknown,
  quantity: unknown,
): CartLine | undefined {
  const product = products.find((item) => item.slug === slug);
  if (!product || typeof quantity !== 'number' || !validQuantity(quantity)) return;
  const variant = sizes(product).find((option) => option.size === size);
  if (variant?.inStock) return { product, variant, quantity };
}

export function mergeLine(lines: CartLine[], item: CartLine) {
  if (!item.variant.inStock || !validQuantity(item.quantity)) return lines;
  const key = lineKey(item.product, item.variant);
  const existing = lines.find((line) => lineKey(line.product, line.variant) === key);
  if (!existing) return [...lines, item];
  const quantity = existing.quantity + item.quantity;
  if (!validQuantity(quantity)) return lines;
  return lines.map((line) => (line === existing ? { ...line, quantity } : line));
}

export function loadCart(products: Product[]) {
  const lines: CartLine[] = [];
  try {
    const records: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    if (!Array.isArray(records)) return lines;
    return records.reduce<CartLine[]>((cart, record: unknown) => {
      if (
        !record ||
        typeof record !== 'object' ||
        !('slug' in record) ||
        !('size' in record) ||
        !('quantity' in record)
      )
        return cart;
      const line = resolveLine(products, record.slug, record.size, record.quantity);
      return line ? mergeLine(cart, line) : cart;
    }, lines);
  } catch {
    return lines;
  }
}

export function saveCart(lines: CartLine[]) {
  const records = lines.map(({ product, variant, quantity }) => ({
    slug: product.slug,
    size: variant.size,
    quantity,
  }));
  localStorage.setItem(storageKey, JSON.stringify(records));
}
