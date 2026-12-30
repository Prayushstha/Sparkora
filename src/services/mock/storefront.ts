import { productReviews } from '../../data/productReviews';
import { categories, products } from '../../data/products';
import { questions, reviews } from '../../data/home';

export async function getStorefront() {
  return {
    categories: Object.values(categories),
    products,
    questions,
    reviews,
    productReviews,
    featured: products.slice(0, 3),
    spotlight: products.find((item) => item.slug === 'waadi-keratin-hair-mask'),
  };
}
