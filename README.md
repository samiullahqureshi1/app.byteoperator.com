# ByteOperator Apps — SaaS Product Showcase Website

A production-quality SaaS website for **ByteOperator Apps** (software product division of ByteOperator), hosted at [app.byteoperator.com](https://app.byteoperator.com).

## 🚀 Live Showcase & Architecture

- **Domain:** `https://app.byteoperator.com`
- **Parent Company:** [ByteOperator](https://byteoperator.com)
- **Primary Product:** [SaleLoop](https://saleloop.byteoperator.com) (Quantity Breaks & Subscribe & Save for Shopify)
- **Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Lucide React, Motion.

---

## 📁 Project Structure

```text
appbyte/
├── app/
│   ├── layout.tsx            # Global layout, Organization Schema, SEO metadata
│   ├── page.tsx              # Homepage (Hero, Apps, SaleLoop, Values, Philosophy, CTA)
│   ├── globals.css           # Modern Tailwind styling & SaaS background patterns
│   ├── icon.tsx              # Dynamic favicon generation
│   ├── sitemap.ts            # Canonical sitemap.xml generator
│   ├── robots.ts             # SEO robots.txt configuration
│   ├── apps/
│   │   ├── page.tsx          # Software directory & portfolio
│   │   └── saleloop/
│   │       └── page.tsx      # Dedicated SaleLoop product deep-dive
│   ├── about/
│   │   └── page.tsx          # About ByteOperator Apps division
│   ├── support/
│   │   └── page.tsx          # Support center, product selector & interactive FAQ
│   ├── privacy/
│   │   └── page.tsx          # Privacy policy
│   └── terms/
│       └── page.tsx          # Terms of service
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # Responsive sticky navbar with desktop & mobile drawer
│   │   └── Footer.tsx        # Comprehensive footer with dynamic copyright & legal links
│   ├── ui/
│   │   ├── Button.tsx        # Polymorphic button (primary, secondary, outline, ghost)
│   │   ├── Badge.tsx         # Color-coded status badges
│   │   └── Card.tsx          # Base SaaS card containers
│   ├── sections/
│   │   ├── HeroSection.tsx   # SaaS hero section with gradient typography
│   │   ├── FeaturedAppsSection.tsx # Centralized app grid
│   │   ├── AppCard.tsx       # Reusable product card with status badges
│   │   ├── SaleLoopShowcase.tsx # Flagship showcase with dual feature panels
│   │   ├── WhyChooseUs.tsx   # 4 core value cards with clean line icons
│   │   ├── PhilosophySection.tsx # Editorial split philosophy section
│   │   └── CTASection.tsx    # Conversion section
│   └── interactive/
│       └── WidgetPreview.tsx # Interactive storefront widget (Volume & Subscriptions)
├── data/
│   ├── siteConfig.ts         # Central site metadata, navigation, links, placeholders
│   └── apps.ts               # Typed data store for applications, features & pricing
└── lib/
    └── utils.ts              # Class merging utilities (cn)
```

---

## 🛠️ Local Development & Build

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint validation
npm run lint

# Build for production
npm run build
```

---

## 🌐 Vercel Deployment Instructions for Subdomain (`app.byteoperator.com`)

### 1. Connect Repository to Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **Add New...** → **Project**.
3. Import your Git repository containing this code (`appbyte`).
4. Framework Preset: **Next.js** (automatically detected).
5. Leave Root Directory as `./` and Build Command as `npm run build`.
6. Click **Deploy**.

### 2. Configure Subdomain in Vercel
1. In your project dashboard on Vercel, navigate to **Settings** → **Domains**.
2. Enter `app.byteoperator.com` and click **Add**.
3. Vercel will provide the required DNS record values:
   - **Type:** `CNAME`
   - **Name / Host:** `app`
   - **Value / Target:** `cname.vercel-dns.com`

### 3. Add DNS Record at Your Domain Registrar / DNS Provider
1. Log in to where the parent domain `byteoperator.com` DNS is managed (e.g., Cloudflare, Namecheap, GoDaddy).
2. Add a new DNS record:
   ```text
   Type: CNAME
   Name: app
   Target: cname.vercel-dns.com
   TTL: Auto / 3600
   Proxy status: DNS only (if using Cloudflare)
   ```
3. Once DNS propagates, Vercel will automatically provision a free SSL certificate for `https://app.byteoperator.com`.
4. The main `byteoperator.com` services website remains completely untouched and unaffected.

---

## 🔍 Google Search Console (GSC) Setup

1. Go to [Google Search Console](https://search.google.com/search-console).
2. Choose **URL-prefix property**.
3. Enter `https://app.byteoperator.com` and click **Continue**.
4. Verify ownership via DNS TXT record or HTML meta tag / Vercel integration.
5. In the left navigation, go to **Sitemaps** and submit:
   ```text
   https://app.byteoperator.com/sitemap.xml
   ```
6. The sitemap includes all static and dynamic application routes with proper canonical tags.
