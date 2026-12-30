# Sparkora frontend architecture

## Startup and routing

Vite serves `index.html`. Its module script loads `src/main.tsx`, which verifies the mount element, imports global CSS and mounts React in Strict Mode. One `BrowserRouter` uses Vite’s `import.meta.env.BASE_URL` as its basename (currently `/Sparkora/`), reads the browser location and provides navigation history to `AppRoutes` in `src/app/router.tsx`.

The pathless parent route renders `App` as the storefront layout. The main landmark stays mounted. Dashboard routes supply their own navigation in place of the storefront header and footer. Unmatched routes render `NotFoundPage`. A static host would need to serve the app entry for deep links.

| Paths                                                          | Current content                                        |
| -------------------------------------------------------------- | ------------------------------------------------------ |
| `/`                                                            | Seven-section homepage                                 |
| `/shop`, `/shop/:category`                                     | Paginated and filterable product catalogue             |
| `/search`                                                      | Product and brand search with catalogue filters        |
| `/product/:slug`                                               | Product gallery, purchasing controls and related items |
| `/checkout`                                                    | Validated mock checkout for a bag or Buy now selection |
| `/order-confirmation`                                          | Mock receipt or missing-receipt state                  |
| `/about`, `/brands`                                            | Retailer introduction and directory placeholder        |
| `/contact`, `/stores`, `/policies`                             | Local enquiry, sample branches and policy status       |
| `/login`, `/register`                                          | Frontend-only sign-in and registration                 |
| `/forgot-password`                                             | Simulated recovery and reset                           |
| `/account`                                                     | Account overview and sign-out                          |
| `/account/orders/:orderId?`                                    | History or simulated tracking for one order            |
| `/account/addresses`, `/account/wishlist`, `/account/settings` | Session address book, saved products and preferences   |

`src/app/router.tsx` routes Home, Shop, search and product links through `src/pages/storefront/SamplePage.tsx`. About, Brands and Policies render through `PreviewPage`. Unknown categories and product slugs use the shared 404.

## Component and state ownership

- `src/App.tsx` manages appearance, focus and scroll on navigation. A skip link targets the main landmark.
- `src/components/header/header.tsx` owns a single active dialog. The native dialog handles modal focus and Escape. `NavLinks.tsx` shares primary links across breakpoints. `SearchOverlay.tsx` suggests products and pages. Submitting opens the full results route.
- `src/components/footer/SiteFooter.tsx` groups links from the same page records. Footer colors and the dialog backdrop use semantic tokens in `src/styles/theme.css`.
- `CartProvider` in `src/features/cart/CartProvider.tsx` wraps the persistent layout and owns the guest cart and its native dialog. `useCart` connects the header, product actions, drawer and checkout to the same state.
- `src/pages/homepage/homepage.tsx` composes sections from `src/features/home/`. Each carousel owns its selection. Native details elements manage FAQ disclosure. See the [homepage walkthrough](phases/04-homepage.md) for files and interactions.

## Product details and guest cart

`App` loads the storefront before mounting the cart. React Router outlet context makes the same snapshot available to product, catalogue and summary pages. `SamplePage` resolves the URL slug and renders `ProductPage` or the shared 404. The gallery and purchase options keep the active photograph, size and proposed quantity local. See [Phase 06](phases/06-product-details.md).

Cart lines reference a product and a variant. The current catalogue identifies a variant by product slug and size. Use stable backend variant IDs if shades or other options become available. `src/features/cart/cart.ts` validates quantities, merges matching lines and derives subtotals. Only slug, size and quantity are stored in `sparkora.cart.v1`. Restore resolves those fields against current catalogue data. A production order service must independently confirm stock and prices.

## Checkout and confirmation

`CheckoutPage` reads the current bag through `useCart` or resolves Buy now parameters against the same product snapshot through `resolveLine`. Delivery selection updates the shared `OrderSummary`. The checkout form reads its contact and address inputs only for local validation. It never sends those fields to the mock service.

`src/services/orderService.ts` exposes the mock implementation in `src/services/mock/orders.ts`. It validates each selected variant and price before generating a reference. Successful bag checkout calls `clear`. Direct checkout leaves the cart unchanged.

React Router replaces the completed checkout history entry with `/order-confirmation`. Its state contains a reference, item snapshots and delivery and payment identifiers. The confirmation page validates that state before rendering. Direct visits without a receipt show a return link. Signed-in submissions also add an in-memory order to the current account. Guest checkout produces only the receipt. See the [Phase 08 walkthrough](phases/08-checkout.md).

## Simulated authentication

`src/App.tsx` owns a nullable `CustomerAccount`. `AuthContext` shares the session and update functions with the header, storefront and account pages. The cart provider stays mounted through session changes. Sign-out clears the session and a reload starts as a guest.

`src/features/auth/AuthForm.tsx` reads inputs through FormData on submit, validates them locally, resets successful forms and passes only the optional display name to the session flow. The recovery steps stay inside `AuthPage`. There is no credential store, identity lookup, email sender, token or authentication API. Browser navigation redirects demonstrate the interface and provide no authorization. See [Phase 09](phases/09-authentication.md).

## Customer account

`AccountLayout` handles nested account navigation and forwards the storefront outlet context for product and order rendering. Guests go to login with an account return path. `AuthPage` limits that destination to known account routes. A guest heart action can also pass a product slug, which `App` checks against the catalogue before saving.

