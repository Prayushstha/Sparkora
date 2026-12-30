# Sparkora homepage UI audit

**30 December 2026 · Source revision `9c416dc` · Existing production preview · Analysis only**

## 1. Executive summary

Sparkora already has a convincing premium identity. The green WAADI bottle, warm ivory field and two-line Cormorant headline feel deliberately related. The dense, practical information below the photography still reads as a shop. Preserve that balance.

**First priority — keep keyboard focus visible below the sticky header.** At desktop width the header completely covered a focused wishlist button. On phones it covered an FAQ question. Two narrower issues involve the hero controls moving on phones and carousel marks losing their visual distinction on hover. All three can be addressed within the current design language.

[Compare all 14 homepage captures](evidence/index.jpg) · [Desktop hero in light mode](evidence/1440-light.jpg) · [Mobile in dark mode](evidence/390-dark.jpg)

## 2. Audited surface and scope

The audited surface is the homepage and its shared shopping interactions, from the header through the footer. The local preview served the existing build at `/Sparkora/`. I inspected Chromium 159.0.8154.6 at seven CSS viewport sizes, both system appearances, default and reduced motion, with fresh browser contexts. I checked rendered geometry, computed styles, pointer targets, focus order, actual hit tests and screenshots against the source. Section 10 links each full-page capture.

Search, the mobile menu and the bag were opened from home. The catalogue and product detail received separate comparison checks for continuity only. Account, checkout, store information and management screens are mapped below and reserved for separate audits. Sample content, missing assets and the present product mix are provisional.

## 3. Existing design language

**Olive Atelier** pairs warm paper-like surfaces with forest typography and olive controls. Brass appears as a short rule. Light backgrounds alternate between ivory and cream. Dark mode uses two distinct greens and a pale sage action color. The photographs retain their original neutral backdrops in both themes.

| Semantic role | Light | Dark |
|---|---|---|
| Background / surface | `#EDEADD` / `#FFFDF7` | `#171E19` / `#253129` |
| Foreground / muted | `#272A23` / `#5C6055` | `#F3F0E5` / `#BEC4B7` |
| Primary / on-primary | `#586448` / `#FFFDF7` | `#C4CFAB` / `#19241C` |
| Secondary / accent | `#28382B` / `#B7A47F` | `#E0E7CC` / `#D1BC92` |
| Border / control edge | `#D1CDBF` / `#77796B` | `#455348` / `#939F90` |

Cormorant Garamond Variable carries the wordmark, featured name, section headings, category labels and quotation. Manrope Variable carries prose, links, commerce and controls. The base body is 16px/25.6px at weight 400. Major headings are balanced at 600. The 10-character hero measure, tight tracking and 0.95 line-height give the product name the compact silhouette of a label.

The gutter ranges from 16 to 64px at 4vw. Section padding ranges from 48 to 112px at 7vw. Category and spotlight sections also use 56px intervals. Control and panel radii are 6 and 10px. Circular overlays, carousel arrows and the bag count have distinct purposes. Filled actions, underlined secondary links, icon buttons and outlined fields form a small, legible set of variants.

## 4. Design sources and governing components

Paths below are relative to the repository root. Line references use the audited revision.

