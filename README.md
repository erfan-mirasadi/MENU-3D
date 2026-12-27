<div align="center">

<img src="public/logo-web.png" alt="Menu 3D logo" width="120" />

# Menu 3D

**A 3D restaurant menu guests open from a QR code, with ordering, kitchen and payments built in.**

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r182-black?logo=threedotjs)](https://threejs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Realtime-3fcf8e?logo=supabase&logoColor=white)](https://supabase.com)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[**Website**](https://www.menu-3d.com) · [**Try the live demo**](https://www.menu-3d.com/liman-coast/T-01)

<img src="docs/screenshots/menu.webp" alt="3D menu on a phone, showing a pizza that can be rotated" height="320" />
<img src="docs/screenshots/cashier.webp" alt="Cashier view with a 3D floor plan of the restaurant's tables" height="320" />

</div>

## What it does

A guest scans the QR code on their table, looks at each dish in 3D, places it on the table in AR, and orders from their phone. Everyone at the table shares one cart. The order then moves through the waiter, kitchen and cashier screens in real time.

One deployment serves many restaurants. Each has its own menu, tables, staff, languages and design.

| App | Route | What it's for |
| :-- | :-- | :-- |
| **Guest menu** | `/[slug]` and `/[slug]/[table]` | Browse the menu; at a table, also order, call the waiter and ask for the bill |
| **Waiter** | `/waiter` | See every table's status, confirm orders, move or merge tables |
| **Kitchen** | `/chef` | Live tickets with timers, plus a running total of every dish still to prepare |
| **Cashier** | `/cashier` | 3D floor plan, split payments, discounts and charges, analytics and reports |
| **Admin** | `/admin` | Products, categories, 3D models, tables, QR codes, templates and settings |

## Highlights

- **3D and AR:** dishes are GLB models with compressed textures and geometry, and open in AR on iPhone and Android.
- **Shared cart:** phones at the same table join one session and see each other's changes instantly.
- **Six languages:** English, Turkish, Persian, Arabic, German and Russian, with right-to-left layouts.
- **Flexible payments:** pay in full or split the bill by person, by item or by custom amount, in cash or by card.
- **Optional modules:** each restaurant can switch the waiter, cashier and kitchen apps on or off. With all three off, the site is a menu without ordering.
- **Installable staff apps:** each staff screen installs as a PWA and receives push notifications.
- **Change history:** removing or reducing an ordered item is logged with the reason and the person who did it.

### Five menu templates

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/menu.webp" alt="3D Experience template" width="126" /><br /><b>3D Experience</b></td>
    <td align="center"><img src="public/landing/classic.webp" alt="Classic template" width="150" /><br /><b>Classic</b></td>
    <td align="center"><img src="public/landing/modern.webp" alt="Modern template" width="150" /><br /><b>Modern</b></td>
    <td align="center"><img src="public/landing/minimal.webp" alt="Minimal template" width="150" /><br /><b>Minimal</b></td>
    <td align="center"><img src="public/landing/immersive.webp" alt="Immersive template" width="150" /><br /><b>Immersive</b></td>
  </tr>
</table>

### Staff screens

<div align="center">

<img src="docs/screenshots/waiter.webp" alt="Waiter app with colour-coded table cards" height="320" />
<img src="docs/screenshots/kitchen.webp" alt="Kitchen display with one ticket per table" height="320" />

<img src="docs/screenshots/analytics.webp" alt="Analytics with revenue, best sellers and hourly traffic" width="735" />

</div>

## How an order moves

| Status | When it changes |
| :-- | :-- |
| `draft` | A guest adds a dish to the shared cart |
| `pending` | A guest sends the order |
| `confirmed` | The waiter or cashier accepts it |
| `preparing` | It goes to the kitchen |
| `served` | The kitchen marks it as ready |

Open screens listen for these changes on `order_items` through Supabase Realtime, so nobody has to refresh. If a restaurant turns a module off, its step is skipped. The table's session closes once the bill is fully paid.

## Tech stack

| Area | Tools |
| :-- | :-- |
| Framework | Next.js 16 (App Router), React 19, JavaScript |
| Styling | Tailwind CSS 4 |
| 3D and AR | Three.js, React Three Fiber, drei, `<model-viewer>` |
| Data, auth and realtime | Supabase |
| Images and 3D models | Cloudflare R2, uploaded with presigned URLs |
| Notifications | Web Push and a service worker |
| Hosting | Vercel |

## Project structure

```text
src/
├── app/
│   ├── page.jsx            Redirect to the landing page
│   ├── [slug]/             Landing page per language, and restaurant menus
│   │   └── [table_id]/     Menu with ordering for one table
│   ├── admin/              Owner panel
│   ├── cashier/            Floor plan, payments, analytics, reports
│   ├── chef/               Kitchen display
│   ├── waiter/             Table overview
│   ├── login/              Shared staff login
│   ├── api/                File uploads and push notifications
│   └── hooks/              Cart, orders and live restaurant data
├── components/
│   ├── landing/            Marketing page
│   ├── templates/          The five menu designs
│   ├── shared/             Order drawer, payment modal, table grid
│   └── ui/                 AR viewer, language switcher and other small parts
├── context/                Languages and translations
├── lib/                    Supabase and R2 clients, constants
├── services/               All database queries
└── middleware.js           Language detection and staff route protection
```

Components don't query Supabase themselves. Every query lives in `src/services`.

## Getting started

You need Node.js 20.9 or newer, a [Supabase](https://supabase.com) project and a [Cloudflare R2](https://developers.cloudflare.com/r2/) bucket.

> [!NOTE]
> The database schema isn't included in this repository, so a fresh Supabase project won't work until you create the [tables](#main-tables) yourself.

**1. Install**

```bash
git clone https://github.com/erfan-mirasadi/MENU-3D.git
cd MENU-3D
npm install
```

**2. Add a `.env.local` file**

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_KEY=
R2_BUCKET_NAME=
# Domain only, without https://
R2_PUBLIC_DOMAIN=

# Push notifications (create a pair with: npx web-push generate-vapid-keys)
NEXT_PUBLIC_VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
```

`SUPABASE_SERVICE_ROLE_KEY`, `R2_SECRET_KEY` and `VAPID_PRIVATE_KEY` are secrets. Never commit them or give them a `NEXT_PUBLIC_` prefix.

**3. Allow your image hosts**

Replace the two hostnames under `images.remotePatterns` in [`next.config.mjs`](next.config.mjs) with your own Supabase and R2 domains.

**4. Run it**

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000). Staff sign in at `/login`, and an owner without a restaurant can create one at `/admin/onboarding`.

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Main tables

| Table | What it holds |
| :-- | :-- |
| `restaurants` | One row per restaurant: slug, template, languages and enabled modules |
| `profiles` | Staff accounts with their role and restaurant |
| `categories`, `products` | The menu, with translated text, prices and links to images and 3D models |
| `tables` | Table numbers and their position on the floor plan |
| `sessions` | One visit at a table, from the first scan until the bill is paid |
| `order_items` | Ordered dishes with quantity, status and the price at the time of ordering |
| `bills`, `transactions` | Totals, discounts and charges, and each payment |
| `service_requests` | Calls for the waiter or the bill |
| `activity_logs` | Removed and reduced items, with who did it and why |

The browser talks to Supabase with the public anon key, so every table needs [row level security](https://supabase.com/docs/guides/database/postgres/row-level-security) policies.

---

<div align="center">

Built by [Erfan Mirasadi](https://github.com/erfan-mirasadi)

</div>
