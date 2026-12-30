import type { Category, Product } from '../types/product';

export const categories: Record<Category['slug'], Category> = {
  skincare: { slug: 'skincare', name: 'Skincare' },
  makeup: { slug: 'makeup', name: 'Makeup' },
  haircare: { slug: 'haircare', name: 'Haircare' },
  fragrance: { slug: 'fragrance', name: 'Fragrance' },
};

export const products: Product[] = [
  {
    slug: 'camellia-dew',
    category: categories.skincare,
    name: 'Camellia Dew Serum',
    brand: 'Orée Studio',
    size: '30 ml',
    priceNpr: 1850,
    finish: 'Dewy',
    description:
      'A delicate, water-light serum with a soft, luminous finish for your morning ritual.',
  },
  {
    slug: 'petal-veil',
    category: categories.makeup,
    name: 'Petal Veil Tint',
    brand: 'Muse & Clay',
    size: '12 ml',
    priceNpr: 1250,
    finish: 'Satin',
    description: 'A sheer wash of dusty rose for lips and cheeks, with a soft satin finish.',
  },
  {
    slug: 'cedar-bloom',
    category: categories.fragrance,
    name: 'Cedar Bloom Mist',
    brand: 'Atelier Vale',
    size: '75 ml',
    priceNpr: 2450,
    finish: 'Floral woods',
    description:
      'A fine fragrance mist pairing the warmth of cedar with light, airy white florals.',
  },
  {
    slug: 'silk-leaf',
    category: categories.haircare,
    name: 'Silk Leaf Hair Oil',
    brand: 'Orée Studio',
    size: '50 ml',
    priceNpr: 1650,
    finish: 'Glossy',
    description: 'A light finishing oil for a polished look, with a subtle scent of green tea.',
  },
];
