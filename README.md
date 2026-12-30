# Sparkora

_A modern beauty and cosmetics shopping experience._

Sparkora is a frontend prototype for a multi-brand, multi-branch cosmetics retailer. The project aims to combine a premium visual identity, intuitive shopping experience, smooth animations, and centralized retail management.

## Project Status

**Phase 13 — Administration dashboard**

Open the Vite URL ending in `/Sparkora/`. Routes below are relative to that base. Use the storefront footer to switch demos.

| Area                                                         | What to try                                                                                |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| [Stores and contact](docs/phases/11-branch-discovery.md)     | Search `/stores` by city and open a branch enquiry at `/contact`.                          |
| [Seller](docs/phases/12-seller-dashboard.md)                 | At `/seller`, choose a branch, change its listing price, adjust stock and update an order. |
| [Administration](docs/phases/13-administration-dashboard.md) | At `/admin`, compare branches, add a product, assign staff and filter analytics.           |

### Known limitations

Branch names and locations are fictional. The enquiry form sends nothing. Dashboard routes are open and role permissions are illustrative. Changes to management data last until reload. Both dashboards share sample records for December 2026. Storefront checkout and product availability run independently.

### Customer account

Open `/login` with a fictional email such as `mira@example.test` and a made-up password of at least eight characters. You can also register at `/register`. The account overview at `/account` shows recent orders and shortcuts to saved addresses and wishlist items.

Try saving a product with the heart button, adding a fictional address and choosing a preferred delivery method in Settings. Use Buy now or check out from the bag. Select the saved address, enter fictional contact details and choose a simulated payment method. Follow View order on the confirmation to see its tracking timeline.

Sign-out or refresh clears the demo account, including edits and new orders. The shopping bag persists separately. Confirmation receipts stay with browser history entries and exclude contact and address fields. No real credentials, payments, orders or tracking services are involved. The carousel uses two original WAADI photos and three transparent mockups adapted from reference images. The catalogue reuses those five images across 15 products. Repeated packaging and the watermarked silver set are for demonstration only. Prices, fees, availability and reviews are examples.

See the [account walkthrough](docs/phases/10-customer-account.md), [authentication](docs/phases/09-authentication.md), [checkout](docs/phases/08-checkout.md), [architecture](docs/ARCHITECTURE.md) and [development log](docs/DEVELOPMENT_LOG.md).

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
- [x] Customer profile and settings
- [x] Order history and simulated tracking
- [x] Saved delivery addresses
- [x] Wishlist
- [x] Customer reviews
- [x] Frequently asked questions
- [x] Store and contact information (sample)

### Seller and Branch Management

- [x] Seller dashboard
- [x] Product management
- [x] Branch-specific inventory
- [x] Order management
- [x] Stock availability tracking
- [x] Sales overview

### Central Administration

- [x] Multi-branch management
- [x] Centralized product catalogue
- [x] Staff assignments and simulated permissions
- [x] Sales analytics
- [x] Inventory monitoring

Branch operations and permissions remain provisional pending stakeholder feedback.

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
- **10** — Customer account (implemented)
- **11** — Store and business information (implemented)
- **12–13** — Seller and administration dashboards (implemented)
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
