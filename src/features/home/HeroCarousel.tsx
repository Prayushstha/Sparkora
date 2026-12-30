import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router';
import type { Product } from '../../types/product';
import { HeroRail } from './HeroRail';
import { CarouselControls } from './CarouselControls';

export function HeroCarousel({ products }: { products: Product[] }) {
  const [position, setPosition] = useState(0);
  const index = ((position % products.length) + products.length) % products.length;
  function select(next: number) {
    const distance = next - index;
    const step =
      Math.abs(distance) > products.length / 2
        ? distance - Math.sign(distance) * products.length
        : distance;
    setPosition(position + step);
  }
  const product = products[index];
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.3 };
  return (
    <section
      aria-label="Featured products"
      aria-roledescription="carousel"
      className="grid h-[38rem] grid-rows-[22rem_1fr] bg-background sm:h-[41rem] md:h-[27rem] md:grid-cols-[46%_54%] md:grid-rows-1 lg:h-[28rem] xl:h-[30rem] 2xl:h-[32rem]"
    >
      <div className="flex min-h-0 min-w-0 flex-col justify-center px-gutter md:pr-2 lg:pl-[7vw]">
        <div aria-live="polite" aria-atomic="true">
          <motion.div
            key={product.slug}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
          >
            <p className="flex items-center gap-3 text-sm font-semibold text-primary">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 24"
                className="h-6 w-16 shrink-0 text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 14h34Q50 14 61 5M42 13Q32 12 29 3Q40 3 42 13ZM48 11Q46 4 55 1Q55 7 48 11ZM39 14Q47 11 56 19Q46 23 39 14Z" />
              </svg>
              {product.category.name} · Sample product
            </p>
            <h1
              className="mt-2 line-clamp-2 h-[2em] max-w-[15ch] text-[clamp(2.125rem,9vw,2.75rem)] leading-none tracking-tight break-words text-secondary md:mt-4 md:text-[clamp(2.5rem,4.8vw,4.75rem)]"
              title={product.name}
            >
              {product.name}
            </h1>
            <p className="mt-3 line-clamp-3 h-[4.5rem] max-w-md text-base leading-6 text-muted">
              {product.description}
            </p>
          </motion.div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 md:mt-6">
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
        <div className="mt-3 md:mt-6">
          <CarouselControls
            index={index}
            labels={products.map((item) => item.name)}
            select={select}
          />
        </div>
      </div>
      <HeroRail
        products={products}
        position={position}
        move={(direction) => setPosition((value) => value + direction)}
      />
    </section>
  );
}
