# Sparkora

_A modern beauty and cosmetics shopping experience._

Sparkora is a frontend prototype for a multi-brand, multi-branch cosmetics retailer. The project aims to combine a premium visual identity, intuitive shopping experience, smooth animations, and centralized retail management.

## Project Status

**Phase 09 — Authentication interface**

Open `/login` and use a fictional email such as `mira@example.test` with a made-up password of at least eight characters. Registration at `/register` starts a temporary demo session. `/forgot-password` previews recovery without sending email. Sign out from `/account` or reload to end the session. The guest bag stays available.

Authentication is simulated entirely in the frontend. The prototype creates no real accounts, stores no passwords and provides no access control. Use fictional details only.

Open `/shop`, add a product to the bag and choose Checkout. Alternatively, use Buy now on a product page to check out one selection while preserving the bag. Enter fictional contact and address details, choose delivery and payment options, then place a simulated order.

The confirmation shows a mock reference, quantities and NPR totals. The prototype sends no order, collects no payment and does not save the contact or address fields. The receipt stays with the browser history entry. The WAADI items use supplied photographs. Other items use placeholders. Prices, fees, availability and reviews are examples.

See [architecture](docs/ARCHITECTURE.md), the [development log](docs/DEVELOPMENT_LOG.md) the [checkout walkthrough](docs/phases/08-checkout.md) and the [authentication walkthrough](docs/phases/09-authentication.md).

## Design Direction

Sparkora follows a luxury minimalist design philosophy, emphasizing:

- Clean, editorial layouts.
- Premium product presentation.
- Olive-green visual identity.
- Smooth, purposeful animations.
- Responsive and accessible interfaces.
- Intuitive shopping and navigation.

### Color Palette — Olive Atelier

| Color         | Hex       |
| ------------- | --------- |
| Primary Olive | `#586448` |
| Deep Forest   | `#28382B` |
| Warm Ivory    | `#EDEADD` |
| Muted Brass   | `#B7A47F` |
| Dark Ink      | `#272A23` |

### Typography

- **Cormorant Garamond** — Headings and editorial typography.
- **Manrope** — Body text and interface elements.

The visual identity is provisional and may evolve during development.

## Planned Features

### Customer Experience

- [x] Responsive navigation
- [x] Light and dark themes
- [x] Animated product hero carousel
- [x] Product categories
- [x] Popular products showcase
- [x] Interactive product spotlight
- [x] Product catalogue
- [x] Product search, filtering and sorting
- [x] Individual product details
- [x] Shopping cart drawer
- [x] Simulated checkout and order confirmation
- [x] Customer authentication simulation
- [ ] Customer profile
- [ ] Order history and tracking
- [ ] Saved delivery addresses
- [x] Customer reviews
- [x] Frequently asked questions
- [ ] Store and contact information

### Seller and Branch Management

- [ ] Seller dashboard
- [ ] Product management
- [ ] Branch-specific inventory
- [ ] Order management
- [ ] Stock availability tracking
- [ ] Sales overview

### Central Administration

- [ ] Multi-branch management
- [ ] Centralized product catalogue
- [ ] Staff accounts and permissions
- [ ] Sales analytics
- [ ] Inventory monitoring

Seller and administration requirements are subject to further planning.

## Technology Stack

| Layer           | Technology          |
| --------------- | ------------------- |
| Language        | TypeScript          |
| Frontend        | React               |
| Build Tool      | Vite                |
| Styling         | Tailwind CSS, CSS   |
| Routing         | React Router        |
| Icons           | Lucide React        |
| Tooling         | ESLint, Prettier    |
| Animation       | Motion for React    |
| Future backend  | Node.js, Express.js |
| Future database | PostgreSQL          |
| Version Control | Git, GitHub         |
| UI/UX Design    | Figma               |

Additional libraries will be introduced as development requirements become clearer.

## Planned Application Architecture

```text
Sparkora
├── Customer Storefront
│   ├── Homepage
│   ├── Product Catalogue
│   ├── Product Details
│   ├── Shopping Cart
│   ├── Checkout
│   └── Customer Account
│
├── Seller Dashboard
│   ├── Products
│   ├── Inventory
│   ├── Orders
│   └── Sales
│
├── Administration
│   ├── Branches
│   ├── Staff
│   └── Analytics
│
└── Backend API
    ├── Authentication
    ├── Products
    ├── Inventory
    ├── Orders
    └── Database
```

## Development Roadmap

- **01** — Project foundation and architecture (implemented)
- **02** — Design system and theme (implemented)
- **03** — Shared layout and navigation (implemented)
- **04** — Homepage (implemented using mock data)
- **05** — Product catalogue and search (implemented)
- **06–07** — Product details and persistent guest cart (implemented)
- **08** — Simulated checkout and order confirmation (implemented)
- **09** — Authentication interface (implemented)
- **10–11** — Customer account and branch information
- **12–13** — Seller and administration dashboards
- **14–15** — Motion, accessibility, responsive refinement and final audit

Backend development and production deployment are separate projects.

## Development Principles

- Component-based architecture
- Type safety
- Separation of concerns
- Maintainable and reusable code
- Responsive design
- Accessibility
- Performance-conscious animations
- Secure backend architecture

## Getting Started

Use Node.js 22.12+ and npm. From the repository root run

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

| npm script             | Purpose                                     |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start Vite with hot reload                  |
| `npm run typecheck`    | Check both TypeScript projects              |
| `npm run lint`         | Run ESLint                                  |
| `npm run format:check` | Check repository formatting without writing |
| `npm run format`       | Format the whole repository                 |
| `npm run build`        | Type-check and bundle into `dist/`          |
| `npm run preview`      | Serve the latest build locally              |

For focused changes, use `npx prettier --write <paths>` and `npx prettier --check <paths>` to avoid formatting unrelated files.

## Project Goals

Sparkora aims to deliver more than a conventional online cosmetics store. Its goal is to create a cohesive digital shopping experience while simplifying the management of products, inventory and orders across multiple retail branches.

## License

All rights reserved. Licensing and distribution terms are to be finalized.

---

**Sparkora — Beauty, thoughtfully presented.**
