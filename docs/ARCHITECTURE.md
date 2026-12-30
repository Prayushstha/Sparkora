# Sparkora frontend architecture

## Startup and routing

Vite serves `index.html`. Its module script loads `src/main.tsx`, which verifies the mount element, imports global CSS and mounts React in Strict Mode. One `BrowserRouter` reads the browser location and provides navigation history to `AppRoutes` in `src/app/router.tsx`.

| Path | Component                                             | Behavior                          |
| ---- | ----------------------------------------------------- | --------------------------------- |
| `/`  | `App` in `src/App.tsx`                                | Renders the existing header only  |
| `*`  | `NotFoundPage` in `src/pages/errors/NotFoundPage.tsx` | Offers a React Router link to `/` |

The fallback is client-side. A future static host must serve the app entry on deep links. Register each real page when its feature is ready. The existing empty modules under `src/pages/homepage/` and `src/pages/products/` have no routes.

## Component and state ownership

`App` imports `src/App.css` and passes its boolean theme state and setter to `SiteHeader` in `src/components/header/header.tsx`. The header owns mobile menu visibility. Both reset on remount. The current Home anchor reloads the document. No global store is needed.

Tailwind runs through `@tailwindcss/vite` in `vite.config.ts`. The CSS entry is `src/index.css`, also used by the Prettier plugin to order utilities. Existing global styles respond to system appearance independently of the header toggle. Olive Atelier tokens and fonts are planned for Phase 02.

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
