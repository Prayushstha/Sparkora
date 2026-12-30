# Phase 05 — Product catalogue and search

## Objective

Support browsing, finding and comparing products across brands and categories. Keep the current selection shareable and use the two supplied WAADI photographs.

## Completed Work

- Built a compact catalogue banner, breadcrumbs, search form, responsive product grid, filter sidebar, mobile drawer and numbered pagination.
- Added category, multiple brand, inclusive NPR price and availability filters. Added recommended, ascending price, descending price, newest and popularity ordering.
- Extended header search with product suggestions, brand matching and full results while retaining page links.
- Added the supplied WAADI Keratin Shampoo and Keratin Hair Mask, both labelled 500 ml. Featured them in the hero and popular products, with the mask in the spotlight. The original PNGs are preserved.
- Expanded the sample catalogue to eight entries and disabled bag actions for unavailable items.

## User Experience

Open `/shop` or a category on the homepage. Choose a category, check one or more brands, set either or both price bounds and optionally select stock status. Choose **Apply filters**. On smaller screens open **Filters** first. Escape or Close dismisses unsubmitted changes. Remove individual selections above the grid, reset all filters or clear the search separately. A reversed price range displays an inline error.

Use the header search to select a suggested product or press Enter for all matches. For example, `/search?q=waadi` shows the two supplied items. The catalogue search keeps applied filters. If there are no matches, **View all products** starts over. Select a product to open its existing summary. Browser Back restores the catalogue selection.

## File Structure

- `src/pages/storefront/` handles the loading boundary, catalogue and product preview.
- `src/features/catalogue/` contains the shared form, mobile dialog and URL and result functions.
- `src/components/header/` contains the global search entry.
- `src/assets/products/waadi/` contains the supplied `keratin-shampoo.png` and `keratin-hair-mask.png`.
- `src/data/`, `src/types/` and `src/services/mock/` hold sample records, product types and featured selections.

## Component Breakdown

`SamplePage` loads the storefront snapshot and delegates shop and search routes to `CataloguePage`. `CatalogueBanner` renders the page title, breadcrumbs and search field. `FilterForm` collects pending selections and validates the bounds. `MobileFilters` opens the same form in a native dialog with focus containment and Escape dismissal. `ProductCard` displays the full photo in a square frame and retains the fallback for products without photos.

`SearchOverlay` holds its draft query locally. It suggests up to four products and lists matching site pages. Submitting the search opens the results route. The existing header dialog closes on navigation.

## Application Logic

The route supplies the category on `/shop/:category`. Search results use `/search` with an optional category parameter. The other parameters work on both routes.

| Parameter    | Meaning                                                                |
| ------------ | ---------------------------------------------------------------------- |
| `q`          | Words matched across brand and product name, ignoring case and accents |
| `category`   | Category slug on the search route                                      |
| `brand`      | Repeat for multiple selected brands                                    |
| `min`, `max` | Inclusive whole-rupee bounds                                           |
| `stock`      | `in` or `out`                                                          |
| `sort`       | `low`, `high`, `newest`, `popular` or default recommended order        |
| `page`       | One-based page, six products per page                                  |

For example, `/shop/haircare?brand=WAADI&min=1400&max=1600&stock=in` currently returns the mask. Brand selections match any selected brand. Other filters must all match. Filtering precedes sorting and pagination. New searches, filters and sorting return to page one. Invalid category slugs use the existing 404.

Recommendations follow fixture order. Dates, popularity, stock and prices are simulated. When a backend is available, send the parsed filters to the service and return one page plus the total match count. Keep the URL and controls intact.

## Code Reference

| File                                                                                                           | Definitions                                                  |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `src/app/router.tsx`                                                                                           | `AppRoutes`                                                  |
| `src/pages/storefront/SamplePage.tsx`                                                                          | `SamplePage`                                                 |
| `src/pages/storefront/CataloguePage.tsx`                                                                       | `CataloguePage`, `CatalogueBanner`                           |
| `src/features/catalogue/Filters.tsx`                                                                           | `FilterForm`, `MobileFilters`                                |
| `src/features/catalogue/catalogue.ts`                                                                          | `readFilters`, `catalogueUrl`, `matchesSearch`, `getResults` |
| `src/components/header/SearchOverlay.tsx`                                                                      | `SearchOverlay`                                              |
| `src/features/products/ProductCard.tsx`, `src/features/products/media.css`                                     | `ProductCard`, `AddSample`, photo framing                    |
| `src/data/products.ts`, `src/types/product.ts`                                                                 | Product records and `Product`                                |
| `src/services/mock/storefront.ts`, `src/pages/homepage/homepage.tsx`, `src/features/home/ShoppingSections.tsx` | Featured products, popular selection and spotlight           |

## Dependencies

No new packages. React Router manages URLs and history. Native forms and a modal dialog handle input and mobile filtering.

## Verification

- TypeScript, ESLint, changed-file Prettier and production build passed. Both built PNGs matched the source files byte for byte.
- Chromium production preview checks covered 320, 360, 390, 768, 1024, 1280, 1440 and 1920px. Both photos loaded, the first two card titles aligned within one CSS pixel and no horizontal overflow occurred.
- Tested both WAADI slides, combined filters, reversed bounds, multiple brands, stock restrictions, all five sort choices, pagination, query persistence, header and catalogue search, accented names, clearing selections, empty results, Escape and focus return, history, sample bag addition and unknown categories. No page, console or request errors were observed.

## Known Limitations

Six products use fictional sample records and marked placeholders. No actual prices, stock levels or popularity figures have been confirmed. Product details and bag persistence remain future work. Browser checks used Chromium without a physical device or screen reader.

## Suggested Git Commit

`feat: implement product catalogue filters sorting and search`

## Next Phase

Phase 06 will expand the single-product preview into a detailed product experience after approval.
