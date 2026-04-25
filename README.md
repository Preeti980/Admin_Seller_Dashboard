# SellerHub — Admin Dashboard

A professional, full-featured seller admin dashboard built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Inspired by AdminLTE-style admin panels with a modern dark theme.

## ✨ Features

- 📊 **Dashboard** — KPI cards, revenue charts, order tables, top products, activity feed
- 📦 **Products** — Full product catalog with stock tracking, filtering, and pagination
- 🛍️ **Orders** — Order management with status filtering, customer info, and payment details
- 👥 **Customers** — Customer directory with VIP segmentation and lifetime value
- 📈 **Analytics** — Conversion rates, traffic channels, weekly revenue vs profit charts
- 💰 **Revenue** — Payout history and financial performance tracking
- 🏷️ **Promotions** — Discount codes and promotional campaign management
- ⭐ **Reviews** — Review moderation with rating breakdown and response workflow
- 🚚 **Shipping** — Live shipment tracking with carrier and ETA information
- 🔔 **Notifications** — Unified notification center with read/unread states
- ⚙️ **Settings** — Profile, notification preferences, and store configuration

## 🛠 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2 | App Router, SSR/SSG |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| Chart.js | 4.4 | Data visualization |
| react-chartjs-2 | 5.2 | React Chart.js wrapper |
| Lucide React | 0.383 | Icon system |
| clsx | 2.1 | Conditional classnames |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (fonts, metadata)
│   ├── page.tsx                # Dashboard home
│   ├── globals.css             # Global styles + Tailwind
│   ├── products/page.tsx       # Products catalog
│   ├── orders/page.tsx         # Orders management
│   ├── customers/page.tsx      # Customer directory
│   ├── analytics/page.tsx      # Analytics & charts
│   ├── revenue/page.tsx        # Revenue & payouts
│   ├── promotions/page.tsx     # Discount codes
│   ├── reviews/page.tsx        # Review moderation
│   ├── shipping/page.tsx       # Shipment tracking
│   ├── notifications/page.tsx  # Notification center
│   └── settings/page.tsx       # Account settings
│
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.tsx # Shell: sidebar + topbar + main
│   │   ├── Sidebar.tsx         # Navigation sidebar
│   │   └── Topbar.tsx          # Header with search & user
│   └── dashboard/
│       ├── DashboardPage.tsx   # Main dashboard assembler
│       ├── KpiCard.tsx         # Metric summary card
│       ├── RevenueChart.tsx    # Bar + line revenue chart
│       ├── CategoryDonut.tsx   # Sales by category donut
│       ├── OrdersTable.tsx     # Recent orders with tabs
│       ├── TopProducts.tsx     # Product rankings + inventory
│       ├── ActivityFeed.tsx    # Recent activity list
│       ├── TrafficChart.tsx    # Visitor traffic line chart
│       ├── StorePerformance.tsx # KPIs + quick actions
│       └── PageHeader.tsx      # Breadcrumb + page title
│
├── lib/
│   ├── data.ts                 # Mock data (replace with API calls)
│   └── utils.ts                # Helpers: cn(), formatCurrency(), etc.
│
└── types/
    └── index.ts                # TypeScript interfaces
```

## 🎨 Design System

### Colors (Tailwind custom tokens)

| Token | Value | Usage |
|-------|-------|-------|
| `bg-bg-primary` | `#0f1117` | Page background |
| `bg-bg-sidebar` | `#161b27` | Sidebar & topbar |
| `bg-bg-card` | `#1c2333` | Card surfaces |
| `border-border` | `#2a3045` | Default borders |
| `text-accent` | `#6c63ff` | Primary accent |
| `text-accent-teal` | `#4fd1c5` | Secondary accent |
| `text-status-green` | `#48bb78` | Success states |
| `text-status-amber` | `#f6ad55` | Warning states |
| `text-status-red` | `#fc8181` | Error/danger states |
| `text-status-blue` | `#63b3ed` | Info states |

### Reusable CSS Classes

```css
.panel          /* Card container with bg, border, radius, padding */
.kpi-card       /* KPI summary card */
.btn-sm         /* Small muted button */
.btn-primary    /* Accent-filled button */
.pill           /* Status badge base */
.pill-success   /* Green badge */
.pill-warning   /* Amber badge */
.pill-danger    /* Red badge */
.pill-info      /* Blue badge */
.pill-neutral   /* Gray badge */
.mini-bar       /* Progress bar track */
.sidebar-nav-item /* Navigation link */
```

## 🔌 Connecting Real Data

All mock data lives in `src/lib/data.ts`. To connect a real API:

```typescript
// Replace static imports like:
import { recentOrders } from "@/lib/data";

// With API calls using Next.js fetch or SWR:
const orders = await fetch("/api/orders").then(r => r.json());

// Or with React Query / SWR in client components:
const { data: orders } = useSWR("/api/orders", fetcher);
```

## 📝 License

MIT — Free for personal and commercial use.
