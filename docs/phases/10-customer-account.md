# Phase 10 — Customer account

## Objective

Give customers one place to review simulated purchases, save products and prepare for their next checkout.

## Completed Work

- Added account navigation, recent orders, detailed tracking and sign-out.
- Connected product hearts, address management and profile preferences to one temporary session.
- Linked signed-in checkout receipts to order history while retaining guest checkout.

## User Experience

Use fictional details at `/login` or `/register`. Opening an account link as a guest returns you to that page after sign-in. Selecting a heart as a guest opens sign-in and saves the product on success.

Try adding a delivery address and selecting express delivery in Settings. Start checkout from a product or the bag. Choose the saved address to populate the editable street, city and district fields. Changes made there apply to this checkout only. Place the simulated order and follow View order to see its progress.

## File Structure

- `src/App.tsx`, `src/app/router.tsx`, `src/constants/navigation.ts` and `src/layouts/AccountLayout.tsx` own session state, routes and navigation.
- `src/types/account.ts`, `src/data/account.ts` and `src/services/mock/account.ts` define account data, sample orders and initialization.
- `src/features/auth/useAuth.ts` and `src/features/account/` provide shared hooks, order presentation and wishlist controls.
- `src/pages/account/` contains the authentication and account screens. Product and checkout integration lives in `src/pages/storefront/` and the shared product and checkout features.

## Component Breakdown

| Route                      | Component under `src/pages/account/` | Responsibilities                                                                                                                        |
| -------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `/login`, `/register`      | `AuthPage.tsx`                       | Uses AuthForm, checks the account return path and forwards a pending save through sign-in or registration.                              |
| `/account`                 | `SessionPage.tsx`                    | Reads the display name, preferred delivery and list counts from useAccount. Shows the first two orders with OrderList.                  |
| `/account/orders`          | `OrdersPage.tsx`                     | Lists all session orders with dates, thumbnails, delivery-inclusive totals and stages.                                                  |
| `/account/orders/:orderId` | `OrdersPage.tsx`                     | Finds the reference in session orders. Marks the active step and renders OrderSummary. Unknown references offer a link back to history. |
| `/account/addresses`       | `AddressesPage.tsx`                  | AddressForm validates fictional entries before replacing or adding a record. Deleting requires confirmation. Cancel discards the draft. |
| `/account/wishlist`        | `WishlistPage.tsx`                   | Resolves saved slugs against the catalogue and renders ProductCard with remove and bag actions. The empty state links to shopping.      |
| `/account/settings`        | `SettingsPage.tsx`                   | Saves a validated display name and a delivery option from `src/data/checkout.ts`. Shows inline feedback.                                |

## Application Logic

`App` creates a fresh account on sign-in. It checks any requested product slug against the catalogue. `updateAccount` merges changes into the active session. `AccountLayout` redirects guests and forwards the storefront context to nested routes. Sign-out and reload drop the session. The cart has a separate lifetime.

`CheckoutPage` starts with the preferred delivery method. Selecting a saved address remounts only the delivery inputs. Successful signed-in checkout prepends the simulated order with a timestamp and the Placed stage. No contact or delivery address fields enter the order snapshot. The confirmation receipt can remain in browser history after sign-out.

## Code Reference

- `src/services/mock/account.ts` — `createDemoAccount` seeds the account from `sampleOrders`.
- `src/features/account/OrderList.tsx` — `OrderList` resolves product images and calculates totals. `src/features/account/orderDate.ts` formats dates in Nepal time.
- `src/features/account/WishlistButton.tsx` — `WishlistButton` toggles product slugs from `src/features/products/ProductCard.tsx` and `src/pages/storefront/ProductPage.tsx`.
- `src/features/checkout/CustomerFields.tsx` — `CustomerFields` manages the saved address selection.
- `src/pages/storefront/CheckoutPage.tsx` — `submit` records successful simulations. `src/pages/storefront/OrderConfirmationPage.tsx` links matching receipts to account orders.
- `src/features/checkout/OrderSummary.tsx` — `OrderSummary` reuses checkout item and fee rendering for order details.

## Dependencies

No new dependencies. The feature uses React context, React Router, Lucide icons and the existing Tailwind theme.

## Verification

TypeScript, ESLint, changed-file Prettier and the production build passed. Chromium checked account layouts at eight widths from 320 to 1920 pixels, light and dark themes, guest redirects, missing orders, wishlist updates, settings validation, address creation, editing and deletion, checkout defaults, receipt navigation and session reset. Guest checkout and authentication regression checks passed on the final run.

## Known Limitations

All data is fictional. Order stages are fixed examples. New purchases remain at Placed. A production service must authenticate users, authorize access to each record, persist account changes and supply authoritative order totals and tracking updates. Repository-wide formatting still flags three unchanged files.

## Suggested Git Commit

`feat: implement customer account orders wishlist and settings`

## Next Phase

Phase 11 adds store and business information, including a branch locator with clearly marked sample locations until verified data is available.
