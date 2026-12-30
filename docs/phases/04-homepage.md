# Phase 04 — Homepage

## Objective

Let stakeholders explore the homepage from featured product discovery through common shopping questions, using sample content and reversible interactions.

## Completed Work

- Composed the seven requested homepage sections with a responsive layout and both existing appearances.
- Connected four categories and four sample products to URL-based previews. Added reusable product cards, image fallbacks and a temporary bag action.
- Separated mock content from UI, labelled sample prices and fictional reviews, and left business policies provisional.

## User Experience

At `/`, select a featured item with arrows or indicators. The title, description, category, visual and destinations change together. The carousel advances only on request. **View product** opens a single sample summary. Category links open a matching subset, and **View all** opens the four samples.

Choose **Add to bag** on a card, the spotlight or a sample summary. The button confirms the addition and the header count increases. Open the bag to inspect the selected names and sizes. Reload to clear the list. Review controls work independently of the featured carousel. Use Enter or Space on a question to toggle its answer.

## File Structure

- `src/pages/homepage/` composes the homepage. `src/pages/storefront/` holds the sample destinations.
- `src/features/home/` holds editorial and shopping sections. `src/features/products/` contains shared presentation, state access and loading logic.
- `src/types/`, `src/data/` and `src/services/` separate product definitions, fixtures and data access.

## Component Breakdown

| Section          | Responsibility                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------ |
| HeroCarousel     | Presents three featured samples and coordinates text and media transitions.                |
| CategorySection  | Links Skincare, Makeup, Haircare and Fragrance to matching URL slugs.                      |
| PopularProducts  | Renders the sample product grid with brand, size and NPR price.                            |
| ProductSpotlight | Highlights one sample with a central image area, finish, size and add action.              |
| AboutSection     | Provides provisional retailer copy, a store photo placeholder and the stores link.         |
| ReviewCarousel   | Presents three explicitly fictional comments using shared manual controls.                 |
| FAQSection       | Uses six native disclosures for ordering, delivery, payments, returns, stock and branches. |

## Application Logic

`SamplePage` calls `useStorefront`. The public service currently returns an asynchronous mock snapshot. The mock selects the first three samples for the hero and Silk Leaf Hair Oil for the single spotlight. Each carousel tracks its own index and wraps at both ends. Motion animates the keyed hero elements together and respects reduced motion.

The route reads category or product slugs from React Router. Invalid slugs render the existing 404. The shop preview matches exact category slugs. The product summary reuses the same image, price formatter and action as the homepage. Neither preview needs its own copy of the data.

`App` owns the temporary list. Its context supplies an add callback to `AddSample`. The header receives the list, and a polite status message announces each addition. Repeated additions appear as separate entries.

### Replacing the photo placeholders

When verified photos arrive, store the originals under `src/assets/products/`, import them into the corresponding records and set `photo.src` and descriptive `photo.alt`. Supply `photo.srcSet` when responsive versions exist. Verify each product's brand, name, price, size and copy before pairing it with a real photo. The image component contains the photo within its frame, loads offscreen card images lazily and shows a labelled decorative motif for absent or failed sources.

## Code Reference

| Path                                                                                                             | Relevant definitions                                       |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `src/app/router.tsx`, `src/pages/storefront/SamplePage.tsx`                                                      | `AppRoutes`, `SamplePage`                                  |
| `src/pages/homepage/homepage.tsx`                                                                                | `HomePage`                                                 |
| `src/features/home/HeroCarousel.tsx`, `CarouselControls.tsx`                                                     | `HeroCarousel`, `CarouselControls`                         |
| `src/features/home/ShoppingSections.tsx`                                                                         | `CategorySection`, `PopularProducts`, `ProductSpotlight`   |
| `src/features/home/Stories.tsx`                                                                                  | `AboutSection`, `ReviewCarousel`, `FAQSection`             |
| `src/features/products/ProductCard.tsx`, `samples.ts`                                                            | `ProductCard`, `AddSample`, `price`, `AddSampleContext`    |
| `src/features/products/ProductImage.tsx`, `media.css`                                                            | `ProductImage`, `BotanicalPlaceholder`, media styling      |
| `src/App.tsx`, `src/components/header/header.tsx`                                                                | List ownership, `NavActions`, `HeaderDialog`               |
| `src/types/product.ts`, `src/data/products.ts`, `src/data/home.ts`                                               | Product and category types, samples, reviews and questions |
| `src/features/products/useStorefront.ts`, `src/services/storefrontService.ts`, `src/services/mock/storefront.ts` | `useStorefront`, `getStorefront`                           |

## Dependencies

Added `motion` for coordinated hero transitions and the reduced-motion preference. Native controls and CSS handle simpler interactions.

## Verification

- TypeScript, ESLint, changed-file Prettier and production build passed.
- Chromium on the local development server showed no horizontal overflow at 320, 360, 390, 768, 1024, 1440 and 1920px.
- Exercised hero arrows, wraparound, indicators, both hero links, all category destinations, sample summaries, invalid slugs, bag feedback and count, review navigation and all six disclosures by keyboard. Normal browsing produced no console, request or page errors.
- Separately tested an invalid image source with a browser-only fixture and checked reduced-motion rendering. No product assets were fetched.

## Known Limitations

Only the written brief and existing project styles were available. The handwritten wireframe, board image and authentic product photos were unavailable for comparison. Prices, popularity, product copy, brand names and reviews are mock content. The listing and summary routes support homepage navigation only. Full catalogue tools, product details and persistent cart behavior are future phases. Testing used Chromium without physical devices or a screen reader.

## Suggested Git Commit

`feat: implement Sparkora homepage and featured product sections`

## Next Phase

Phase 05 will expand the sample shop into a catalogue with filtering, sorting, pagination and product search after approval.