| Source | What reaches the screen |
|---|---|
| `src/main.tsx:8–20`, `src/app/router.tsx:32–74`, `src/App.tsx:58–80` | Router basename, theme startup, skip link and shared main landmark. Header and footer surround storefront pages. The management routes have their own navigation. |
| `src/pages/storefront/SamplePage.tsx:8–30`, `src/pages/homepage/homepage.tsx:10–23`, `src/services/mock/storefront.ts:5–14` | Index selects HomePage. Three featured records, four popular cards and the WAADI mask spotlight precede About, reviews and FAQ. The current selection supersedes the older spotlight example in the Phase 04 notes. |
| `src/index.css:1–61`, `src/styles/theme.css:1–88`, `src/styles/theme.ts:1–24` | Font imports, base hierarchy, visible focus, semantic colors, breakpoints through Tailwind utilities, spacing and motion. Stored appearance takes precedence over the system. |
| `src/styles/controls.css:1–96`, `src/components/header/header.tsx:32–168`, `src/components/header/NavLinks.tsx:4–21` | Shared controls, focus and feedback, native header dialogs, active routes, sticky grid and responsive actions. |
| `src/features/home/HeroCarousel.tsx:9–67`, `src/features/home/ShoppingSections.tsx:10–86`, `src/features/home/Stories.tsx:7–67` | Live hero grid, categories, collection, spotlight and editorial sections. The starter `.hero` in `src/App.css` does not match this rendered hero. |
| `src/features/products/ProductCard.tsx:9–64`, `src/features/products/ProductImage.tsx:48–71`, `src/features/products/media.css:1–21`, `src/features/account/WishlistButton.tsx:6–32` | Default-size offer, square media, contained photo or labelled fallback, independently actionable heart and bag button. |

**Route map.** The storefront covers `/`, `/shop/:category?`, `/search`, `/product/:slug`, `/checkout`, `/order-confirmation`, `/stores`, `/contact`, `/about`, `/brands`, `/policies` and a fallback. Login, registration and recovery precede the account layout with overview, orders/details, addresses, wishlist and settings. Seller and admin share DashboardLayout with products, inventory and orders. Seller adds sales. Admin adds branches, staff and analytics. Dashboard styling is scoped to that layout.

**Design references.** [README](../README.md), [architecture](../docs/ARCHITECTURE.md), [design system](../docs/phases/02-design-system.md), [shared layout](../docs/phases/03-shared-layout.md) and [homepage](../docs/phases/04-homepage.md). No project `DESIGN.md` was found. Rendered behavior takes precedence over historical examples.

## 5. Strengths of the current interface

- **A recognizable opening.** The restrained serif, brass hairline and green pack work together. The mustard lid in the [second feature](evidence/1440-slide2.jpg) provides color without a promotional overlay.
- **Useful visual hierarchy.** One filled View product action sits beside a quieter category link. The grid then gives price, volume and purchase equal positions across products. This supports comparing two similar green packs.
- **Straightforward trust signals.** Sample prices, fictional reviews and pending imagery are labelled. The bag shows unit cost and subtotal. No artificial discounts, invented ratings or urgency are needed.
- **Restraint.** A flat grid lets products carry the visual interest. Rules separate facts and disclosures. Shadows lift small overlapping controls and dialogs. The site avoids ornamental numbering, gradients, glass panels and stacked rounded cards.

## 6. Visual audit observations

### Header and navigation

At 1024px and above, equal outside grid tracks keep the navigation centered between an edge-aligned wordmark and utilities. The desktop wordmark is 36px, the links 14px, and the active link gains weight, olive color and an underline. At 768px and below in this sample the 30px logo centers, with menu left and search and bag right. The [mobile menu](evidence/menu.jpg) relocates account and appearance controls. This prioritizes product finding while keeping preferences reachable. The 16px quantity circle stays attached to its icon and the accessible button name includes the quantity.

### Hero and first impression

This is the strongest brand moment on desktop. At 1440px the name starts around x101, following a 7vw inset, while the next section starts at x58. The deliberate extra inset frames a short editorial column. The right half begins at x720. Within it, the contained bottle leaves calm space around its pump. The wider jar takes more visual weight in the same frame. The 384px description cap limits scanning distance. The label and description give enough context to choose between the two destinations.

At 1920px the type stops growing at 96px while the media column reaches 960px. Space around the text acts as a frame. At 1366×768 only 78px remain below the opening feature. At 768px the narrow half-width photo sits inside a relatively tall frame. These are different balances of discovery and editorial emphasis, with both actions still visible.

