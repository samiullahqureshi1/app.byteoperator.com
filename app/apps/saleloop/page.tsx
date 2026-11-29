import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { appsData } from "@/data/apps";
import { siteConfig } from "@/data/siteConfig";
import {
  ExternalLink,
  CheckCircle2,
  Clock,
  ArrowRight,
  Check,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SaleLoop — Bigger Orders. Repeat Customers.",
  description:
    "SaleLoop is a Shopify application designed to help merchants increase order value with quantity discounts and encourage repeat purchases with subscriptions—all from one app.",
  alternates: {
    canonical: `${siteConfig.url}/apps/saleloop`,
  },
  openGraph: {
    title: "SaleLoop — Quantity Breaks & Subscribe & Save for Shopify",
    description:
      "Two essential ecommerce strategies in one simple Shopify app. Increase order value and drive repeat purchases.",
    url: `${siteConfig.url}/apps/saleloop`,
  },
};


export default function SaleLoopPage() {
  const app = appsData.find((a) => a.slug === "saleloop") || appsData[0];

  if (!app) {
    notFound();
  }

  // Schema.org SoftwareApplication JSON-LD
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SaleLoop",
    operatingSystem: "Shopify",
    applicationCategory: "BusinessApplication",
    description:
      "Increase order value with quantity discounts and encourage repeat purchases with subscriptions—all from one Shopify app.",
    url: `${siteConfig.url}/apps/saleloop`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      description: "Free on Shopify development and partner stores during review.",
    },
  };

  return (
    <div className="relative overflow-hidden py-10 sm:py-16 md:py-20 bg-transparent">
      {/* Royal cobalt ambient illumination at top */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-[#023CF8]/[0.16] via-[#023CF8]/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Background dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8 sm:mb-10">
          <Link href="/" className="hover:text-[#050C1A] transition-colors">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/apps" className="hover:text-[#050C1A] transition-colors">
            Apps
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-[#050C1A] font-medium">SaleLoop</span>
        </nav>

        {/* Hero Product Header (Unboxed, Content Left, Main Image Right) */}
        <div className="mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Metadata & Overview */}
            <div className="lg:col-span-6 space-y-6">
              {/* Badges Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white border border-[#E2E6EB] shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Shopify SaaS Application
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-[6px]">
                  Shopify Platform
                </span>
                <span className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-[6px] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  Submitted for Shopify App Store Review
                </span>
              </div>

              {/* Title with High-Res Logo */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden shadow-xs shrink-0">
                  <Image
                    src="/images/saleloop-icon.svg"
                    alt="SaleLoop Icon"
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div>
                  <h1
                    style={{
                      fontFamily:
                        '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                    }}
                    className="text-3xl sm:text-5xl lg:text-6xl font-[600] text-[#050C1A] tracking-[-0.03em] leading-tight"
                  >
                    SaleLoop
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-slate-500 mt-1">
                    Bigger Orders. Repeat Customers.
                  </p>
                </div>
              </div>

              {/* Tagline / Subtitle */}
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-snug"
              >
                Two Powerful Sales Strategies. One Simple Shopify App.
              </h2>

              {/* Description */}
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  SaleLoop is a Shopify application designed to help merchants increase order value and encourage repeat purchases through two essential ecommerce strategies: quantity-based discounts and recurring subscriptions.
                </p>
                <p>
                  Instead of managing separate applications for volume discounts and Subscribe & Save, SaleLoop brings both capabilities together in one streamlined experience.
                </p>
                <p>
                  From creating tiered pricing campaigns to managing recurring customer orders, SaleLoop gives merchants practical tools to support sales growth while keeping store management simple.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://saleloop.byteoperator.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Visit Dedicated SaleLoop Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <Link
                  href="/apps"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
                >
                  <span>Explore Other Apps</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Storefront Graphic */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
                <div className="relative aspect-[1024/561] w-full">
                  <Image
                    src="/images/saleloop-showcase.jpg"
                    alt="SaleLoop Product Showcase"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Live Storefront & Customer Portal
                  </span>
                  <span className="font-medium text-slate-700">v1.0 Production Release</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            ALTERNATING CHAPTER SECTIONS (UNBOXED, NO MAIN CARD, ZIG-ZAG LAYOUT)
            Chapter 1: Content Left, Image Right
            Chapter 2: Image Left, Content Right
            Chapter 3: Content Left, Image Right
            ... and so forth
           ========================================================================= */}

        {/* Chapter 01: The Challenge (Image on RIGHT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                01 — The Challenge
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Growing Sales Shouldn&apos;t Mean Managing More Apps.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Shopify merchants often rely on different applications to manage quantity discounts and customer subscriptions.
                </p>
                <p>
                  While quantity discounts encourage customers to purchase more products in a single order, subscriptions help businesses establish ongoing purchasing relationships.
                </p>
                <p>
                  Managing these capabilities separately can introduce additional costs, fragmented workflows, multiple configuration interfaces, and unnecessary complexity.
                </p>
              </div>

              <div className="pt-4 border-t border-[#F1F3F6] space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  The challenges we wanted to address:
                </h3>
                <div className="space-y-2.5">
                  {[
                    "Merchants needing separate tools for quantity discounts and recurring subscriptions.",
                    "Complicated discount campaign configuration.",
                    "Limited control over product-page promotional experiences.",
                    "Customers needing convenient subscription management.",
                    "Merchants wanting a simpler way to manage both purchasing strategies.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#023CF8] shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-01-challenge.png"
                    alt="SaleLoop Challenge — Growing Sales Shouldn't Mean Managing More Apps"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    priority
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    The Challenge · Fragmented Apps
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 02: Our Solution (Image on LEFT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-02-solution.png"
                    alt="SaleLoop Solution — One App. Two Ways to Grow."
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    The Solution · Unified Revenue Engine
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                02 — Our Solution
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                One App. Two Ways to Grow.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                We developed SaleLoop to combine quantity discounts and recurring subscriptions in a unified merchant experience. The application enables merchants to create quantity-based offers, configure Subscribe & Save plans, customize storefront experiences, and manage subscriber activity without switching between separate applications.
              </p>

              <div className="pt-2 space-y-4">
                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">Simplicity</h3>
                  <p className="text-[14px] text-[#5B6376] mt-1 leading-relaxed">
                    Make advanced selling options straightforward to configure without developer intervention.
                  </p>
                </div>

                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">Flexibility</h3>
                  <p className="text-[14px] text-[#5B6376] mt-1 leading-relaxed">
                    Give merchants complete control over offers, subscription frequencies, and storefront presentation.
                  </p>
                </div>

                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">Customer Experience</h3>
                  <p className="text-[14px] text-[#5B6376] mt-1 leading-relaxed">
                    Provide clear purchasing choices and convenient self-service customer portal controls.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 03: Quantity Breaks & Volume Discounts (Image on RIGHT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                03 — Quantity Breaks & Volume Discounts
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Encourage Customers to Buy More.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                SaleLoop allows merchants to create tiered discount campaigns that reward customers for purchasing larger quantities. Merchants can define multiple quantity thresholds and choose between percentage-based or fixed-amount discounts.
              </p>

              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Key capabilities:
                </h3>
                <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-700">
                  {[
                    "Percentage-based quantity discounts.",
                    "Fixed-amount discounts per eligible item.",
                    "Multiple quantity tiers with customizable thresholds.",
                    "Product and variant-level targeting.",
                    "Automatic discount application at Shopify checkout.",
                    "Customizable product-page discount widgets.",
                    "Discount combination settings for supported Shopify discount types.",
                  ].map((cap, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#023CF8] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tier Example */}
              <div className="pt-2 space-y-2.5">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
                  Example Tier Offer:
                </span>
                <div className="space-y-1.5 text-[14px] text-slate-700 max-w-sm">
                  <div className="flex justify-between items-center py-1.5 border-b border-[#E2E6EB]/80">
                    <span className="text-slate-600">Buy 2 items</span>
                    <span className="font-semibold text-[#023CF8]">Save 10%</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5 border-b border-[#E2E6EB]/80">
                    <span className="text-slate-600">Buy 3 items</span>
                    <span className="font-semibold text-[#023CF8]">Save 15%</span>
                  </div>
                  <div className="flex justify-between items-center py-1.5">
                    <span className="text-slate-600">Buy 5 items</span>
                    <span className="font-semibold text-[#023CF8]">Save 20%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-03-quantity-breaks.png"
                    alt="SaleLoop Quantity Breaks & Volume Discounts — Encourage Customers to Buy More"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Quantity Breaks · Volume Discounts
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 04: Subscribe & Save (Image on LEFT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-04-subscriptions.png"
                    alt="SaleLoop Subscribe & Save — Turn One-Time Purchases Into Repeat Opportunities"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Subscribe & Save · Recurring Orders
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                04 — Subscribe & Save
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Turn One-Time Purchases Into Repeat Opportunities.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                SaleLoop also provides subscription functionality that allows merchants to offer recurring purchasing options alongside standard one-time purchases. Customers can choose available subscription frequencies and receive the applicable subscription discount.
              </p>

              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Key capabilities:
                </h3>
                <div className="space-y-1.5 text-xs sm:text-[13px] text-slate-700">
                  {[
                    "Subscribe & Save selling plans.",
                    "Flexible recurring delivery frequencies (days, weeks, months).",
                    "Subscription-specific discounts.",
                    "One-time and subscription purchase options.",
                    "Subscription checkout through native Shopify checkout.",
                    "Merchant-side subscriber management.",
                    "Customer account subscription portal.",
                    "Controls for skipping, pausing, resuming, and cancelling subscriptions.",
                  ].map((cap, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#023CF8] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 05: Merchant Experience (Image on RIGHT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                05 — Merchant Experience
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Built to Make Store Management Easier.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                The merchant interface was designed around accessible workflows and practical controls. Merchants can configure discount campaigns, customize storefront widgets, create subscription plans, and review active subscribers within the Shopify administration experience.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: "Campaign Management",
                    desc: "Create, edit, activate, and manage quantity discount campaigns.",
                  },
                  {
                    title: "Widget Customization",
                    desc: "Configure storefront presentation and brand-related settings.",
                  },
                  {
                    title: "Subscription Plans",
                    desc: "Create selling plans with selected products, frequencies, and discount options.",
                  },
                  {
                    title: "Subscriber Management",
                    desc: "Review subscription records, renewal information, and available management actions.",
                  },
                  {
                    title: "App Billing",
                    desc: "Access the application's available subscription plans.",
                  },
                ].map((area, idx) => (
                  <div key={idx} className="p-4 sm:p-5 rounded-[12px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 hover:shadow-xs transition-all space-y-1">
                    <h4 className="text-[15px] sm:text-[16px] font-[600] text-[#050C1A]">{area.title}</h4>
                    <p className="text-[13px] sm:text-[14px] text-[#5B6376] leading-relaxed">{area.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-05-merchant-experience.png"
                    alt="SaleLoop Merchant Experience — Built to Make Store Management Easier"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Merchant Experience · Unified Admin
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 06: Customer Experience (Image on LEFT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-06-customer-experience.png"
                    alt="SaleLoop Customer Experience — A Better Way to Shop and Subscribe"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Customer Experience · Self-Service Portal
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                06 — Customer Experience
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                A Better Way to Shop and Subscribe.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                SaleLoop was developed to give customers clarity and control throughout the purchasing journey. On product pages, customers can view available quantity offers and subscription options. At checkout, eligible discounts are applied through Shopify&apos;s discount system.
              </p>

              <div className="pt-3 space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Customer capabilities include:
                </h3>
                {[
                  "Viewing subscription details and order history.",
                  "Reviewing upcoming renewal information and pricing.",
                  "Skipping the next scheduled order in one click.",
                  "Pausing and resuming subscriptions when traveling.",
                  "Changing supported subscription frequency settings.",
                  "Cancelling subscriptions without friction.",
                ].map((cap, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 07: Technical Approach (Image on RIGHT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                07 — Technical Approach
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Built for the Shopify Ecosystem.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                SaleLoop uses Shopify&apos;s application ecosystem to connect merchant configuration, storefront purchasing experiences, and subscription management.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 pt-2">
                {[
                  "Embedded Shopify administration interface.",
                  "Shopify Functions for eligible checkout discount logic.",
                  "Theme App Extension for storefront quantity offers.",
                  "Shopify selling plans for subscription purchasing options.",
                  "Customer account extension for subscription management.",
                  "Database-backed subscription records.",
                  "Scheduled renewal processing infrastructure.",
                  "Merchant-facing billing and plan management.",
                ].map((tech, i) => (
                  <div key={i} className="text-[14px] text-slate-700 flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8] shrink-0 mt-2" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-[13px] text-slate-600 leading-relaxed border-l-2 border-[#023CF8]/80 pl-3.5">
                <span className="font-semibold text-slate-800">Verification note:</span> Initial purchase flows, discounts, subscription controls, and scheduled-job execution have been exercised during development. Successful automatic renewal charging and payment-failure recovery still require full end-to-end verification before being represented as proven production outcomes.
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-07-technical-approach.png"
                    alt="SaleLoop Technical Approach — Built for the Shopify Ecosystem"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Technical Approach · Shopify Functions & Extensions
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 08: What Makes SaleLoop Different? (Image on LEFT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-08-what-makes-it-different.png"
                    alt="SaleLoop Differentiation — More Selling Capabilities. Less App Management"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Why SaleLoop · Unified Architecture
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                08 — What Makes SaleLoop Different?
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                More Selling Capabilities. Less App Management.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                SaleLoop&apos;s primary value proposition is bringing quantity-based discount campaigns and recurring subscriptions into one application. Rather than focusing exclusively on volume discounts or subscription management, it supports both purchasing strategies.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: "Unified Management",
                    desc: "A unified place to manage two important sales features without switching apps.",
                  },
                  {
                    title: "Fewer Separate Tools",
                    desc: "Fewer separate tools to configure, pay for, and maintain across your store.",
                  },
                  {
                    title: "Consistent Storefront UX",
                    desc: "Consistent product-page purchasing experiences that keep store speed fast.",
                  },
                  {
                    title: "Flexible Growth Options",
                    desc: "More flexibility in offering quantity incentives alongside recurring delivery subscriptions.",
                  },
                  {
                    title: "Shopify-First Workflows",
                    desc: "One product experience designed around everyday Shopify admin and theme workflows.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <h3 className="text-[15px] font-[600] text-[#050C1A]">{item.title}</h3>
                    <p className="text-[14px] text-[#5B6376] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 09: Development & Validation (Image on RIGHT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                09 — Development & Validation
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                From Concept to Shopify App Store Submission.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                SaleLoop progressed through multiple stages of implementation and development-store testing.
              </p>

              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Key development milestones:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-[13px] text-slate-700">
                  {[
                    "1. Tiered quantity discount functionality",
                    "2. Shopify checkout discount sync",
                    "3. Customizable storefront widgets",
                    "4. Subscription selling plans",
                    "5. Merchant subscriber controls",
                    "6. Customer subscription portal",
                    "7. Scheduled renewal infrastructure",
                    "8. Purchasing & renewal testing",
                    "9. App listing & video demonstration",
                    "10. Submitted for Shopify review",
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8] shrink-0" />
                      <span className="font-medium text-slate-800">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-[13px] text-slate-600 leading-relaxed border-l-2 border-slate-300 pl-3.5">
                <span className="font-semibold text-slate-800">Current outcome:</span> SaleLoop has reached the Shopify App Store review stage, with its two central feature areas implemented and exercised in development testing. Public merchant adoption, conversion improvement, recurring revenue performance, and long-term production reliability have not yet been measured.
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-09-development-validation.png"
                    alt="SaleLoop Development & Validation — From Concept to Shopify App Store Submission"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Development & Validation · Tested Milestones
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 10: The Vision Ahead (Image on LEFT) */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-10-vision-ahead.png"
                    alt="SaleLoop The Vision Ahead — Helping Merchants Sell Smarter"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    The Vision Ahead · Roadmap & Growth
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                10 — The Vision Ahead
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Helping Merchants Sell Smarter.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  SaleLoop is designed around a straightforward idea: merchants should be able to offer attractive purchasing incentives and convenient recurring options without unnecessary software complexity.
                </p>
                <p>
                  Future product improvements may include expanded discount types, advanced subscription analytics, improved retention workflows, and additional merchant integrations.
                </p>
                <p>
                  Our goal is to continue developing SaleLoop into a practical ecommerce growth tool that balances capability with ease of use.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Banner: Built by ByteOperator Apps */}
        <div className="mt-8 rounded-[20px] sm:rounded-[24px] bg-gradient-to-b from-[#050C1A] via-[#050C1A] to-[#081024] border border-slate-800 p-8 sm:p-14 text-center shadow-[0_20px_60px_-15px_rgba(5,12,26,0.35)] relative overflow-hidden group">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-gradient-to-b from-[#023CF8]/40 via-[#023CF8]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-white">
              Built by ByteOperator Apps
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Thoughtful Software for Better Commerce.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              At ByteOperator Apps, we build ecommerce applications that simplify everyday business challenges and help merchants create better shopping experiences.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://saleloop.byteoperator.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Explore SaleLoop</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <Link
                href="/apps"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
              >
                <span>Discover More Apps</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
