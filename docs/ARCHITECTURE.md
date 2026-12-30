# Sparkora frontend architecture

## Startup and routing

Vite serves `index.html`. Its module script loads `src/main.tsx`, which verifies the mount element, imports global CSS and mounts React in Strict Mode. One `BrowserRouter` reads the browser location and provides navigation history to `AppRoutes` in `src/app/router.tsx`.

| Path | Component                                             | Behavior                          |
| ---- | ----------------------------------------------------- | --------------------------------- |
| `/`  | `App` in `src/App.tsx`                                | Renders the existing header only  |
| `*`  | `NotFoundPage` in `src/pages/errors/NotFoundPage.tsx` | Offers a React Router link to `/` |

The fallback is client-side. A future static host must serve the app entry on deep links. Register each real page when its feature is ready. The existing empty modules under `src/pages/homepage/` and `src/pages/products/` have no routes.

## Component and state ownership

`App` imports `src/App.css` and passes a boolean and an `onToggleTheme` callback to `SiteHeader` in `src/components/header/header.tsx`. The header owns menu visibility. The Home anchor reloads the document, resetting the menu. No global store is needed.

## Design system

- `src/main.tsx` sets the document's `data-theme` before React renders. `src/styles/theme.ts` reads a valid `sparkora.theme` choice from local storage or checks system appearance at startup. The header callback updates the document, preference and React icon state. With storage blocked, the selection lasts until reload. The 404 route inherits the theme.
- `src/index.css` imports Tailwind, both variable fonts, tokens and component styles. Tailwind runs through `@tailwindcss/vite`. The Prettier plugin reads this same entry.
- Edit `src/styles/theme.css` to change the palette for both appearances. Tailwind's `@theme inline` maps utilities such as `bg-surface` and `text-foreground` to the active CSS variables. Use `text-on-primary` on primary or secondary fills. Reserve brass for decoration. The dark palette is provisional.
- Use Manrope for interface text, Cormorant Garamond for headings and the temporary wordmark. Keep the default Tailwind quarter-rem spacing scale for small gaps. Use `px-gutter` for page edges, `py-section` between sections, `rounded-control` for controls and `rounded-panel` for grouped content.
- `src/styles/controls.css` styles native elements and React Router links. See the [control and feedback examples](phases/02-design-system.md#component-breakdown). The original `src/App.css` remains for starter selectors. Prefer semantic utilities for new work.

## Where new code belongs

- Keep route declarations in `src/app/`. Pages in `src/pages/` compose feature components. Use `src/layouts/` when multiple pages need a persistent shell.
- Keep domain-specific components and hooks under `src/features/<domain>/`. Promote shared controls to `src/components/` when reuse emerges.
- Start with component state. Lift state to the nearest shared owner when it must survive navigation. Reassess the need for a store when cart or account features arrive.

## Mock service conventions

Introduce these modules alongside their first consumer. The current routes have no domain data.

1. Define shared domain types in `src/types/` and import them with `import type`. Keep component-only props local.
2. Put clearly identified demonstration records in `src/data/`. Only mock implementations in `src/services/mock/` should read these fixtures.
3. Expose a typed async interface through `src/services/<domain>Service.ts`. For example, a future product lookup can return `Promise<Product | null>`. Use null for a missing product and reject on unexpected failures. Avoid mutating fixtures.
4. A feature hook or page calls the public service and handles pending, empty, error and success states. Replace the mock behind that interface with an API client later. Components should never need to know which implementation is active.

## Tooling

`tsconfig.json` references strict browser and Node projects. ESLint applies React Hooks and Fast Refresh rules to source files and Node globals to tooling. Prettier owns formatting. The generated npm lockfile and build output are excluded from formatting.