At 390px the reader meets the heading, description, two actions and controls before the photograph begins at y497. The first feature ends at y825, leaving 19px before the fold. At 360×800 it ends near y799. The photograph and actions fit these heights, but a shorter screen will show less packaging. The desktop composition is more memorable because the name and pack arrive together. This assessment concerns layout, independent of the [third slide’s pending photograph](evidence/1440-slide3.jpg).

### Categories, collection and lower sections

The four category destinations use droplets, brush, wind and flower cues. Wind is less literal for haircare, yet the text makes the destination explicit. Full-row links are generous, measuring 86px tall at 1440px. Fine paired rules define the two-by-two mobile arrangement. Diagonal arrows disappear below 640px. The category strip provides an alternative to the featured brand without another series of image cards.

[Popular products](evidence/cards.jpg) uses four columns from 768px and two below. A 16px horizontal gap on phones becomes 28px at 1024px. Brand text is muted 12px, names are 16px/22px at 600, and price and size share a 14px row. The flexible title area keeps buttons aligned. Contained images protect packaging edges. The 44px upper-right heart overlaps some of the jar lid on small screens while the label remains clear. A [saved item](evidence/saved.jpg) uses a filled heart and pressed state. Future photography should be evaluated against that same corner and with longer names.

The three-part spotlight changes the reading order to description, pack and purchase facts. Its larger photograph earns its space. About uses an explicitly provisional image area. Reviews center a short quotation, then FAQ narrows to a 896px maximum for scanning. The alternating surfaces create rhythm without repeating one hierarchy everywhere. The recurring sample language and repeated mask are content constraints, with no basis for adding ornamental copy or badges.

### Interaction and shopping continuity

- **Home interactions.** Product title hover adds an underline. The filled button changes from olive to deep forest in light mode. Manual slides update the text and visual through a 450ms fade with 12px text travel and a 1.04 image scale. There is no timed advance. Reviews change separately. FAQ uses native disclosures with a rotating plus. The theme switch changes semantic colors and keeps the original photography.
- **Search.** The [search dialog](evidence/search.jpg) focused its field and returned two WAADI matches. In this Chromium run Escape cleared the populated search first. A second Escape returned focus to Search.
- **Bag.** The [empty drawer](evidence/empty.jpg) and [one-item drawer](evidence/bag.jpg) distinguish browsing from purchasing. The open area between the item and anchored checkout group accommodates more lines while keeping the total in a predictable position.
- **Catalogue comparison only.** [Shop at 390px](evidence/shop.jpg) retains the square product grid, adds product count, Filters and a Recommended sort selector. The desktop filter rail begins at 1024px. See `src/pages/storefront/CataloguePage.tsx:53–80,107–124`.
- **Product detail comparison only.** [The same shampoo](evidence/detail.jpg) has a breadcrumb, zoom affordance, serif name, price, availability, quantity and a filled Add to bag above the secondary Buy now. The priority of bag purchase carries over from the cards.

## 7. Verified UI findings

P0 denotes a critical accessibility or visual barrier, P1 a high-impact shopping or hierarchy issue, P2 a medium refinement and P3 an optional experiment. These are the three strongest reproducible findings for the homepage.

