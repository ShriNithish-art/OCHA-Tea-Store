# OCHA — A World of Tea

OCHA is a single-page global tea discovery and demo e-commerce web application built with React, Vite, Tailwind CSS, and React Router DOM. Inspired by a Modern Botanical Luxury aesthetic, the storefront showcases curated loose-leaf teas and botanical infusions across eight heritage tea-producing countries alongside an interactive Natural Earth world map.

---

## Features

- **Editorial Homepage (`/`)**: Brand introduction, 8 curated tea categories, featured harvests, OCHA brand values, global origin cards, and clearly marked sample customer testimonials.
- **Interactive Global Tea Origins (`/origins`, `/origins/:slug`)**:
  - Keyboard-accessible Natural Earth SVG world map (`TeaOriginsMap`) highlighting **India**, **China**, **Japan**, **Sri Lanka**, **Taiwan**, **Nepal**, **Kenya**, and **South Africa**.
  - `Full World View` and `Focus Tea Regions` (`Tea Belt`) toggles, live country spotlight updates, and mobile quick-select pills.
  - Dedicated origin detail routes showcasing each country's tea culture, history, famous growing regions, tea styles, category links, and origin-filtered products.
- **Shop & Multi-Filter Catalogue (`/shop`)**: Live search across tea name, category, country, region, and ingredients; simultaneous category, origin, caffeine level, format, and min/max INR price filters; multi-criteria sorting; and progressive `Load More` pagination.
- **Product Details (`/product/:slug`)**: Dynamic `100g` / `250g` / `500g` weight-variant pricing, stock-aware quantity controls, brewing guide (`temperature`, `steepingTime`, `quantity`), and related teas.
- **Shopping Cart (`/cart`)**: Centralized React Context (`CartContext`) with browser `localStorage` persistence (`ocha_cart`), distinct line items per weight variant, live totals, and item quantity/removal controls.
- **Demo Checkout & Order Confirmation (`/checkout`, `/order-success/:orderId`)**: Inline validation for customer contact and Indian address/PIN fields, demo Cash on Delivery confirmation without card collection, stock/price re-verification against `products.json`, and persistent order snapshots (`ocha_orders`).
- **Order History & Reorder (`/orders`, `/orders/:orderId`)**: Chronological order list, static progress overview timeline (`Placed` / `Processing` / `Shipped` / `Delivered` / `Cancelled`), historical purchase snapshots, and `Reorder` using current catalogue prices and stock.
- **Image Credits & Licensing (`/image-credits`)**: Public attribution directory for all 46 locally hosted photographs and Natural Earth map geometry, highlighting Creative Commons ShareAlike terms.

---

## Technology Stack

