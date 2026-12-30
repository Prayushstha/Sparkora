import shampoo from '../assets/products/waadi/keratin-shampoo.png';
import mask from '../assets/products/waadi/keratin-hair-mask.png';
import type { Category, Product } from '../types/product';

export const categories: Record<Category['slug'], Category> = {
  skincare: { slug: 'skincare', name: 'Skincare' },
  makeup: { slug: 'makeup', name: 'Makeup' },
  haircare: { slug: 'haircare', name: 'Haircare' },
  fragrance: { slug: 'fragrance', name: 'Fragrance' },
};

// Prices, stock, listing dates and popularity are simulated for every item.
export const products: Product[] = [
  {
    slug: 'waadi-keratin-shampoo',
    category: categories.haircare,
    name: 'WAADI Keratin Shampoo',
    brand: 'WAADI',
    size: '500 ml',
    priceNpr: 1350,
    inStock: true,
    listedOn: '2026-12-18',
    popularity: 95,
    description:
      'A sulphate-free shampoo from the WAADI Beauty Professional Keratin Care range, in a 500 ml pump bottle.',
    photo: {
      src: shampoo,
      alt: 'WAADI sulphate-free Keratin Shampoo in a green 500 ml pump bottle',
    },
  },
  {
    slug: 'waadi-keratin-hair-mask',
    category: categories.haircare,
    name: 'WAADI Keratin Hair Mask',
    brand: 'WAADI',
    size: '500 ml',
    priceNpr: 1550,
    inStock: true,
    listedOn: '2026-12-21',
    popularity: 89,
    description:
      'A sulphate-free hair mask from the WAADI Beauty Professional Keratin Care range, in a 500 ml jar.',
    photo: {
      src: mask,
      alt: 'WAADI sulphate-free Keratin Hair Mask in a green 500 ml jar with a yellow lid',
    },
  },
  {
    slug: 'camellia-dew',
    otherSizes: [{ size: '50 ml', priceNpr: 2550, inStock: true }],
    inStock: true,
    listedOn: '2026-11-10',
    popularity: 97,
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
    inStock: true,
    listedOn: '2026-11-11',
    popularity: 83,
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
    inStock: false,
    listedOn: '2026-11-12',
    popularity: 65,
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
    inStock: true,
    listedOn: '2026-11-13',
    popularity: 79,
    category: categories.haircare,
    name: 'Silk Leaf Hair Oil',
    brand: 'Orée Studio',
    size: '50 ml',
    priceNpr: 1650,
    finish: 'Glossy',
    description: 'A light finishing oil for a polished look, with a subtle scent of green tea.',
  },

  {
    slug: 'linen-cream',
    category: categories.skincare,
    name: 'Linen Face Cream',
    brand: 'Muse & Clay',
    size: '50 ml',
    priceNpr: 1150,
    inStock: false,
    listedOn: '2026-12-01',
    popularity: 60,
    description: 'A sample face cream with a soft matte finish.',
  },
  {
    slug: 'iris-dusk',
    category: categories.fragrance,
    name: 'Iris Dusk Eau de Parfum',
    brand: 'Atelier Vale',
    size: '30 ml',
    priceNpr: 2850,
    inStock: true,
    listedOn: '2026-12-09',
    popularity: 78,
    description: 'A sample fragrance pairing powdery iris with warm woods.',
  },
];
