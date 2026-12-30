export interface Category {
  slug: 'skincare' | 'makeup' | 'haircare' | 'fragrance';
  name: string;
}

export interface Product {
  slug: string;
  category: Category;
  name: string;
  brand: string;
  size: string;
  priceNpr: number;
  description: string;
  finish: string;
  photo?: { src: string; alt: string; srcSet?: string };
}