`createDemoAccount` initializes two sample orders, standard delivery and empty address and wishlist lists. `useAccount` exposes a signed-in session to child pages. Updates replace the changed fields in React state. Addresses are copied into editable checkout fields on selection. Only product snapshots, a reference, timestamps, simulated status and delivery and payment choices enter account order history. See [Phase 10](phases/10-customer-account.md).

## Catalogue and search

`App` handles storefront loading and errors. `SamplePage` passes the loaded data to `CataloguePage`. The URL is the source of truth for applied catalogue state. `src/features/catalogue/catalogue.ts` parses filters, serializes links, matches product text and returns a sorted page without reordering the source array. The header reuses the same text matcher.

`src/features/catalogue/Filters.tsx` shares one form between the desktop sidebar and mobile modal. Inputs remain drafts until applied. The route key resets draft fields during navigation, including browser history changes. See the [Phase 05 walkthrough](phases/05-product-catalogue.md) for the query parameters.

The original PNGs in `src/assets/products/waadi/` are imported by `src/data/products.ts`. The same records drive the homepage, catalogue and product detail pages. Keep supplied photos separate from sample pricing and stock. Replace local filtering with server-side queries when inventory and pagination become live.

## Design system

- `src/main.tsx` sets the document's `data-theme` before React renders. `src/styles/theme.ts` reads a valid `sparkora.theme` choice from local storage or checks system appearance at startup. The header callback updates the document, preference and React icon state. With storage blocked, the selection lasts until reload. The 404 route inherits the theme.
- `src/index.css` imports Tailwind, both variable fonts, tokens and component styles. Tailwind runs through `@tailwindcss/vite`. The Prettier plugin reads this same entry.
- Edit `src/styles/theme.css` to change the palette for both appearances. Tailwind's `@theme inline` maps utilities such as `bg-surface` and `text-foreground` to the active CSS variables. Use `text-on-primary` on primary or secondary fills. Reserve brass for decoration. The dark palette is provisional.
- Use Manrope for interface text, Cormorant Garamond for headings and the temporary wordmark. Keep the default Tailwind quarter-rem spacing scale for small gaps. Use `px-gutter` for page edges, `py-section` between sections, `rounded-control` for controls and `rounded-panel` for grouped content.
- `src/styles/controls.css` styles native elements and React Router links. See the [control and feedback examples](phases/02-design-system.md#component-breakdown). The original `src/App.css` remains for starter selectors. Prefer semantic utilities for new work.

## Where new code belongs

- Keep route declarations in `src/app/`. Pages in `src/pages/` compose feature components. Use `src/layouts/` when multiple pages need a persistent shell.
- Keep domain-specific components and hooks under `src/features/<domain>/`. Promote shared controls to `src/components/` when reuse emerges.
- Start with component state. Lift state to the nearest shared owner when it must survive navigation. The cart and demo account have separate providers and lifetimes.

## Mock service conventions

The first implementation is `getStorefront` in `src/services/mock/storefront.ts`, exported via `src/services/storefrontService.ts`. It reads `src/data/products.ts` and `src/data/home.ts`. The `useStorefront` hook in `src/features/products/` loads the snapshot and ignores late completions after unmount. The route handles loading, failure and empty data. Replace the public service export when an API is available.

1. Define shared domain types in `src/types/` and import them with `import type`. Keep component-only props local.
2. Put clearly identified demonstration records in `src/data/`. Only mock implementations in `src/services/mock/` should read these fixtures.
3. Expose a typed async interface through `src/services/<domain>Service.ts`. For example, a future product lookup can return `Promise<Product | null>`. Use null for a missing product and reject on unexpected failures. Avoid mutating fixtures.
4. A feature hook or page calls the public service and handles pending, empty, error and success states. Replace the mock behind that interface with an API client later. Components should never need to know which implementation is active.

## Tooling

`tsconfig.json` references strict browser and Node projects. ESLint applies React Hooks and Fast Refresh rules to source files and Node globals to tooling. Prettier owns formatting. The generated npm lockfile and build output are excluded from formatting.

## Business information

BranchProvider surrounds the routes. Its in-memory list starts with getBranches from `src/services/branchService.ts`. The locator and enquiry form share branch IDs. Only the selected ID travels in the URL. See [Phase 11](phases/11-branch-discovery.md).

## Retail dashboards

RetailProvider inside BranchProvider keeps sample management records alive across client-side navigation. App keeps the customer session and cart mounted while DashboardLayout replaces the storefront header and footer. The dashboard stylesheet follows controls in `src/index.css`. Tables scroll locally on narrow screens. Seller pages use the branch ID supplied through outlet context. See [Phase 12](phases/12-seller-dashboard.md).

| Base      | Child routes                                                                  | Scope                                                      |
| --------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `/seller` | `products`, `inventory`, `orders/:orderId?`, `sales`                          | One selected branch                                        |
| `/admin`  | `branches`, `products`, `inventory`, `orders/:orderId?`, `staff`, `analytics` | Global directory and catalogue, branch filtering elsewhere |

`src/services/retailService.ts` exposes the mock retail initializer and stock and revenue helpers. Branches use stable IDs so renaming a location preserves assignments and history. Inventory joins scoped branches and global products, defaulting missing pairs to zero units and unlisted. Listing and price overrides belong to the branch. A completed order uses its original unit price for reporting.

Admin pages in `src/pages/admin/` manage locations, the catalogue and staff. Overview, inventory, orders and sales reuse the components in `src/pages/seller/`. BranchPerformance adds side-by-side figures for the selected scope. Roles describe possible access only. See the [Phase 13 walkthrough](phases/13-administration-dashboard.md).