| # | Problem | Evidence | Proposed change | Scope | Confidence |
|---|---|---|---|---|---|
| 1 | **P0 — Keyboard focus disappears behind the sticky header.** A shopper can activate a control without knowing which one is focused. | **Contract.** The visible focus rule in `src/index.css:43–46` and [WCAG 2.2 §2.4.11](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum) require attention to obscured controls. **Runtime.** At 1440px the [focused mask heart](evidence/1440-hidden-dark.jpg) occupied y16–60 beneath an 89px header. At 390px the [focused payment question](evidence/390-hidden-light.jpg) occupied y3–69 beneath 73px. Both centers hit the header. | **Correction.** Reserve the sticky header height plus focus clearance on the storefront scroll container. Reuse the existing responsive header dimensions and the 96px clearance precedent on main. This keeps focused descendants visible while preserving sticky shopping tools. | Shared storefront header, demonstrated on homepage cards and FAQ | High, both themes and keyboard directions |
| 2 | **P1 — A repeat press can miss Next on phones.** Shorter product copy pulls the entire control row upward. | **Contract.** Next is a persistent repeat action in `src/features/home/CarouselControls.tsx:36–42`. Its position follows variable text in `src/features/home/HeroCarousel.tsx:20–55`. **Runtime.** Compare [mask](evidence/390-slide2.jpg) with [serum](evidence/390-slide3.jpg). The button moved 25.6px, more than half its height. The same coordinate stopped advancing the carousel. | **Correction.** Reserve the tallest current slide’s natural copy height across the mobile slide set. Keep the shared 44px controls on a stable baseline, allowing text to expand with zoom. This preserves repeat use without truncating descriptions. | Homepage hero, confirmed at 360 and 390px | High, repeated with normal and reduced motion |
| 3 | **P2 — Two slide markers look selected during hover.** Inactive marks are also hard to distinguish from the field. | **Contract.** Only one button has `aria-current`, yet hover and current both set the same primary fill in `src/features/home/CarouselControls.tsx:22–34`. **Runtime.** [Light](evidence/hover-light.jpg), [dark](evidence/hover-dark.jpg) and [reviews](evidence/review-hover.jpg) show two identical marks. Inactive marks measure approximately 1.57:1 and 2.08:1 against their backgrounds. | **Correction.** Give current a thicker primary stroke, use the existing opaque control edge for inactive strokes and preserve the thickness difference on hover. That gives position a shape cue while keeping the existing button targets and palette. | Shared hero and review controls, `src/features/home/HeroCarousel.tsx:49–54` and `src/features/home/Stories.tsx:43–49` | High for visual ambiguity. Formal non-text conformance needs context. |

### Reproduction notes

1. **Focus.** From the page start, Tab through the cards at 1440×900. On the second wishlist heart, the active element was “Save Keratin Hair Mask to wishlist”. Its computed outline was 2px solid pale green. The sticky layer painted over it. At 390×844, Tab through the footer to Seller demo and reverse with Shift+Tab to “How can I pay?”. The following question is visible while the focused one is underneath the header. Reverse traversal also hid a [desktop heart](evidence/1440-focus.jpg). The mobile result repeated at [360px in light mode](evidence/360-focus.jpg), in [dark](evidence/390-focus.jpg) and at [360px in dark mode](evidence/360-hidden-dark.jpg). Screenshots show the obstruction. The accessible name, bounding box, computed outline and center hit test identify the hidden target. See `src/components/header/header.tsx:148–150`, `src/App.tsx:68–78`, `src/features/products/ProductCard.tsx:60–63`, `src/features/account/WishlistButton.tsx:23–31` and `src/features/home/Stories.tsx:58–64`. The main landmark’s scroll margin applies to that landmark alone.
2. **Movement.** Starting on the mask, press at x202, y455. The serum loads. Its Next button now spans y407.4–451.4 instead of y433.0–477.0. Repeating the press hit the surrounding layout and left the serum selected. This also occurred in [dark mode](evidence/390-shift-dark.jpg). The description lost one 25.6px line. Both headings still used two lines. At 1440px the same mask-to-serum comparison kept Next at y588.3 and a repeat press wrapped to shampoo.
3. **Position.** With the first product selected, hover the second mark without pressing. Both marks compute to `#586448` in light and `#C4CFAB` in dark, each 28×2px. Only the first has the current state. The third uses the control edge at 40% opacity. The same two-fill result was measured on the light review carousel. Color sources are `src/styles/theme.css:3–16,29–42,48–62`. Full-strength control edges would reach 3.68:1 and 6.15:1 on those fields.