- **UI Library**: React 19 (`react`, `react-dom`)
- **Build Tool**: Vite 8 (`@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 4 (`@tailwindcss/vite`) with Cormorant Garamond & DM Sans typography
- **Routing**: React Router DOM 7 (`react-router-dom`) with `React.lazy()` route-level code splitting
- **Icons**: Lucide React (`lucide-react`) plus custom inline SVG branding (`OchaLogo`) and pre-projected Natural Earth SVG polygons (`worldMapPaths.json`)

---

## Project Structure

```text
tea-store/
├── index.html                  # Document metadata, Google Fonts, SEO/OG tags
├── vercel.json                 # Vercel SPA rewrite fallback for React Router
├── public/
│   ├── favicon.svg             # Branded OCHA botanical O monogram icon
│   └── images/
│       ├── categories/         # 8 category photographs
│       ├── origins/            # 8 tea-producing country photographs
│       └── products/           # 30 tea & botanical infusion photographs
└── src/
    ├── components/             # Reusable UI (Navbar, Footer, OchaLogo, TeaImage,
    │                           # ProductCard, ShopFilters, OrderTimeline, TeaOriginsMap, etc.)
    ├── context/                # CartContext & React context instance
    ├── data/
    │   ├── categories.json     # 8 tea categories
    │   ├── homeContent.js      # Brand values & sample testimonials
    │   ├── image-attributions.json # Full creator, source & license records (46 images)
    │   ├── origins.json        # 8 tea-producing country profiles
    │   ├── products.json       # 30 teas with weightVariants & brewingTips
    │   └── worldMapPaths.json  # Natural Earth 1:50m SVG world & origin paths
    ├── hooks/                  # useCart hook
    ├── pages/                  # Route pages (Home, Shop, ProductDetails, Cart, Checkout,
    │                           # OrderSuccess, Orders, OrderDetails, Origins, OriginDetails, ImageCredits)
    ├── utils/                  # cartHelpers, formatters, orderHelpers, originHelpers,
    │                           # productHelpers, shopFilters
    ├── App.jsx                 # Route definitions, lazy loading, ScrollToTop & titles
    ├── index.css               # Tailwind CSS v4 theme tokens & base typography
    └── main.jsx                # React application entrypoint
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (recommended LTS) and npm

### Installation

```bash
npm install
```

### Local Development

Start the Vite development server:

```bash
npm run dev
```

Open the URL printed in your terminal (typically `http://localhost:5173`).

### Lint & Production Build

Run ESLint checks and generate the optimized production bundle in `dist/`:

```bash
npm run lint
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Data & LocalStorage Architecture

- **Catalogue Data**: All products (`30`), categories (`8`), origin profiles (`8`), and world map SVG paths live in static JSON under `src/data/`.
- **Cart Persistence (`ocha_cart`)**: Managed in `CartContext` via `src/utils/cartHelpers.js`, reconciling stored items against `products.json` and keying lines by `productId::weight`.
- **Order Persistence (`ocha_orders`)**: Managed via `src/utils/orderHelpers.js`. When an order is placed at checkout, full item names, weights, quantities, and unit prices are stored as an immutable purchase-time snapshot in browser `localStorage`.

---

## Demo Checkout & Storefront Limitations

- This project is a **front-end demonstration application** with no backend server, database, or user authentication.
- **Cart and order history are stored per browser** in `localStorage` (`ocha_cart`, `ocha_orders`) and are cleared if browser storage is wiped.
- **Checkout uses Cash on Delivery (Demo Order Placement)** — no online payment gateway is integrated, and no card or banking credentials are requested.
- **Order tracking** shows a static progress overview anchored at `Placed` rather than live courier updates.
- **Newsletter signup** is a visual demo form displaying an inline notice that subscriptions are not connected to a backend.
- Sample customer reviews on the homepage and informational links (`/about`, `/brewing-guide`, `/shipping`, `/returns`, `/contact`) are placeholder content (`RouteComingSoon`).

---

## Image & Map Attribution

- All **46 locally hosted photographs** in `public/images/` are catalogued in [src/data/image-attributions.json](src/data/image-attributions.json) and published on the public **`/image-credits`** page (linked from the site footer under **Image Credits**).
- Images are sourced from **Wikimedia Commons** and **Openverse (Flickr)** under `CC BY-SA` (`27` ShareAlike images), `CC BY` (`12` Attribution-only images), and `CC0` / `Public domain` (`7` images). Creative Commons Attribution and ShareAlike obligations apply when redistributing or adapting credited works.
- Interactive world map polygons (`src/data/worldMapPaths.json`) are derived from **Natural Earth 1:50m Cultural Vectors (Admin 0 - Countries)** (`Public Domain / CC0`).

---

## Deployment

### Deploying to Vercel

1. Push the repository to GitHub (after initializing Git and committing the project files).
2. Import the repository in **Vercel**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. [vercel.json](vercel.json) is already configured so React Router routes rewrite cleanly to `/index.html` while static assets under `/assets/`, `/images/`, and `/favicon.svg` are served directly.
4. No environment variables or secrets are required.
