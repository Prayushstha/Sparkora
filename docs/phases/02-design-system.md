# Phase 02 — Design system and theme

## Objective

Make Sparkora's appearance replaceable through shared tokens and provide consistent, accessible controls before building the storefront.

## Completed Work

- Mapped the Olive Atelier palette and provisional dark colors to semantic Tailwind utilities.
- Bundled variable fonts and established responsive type, spacing, control sizes, radii, borders, shadows and motion timing.
- Connected the existing toggle to both routes. Applied the system to the existing header and 404 without adding routes.
- Added keyboard focus, invalid and disabled styles and conventions for feedback.

## User Experience

On first load, the page uses the system appearance. Use the moon or sun in the header to switch. Reload or open an unknown URL to see the same choice. Tab through Home, Search and the theme button on desktop to see focus outlines. On mobile, open the menu to reveal Home.

## File Structure

`src/index.css` assembles the fonts, Tailwind and `src/styles/`. The latter contains `theme.css` for tokens, `theme.ts` for appearance selection and `controls.css` for reusable styles. The existing routes remain in `src/app/router.tsx`.

## Component Breakdown

`SiteHeader` uses the display font for its wordmark, a composite search field and two native icon buttons. `NotFoundPage` uses a responsive page heading and a link styled as a primary action. These CSS classes preserve native button, link and form behavior.

- Use `.button` on actions and primary links. Use `.icon-button` with an accessible name for icon-only actions. Both have a 44px minimum height at default settings.
- Apply `.field` to a text input, select, textarea or label containing a text input. Provide a label and associate validation text with the field. Use the native disabled attribute when necessary.
- Announce loading with a status region. Reserve alerts for errors that need immediate attention. Describe an empty result and offer a relevant next step when possible.

Example patterns for future screens follow. Render the relevant state only.

```tsx
<label htmlFor="email">Email</label>
<input id="email" type="email" className="field" aria-invalid="true" aria-describedby="email-error" />
<p className="feedback" id="email-error" role="alert">Enter a valid email address.</p>

<p className="feedback" role="status">Loading products…</p>
<p className="feedback" data-state="empty">No products match these filters.</p>
```

## Application Logic

`getInitialTheme` accepts only light or dark from local storage. Otherwise it samples the system preference on load. The root attribute switches CSS variables for the entire document. `toggleTheme` updates the attribute, attempts to save the choice and returns the selected theme to React for the icon and accessible name. No backend data is involved.

Tailwind utilities use the same values as plain CSS. For example, changing `--primary` changes both `bg-primary` and the default button fill. The responsive hero, page, section and subheading sizes use CSS clamp. Body text is 16px and navigation is 14px at default settings. Reduced motion sets the shared transition duration to zero.

## Code Reference

- `src/main.tsx` initializes the root attribute before mounting React.
- `src/styles/theme.ts` exports `getInitialTheme` and `toggleTheme`.
- `src/App.tsx` passes the theme state and callback to `SiteHeader` in `src/components/header/header.tsx`.
- `src/pages/errors/NotFoundPage.tsx` demonstrates `px-gutter`, `py-section` and `.button`.
- `src/styles/theme.css` defines the light and dark values, utility mappings and shared dimensions.

## Dependencies

`@fontsource-variable/manrope` and `@fontsource-variable/cormorant-garamond` supply local WOFF2 files through Vite. The browser requests the subsets it needs without contacting a font CDN.

## Verification

- TypeScript, ESLint, changed-file Prettier checks and production build passed.
- Tested in Chromium on the development server at 360, 390, 768, 1024, 1440 and 1920px. Checked Home, 404 recovery, menu behavior, theme switching and horizontal overflow. No console, page, request or HTTP errors were observed.
- Verified both fonts loaded, system dark mode, saved override after reload, storage-blocked fallback, keyboard focus and reduced motion. Temporary browser fixtures exercised disabled, invalid, loading, error and empty styles.
- Checked text tokens against background and surface, and on-primary against both action fills at 4.5:1 or higher. Control borders passed 3:1 against background and surface.

## Known Limitations

The dark palette is provisional. System appearance is sampled at startup. Feedback styles have no live data source yet. Search and profile remain unfinished. Browser checks did not include a screen reader or physical devices.

## Suggested Git Commit

`feat: implement theme and reusable design system`

## Next Phase

Phase 03 will address the shared storefront layout, navigation and footer after approval.
