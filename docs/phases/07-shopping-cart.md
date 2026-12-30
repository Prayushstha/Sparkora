# Phase 07 — Shopping cart

## Objective

Give guests one shopping bag across the storefront with editable quantities, current sample prices and local persistence.

## Completed Work

- Replaced the temporary sample list with shared React state and validated local storage.
- Connected the header, homepage cards, spotlight, catalogue, related cards and individual products.
- Added a right-side desktop drawer and full-width phone view, item links, thumbnails, variant labels, unit prices, line totals, quantity adjustments, removal and subtotal.
- Connected Checkout and Buy now to a read-only preview for review before Phase 08.

## User Experience

Add an item or open the bag icon. Adding the same size again increases its quantity. Different sizes stay separate. Use plus or minus to update the quantity and subtotal, or Remove to delete the line. Select a product name to revisit its selected size. Continue shopping dismisses a populated drawer or opens the shop from the empty state.

Reload to restore the bag in the same browser. If storage fails, the drawer warns that changes may be lost. Checkout lists the current selection without accepting payment or submitting an order.

## File Structure

`src/features/cart/` holds React state, the drawer and storage logic. `src/App.tsx` mounts the provider across routes. `src/pages/storefront/CheckoutPreview.tsx` is the temporary destination for both purchase paths.

## Component Breakdown

- `CartProvider` owns the lines, count and drawer reference. The header uses `useCart` to show total units and open the drawer.
- `AddToBag` is shared across entry points. It disables unavailable items and additions beyond the quantity limit.
- `CartDrawer` renders a native modal with scrollable contents, a subtotal and actions. `BagItem` reuses the thumbnail and quantity controls. Removing an item moves focus to the close control. The slide-in respects reduced motion.
- `CheckoutPreview` resolves a Buy now selection independently or reads the current cart.

## Application Logic

The provider initializes once the catalogue is available. Each change writes only slug, size and quantity to `sparkora.cart.v1`. The restore path ignores invalid records and unavailable variants, uses current catalogue prices and merges duplicate lines. Corrupt JSON falls back to an empty cart. Quantities must be integers from 1 to 99 per product and size. The upper bound is a prototype guard, independent of real stock.

The header sums units. The subtotal sums each selected price times its quantity. The preview reuses this calculation. No customer data or checkout secrets are stored. A future backend must validate inventory and calculate authoritative totals before accepting orders.

## Code Reference

| File                                                                              | Definitions                                                                                            |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/features/cart/cart.ts`                                                       | `CartLine`, `lineKey`, `mergeLine`, `resolveLine`, `validQuantity`, `subtotal`, `loadCart`, `saveCart` |
| `src/features/cart/CartProvider.tsx`, `src/features/cart/useCart.ts`              | `CartProvider`, `CartContext`, `useCart`                                                               |
| `src/features/cart/CartDrawer.tsx`, `src/features/cart/drawer.css`                | `CartDrawer`, `BagItem`, drawer motion                                                                 |
| `src/App.tsx`, `src/components/header/header.tsx`                                 | `App`, `NavActions`                                                                                    |
| `src/features/products/ProductCard.tsx`, `src/features/home/ShoppingSections.tsx` | `AddToBag`, `ProductCard`, `ProductSpotlight`                                                          |
| `src/app/router.tsx`, `src/pages/storefront/CheckoutPreview.tsx`                  | `AppRoutes`, `CheckoutPreview`                                                                         |

## Dependencies

No new packages. React context shares the guest bag. Browser storage is optional.

## Verification

TypeScript, ESLint, changed-file Prettier and production build passed for both phases together. Chromium exercised homepage, spotlight, catalogue and detail additions, merging, distinct sizes, quantity updates, removal, empty state, refresh, price recalculation, malformed and blocked storage, upper bound handling, dark appearance, reduced motion and both checkout summary paths. Verified that three shampoos and one of each serum size total NPR 8,450. No console, network or page errors were observed during the production run.

## Known Limitations

The cart is local to one browser profile. There is no server inventory reservation, synchronization across devices, delivery charge calculation or order submission. No physical device or screen reader was tested.

## Suggested Git Commit

`feat: implement persistent shopping cart and cart drawer`

## Next Phase

Phase 08 will introduce checkout validation, simulated payment options and order confirmation after approval.