## 8. Optional creative opportunities

These are taste-based directions, separate from the verified findings.

- **P3 — Botanical signature.** Consider a single fine-line botanical impression at the end of the existing brass hero rule. The radial linework already seen in the provisional artwork offers a visual reference. Keep the label, pack and purchasing controls clear.
- **P3 — Earlier product recognition.** Compare the existing phone composition with one where the product name leads directly into the pack, followed by concise facts and actions. The trade-off is pushing View product lower. Prefer the current order if the alternate makes shopping slower.

## 9. Proposed design direction

**A botanical product portrait.** Let the featured package and a tightly set product name form the memorable pair. Use the single botanical detail as a signature. Keep category selection, product comparison and checkout controls quiet.

| Core color | Value | Role |
|---|---|---|
| Warm Ivory | `#EDEADD` | Editorial field |
| Porcelain | `#FFFDF7` | Shopping surface |
| Primary Olive | `#586448` | Purchase actions |
| Deep Forest | `#28382B` | Display type and hover |
| Muted Brass | `#B7A47F` | Decorative rule only |
| Dark Ink | `#272A23` | Reading and navigation |

Keep the semantic dark equivalents in section 3. Avoid tinting photographs. Reserve status colors for informative feedback.

**Type.** Retain Cormorant 600 for the 48–96px hero with tight tracking and 0.95 leading, 30–48px sections and 24–32px subordinate titles with 1.1–1.25 leading. Keep Manrope 400 at 16px/1.6 for descriptions, 600 at 16px/22px for product names, 14px at 500–600 for navigation and actions, 14px for price and size, and 12px for secondary brand metadata. Keep sentence case and normal tracking on transactional labels. Test long names before adding extra type sizes.

**Composition.** Retain equal hero halves from 768px, a 10ch headline measure and a 384px prose limit. Preserve four-up desktop and two-up phone product rows, full-width editorial bands and the 896px FAQ cap. A 1440–1600px inner comparison grid is an optional wide-screen trial if future photos feel oversized at 427px per tile. Weigh its larger side margins against alignment with categories. Use the current fluid gutter and 4px spacing base, grouping related items by 8–16px, actions by 24–32px and sections by 48–112px.

```text
Wide opening                           Phone opening, current order
wordmark    navigation    utilities     menu    wordmark    search / bag
field label       |                    label + name
product name      |    full pack       description
short description |                    primary / category
primary / category|                    stable slide controls
slide controls    |                    full pack
four category destinations             two by two categories
```

**Critique.** Olive, ivory and a serif can look familiar in beauty retail. Sparkora’s distinctive opportunity is the relationship between the green WAADI packaging, its gold details and the brass line beside a precise product name. Other brands may have very different colors. The system should still work when that line is the only brass detail and the package changes completely. Repeating flowers on cards, adding decorative numbers or animating every section would compete with the labels shoppers need to compare. The proposed signature is expendable if it distracts from the actual merchandise.

## 10. Responsive and accessibility observations

First slide, rounded CSS pixels. Hero bottom is measured from the viewport top including the header. Card measures the square image area. Click either appearance for the full scroll.

| Viewport | Light | Dark | Header | Hero bottom | H1 size | Card |
|---|---|---|---:|---:|---:|---:|
| 1920×1080 | [Light](evidence/1920-light.jpg) | [Dark](evidence/1920-dark.jpg) | 89 | 825 | 96 | 427 |
| 1440×900 | [Light](evidence/1440-light.jpg) | [Dark](evidence/1440-dark.jpg) | 89 | 723 | 93.6 | 310 |
| 1366×768 | [Light](evidence/1366-light.jpg) | [Dark](evidence/1366-dark.jpg) | 89 | 690 | 88.8 | 293 |
| 1024×768 | [Light](evidence/1024-light.jpg) | [Dark](evidence/1024-dark.jpg) | 89 | 617 | 66.6 | 215 |
| 768×1024 | [Light](evidence/768-light.jpg) | [Dark](evidence/768-dark.jpg) | 73 | 601 | 49.9 | 165 |
| 390×844 | [Light](evidence/390-light.jpg) | [Dark](evidence/390-dark.jpg) | 73 | 825 | 48 | 171 |
| 360×800 | [Light](evidence/360-light.jpg) | [Dark](evidence/360-dark.jpg) | 73 | 799 | 48 | 156 |

