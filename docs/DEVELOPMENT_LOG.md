# Development log

## 2026-12-30 — Phase 01 — Project foundation and architecture

- **Work.** Preserved the header and Tailwind integration, connected React Router, added 404 recovery, made strict TypeScript explicit, configured ESLint and Prettier, and documented mock service boundaries.
- **Files.** Updated `index.html`, `src/main.tsx`, `package.json`, `package-lock.json`, `eslint.config.js`, `tsconfig.app.json`, `tsconfig.node.json` and `README.md`. Added `.prettierrc.json`, `.prettierignore`, `src/app/router.tsx`, `src/pages/errors/NotFoundPage.tsx`, `docs/ARCHITECTURE.md`, this log and the [Phase 01 walkthrough](phases/01-project-foundation.md).
- **Verification.** TypeScript, ESLint, changed-file Prettier checks and production build passed. Chromium checks passed at 390px and 1440px for routing and existing header interactions with no console or network errors.
- **Known issues.** Six untouched files differ from Prettier defaults configured for this project. The header is the only root content, with search, profile and other destinations pending. A favicon is pending.
- **Suggested commit.** `chore: establish project architecture and tooling`

## 2026-12-30 — Phase 02 — Design system and theme

- **Work.** Added semantic theme tokens, locally bundled fonts, responsive type and spacing, reusable controls, focus and feedback styles, and a page-wide theme preference.
- **Files.** Added `src/styles/{theme.css,theme.ts,controls.css}` and the [Phase 02 walkthrough](phases/02-design-system.md). Updated `src/index.css`, `src/main.tsx`, `src/App.tsx`, `src/components/header/header.tsx`, `src/pages/errors/NotFoundPage.tsx`, `package.json`, `package-lock.json`, `README.md`, `docs/ARCHITECTURE.md` and this log.
- **Verification.** TypeScript, ESLint, changed-file formatting and build passed. Chromium checks passed across six viewport widths. Checked theme persistence and storage fallback, font loading, contrast, keyboard focus, reduced motion, feedback styling and navigation.
- **Known issues.** Dark colors are provisional. The storefront body and functional search remain pending. Three untouched files still differ from Prettier formatting.
- **Suggested commit.** `feat: implement theme and reusable design system`

## 2026-12-30 — Phase 03 — Shared layout and navigation

- **Work.** Added persistent navigation, a footer, route previews, page search, guest and empty bag entry points, dialog controls and focus handling.
- **Files.** Updated `src/App.tsx`, `src/app/router.tsx`, `src/components/header/`, `src/pages/errors/NotFoundPage.tsx`, `src/index.css`, `src/styles/theme.css`, `README.md`, `docs/ARCHITECTURE.md` and this log. Added `src/components/footer/SiteFooter.tsx`, `src/constants/navigation.ts`, `src/pages/storefront/PreviewPage.tsx` and the [Phase 03 walkthrough](phases/03-shared-layout.md).
- **Verification.** TypeScript, ESLint, changed-file Prettier and production build passed. Chromium checks covered seven widths, navigation, page search, dialog dismissal, focus, theme persistence and 404 recovery.
- **Known issues.** Preview destinations contain no products or customer data. Business details are pending. Three untouched files still differ from repository formatting.
- **Suggested commit.** `feat: implement responsive site header footer and layouts`

## 2026-12-30 — Phase 04 — Homepage

- **Work.** Implemented the seven homepage sections, manual carousels, product cards and placeholders, sample category and product destinations, and in-memory bag additions. Added Motion for hero transitions.
- **Files.** Updated `package.json`, `package-lock.json`, `src/App.tsx`, `src/app/router.tsx`, `src/components/header/`, `src/constants/navigation.ts`, `src/pages/homepage/homepage.tsx`, README, architecture and this log. Added `src/pages/storefront/SamplePage.tsx`, `src/features/home/`, `src/features/products/`, `src/data/`, `src/services/`, `src/types/product.ts` and the [Phase 04 walkthrough](phases/04-homepage.md).
- **Verification.** TypeScript, ESLint, changed-file Prettier and build passed. Chromium checks covered seven widths, carousels, sample routes, bag additions, keyboard FAQs, reduced motion and image fallback.
- **Known issues.** No supplied photos or visual references were available. The sample bag resets on refresh. Three untouched files have existing formatting differences.
- **Suggested commit.** `feat: implement Sparkora homepage and featured product sections`

## 2026-12-30 — Phase 05 — Product catalogue and search

