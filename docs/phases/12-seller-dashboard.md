# Phase 12 — Seller dashboard

## Objective

Preview daily retail work for one sample branch at a time.

## Completed Work

Added responsive dashboard navigation, branch selection, product and inventory editing, order processing and sales reporting.

## User Experience

Open Seller demo in the storefront footer. Choose a branch, edit a price under Products and adjust quantity under Inventory. Switch branches to compare records. Open a pending order and mark it Delivered to see its value join the overview total.

## File Structure

- `src/app/router.tsx` and `src/App.tsx` select the dashboard shell inside the existing session.
- `src/layouts/DashboardLayout.tsx` and `src/layouts/dashboard.css` provide navigation, breadcrumbs, responsive controls and table styling.
- `src/types/retail.ts`, `src/services/mock/retail.ts` and `src/features/retail/` define and share management data.
- `src/pages/seller/` contains the route components below.

## Component Breakdown

| Route                      | Component        | Interaction                                                                                     |
| -------------------------- | ---------------- | ----------------------------------------------------------------------------------------------- |
| `/seller`                  | OverviewPage     | Links to operational lists and shows totals, stock alerts, revenue and recent orders.           |
| `/seller/products`         | ProductsPage     | Filters by category or search. Edit sets an optional branch price override and listing flag.    |
| `/seller/inventory`        | InventoryPage    | Filters by stock level. Adjust replaces a quantity with a nonnegative integer.                  |
| `/seller/orders/:orderId?` | RetailOrdersPage | Search references, filter by status and open a row to change its status.                        |
| `/seller/sales`            | SalesPage        | Choose the last seven or all thirty sample days for revenue bars, status counts and sold units. |

## Application Logic

RetailProvider initializes sample records once. DashboardLayout holds the active branch and resets page drafts when it changes. The useRetail hook scopes inventory and orders. A branch ID and product slug identify each stock record. Availability requires both listing and positive stock. Five units or fewer trigger alerts.

Revenue sums delivered quantities at the original order prices. An order status change updates statistics without moving inventory. Day numbers refer to the fixed December 2026 sample period.

## Code Reference

- `src/services/mock/retail.ts` — createRetailData, stockKey and revenue.
- `src/features/retail/RetailProvider.tsx` and `src/features/retail/useRetail.ts` — state owner and derived records.
- `src/features/retail/Controls.tsx`, `OrderTable.tsx` and `SalesChart.tsx` — shared controls, order links and labelled bars.
- `src/pages/seller/OverviewPage.tsx`, `ProductsPage.tsx`, `InventoryPage.tsx`, `RetailOrdersPage.tsx` and `SalesPage.tsx` — page components named above.

## Dependencies

Existing React, React Router, Lucide and CSS. The chart uses labelled HTML bars.

## Verification

TypeScript, ESLint, changed-file Prettier and build passed. Chromium checked navigation, branch isolation, product edits, availability, stock filters, quantity changes, order status and date selection at widths from 320 to 1440 pixels. Delivering SO-1300 increased Valley Studio revenue by NPR 1,150.

## Known Limitations

The simulation uses default product sizes and single-product orders. Reload resets edits. Storefront purchases and cart stock stay independent. Replace generated orders and local state changes with authenticated catalogue, inventory and order services before production.

## Suggested Git Commit

`feat: implement branch seller dashboard prototype`

## Next Phase

Phase 13 adds centralized administration and comparisons across branches.
