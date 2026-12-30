export interface Category {
  slug: 'skincare' | 'makeup' | 'haircare' | 'fragrance';
  name: string;
}

export interface ProductVariant {
  size: string;
  priceNpr: number;
  inStock: boolean;
}

export interface ProductPhoto {
  src: string;
  alt: string;
  srcSet?: string;
}

// The catalogue card displays the default size and price.
export interface Product extends ProductVariant {
  slug: string;
  category: Category;
  name: string;
  brand: string;
  description: string;
  finish?: string;
  listedOn: string;
  popularity: number;
  photo?: ProductPhoto;
  additionalPhotos?: ProductPhoto[];
  otherSizes?: ProductVariant[];
  ingredients?: string;
  directions?: string;
}
