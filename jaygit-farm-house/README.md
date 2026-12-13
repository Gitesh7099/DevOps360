# JAYGIT Farm House

**Tagline:** *Reconnect with Nature. Rediscover Life.*

A full-stack countryside agro-tourism hospitality website and demonstration booking system built with React, Vite, TypeScript, Tailwind CSS, Express, and SQLite.

## Key Features

- **Animated Welcome Screen** with rising sun, terraced fields, growing sprout, and instant Skip Intro button.
- **Public Welcome Dashboard**: 6-slide cinematic hero, Welcome story, 10 filterable Farm Experiences, Interactive 2D Isometric Farm Map (13 clickable locations), Nightlife & Acoustic Campfire section, Plan Your Perfect Day interactive itinerary builder, Seasonal Experiences, Sample Testimonials, and FAQ accordion.
- **Dedicated Pages**: Stay & Camping, Agriculture & 6-Stage Crop Lifecycle Education, Farm-to-Table Dining (9 menu categories), Events & Weddings (10 categories + Quote modal), Organic Products & 6-Stage Spice Workflow, Masonry Lightbox Gallery (11 categories), About Us, and Contact Us.
- **Multilingual & Theme Support**: English, Marathi (मराठी), and Hindi (हिन्दी) + Bright Countryside Day & Warm Evening themes.
- **Authentication & Dashboards**: bcrypt password hashing, HTTP-only session cookies, CSRF origin/header verification, One-Click Demo Customer Login, Customer Dashboard with My Bookings, cancellation requests, printable summaries, and Role-Protected Administrator Dashboard.
- **Multi-Step Demo Booking System**: 6-step wizard with server-side validation, authoritative sample pricing, and unique `JYT-YYYYMMDD-XXXX` booking reference codes (no payment collection).

## Quick Start

```bash
npm install
npm run dev
```

Run unit tests:

```bash
npx tsx --test shared/bookingPricing.test.ts
```

Run production build:

```bash
npm run build
```

See `docs/DEPLOYMENT.md` for Docker Compose, Kubernetes, and Cloudflare Tunnel instructions, and `IMAGE_CREDITS.md` for demonstration asset attributions.
