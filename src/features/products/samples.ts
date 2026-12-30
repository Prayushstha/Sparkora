import type { Product, ProductVariant } from '../../types/product';

export function formatNpr(amount: number) {
  return `NPR ${amount.toLocaleString('en-US')}`;
}
export function price(variant: ProductVariant) {
  return formatNpr(variant.priceNpr);
}
export function sizes(product: Product): ProductVariant[] {
  return [product, ...(product.otherSizes ?? [])];
}
