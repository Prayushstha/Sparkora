# Phase 08 — Checkout and order confirmation

## Objective

Let guests review products, enter fictional delivery details, choose simulated delivery and payment options and reach an order confirmation without contacting a service.

## Completed Work

- Replaced the read-only checkout preview with a responsive form, editable bag summary and live NPR totals.
- Added field validation, inline errors, first-error focus, unavailable selection handling and duplicate submission protection.
- Added a confirmation route with a mock reference, simulated status, payment method, item breakdown, delivery fee and return-to-shop link.
- Kept contact and address values out of the order service, URLs, browser storage and receipt.

## User Experience

From a populated shopping bag choose **Checkout**. Use fictional details for the name, phone, street or area, city and district. Email is optional. Standard delivery is initially selected. Switching to express recalculates the total. Choose cash on delivery or digital payment and select **Place simulated order**. Neither option requests credentials or collects money.

**Edit shopping bag** lets you change quantities without losing the form. A successful bag checkout clears the guest bag. **Buy now** starts a separate checkout for the selected product, size and quantity. It leaves the existing bag intact.

The confirmation can be refreshed within its browser history entry. Opening the bare confirmation URL without an order shows a recovery link.

## File Structure

- `src/pages/storefront/` contains the checkout and confirmation pages.
- `src/features/checkout/` contains the contact fields, options, validation and shared order summary.
- `src/data/checkout.ts` holds provisional options. `src/types/order.ts` defines the receipt and its line items.
- `src/services/orderService.ts` exposes the local implementation in `src/services/mock/orders.ts`.

## Component Breakdown

- `CheckoutPage` chooses between guest bag lines and a direct selection, owns delivery and error state and handles submission.
- `CustomerFields` renders labelled controls grouped by contact and delivery, with errors linked by accessible descriptions.
- `CheckoutOptions` renders two delivery choices and a required payment group.
- `OrderSummary` uses the item snapshot for quantities and unit prices and the catalogue for names and thumbnails. It adds one delivery fee to the subtotal.
- `OrderConfirmationPage` validates the history entry, displays the simulated receipt or handles missing data.

## Application Logic

`resolveLine` checks direct purchase parameters against current sizes, availability and the cart quantity limit. An empty bag or invalid selection cannot submit. The form prevents browser submission. `validateFields` checks trimmed values, phone length and format, and optional email format. A failed attempt focuses the first invalid field.

`simulateOrder` rechecks availability, quantities and prices. It generates a local reference and snapshots the slug, size, unit price and quantity for each line. The router replaces checkout with the confirmation entry. Only the reference, product snapshots and delivery and payment option IDs travel in that entry. The guest bag is cleared only after successful bag simulation.

The mock service does not create a backend record. Future integration will need server-side inventory and price checks, confirmed delivery terms, actual order references and account-specific retrieval.

## Code Reference

| File                                                                 | Definitions                                                 |
| -------------------------------------------------------------------- | ----------------------------------------------------------- |
| `src/app/router.tsx`                                                 | `AppRoutes` registers `/checkout` and `/order-confirmation` |
| `src/pages/storefront/CheckoutPage.tsx`                              | `CheckoutPage`, `submit`                                    |
| `src/pages/storefront/OrderConfirmationPage.tsx`                     | `OrderConfirmationPage`                                     |
| `src/features/checkout/CustomerFields.tsx`                           | `CustomerFields`, `Errors`                                  |
| `src/features/checkout/CheckoutOptions.tsx`                          | `CheckoutOptions`                                           |
| `src/features/checkout/OrderSummary.tsx`                             | `OrderSummary`                                              |
| `src/features/checkout/validation.ts`                                | `validateFields`                                            |
| `src/services/mock/orders.ts`                                        | `orderItems`, `simulateOrder`, `readReceipt`                |
| `src/features/cart/CartProvider.tsx`, `src/features/cart/useCart.ts` | `clear` and cart access                                     |

## Dependencies

No new packages. React Router carries receipt state. Native form controls and FormData keep the input values local to the form.

## Verification

- TypeScript, ESLint, changed-file Prettier and production build passed.
- Chromium on the local development server checked checkout overflow at 320, 360, 390, 768, 1024, 1440 and 1920px. Reviewed desktop and phone layouts, including a dark confirmation screen.
- Checked empty bags, unavailable products, invalid quantities, required fields, malformed contact values, first-error focus, optional email, both payment choices, delivery changes and cart edits.
- Two shampoos with express delivery totalled NPR 2,900. Buy now for two 50 ml sample serums with standard delivery totalled NPR 5,200. Verified bag clearing versus preservation, receipt refresh, browser Back and return to shop.
- Observed only local GET requests, no submitted form values in requests, history state or web storage, and no page, console or network errors in the completed run.

## Known Limitations

Standard and express fees of NPR 100 and NPR 200 are examples. Phone checks accept 7–15 digits with common separators and do not verify reachability. No order history, authentication, fulfilment or payment integration exists. Chromium checks did not include physical devices or a screen reader.

## Suggested Git Commit

`feat: implement mock checkout and order confirmation`

## Next Phase

Phase 09 will introduce simulated customer authentication after approval.
