# Development log

## 2026-12-30 — Phase 01 — Project foundation and architecture

- **Work.** Preserved the header and Tailwind integration, connected React Router, added 404 recovery, made strict TypeScript explicit, configured ESLint and Prettier, and documented mock service boundaries.
- **Files.** Updated `index.html`, `src/main.tsx`, `package.json`, `package-lock.json`, `eslint.config.js`, `tsconfig.app.json`, `tsconfig.node.json` and `README.md`. Added `.prettierrc.json`, `.prettierignore`, `src/app/router.tsx`, `src/pages/errors/NotFoundPage.tsx`, `docs/ARCHITECTURE.md`, this log and the [Phase 01 walkthrough](phases/01-project-foundation.md).
- **Verification.** TypeScript, ESLint, changed-file Prettier checks and production build passed. Chromium checks passed at 390px and 1440px for routing and existing header interactions with no console or network errors.
- **Known issues.** Six untouched files differ from Prettier defaults configured for this project. The header is the only root content, with search, profile and other destinations pending. A favicon is pending.
- **Suggested commit.** `chore: establish project architecture and tooling`
