import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import {
  ArrowRight,
  ExternalLink,
  Check,
  TrendingUp,
  Repeat,
  Layers,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Ecommerce Solutions — ByteOperator Apps",
  description:
    "Explore how ByteOperator Apps solves key ecommerce challenges: increasing Average Order Value (AOV), generating predictable recurring revenue, and eliminating app sprawl for Shopify merchants.",
  alternates: {
    canonical: `${siteConfig.url}/solutions`,
  },
  openGraph: {
    title: "Ecommerce Solutions | ByteOperator Apps",
    description:
      "Targeted Shopify solutions engineered to boost cart size, drive recurring subscriptions, and streamline store operations.",
    url: `${siteConfig.url}/solutions`,
  },
};

export default function SolutionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Ecommerce Solutions | ByteOperator Apps",
    description:
      "Practical solutions for Shopify merchants: volume discounts, subscriptions, app consolidation, and native checkout extensibility.",
    url: `${siteConfig.url}/solutions`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <div className="relative overflow-hidden py-12 sm:py-16 md:py-20 bg-transparent">
      {/* Royal cobalt ambient illumination at top */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-[#023CF8]/[0.16] via-[#023CF8]/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Background dot coordinate pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* =========================================================================
            1. PAGE HERO HEADER
           ========================================================================= */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
              <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 tracking-wide uppercase">
                ECOMMERCE SOLUTIONS & CAPABILITIES
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontFamily:
                '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
            className="text-4xl sm:text-5xl lg:text-[58px] font-[600] tracking-[-0.03em] leading-[1.1] select-none"
          >
            <span className="text-[#050C1A] block">Practical solutions for</span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              scalable Shopify store growth.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl leading-relaxed font-normal">
            Merchants face persistent obstacles: climbing acquisition costs, one-off purchases that never repeat, and slow storefronts weighed down by app clutter. We build focused software solutions that solve these challenges through simplicity and native Shopify architecture.
          </p>

          {/* Quick Anchor Navigation */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 pt-2">
            {[
              { label: "01. Higher Order Value (AOV)", href: "#aov" },
              { label: "02. Recurring Subscriptions", href: "#subscriptions" },
              { label: "03. App Consolidation", href: "#consolidation" },
              { label: "04. Native Checkout Speed", href: "#performance" },
            ].map((pill, i) => (
              <a
                key={i}
                href={pill.href}
                className="inline-flex items-center text-xs font-medium text-slate-600 hover:text-[#050C1A] bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 px-3 py-1.5 rounded-[6px] shadow-2xs transition-colors"
              >
                {pill.label}
              </a>
            ))}
          </div>
        </div>

        {/* =========================================================================
            2. SOLUTIONS DEEP-DIVE SECTIONS (UNBOXED, ZIG-ZAG LAYOUT, NO TEXT CARDS)
           ========================================================================= */}

        {/* Solution 01: Higher Order Value (Content Left, Image Right) */}
        <section id="aov" className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-[#023CF8]/10 text-[#023CF8] flex items-center justify-center text-xs font-bold">
                  01
                </span>
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase">
                  AVERAGE ORDER VALUE
                </span>
              </div>

              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Encourage Customers to Buy More in Every Order.
              </h2>

              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Acquiring customers is more expensive than ever. Relying on shoppers to purchase single units makes it difficult to maintain healthy margins against customer acquisition costs (CAC).
                </p>
                <p>
                  Our volume discount solution provides clean, customizable quantity tiered pricing directly on product pages. By making incentives clear before the cart, customers naturally gravitate towards higher-tier options.
                </p>
              </div>

              {/* Unboxed Capabilities */}
              <div className="space-y-2.5 pt-2">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  How our solution solves this:
                </h3>
                <div className="space-y-2 text-[14px] text-slate-700">
                  {[
                    "Tiered volume breaks that calculate instantly without reload.",
                    "Percentage-based or fixed-amount discount incentives per item.",
                    "Automatic discount application directly in native Shopify checkout.",
                    "Configurable discount combinations with promotional codes.",
                    "Product, variant, and collection-level campaign targeting.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related App Link */}
              <div className="pt-3">
                <Link
                  href="/apps/saleloop"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#023CF8] hover:text-[#023CF8] transition-colors"
                >
                  <span>Implemented in SaleLoop for Shopify</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Graphic */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-03-quantity-breaks.png"
                    alt="Quantity Breaks and Volume Discounts Solution"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    priority
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <TrendingUp className="w-3.5 h-3.5 text-[#023CF8]" />
                    Tiered Volume Pricing · Average Order Value
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution 02: Recurring Subscriptions (Image Left, Content Right) */}
        <section id="subscriptions" className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Graphic */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-04-subscriptions.png"
                    alt="Subscribe & Save Recurring Subscriptions Solution"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Repeat className="w-3.5 h-3.5 text-indigo-600" />
                    Subscribe & Save · Predictable Recurring Revenue
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-indigo-50 text-indigo-700 flex items-center justify-center text-xs font-bold">
                  02
                </span>
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase">
                  CUSTOMER RETENTION
                </span>
              </div>

              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Turn One-Time Purchases Into Ongoing Revenue.
              </h2>

              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Most ecommerce revenue models are trapped on a treadmill: constantly spending on ads to win one-time customers who never return. Building lasting customer lifetime value (LTV) requires recurring purchase incentives.
                </p>
                <p>
                  Our Subscribe & Save solution gives buyers convenient recurring delivery schedules with an ongoing discount, while providing a friction-free customer portal where they can manage upcoming orders without support tickets.
                </p>
              </div>

              {/* Unboxed Capabilities */}
              <div className="space-y-2.5 pt-2">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  How our solution solves this:
                </h3>
                <div className="space-y-2 text-[14px] text-slate-700">
                  {[
                    "Flexible delivery intervals (weekly, bi-weekly, monthly) configured per product.",
                    "Subscription-specific discounts that reward customer commitment.",
                    "Seamless checkout through native Shopify subscription selling plans.",
                    "Customer self-service portal to skip, pause, resume, or change delivery frequency.",
                    "Merchant renewal dashboard to monitor active subscriber health and retention.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related App Link */}
              <div className="pt-3">
                <Link
                  href="/apps/saleloop"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-800 transition-colors"
                >
                  <span>Explore Subscription Engine in SaleLoop</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Solution 03: App Consolidation & Merchant Experience (Content Left, Image Right) */}
        <section id="consolidation" className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-amber-50 text-amber-700 flex items-center justify-center text-xs font-bold">
                  03
                </span>
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase">
                  STORE OPERATIONS
                </span>
              </div>

              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Less App Sprawl. One Streamlined Workflow.
              </h2>

              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Typical Shopify stores install a separate app for volume discounts, another for subscriptions, another for product widgets, and another for customer portals.
                </p>
                <p>
                  This creates app fatigue: multiple monthly recurring invoices, overlapping admin dashboards, disparate customer records, and competing theme scripts that degrade site speed.
                </p>
                <p>
                  We design our apps around <strong>consolidation</strong>: combining complementary sales capabilities into cohesive tools that work naturally within the everyday Shopify admin experience.
                </p>
              </div>

              {/* Unboxed Value Takeaways */}
              <div className="space-y-4 pt-2">
                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">
                    One Centralized Admin Interface
                  </h3>
                  <p className="text-[14px] text-[#5B6376] mt-0.5 leading-relaxed">
                    Configure tier discount campaigns and subscription selling plans in the same unified workflow without switching apps.
                  </p>
                </div>

                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">
                    Lower Total Software Cost
                  </h3>
                  <p className="text-[14px] text-[#5B6376] mt-0.5 leading-relaxed">
                    Eliminate paying 2–3 separate monthly SaaS subscriptions for features that logically belong together.
                  </p>
                </div>

                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">
                    Consistent Storefront Presentation
                  </h3>
                  <p className="text-[14px] text-[#5B6376] mt-0.5 leading-relaxed">
                    Both discount tiers and subscription selectors match your brand style without CSS fighting or layout shifts.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Graphic */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-05-merchant-experience.png"
                    alt="Unified Merchant Experience and App Consolidation Solution"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Layers className="w-3.5 h-3.5 text-amber-600" />
                    Unified Admin Workspace · Less Complexity
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution 04: Performance & Native Extensibility (Image Left, Content Right) */}
        <section id="performance" className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Graphic */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-07-technical-approach.png"
                    alt="Native Shopify Functions and Checkout Architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Zap className="w-3.5 h-3.5 text-[#023CF8]" />
                    Shopify Functions · Server-Side Performance
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-slate-100 text-slate-700 flex items-center justify-center text-xs font-bold">
                  04
                </span>
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase">
                  STORE SPEED & ARCHITECTURE
                </span>
              </div>

              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Native Shopify Architecture. Zero External Bloat.
              </h2>

              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Store conversion rate drops by up to 7% for every second of load delay. Legacy discount and subscription apps insert heavy client-side JavaScript that manipulates the DOM, slows rendering, and causes checkout glitches.
                </p>
                <p>
                  We leverage Shopify&apos;s latest modern extensibility APIs. Calculations happen server-side within Shopify Functions, widgets mount via native Theme App Extensions, and customer accounts leverage official Customer Account Extensions.
                </p>
              </div>

              {/* Unboxed Technical Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 pt-2">
                {[
                  "Shopify Functions for checkout calculation.",
                  "Zero external JavaScript blocking checkout.",
                  "Theme App Extensions for clean markup.",
                  "Native Shopify selling plan integration.",
                  "Secure customer account extensions.",
                  "Automated webhook renewal infrastructure.",
                ].map((item, idx) => (
                  <div key={idx} className="text-[14px] text-slate-700 flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8] shrink-0 mt-2" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Unboxed Performance Note */}
              <div className="pt-2 text-[13px] text-slate-600 leading-relaxed border-l-2 border-[#023CF8]/80 pl-3.5">
                <span className="font-semibold text-slate-800">Result:</span> Your store maintains high Google Lighthouse scores and rapid mobile checkout speeds without compromise.
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. COMPARISON: DISJOINTED SETUP VS. BYTEOPERATOR APPS
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              WHY IT MATTERS
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
            >
              The difference between fragmented tools and unified software.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* The Old Way: Disjointed Apps */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-rose-200">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <h3 className="text-base font-[600] text-slate-900">
                  Fragmented Single-Purpose Apps
                </h3>
              </div>
              <ul className="space-y-3 text-[14px] text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Multiple recurring monthly invoices piling up expenses.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Competing storefront scripts causing layout shifts and slow speeds.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Merchant time wasted jumping between disconnected dashboards.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-500 font-bold shrink-0 mt-0.5">✕</span>
                  <span>Separate customer portals that confuse shoppers and trigger support requests.</span>
                </li>
              </ul>
            </div>

            {/* The ByteOperator Way */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#023CF8]/30">
                <span className="w-2 h-2 rounded-full bg-[#023CF8]" />
                <h3 className="text-base font-[600] text-slate-900">
                  The ByteOperator Apps Approach
                </h3>
              </div>
              <ul className="space-y-3 text-[14px] text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#023CF8] font-bold shrink-0 mt-0.5">✓</span>
                  <span>Consolidated capabilities in single, focused applications.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#023CF8] font-bold shrink-0 mt-0.5">✓</span>
                  <span>Native Shopify Functions that run server-side without storefront drag.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#023CF8] font-bold shrink-0 mt-0.5">✓</span>
                  <span>Single familiar interface inside your standard Shopify admin.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#023CF8] font-bold shrink-0 mt-0.5">✓</span>
                  <span>Unified customer portal for predictable retention and fewer support tickets.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. CLOSING CTA BANNER (DEEP MIDNIGHT & ROYAL COBALT)
           ========================================================================= */}
        <div className="mt-8 rounded-[20px] sm:rounded-[24px] bg-gradient-to-b from-[#050C1A] via-[#050C1A] to-[#081024] border border-slate-800 p-8 sm:p-14 text-center shadow-[0_20px_60px_-15px_rgba(5,12,26,0.35)] relative overflow-hidden group">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-gradient-to-b from-[#023CF8]/40 via-[#023CF8]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-white">
              Ready to Upgrade Your Store?
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Start growing your order value and subscriber base.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Explore SaleLoop or browse our complete suite of applications built exclusively for high-performing Shopify merchants.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/apps/saleloop"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Discover SaleLoop</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://saleloop.byteoperator.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
              >
                <span>Visit SaleLoop Website</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>

              <Link
                href="/apps"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
              >
                <span>All Apps</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
