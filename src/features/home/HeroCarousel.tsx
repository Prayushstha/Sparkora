import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/product';
import { ProductImage } from '../products/ProductImage';
import { CarouselControls } from './CarouselControls';

export function HeroCarousel({ products }: { products: Product[] }) {
  const [index, select] = useState(0);
  const product = products[index];
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.45 };
  return (
    <section
      aria-label="Featured products"
      aria-roledescription="carousel"
      className="grid bg-background md:grid-cols-2"
    >
      <div className="flex flex-col justify-center px-gutter pt-9 pb-5 md:py-12 lg:pl-[7vw]">
        <div aria-live="polite" aria-atomic="true">
          <motion.div
            key={product.slug}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
          >
            <p className="flex items-center gap-3 text-sm font-semibold text-primary">
              <span className="h-px w-10 bg-accent" />
              {product.category.name} · Sample product
            </p>
            <h1 className="mt-5 max-w-[10ch] text-hero leading-[0.95] tracking-tight text-secondary">
              {product.name}
            </h1>
            <p className="mt-5 max-w-sm text-muted">{product.description}</p>
          </motion.div>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link className="button" to={`/product/${product.slug}`}>
            View product <ArrowUpRight size={16} />
          </Link>
          <Link
            className="inline-flex min-h-control items-center text-sm font-semibold underline underline-offset-4"
            to={`/shop/${product.category.slug}`}
          >
            Shop {product.category.name.toLowerCase()}
          </Link>
        </div>
        <div className="mt-6 md:mt-12">
          <CarouselControls
            index={index}
            labels={products.map((item) => item.name)}
            select={select}
          />
        </div>
      </div>
      <div className="relative min-h-[min(84vw,25rem)] overflow-hidden md:min-h-[clamp(33rem,44vw,46rem)]">
        <motion.div
          key={product.slug}
          className="absolute inset-0"
          initial={reduced ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
        >
          <ProductImage product={product} eager />
        </motion.div>
      </div>
    </section>
  );
}