- **Work.** Implemented catalogue and search routes, responsive filtering, sorting, pagination, shareable URLs and empty results. Added two original WAADI PNGs and featured both products on the homepage.
- **Files.** Added `src/assets/products/waadi/`, `src/features/catalogue/`, `src/pages/storefront/CataloguePage.tsx` and the [Phase 05 walkthrough](phases/05-product-catalogue.md). Updated `src/app/router.tsx`, `src/components/header/SearchOverlay.tsx`, `src/data/products.ts`, `src/features/home/ShoppingSections.tsx`, `src/features/products/`, `src/pages/homepage/homepage.tsx`, `src/pages/storefront/SamplePage.tsx`, `src/services/mock/storefront.ts`, `src/types/product.ts`, README, architecture and this log.
- **Verification.** TypeScript, ESLint, changed-file Prettier and build passed. Chromium production preview checks passed across eight widths. Both supplied images matched the production assets byte for byte.
- **Known issues.** Stock, NPR prices, dates and rankings are mock data. Six photos remain pending. Three untouched files still differ from the configured formatting.
- **Suggested commit.** `feat: implement product catalogue filters sorting and search`

## 2026-12-30 — Phase 06 — Individual product page

- **Work.** Added product galleries, size selection, purchasing controls, disclosures, related items and clearly fictional reviews. Completed alongside Phase 07 by request.
- **Files.** Updated `src/pages/storefront/SamplePage.tsx`, `src/features/products/`, `src/data/products.ts`, `src/types/product.ts`, `src/services/mock/storefront.ts`, README, architecture and this log. Added `src/pages/storefront/ProductPage.tsx`, `src/components/ui/QuantitySelector.tsx`, `src/data/productReviews.ts` and the [Phase 06 walkthrough](phases/06-product-details.md).
- **Verification.** Combined TypeScript, ESLint, changed-file formatting and production build passed. Chromium verified responsive layouts, photo enlargement and focus, size and price changes, related cards, unavailable items and Buy now.
- **Known issues.** One photo per WAADI item. No verified directions or ingredients were supplied. Prices, stock and reviews remain illustrative.
- **Suggested commit.** `feat: implement reusable product details experience`

## 2026-12-30 — Phase 07 — Shopping cart

- **Work.** Connected a persistent guest bag, responsive drawer, shared quantity controls, subtotal and read-only checkout preview.
- **Files.** Added `src/features/cart/`, `src/pages/storefront/CheckoutPreview.tsx` and the [Phase 07 walkthrough](phases/07-shopping-cart.md). Updated `src/App.tsx`, `src/app/router.tsx`, `src/components/header/header.tsx`, `src/features/home/ShoppingSections.tsx`, `src/features/products/`, README, architecture and this log.
- **Verification.** Combined TypeScript, ESLint, changed-file formatting and production build passed. Chromium verified merging, distinct variants, quantity controls, removal, subtotal, refresh, invalid data, storage failure and checkout previews.
- **Known issues.** Local storage is browser-specific. The prototype caps quantities at 99 per size. Order submission remains pending. The repository-wide formatting check still flags three untouched files.
- **Suggested commit.** `feat: implement persistent shopping cart and cart drawer`

## 2026-12-30 — Phase 08 — Checkout and order confirmation

- **Work.** Replaced the read-only checkout preview with validated guest and direct checkout flows, selectable delivery and simulated payment methods, live totals and a confirmation receipt.
- **Files.** Updated `src/app/router.tsx`, `src/data/home.ts`, `src/features/cart/`, README, architecture and this log. Replaced `src/pages/storefront/CheckoutPreview.tsx` with `CheckoutPage.tsx`. Added `src/pages/storefront/OrderConfirmationPage.tsx`, `src/data/checkout.ts`, `src/features/checkout/`, `src/types/order.ts`, `src/services/orderService.ts`, `src/services/mock/orders.ts` and the [Phase 08 walkthrough](phases/08-checkout.md).
- **Verification.** TypeScript, ESLint, changed-file Prettier and build passed. Chromium checked seven widths, validation, totals, both checkout paths, receipt refresh, bag persistence and privacy of fictional form values.
- **Known issues.** Delivery rates and payment choices are provisional. The receipt belongs to the browser history entry. No account order history exists yet. Three unrelated files retain formatting differences.
- **Suggested commit.** `feat: implement mock checkout and order confirmation`

## 2026-12-30 — Phase 09 — Authentication interface

- **Work.** Added sign-in, registration, simulated recovery, validation, password visibility, temporary session state and sign-out. Preserved the guest shopping bag.
- **Files.** Added `src/features/auth/`, `src/pages/account/` and the [Phase 09 walkthrough](phases/09-authentication.md). Updated `src/App.tsx`, `src/app/router.tsx`, `src/components/header/header.tsx`, `src/constants/navigation.ts`, README, architecture and this log.
- **Verification.** TypeScript, ESLint, changed-file Prettier and production build passed. Chromium checked seven sign-in widths, authentication flows, privacy of demo inputs and cart persistence.
- **Known issues.** Frontend simulation only. Refresh ends the session. No real credentials, accounts, recovery email or dashboard. Three untouched files retain formatting differences.
- **Suggested commit.** `feat: implement customer authentication prototype`

