import { HeroCarousel } from '../../features/home/HeroCarousel';
import {
  CategorySection,
  PopularProducts,
  ProductSpotlight,
} from '../../features/home/ShoppingSections';
import { AboutSection, FAQSection, ReviewCarousel } from '../../features/home/Stories';
import type { Storefront } from '../../features/products/useStorefront';

export function HomePage({ data }: { data: Storefront }) {
  const { products, categories, reviews, questions, featured, spotlight } = data;
  return (
    <div className="min-w-0 bg-surface">
      <title>Sparkora</title>
      {featured.length > 0 && <HeroCarousel products={featured} />}
      <CategorySection categories={categories} />
      <PopularProducts products={products.slice(0, 4)} />
      {spotlight && <ProductSpotlight product={spotlight} />}
      <AboutSection />
      {reviews.length > 0 && <ReviewCarousel reviews={reviews} />}
      <FAQSection questions={questions} />
    </div>
  );
}
