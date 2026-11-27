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
    <div className="relative overflow-hidden py-10 sm:py-16 md:py-20 bg-[#F7F8FA]">
      {/* Background dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8 sm:mb-10">
          <Link href="/" className="hover:text-[#111319] transition-colors">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/apps" className="hover:text-[#111319] transition-colors">
            Apps
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-[#111319] font-medium">SaleLoop</span>
        </nav>

        {/* Hero Product Header */}
        <div className="mb-14 sm:mb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Metadata & Overview */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badges Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white border border-[#E2E6EB] shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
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
                    className="text-3xl sm:text-5xl lg:text-6xl font-[600] text-[#111319] tracking-[-0.03em] leading-tight"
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
                className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] leading-snug"
              >
                Two Powerful Sales Strategies. One Simple Shopify App.
              </h2>

              {/* Description */}
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal max-w-2xl">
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
                  className="inline-flex items-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-xs hover:shadow-lg transition-all hover:-translate-y-0.5 select-none"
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

            {/* Right Column: Storefront Showcase Graphic */}
            <div className="lg:col-span-5">
              <div className="rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
                <div className="relative aspect-[1024/561] w-full">
                  <Image
                    src="/images/saleloop-showcase.jpg"
                    alt="SaleLoop Product Showcase"
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Live Storefront & Customer Portal
                  </span>
                  <span className="font-medium text-slate-700">v1.0 Release</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 01: The Challenge */}
        <section className="mb-14 sm:mb-20 pt-10 border-t border-[#E2E6EB]/80">
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              01 — The Challenge
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-4"
            >
              Growing Sales Shouldn&apos;t Mean Managing More Apps.
            </h2>
            <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-4 max-w-3xl font-normal">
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

            <div className="mt-8 pt-6 border-t border-[#F1F3F6]">
              <h3 className="text-sm font-[600] text-[#111319] mb-4 uppercase tracking-wider text-xs">
                The challenges we wanted to address:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "Merchants needing separate tools for quantity discounts and recurring subscriptions.",
                  "Complicated discount campaign configuration.",
                  "Limited control over product-page promotional experiences.",
                  "Customers needing convenient subscription management.",
                  "Merchants wanting a simpler way to manage both purchasing strategies.",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Our Solution */}
        <section className="mb-14 sm:mb-20">
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              02 — Our Solution
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-4"
            >
              One App. Two Ways to Grow.
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed max-w-3xl font-normal mb-8">
              We developed SaleLoop to combine quantity discounts and recurring subscriptions in a unified merchant experience. The application enables merchants to create quantity-based offers, configure Subscribe & Save plans, customize storefront experiences, and manage subscriber activity without switching between separate applications.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#F1F3F6]">
              <div className="p-5 rounded-[12px] bg-[#F7F8FA] border border-[#E2E6EB]">
                <h3 className="text-base font-[600] text-[#111319] mb-1.5">
                  Simplicity
                </h3>
                <p className="text-[13px] text-slate-600 leading-relaxed font-normal">
                  Make advanced selling options straightforward to configure without complex developer setup.
                </p>
              </div>

              <div className="p-5 rounded-[12px] bg-[#F7F8FA] border border-[#E2E6EB]">
                <h3 className="text-base font-[600] text-[#111319] mb-1.5">
                  Flexibility
                </h3>
                <p className="text-[13px] text-slate-600 leading-relaxed font-normal">
                  Give merchants granular control over offers, subscription delivery frequencies, and storefront presentation.
                </p>
              </div>

              <div className="p-5 rounded-[12px] bg-[#F7F8FA] border border-[#E2E6EB]">
                <h3 className="text-base font-[600] text-[#111319] mb-1.5">
                  Customer Experience
                </h3>
                <p className="text-[13px] text-slate-600 leading-relaxed font-normal">
                  Provide clear purchasing choices and convenient self-service portal subscription management.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03 & 04: Side-by-Side Deep Dives */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 sm:mb-20">
          {/* Section 03: Quantity Breaks & Volume Discounts */}
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
                03 — Quantity Breaks & Volume Discounts
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-3"
              >
                Encourage Customers to Buy More.
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed mb-6 font-normal">
                SaleLoop allows merchants to create tiered discount campaigns that reward customers for purchasing larger quantities. Merchants can define multiple quantity thresholds and choose between percentage-based or fixed-amount discounts.
              </p>

              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Key capabilities:
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 mb-6">
                {[
                  "Percentage-based quantity discounts.",
                  "Fixed-amount discounts per eligible item.",
                  "Multiple quantity tiers.",
                  "Product and variant targeting.",
                  "Automatic discount application at Shopify checkout.",
                  "Customizable product-page discount widgets.",
                  "Discount combination settings for supported Shopify discount types.",
                ].map((cap, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tier Example Table */}
            <div className="p-4 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] space-y-2 text-xs">
              <span className="font-semibold text-slate-700 block uppercase tracking-wider text-[11px]">
                Example Tier Campaign:
              </span>
              <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                <span className="text-slate-600">Buy 2 items</span>
                <span className="font-bold text-emerald-700">Save 10%</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
                <span className="text-slate-600">Buy 3 items</span>
                <span className="font-bold text-emerald-700">Save 15%</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-600">Buy 5 items</span>
                <span className="font-bold text-emerald-700">Save 20%</span>
              </div>
            </div>
          </div>

          {/* Section 04: Subscribe & Save */}
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
                04 — Subscribe & Save
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-3"
              >
                Turn One-Time Purchases Into Repeat Opportunities.
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed mb-6 font-normal">
                SaleLoop also provides subscription functionality that allows merchants to offer recurring purchasing options alongside standard one-time purchases. Customers can choose available subscription frequencies and receive the applicable subscription discount.
              </p>

              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Key capabilities:
              </h3>
              <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 mb-6">
                {[
                  "Subscribe & Save selling plans.",
                  "Flexible recurring delivery frequencies.",
                  "Subscription-specific discounts.",
                  "One-time and subscription purchase options.",
                  "Subscription checkout through Shopify.",
                  "Merchant-side subscriber management.",
                  "Customer account subscription portal.",
                  "Controls for skipping, pausing, resuming, and cancelling subscriptions.",
                ].map((cap, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] text-xs text-slate-600 space-y-1">
              <span className="font-semibold text-slate-800 block text-[11px] uppercase tracking-wider">
                Self-Service Customer Controls
              </span>
              <p>
                Customers manage their deliveries directly in their Shopify customer account without burdening your support inbox.
              </p>
            </div>
          </div>
        </div>

        {/* Section 05 & 06: Merchant & Customer Experiences */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 sm:mb-20">
          {/* Section 05: Merchant Experience */}
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              05 — Merchant Experience
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-3"
            >
              Built to Make Store Management Easier.
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed mb-6 font-normal">
              The merchant interface was designed around accessible workflows and practical controls. Merchants can configure discount campaigns, customize storefront widgets, create subscription plans, and review active subscribers within the Shopify administration experience.
            </p>

            <div className="space-y-3 pt-4 border-t border-[#F1F3F6]">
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
                <div key={idx} className="p-3 rounded-[8px] bg-[#F7F8FA] border border-[#E2E6EB]">
                  <h4 className="text-xs font-[600] text-[#111319]">{area.title}</h4>
                  <p className="text-[12px] text-slate-500 mt-0.5">{area.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 06: Customer Experience */}
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              06 — Customer Experience
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-3"
            >
              A Better Way to Shop and Subscribe.
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed mb-6 font-normal">
              SaleLoop was developed to give customers clarity and control throughout the purchasing journey. On product pages, customers can view available quantity offers and subscription options. At checkout, eligible discounts are applied through Shopify&apos;s discount system.
            </p>

            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 pt-4 border-t border-[#F1F3F6]">
              Customer capabilities include:
            </h3>
            <div className="space-y-3">
              {[
                "Viewing subscription details.",
                "Reviewing upcoming renewal information.",
                "Skipping the next scheduled order.",
                "Pausing and resuming subscriptions.",
                "Changing supported subscription frequency settings.",
                "Cancelling subscriptions.",
              ].map((cap, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 07: Technical Approach */}
        <section className="mb-14 sm:mb-20">
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              07 — Technical Approach
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-4"
            >
              Built for the Shopify Ecosystem.
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed max-w-3xl font-normal mb-8">
              SaleLoop uses Shopify&apos;s application ecosystem to connect merchant configuration, storefront purchasing experiences, and subscription management.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
                <div key={i} className="p-4 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] text-xs text-slate-700 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-[10px] bg-amber-50/80 border border-amber-200/70 text-xs text-amber-900 leading-relaxed">
              <strong>Verification note:</strong> Initial purchase flows, discounts, subscription controls, and scheduled-job execution have been exercised during development. Successful automatic renewal charging and payment-failure recovery still require full end-to-end verification before being represented as proven production outcomes.
            </div>
          </div>
        </section>

        {/* Section 08: What Makes SaleLoop Different? */}
        <section className="mb-14 sm:mb-20">
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              08 — What Makes SaleLoop Different?
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-4"
            >
              More Selling Capabilities. Less App Management.
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed max-w-3xl font-normal mb-8">
              SaleLoop&apos;s primary value proposition is bringing quantity-based discount campaigns and recurring subscriptions into one application. Rather than focusing exclusively on volume discounts or subscription management, it supports both purchasing strategies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-6 border-t border-[#F1F3F6]">
              {[
                {
                  title: "Unified Management",
                  desc: "A unified place to manage two important sales features without switching apps.",
                },
                {
                  title: "Reduced Overhead",
                  desc: "Fewer separate tools to configure, pay for, and maintain across your store.",
                },
                {
                  title: "Consistent UX",
                  desc: "Consistent product-page purchasing experiences that keep store speed fast.",
                },
                {
                  title: "Maximum Flexibility",
                  desc: "More flexibility in offering quantity incentives alongside recurring delivery subscriptions.",
                },
                {
                  title: "Native Shopify Fit",
                  desc: "One product experience designed around everyday Shopify admin and theme workflows.",
                },
              ].map((diff, idx) => (
                <div key={idx} className="p-5 rounded-[12px] bg-[#F7F8FA] border border-[#E2E6EB]">
                  <h3 className="text-sm font-[600] text-[#111319] mb-1.5">{diff.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">{diff.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 09: Development & Validation */}
        <section className="mb-14 sm:mb-20">
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              09 — Development & Validation
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-4"
            >
              From Concept to Shopify App Store Submission.
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed max-w-3xl font-normal mb-8">
              SaleLoop progressed through multiple stages of implementation and development-store testing.
            </p>

            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Key development milestones:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 mb-8">
              {[
                "1. Building tiered quantity discount functionality.",
                "2. Integrating discount calculations with Shopify checkout.",
                "3. Developing customizable storefront widgets.",
                "4. Implementing subscription selling plans.",
                "5. Building merchant subscription-management controls.",
                "6. Integrating a customer subscription portal.",
                "7. Configuring scheduled renewal infrastructure.",
                "8. Testing purchasing and subscription-management workflows.",
                "9. Preparing Shopify App Store listing materials and a product demonstration.",
                "10. Submitting the application for Shopify review.",
              ].map((step, idx) => (
                <div key={idx} className="p-3 rounded-[8px] bg-[#F7F8FA] border border-[#E2E6EB] flex items-center gap-2">
                  <span className="font-semibold text-slate-900">{step}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-[10px] bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <strong>Current outcome:</strong> SaleLoop has reached the Shopify App Store review stage, with its two central feature areas implemented and exercised in development testing. Public merchant adoption, conversion improvement, recurring revenue performance, and long-term production reliability have not yet been measured.
            </div>
          </div>
        </section>

        {/* Section 10: The Vision Ahead */}
        <section className="mb-14 sm:mb-20">
          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              10 — The Vision Ahead
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em] mb-4"
            >
              Helping Merchants Sell Smarter.
            </h2>
            <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-4 max-w-3xl font-normal">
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
        </section>

        {/* Built by ByteOperator Apps Banner / Footer Card */}
        <div className="rounded-[20px] bg-white border border-[#E2E6EB] p-8 sm:p-14 text-center shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#F7F8FA] border border-[#E2E6EB] text-xs font-semibold uppercase tracking-wider text-slate-600">
              Built by ByteOperator Apps
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-[#111319] tracking-[-0.02em]"
            >
              Thoughtful Software for Better Commerce.
            </h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              At ByteOperator Apps, we build ecommerce applications that simplify everyday business challenges and help merchants create better shopping experiences.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://saleloop.byteoperator.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-xs hover:shadow-lg transition-all hover:-translate-y-0.5 select-none"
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
