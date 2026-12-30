# Phase 13 — Administration dashboard

## Objective

Preview centralized management across Sparkora’s fictional branches and compare operational figures using the same records as the seller dashboard.

## Completed Work

Added administration routes, branch creation and editing, global product management, multi-branch stock and order views, staff assignment and comparative analytics. Aligned React Router with the Vite base path.

## User Experience

Choose Admin demo in the footer. The overview starts with all branches. Select one branch to narrow the overview, stock, orders, staff and analytics. Branches and Products always show the global directory and catalogue.

Add a fictional location, assign an employee and create a product. Adjust its stock for that branch. Switch to Seller demo in the user menu, select the new branch and list the item. Visit Our stores in the same session to see the new location.

## File Structure

- `src/pages/admin/` contains BranchesPage, CataloguePage and StaffPage.
- `src/pages/seller/` contains the four shared reporting and operations screens.
- `src/features/retail/` contains state, controls, charts and comparison tables.
- `src/types/retail.ts` defines employee roles, stock, management products and order records. `src/data/staff.ts` supplies the sample roster and permission labels.

## Component Breakdown

| Route under `/admin` | Component        | Behaviour                                                                                                   |
| -------------------- | ---------------- | ----------------------------------------------------------------------------------------------------------- |
| Overview             | OverviewPage     | Shows delivered revenue, products, units, alerts, branch performance, staff counts and recent orders.       |
| `branches`           | BranchesPage     | Searches branch cards, expands details, validates unique names and updates the shared directory.            |
| `products`           | CataloguePage    | Filters by brand, category and name. Adds or edits global products, sizes and base prices.                  |
| `inventory`          | InventoryPage    | Lists branch and product pairs. Filter by stock level and adjust the quantity for one pair.                 |
| `orders/:orderId?`   | RetailOrdersPage | Filters and opens orders. A status update changes reports for both dashboards.                              |
| `staff`              | StaffPage        | Filters the sample roster. Assign changes an employee’s branch and role. Permissions follow the role label. |
| `analytics`          | SalesPage        | Shows delivered revenue by date, branch comparisons, order statistics and product performance.              |

## Application Logic

BranchProvider owns names and cities. RetailProvider holds a separate catalogue, order snapshots, staff and stock. DashboardLayout supplies the selected branch to useRetail. Empty selection includes all branches. The route resets local editing state on a branch switch.

New branches have no order history. Missing inventory records are unlisted with zero units. Global price changes flow through to listings without a branch override. Analytics groups December 2026 sample orders by day or five-day period. The date selection affects revenue, sold units and order counts. Staff and stock columns reflect current assignments and quantities.

## Code Reference

- `src/main.tsx` and `src/app/router.tsx` — BrowserRouter basename and AppRoutes.
- `src/layouts/DashboardLayout.tsx` — DashboardLayout, role navigation and scope.
- `src/pages/admin/BranchesPage.tsx`, `src/pages/admin/CataloguePage.tsx`, `src/pages/admin/StaffPage.tsx` — local forms and save handlers.
- `src/features/branches/BranchProvider.tsx` — saveBranch.
- `src/features/retail/useRetail.ts` — useRetail joins the selected locations and catalogue.
- `src/features/retail/BranchPerformance.tsx` — BranchPerformance calculates branch totals.
- `src/services/retailService.ts` and `src/services/mock/retail.ts` — createRetailData, stockKey and revenue.

## Dependencies

No new packages. The administration interface reuses React context, React Router, Lucide and the seller dashboard styles.

## Verification

TypeScript, ESLint, changed-file formatting and production build passed. Chromium covered duplicate branch rejection, creation and rename, product creation and editing, inventory, staff reassignment, analytics periods, status changes and cross-dashboard navigation. Verified the new branch in the store locator and its removal on reload. Checked page widths of 320, 390, 768, 1024 and 1440 pixels.

## Known Limitations

Roles provide no access control. Production requires authenticated APIs, server-side authorization and persistent business records. No inventory transaction occurs. Customer orders remain separate. Direct links on a static host need a fallback to the app entry under the configured base path.

## Suggested Git Commit

`feat: implement central administration dashboard prototype`

## Next Phase

Phase 14 covers motion, responsiveness and visual refinement.
