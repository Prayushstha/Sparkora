# Development log

## 2026-12-30 — Phase 01 — Project foundation and architecture

- **Work.** Preserved the header and Tailwind integration, connected React Router, added 404 recovery, made strict TypeScript explicit, configured ESLint and Prettier, and documented mock service boundaries.
- **Files.** Updated `index.html`, `src/main.tsx`, `package.json`, `package-lock.json`, `eslint.config.js`, `tsconfig.app.json`, `tsconfig.node.json` and `README.md`. Added `.prettierrc.json`, `.prettierignore`, `src/app/router.tsx`, `src/pages/errors/NotFoundPage.tsx`, `docs/ARCHITECTURE.md`, this log and the [Phase 01 walkthrough](phases/01-project-foundation.md).
- **Verification.** TypeScript, ESLint, changed-file Prettier checks and production build passed. Chromium checks passed at 390px and 1440px for routing and existing header interactions with no console or network errors.
- **Known issues.** Six untouched files differ from Prettier defaults configured for this project. The header is the only root content, with search, profile and other destinations pending. A favicon is pending.
- **Suggested commit.** `chore: establish project architecture and tooling`

## 2026-12-30 — Phase 02 — Design system and theme

- **Work.** Added semantic theme tokens, locally bundled fonts, responsive type and spacing, reusable controls, focus and feedback styles, and a page-wide theme preference.
- **Files.** Added `src/styles/{theme.css,theme.ts,controls.css}` and the [Phase 02 walkthrough](phases/02-design-system.md). Updated `src/index.css`, `src/main.tsx`, `src/App.tsx`, `src/components/header/header.tsx`, `src/pages/errors/NotFoundPage.tsx`, `package.json`, `package-lock.json`, `README.md`, `docs/ARCHITECTURE.md` and this log.
- **Verification.** TypeScript, ESLint, changed-file formatting and build passed. Chromium checks passed across six viewport widths. Checked theme persistence and storage fallback, font loading, contrast, keyboard focus, reduced motion, feedback styling and navigation.
- **Known issues.** Dark colors are provisional. The storefront body and functional search remain pending. Three untouched files still differ from Prettier formatting.
- **Suggested commit.** `feat: implement theme and reusable design system`