## 2026-12-30 — Phase 10 — Customer account

- **Work.** Added account navigation, order history and tracking, saved addresses, shared wishlist controls, settings and signed-in checkout integration.
- **Files.** Updated app routing, navigation, authentication, product cards, checkout and storefront pages. Added account types, mock data, initialization, layout, features and pages. Updated README, architecture and this log. See the [Phase 10 walkthrough](phases/10-customer-account.md) for individual paths.
- **Verification.** TypeScript, ESLint, changed-file Prettier and production build passed. Chromium exercised eight widths, both themes, account flows, guest checkout and authentication.
- **Known issues.** Session changes expire on sign-out or reload. Tracking is simulated. Three unrelated files retain formatting differences.
- **Suggested commit.** `feat: implement customer account orders wishlist and settings`

## 2026-12-30 — Phase 11 — Store and business information

- **Work and files.** Added StoresPage, ContactPage, branch data, type, service and provider. Updated routes, README and architecture. See the [walkthrough](phases/11-branch-discovery.md).
- **Verification.** TypeScript, ESLint, changed-file formatting, build and Chromium checks of filters, validation and network traffic passed.
- **Known issues.** Locations are fictional. Enquiries remain local.
- **Suggested commit.** `feat: implement branch discovery and business information`

## 2026-12-30 — Phase 12 — Seller dashboard

- **Work and files.** Added DashboardLayout, retail types, mock service, shared retail components and seller pages. Updated routing, App, footer, styles, README and architecture. See the [walkthrough](phases/12-seller-dashboard.md).
- **Verification.** TypeScript, ESLint, changed-file formatting, build and Chromium checks passed. Verified branch isolation, navigation, filters, edits and delivered revenue.
- **Known issues.** Sample data resets on reload and runs separately from customer purchases.
- **Suggested commit.** `feat: implement branch seller dashboard prototype`

## 2026-12-30 — Phase 13 — Administration dashboard

- **Work.** Added global branch and product editing, filtered inventory and orders, staff assignments and comparative analytics. Matched the browser router to Vite’s configured base path.
- **Files.** Updated `src/main.tsx`, routing, dashboard layout, retail components and services, admin and shared seller pages, staff data, README and architecture. See the [Phase 13 walkthrough](phases/13-administration-dashboard.md).
- **Verification.** TypeScript, ESLint, changed-file formatting, build and Chromium checks passed. Checked shared stock, branch visibility, order updates, staff assignment and sample reports.
- **Known issues.** Roles and transactions are illustrative. A refresh restores sample data. Static hosting requires a deep-link fallback.
- **Suggested commit.** `feat: implement central administration dashboard prototype`

## 2026-12-30 — Homepage audit refinements

- **Work.** Reserved storefront scroll clearance for the sticky header, aligned hero controls to the tallest slide and distinguished selected carousel marks from hover. Added a brass sprig, brought the mobile photograph 40px higher at 390px and capped the inner category and product grids at 1600px.
- **Files.** Updated `src/index.css`, `src/components/header/header.tsx` and the hero, shared carousel controls and shopping sections in `src/features/home/`.
- **Verification.** TypeScript, ESLint, changed-file Prettier and production build passed. Chromium repeated clicks at a fixed coordinate across all three slides at seven widths in both themes. Forward and reverse keyboard traversal at 360, 390 and 1440px found no fully obscured main controls.
- **Limitations.** Physical touch and screen reader checks remain outstanding.
- **Suggested commit.** `fix: refine homepage composition and keep focus and carousel controls visible`

## 2026-12-30 — Compact featured carousel

- **Work.** HeroCarousel reserves two title lines and three description lines within fixed responsive heights. HeroRail supports side preview hover, click, dragging, touch and keyboard controls. The original product files remain intact.
- **Files.** Updated `src/features/home/HeroCarousel.tsx` and added `src/features/home/HeroRail.tsx` and `src/features/home/hero.css`.
- **Verification.** TypeScript build, lint, focused formatting and Chromium checks across eight widths from 320 to 1920px. Tested mouse, keyboard and emulated touch input.
- **Limitations.** The two CSS silhouettes match the supplied WAADI shots. Replace those rules when changing the source photos. Other products use their existing imagery or fallback.
- **Suggested commit.** `feat: compact the homepage hero and add a horizontal product carousel`

## 2026-12-30 — Five featured products

- Expanded the catalogue from eight to 15 entries. The first five products each have a distinct image. The remaining ten reuse two shuffled copies of the five images, assigned once to keep listings consistent.
- Added three transparent reference-based mockups under `src/assets/products/sets/`. Moved the WAADI silhouettes to shared product rendering so they also work on reused photos.
- Verified the production build, lint, five-slide wraparound at four widths, three catalogue pages and all 15 product detail images. Vite flagged a 500.51 kB minified chunk.
- Packaging text and repeated imagery are illustrative. The silver set retains a watermark.
