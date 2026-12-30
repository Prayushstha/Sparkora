# Phase 06 — Individual product page

## Objective

Help shoppers inspect a product, choose an available size and quantity and decide whether to add it to the bag or review it separately.

## Completed Work

- Replaced the product summary with a responsive gallery and purchase section.
- Added product information, availability, NPR prices, size choices, quantity controls, related products, sample reviews and provisional delivery information.
- Added optional fields for further photos, ingredients and directions. No instructions or ingredient lists were inferred from packaging.

## User Experience

Open a product from the homepage, search results or shop. On either WAADI page, use **Enlarge product photograph** and close with Escape or the close button. The original image is contained in its frame. Both WAADI items show the supplied 500 ml size.

Try the fictional Camellia Dew Serum to compare 30 ml and 50 ml prices. Changing size resets the proposed quantity to one. **Add to bag** opens the shared drawer. **Buy now** reviews only the chosen item, leaving the existing bag untouched. Unavailable products cannot be purchased.

## File Structure

`src/pages/storefront/` holds the route and page composition. `src/features/products/` contains gallery, image and purchase components. `src/components/ui/` contains the shared quantity control. Product fields and sample reviews live in `src/types/` and `src/data/`.

## Component Breakdown

- `SamplePage` resolves the slug from the shared snapshot. Unknown slugs render the 404.
- `ProductPage` composes breadcrumbs, gallery, selection controls, information, reviews and up to four related cards matching the category or brand.
- `ProductGallery` offers thumbnails when multiple photos exist and uses a native dialog for enlargement. Missing photos retain the labelled placeholder.
- `PurchaseOptions` manages the selected variant and quantity. `ProductInformation` renders disclosures only for available content.
- `QuantitySelector` provides labelled minus and plus buttons shared with the cart.

## Application Logic

The product record doubles as the default size. The `sizes` helper appends any additional choices. A size query parameter from a bag link preselects the matching option. React remounts the page on navigation to avoid carrying a previous selection forward. Price and availability follow the selected size. The Buy now link passes the slug, size and quantity to the read-only summary. Product reviews are matched by slug and labelled fictional. An empty state appears when no review matches.

Replace the mock snapshot with verified product, availability and review data when a service is available. Keep optional details absent until supplied.

## Code Reference

| File                                                                                 | Definitions                                                 |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `src/pages/storefront/SamplePage.tsx`                                                | `SamplePage`                                                |
| `src/pages/storefront/ProductPage.tsx`                                               | `ProductPage`, `ProductInformation`                         |
| `src/features/products/ProductGallery.tsx`, `src/features/products/ProductImage.tsx` | `ProductGallery`, `ProductImage`                            |
| `src/features/products/PurchaseOptions.tsx`, `src/features/products/samples.ts`      | `PurchaseOptions`, `sizes`, `price`                         |
| `src/components/ui/QuantitySelector.tsx`                                             | `QuantitySelector`                                          |
| `src/types/product.ts`, `src/data/products.ts`                                       | `ProductVariant`, `ProductPhoto`, `Product`, sample records |
| `src/data/productReviews.ts`, `src/services/mock/storefront.ts`                      | `productReviews`, `getStorefront`                           |

## Dependencies

No new packages. The page uses React, React Router, Lucide and native dialog and disclosure controls.

## Verification

The combined Phase 06 and 07 changes passed TypeScript, ESLint, changed-file Prettier and the production build. Chromium checks covered product page overflow at 320, 360, 390, 768, 1024, 1440 and 1920px. Verified image enlargement, Escape and focus return, disclosures, related cards, size selection, Buy now totals, unavailable products and invalid slugs.

## Known Limitations

Each WAADI item has one supplied image. The multiple-photo thumbnail path has no real multi-image fixture. Six items still have placeholders. Reviews, prices, alternate serum size and stock are illustrative. No physical device or screen reader was tested.

## Suggested Git Commit

`feat: implement reusable product details experience`

## Next Phase

Phase 07 was implemented alongside this phase by request. See the [cart walkthrough](07-shopping-cart.md).
