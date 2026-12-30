# Phase 03 — Shared layout and navigation

## Objective

Provide persistent storefront navigation and working entry points while feature pages are being developed.

## Completed Work

- Added a sticky header, linked text wordmark, route-aware links, responsive menu and utility controls.
- Added a shared footer with shopping, account, customer care, branch and policy links, plus copyright.
- Added page search, an empty bag with quantity indicator and a guest account preview.
- Integrated route titles, a skip link, focus handling and 404 recovery into the shared layout.

## User Experience

Use Home, Shop, Brands, About or Contact on desktop. Below 1024px the menu contains these links, the account and the theme switch. Search and the bag remain directly accessible. Type part of a page title or label in Search and select a result. Escape or Close dismisses a dialog. The footer provides access to stores and delivery information.

## File Structure

`src/App.tsx` is the shared layout. `src/app/router.tsx` registers child routes using `src/constants/navigation.ts`. Header and footer components live under `src/components/`. The preview and error screens live under `src/pages/`. Global modal and footer styles are in `src/index.css` and `src/styles/theme.css`.

## Component Breakdown

- `SiteHeader` arranges the wordmark, primary navigation and `NavActions`. `ThemeButton` uses the existing theme callback.
- `HeaderDialog` displays one of the mobile menu, page search or empty bag. `NavLinks` uses React Router's active state to mark the current destination.
- `SearchOverlay` filters labels and titles, announces the match count and links to results.
- `SiteFooter` groups links and identifies unconfirmed contact and branch details.
- `PreviewPage` renders the route's title, description and a related link. Home uses the existing tagline until Phase 04. Shop and Brands show empty states. About introduces the retailer. Contact, Stores and Policies identify missing details. Account shows guest status. `NotFoundPage` handles unknown paths.

## Application Logic

The location selects the child rendered in the main outlet. A location key change resets scroll and focuses main content. The header keeps a single active panel in React state. Opening it calls the browser's modal dialog API. Search receives initial focus. A route change closes the dialog, including when using browser history. Dismissal without navigation returns focus to the trigger.

The route records are local constants. Page filtering needs no remote data. Product search, the bag quantity and account identity will eventually use their respective feature data. Confirmed business information should replace the provisional copy before publication.

## Code Reference

| File                                      | Key exports or functions                                  |
| ----------------------------------------- | --------------------------------------------------------- |
| `src/App.tsx`                             | `App`                                                     |
| `src/app/router.tsx`                      | `AppRoutes`                                               |
| `src/constants/navigation.ts`             | `pages`, `mainLinks`                                      |
| `src/components/header/header.tsx`        | `SiteHeader`, `NavActions`, `HeaderDialog`, `ThemeButton` |
| `src/components/header/NavLinks.tsx`      | `NavLinks`                                                |
| `src/components/header/SearchOverlay.tsx` | `SearchOverlay`                                           |
| `src/components/footer/SiteFooter.tsx`    | `SiteFooter`                                              |
| `src/pages/storefront/PreviewPage.tsx`    | `PreviewPage`                                             |
| `src/pages/errors/NotFoundPage.tsx`       | `NotFoundPage`                                            |

## Dependencies

No new packages. React Router handles navigation, Lucide supplies icons and native dialogs handle modal interaction.

## Verification

- TypeScript, ESLint, changed-file Prettier and production build passed.
- Chromium development-server checks at 320, 360, 390, 768, 1024, 1440 and 1920px covered overflow, Brands navigation, search matches and no matches, bag navigation, Escape and focus return.
- Also verified header and footer destinations, 404 recovery, browser Back with a dialog open, skip link, mobile theme persistence, account navigation, sticky positioning and main focus. No console, page, request or HTTP errors were observed.

## Known Limitations

Only site pages are searchable. The bag count is fixed at zero. Account and catalogue screens are previews. Contact information, branch details and policies are pending. Social links are omitted until verified. Testing used Chromium without physical devices or screen readers.

## Suggested Git Commit

`feat: implement responsive site header footer and layouts`

## Next Phase

Phase 04 will replace the temporary home route with the editorial homepage after approval.
