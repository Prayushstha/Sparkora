# Phase 01 — Project foundation and architecture

## Objective

Establish a working React and Vite entry point, routing, quality checks and conventions while preserving the existing frontend.

## Completed Work

- Confirmed React 19, React Router 8, Tailwind 4, Vite 8, TypeScript 6, Lucide and ESLint were installed. Tailwind was already wired through Vite and the global stylesheet.
- Made strict checking explicit in both TypeScript projects. Separated browser and tooling globals in ESLint.
- Added formatting scripts and Tailwind utility sorting. Added a standalone type check.
- Connected browser history to the existing app and added a minimal unmatched-route screen. Replaced the missing favicon reference with an empty data URL pending a brand asset.
- Defined service and type conventions in [the architecture guide](../ARCHITECTURE.md).

## User Experience

At `/`, toggle the header appearance using the moon or sun. At narrow widths use the menu button to reveal or hide navigation. Visit an unknown URL and choose **Return home** to get back to the header.

## File Structure

- `index.html` and `src/main.tsx` bootstrap the app.
- `src/app/router.tsx` and `src/pages/errors/NotFoundPage.tsx` define the route table and fallback.
- `package.json`, `package-lock.json`, `eslint.config.js`, `tsconfig.app.json`, `tsconfig.node.json`, `.prettierrc.json` and `.prettierignore` control dependencies and checks.
- `README.md` covers setup. `docs/` contains architecture, history and phase walkthroughs.

## Component Breakdown

`AppRoutes` selects the screen. The existing `App` renders `SiteHeader`. The standalone `NotFoundPage` renders a heading and a link without showing the header's active Home indicator on an unknown path.

## Application Logic

The browser URL determines the route. The fallback link updates history through React Router. The header reads the theme boolean from its parent and changes it through the supplied setter. Its own menu state controls visibility and the button's expanded state. Neither screen fetches data. Domain models and mock implementations will arrive with the first feature that uses them.

## Code Reference

| File                                | Starting point                                         |
| ----------------------------------- | ------------------------------------------------------ |
| `src/main.tsx`                      | `createRoot` mounts `BrowserRouter` under `StrictMode` |
| `src/app/router.tsx`                | `AppRoutes` maps paths to elements                     |
| `src/App.tsx`                       | `App` owns the theme                                   |
| `src/components/header/header.tsx`  | `SiteHeader` owns `menuOpen`                           |
| `src/pages/errors/NotFoundPage.tsx` | `NotFoundPage` links back to the root                  |

## Dependencies

Added Prettier 3 and prettier-plugin-tailwindcss 0.8 as development dependencies. The plugin reads the Tailwind 4 stylesheet. No runtime dependencies were added.

## Verification

- `npm run typecheck`, `npm run lint` and `npm run build` passed.
- Prettier write and check passed for changed supported files. The repository-wide check reports six existing files listed below.
- Local Vite development server, headless Chromium at 390 and 1440 pixels. Verified direct navigation to a nested unknown URL, 404 recovery, Home navigation, both theme actions, responsive navigation visibility, mobile menu opening and closing, and no horizontal overflow. No console errors, page exceptions, failed requests or HTTP errors were observed.

## Known Limitations

- The homepage body is empty. Search, profile and non-Home labels have no destinations or data. The theme button affects only the header. No favicon artwork has been supplied.
- The full formatting check flags untouched `src/App.css`, `src/App.tsx`, `src/components/header/header.tsx`, `src/index.css`, `tsconfig.json` and `vite.config.ts`. Format these when editing them.
- Browser checks used the development server. The production bundle was compiled separately.

## Suggested Git Commit

`chore: establish project architecture and tooling`

## Next Phase

Phase 02 will establish semantic colors, typography, sizing, focus styles and reusable UI conventions after approval.