The document width equaled the viewport at all 14 first-slide checks and throughout the light-mode hero cycle. At 640px category arrows become visible. At 768px the hero splits and both shopping grids become four columns. At 1024px the full navigation appears. At 1280px its gap grows from 32 to 40px. These are CSS breakpoints, with the sampled widths above providing the runtime checks.

### Contrast and input

WCAG relative luminance estimates from computed foreground and background colors, rounded to two decimals. Translucent strokes are composited over their actual hero field. Screenshots are illustrative, with no JPEG pixel sampling used for ratios.

| Pair | Light | Dark |
|---|---:|---:|
| Main text on surface | 14.32:1 | 11.88:1 |
| Hero heading on background | 10.30:1 | 13.32:1 |
| Muted description on background | 5.34:1 | 9.52:1 |
| Primary button label on fill | 6.20:1 | 9.81:1 |
| Current indicator on background | 5.23:1 | 10.40:1 |
| Inactive indicator on background | 1.57:1 | 2.08:1 |

The sampled text pairs exceed [WCAG 2.2 AA text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum) thresholds of 4.5:1 for normal text and 3:1 for large text. The [non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast) benchmark is 3:1 for visual information needed to identify controls or states. The inactive marks fall below it. The necessity of their information alongside the arrows warrants separate evaluation.

- **Targets.** Header actions, wishlist controls and arrows are 44px square. Indicator buttons are 32×44px despite the thin internal mark. View all measured 20px tall at desktop. [Target Size (Minimum)](https://www.w3.org/TR/WCAG22/#target-size-minimum) uses 24×24 CSS pixels with exceptions including spacing. Height alone does not determine a failure.
- **Keyboard.** The skip link and two-pixel outline with 3px offset are useful. Search focus, Escape return and FAQ disclosure were exercised. Finding 1 concerns physical occlusion even when the outline is drawn.
- **Motion and states.** Shared control transitions use 160ms. Reduced motion computed to zero seconds and the hero uses Motion’s preference hook. The bag slide-in is conditional in `src/features/cart/drawer.css:1–10`. Keep state changes immediate where motion adds no information. Disabled controls use 60% opacity. Loading, error and disabled paths were reviewed in source only, including `src/App.tsx:31–42` and `src/styles/controls.css:66–96`.

## 11. Highest-priority improvement

**P0 — Preserve a visible keyboard destination below the sticky header.** This affects unrelated actions, including saving a product and reading payment information. A stronger outline cannot help while the header covers the control. Reserving clearance once for storefront scrolling addresses the common cause and preserves persistent search and bag access. The meaningful result is that a shopper can see the focused control and its outline on forward and reverse traversal.

## 12. Limitations and areas requiring further inspection

The named `frontend-design` and `improve-ui` skill files were unavailable after a local search. This review applies the supplied design rubric and contract, runtime and correction requirements directly. The existing build was previewed without rebuilding. Source references were matched to visible behavior. The build’s exact provenance was not independently established.

These observations cover Chromium desktop rendering at specified CSS widths. Repeat presses used pointer coordinates. Physical touch, screen readers, browser zoom, extended copy, forced colors, other engines, slow networks and broad accessibility conformance remain unverified. The number of product photographs is limited. Review final assets against the same frames. Other page families need their own evidence before design conclusions are extended to them.

No source changes, asset replacements, implementation plans, dependency installs, formatting runs, commits or deployments were made for this audit.
