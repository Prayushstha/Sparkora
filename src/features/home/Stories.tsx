import { Image, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import type { Storefront } from '../products/useStorefront';
import { CarouselControls } from './CarouselControls';

export function AboutSection() {
  return (
    <section className="grid items-center gap-8 px-gutter py-section md:grid-cols-2 lg:gap-20">
      <div className="grid aspect-[2/1] place-content-center justify-items-center gap-3 border border-border bg-background text-sm text-muted">
        <Image aria-hidden="true" strokeWidth={1.25} />
        Store photograph pending
      </div>
      <div>
        <h2>About Sparkora</h2>
        <p className="mt-4 max-w-lg text-muted">
          Sparkora brings beauty brands from across our branches together in one place. Browse
          skincare, makeup, haircare and fragrances side by side, from everyday essentials to
          something new for your shelf.
        </p>
        <Link
          className="mt-5 inline-block text-sm font-semibold underline underline-offset-4"
          to="/stores"
        >
          Our stores
        </Link>
      </div>
    </section>
  );
}

export function ReviewCarousel({ reviews }: { reviews: Storefront['reviews'] }) {
  const [index, select] = useState(0);
  const review = reviews[index];
  return (
    <section
      className="flex flex-col items-center bg-background px-gutter py-14 text-center"
      aria-label="Sample customer reviews"
      aria-roledescription="carousel"
    >
      <h2>Customer reviews</h2>
      <p className="my-4 text-sm text-muted">Demonstration content · Fictional reviews</p>
      <figure aria-live="polite" className="my-5 max-w-2xl">
        <blockquote className="font-display text-subheading leading-tight font-medium">
          “{review.text}”
        </blockquote>
        <figcaption className="mt-5 text-sm font-semibold">{review.author}</figcaption>
      </figure>
      <CarouselControls index={index} select={select} labels={reviews.map((item) => item.author)} />
    </section>
  );
}

export function FAQSection({ questions }: { questions: Storefront['questions'] }) {
  return (
    <section className="mx-auto max-w-4xl px-gutter py-section">
      <h2 className="mb-8">Frequently asked questions</h2>
      {questions.map(([question, answer]) => (
        <details className="group border-b border-border" key={question}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold">
            {question}
            <Plus className="shrink-0 group-open:rotate-45" size={18} aria-hidden="true" />
          </summary>
          <p className="pb-6 text-muted">{answer}</p>
        </details>
      ))}
    </section>
  );
}
