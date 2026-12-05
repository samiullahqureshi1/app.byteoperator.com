import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { appsData } from "@/data/apps";
import { siteConfig } from "@/data/siteConfig";
import { ContactUsButton } from "@/components/contact/ContactModalProvider";
import {
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Check,
  Sparkles,
} from "lucide-react";

const INSTALL_URL = "https://apps.shopify.com/countless-options";

export const metadata: Metadata = {
  title: "Countless Options — Shopify Stops at Three Options. You Don't Have To.",
  description:
    "Add engraving, gift wrap, custom text, swatches, conditional logic, and paid add-ons to any Shopify product. Live pricing carries through to checkout—no variants, no code.",
  alternates: {
    canonical: `${siteConfig.url}/apps/countless-options`,
  },
  openGraph: {
    title: "Countless Options — Unlimited Product Options & Paid Add-Ons for Shopify",
    description:
      "Everything a custom Shopify product needs. Unlimited options, conditional logic, flat/per-unit/per-letter paid add-ons, and 12 ready-to-use templates.",
    url: `${siteConfig.url}/apps/countless-options`,
  },
};

export default function CountlessOptionsPage() {
  const app = appsData.find((a) => a.slug === "countless-options");

  if (!app) {
    notFound();
  }

  // Schema.org SoftwareApplication JSON-LD
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Countless Options",
    operatingSystem: "Shopify",
    applicationCategory: "BusinessApplication",
    description:
      "Add unlimited product options, engraving, gift wrap, custom text, swatches, conditional logic, and paid add-ons to any Shopify product without variants or theme code edits.",
    url: `${siteConfig.url}/apps/countless-options`,
    installUrl: INSTALL_URL,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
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
          <span className="text-[#050C1A] font-medium">Countless Options</span>
        </nav>

        {/* =========================================================================
            HERO PRODUCT HEADER (UNBOXED, CONTENT LEFT, SHOWCASE RIGHT)
           ========================================================================= */}
        <div className="mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Metadata & Overview */}
            <div className="lg:col-span-6 space-y-6">
              {/* Badges Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white border border-[#E2E6EB] shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Shopify Product Options
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-[6px]">
                  Online Store 2.0
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-1 rounded-[6px] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#023CF8]" />
                  Theme App Block · No Code Edits
                </span>
              </div>

              {/* Title with High-Res Logo */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden shadow-xs shrink-0 border border-[#E2E6EB] bg-white">
                  <Image
                    src="/images/countless-options-icon.svg"
                    alt="Countless Options Icon"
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
                    Countless Options
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-slate-500 mt-1">
                    Shopify stops at three options. You don&apos;t have to.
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
                Everything a Custom Product Needs. Nothing It Doesn&apos;t.
              </h2>

              {/* Description */}
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Countless Options lets Shopify merchants add engraving, gift wrap, custom text, swatches, date pickers, conditional logic, and paid add-ons to any product—without creating complex variant matrices or editing theme Liquid code.
                </p>
                <p>
                  Keep core attributes like size and color as native Shopify variants, and let every customization live inside a clean option set. Prices update live right on the product page, carry cleanly through to checkout, and save every customer answer directly onto the order you fulfill.
                </p>
              </div>

              {/* Quick Feature Checks */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Theme app block, no code edits
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Charges added at checkout
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Answers saved on every order
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={INSTALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Install on Shopify</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <Link
                  href="/apps"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
                >
                  <span>Explore Other Apps</span>
                  <ArrowRight className="w-4 h-4 text-[#023CF8]" />
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Storefront Graphic */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-showcase-v2.jpg"
                    alt="Countless Options — Product Options & Live Pricing Showcase"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Live Product Options & Checkout Add-Ons
                  </span>
                  <span className="font-medium text-slate-700">12 Templates Included</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            CHAPTER 01: THE CHALLENGE (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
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
                Three Options Isn&apos;t Enough for Customizable Products.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Out of the box, Shopify limits every product to three options (such as Metal, Size, and Finish). The moment a merchant wants to offer engraving text, gift wrapping, monogram fonts, or custom delivery dates, native variants hit a hard wall.
                </p>
                <p>
                  Trying to force personalization into Shopify variants creates massive SKU bloat, breaks inventory tracking, and cannot capture free-form customer inputs or dynamic add-on fees without fragile Liquid template edits.
                </p>
              </div>

              <div className="pt-4 border-t border-[#F1F3F6] space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  The merchant bottlenecks we set out to solve:
                </h3>
                <div className="space-y-2.5">
                  {[
                    "Shopify's native 3-option cap blocking engraving, gift wrap, and personalization.",
                    "Variant explosion turning simple catalogs into unmanageable SKU spreadsheets.",
                    "Inability to charge flat, per-unit, or per-letter add-on fees cleanly at checkout.",
                    "Cluttered product pages showing irrelevant fields to shoppers who don't need them.",
                    "Fragile theme code hacks that break whenever a store updates its Shopify theme.",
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
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-01-challenge.jpg"
                    alt="Countless Options Challenge — Breaking Past Shopify's 3-Option Limit"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    The Challenge · 3-Option Ceiling
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">16:9 Architecture</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 02: UNLIMITED OPTIONS (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-02-unlimited-options.jpg"
                    alt="Countless Options — Unlimited Field Types & Option Set Builder"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Unlimited Options · Option Set Builder
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Zero Variant Bloat</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                02 — Unlimited Options
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Keep Size and Color as Variants. Everything Else Lives in an Option Set.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Instead of polluting your Shopify inventory with hundreds of artificial variants, Countless Options separates inventory tracking from product customization. Build reusable option sets once and assign them across your catalog by product, collection, tag, or category.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  {
                    title: "Swatches & Pill Buttons",
                    desc: "Visual color, metal, fabric, or finish selectors that feel native to your theme.",
                  },
                  {
                    title: "Text & Monogram Inputs",
                    desc: "Capture names, engraving notes, and initials with character count limits.",
                  },
                  {
                    title: "Dropdowns & Checkboxes",
                    desc: "Clean multi-choice lists and optional toggles for extras like gift boxes.",
                  },
                  {
                    title: "Date & Quantity Fields",
                    desc: "Collect delivery dates, pickup schedules, or custom dimensions effortlessly.",
                  },
                ].map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[12px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 transition-colors space-y-1"
                  >
                    <h4 className="text-[14px] font-[600] text-[#050C1A]">{feat.title}</h4>
                    <p className="text-[13px] text-[#5B6376] leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 03: CONDITIONAL LOGIC (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                03 — Conditional Logic
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Show a Follow-Up Only When an Earlier Answer Calls for It.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Long, overwhelming product forms hurt conversion rates. Countless Options includes clean conditional logic rules so shoppers only see the fields relevant to their exact choices.
                </p>
                <p>
                  When a customer ticks <strong>Engraving</strong>, the lettering input and font selector appear seamlessly beneath it. If they untick it, those follow-up fields collapse cleanly—and <strong>hidden fields are never charged</strong>.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  "Rule-based visibility: IF Engraving is checked → show Engraving text & Font style.",
                  "Keeps product pages minimal, scannable, and conversion-focused on desktop and mobile.",
                  "Strict pricing safety: hidden or collapsed conditional inputs are automatically excluded from checkout totals.",
                  "Supports nested personalization workflows across jewelry, apparel, gifts, and custom orders.",
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                    <Check className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-03-conditional-logic.jpg"
                    alt="Countless Options Conditional Logic — Follow-up Shown When Ticked"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Conditional Logic · Hidden Fields Never Charged
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Dynamic Rules</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 04: PAID ADD-ONS & LIVE PRICING (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-04-paid-addons.jpg"
                    alt="Countless Options Paid Add-Ons — Flat, Per-Unit & Per-Letter Live Pricing"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Paid Add-Ons · Live Total Calculation
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Checkout Synced</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                04 — Paid Add-Ons & Live Pricing
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Monetize Every Upgrade With Transparent Live Pricing.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Turn product personalization into a direct Average Order Value driver. Attach pricing to any option and let shoppers watch their total update in real time as they choose—with full clarity before they ever hit the cart.
              </p>

              {/* Pricing Mode Examples */}
              <div className="rounded-[12px] bg-white border border-[#E2E6EB] divide-y divide-[#F1F3F6] overflow-hidden">
                <div className="px-4 py-3.5 flex items-center justify-between text-sm">
                  <div>
                    <span className="font-[600] text-[#050C1A] block">Flat Fee Add-On</span>
                    <span className="text-xs text-[#5B6376]">Gift box, engraving, or priority handling</span>
                  </div>
                  <span className="font-mono font-semibold text-[#023CF8] bg-[#023CF8]/10 px-2.5 py-1 rounded-[6px] text-xs">
                    +$5.00
                  </span>
                </div>
                <div className="px-4 py-3.5 flex items-center justify-between text-sm">
                  <div>
                    <span className="font-[600] text-[#050C1A] block">Per-Unit Pricing</span>
                    <span className="text-xs text-[#5B6376]">Quantity-scaled extras (e.g., 12 stems × $3)</span>
                  </div>
                  <span className="font-mono font-semibold text-[#023CF8] bg-[#023CF8]/10 px-2.5 py-1 rounded-[6px] text-xs">
                    +$36.00
                  </span>
                </div>
                <div className="px-4 py-3.5 flex items-center justify-between text-sm">
                  <div>
                    <span className="font-[600] text-[#050C1A] block">Per-Letter Pricing</span>
                    <span className="text-xs text-[#5B6376]">Dynamic pricing based on typed engraving characters</span>
                  </div>
                  <span className="font-mono font-semibold text-[#023CF8] bg-[#023CF8]/10 px-2.5 py-1 rounded-[6px] text-xs">
                    +$2 / char
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 05: 12 READY-TO-USE TEMPLATES (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                05 — Ready-to-Use Templates
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Start From 12 Industry Templates and Launch in Minutes.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Merchants shouldn&apos;t have to build common personalization flows from a blank slate. Countless Options ships with 12 thoughtfully structured templates that can be customized and assigned immediately:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  {
                    title: "Engraved Jewelry",
                    desc: "Metal choice, optional engraving, and a gift box.",
                  },
                  {
                    title: "Custom Apparel",
                    desc: "Print placement, custom name & number, and font.",
                  },
                  {
                    title: "Gift Wrapping",
                    desc: "Wrapping paper, handwritten note, and delivery date.",
                  },
                  {
                    title: "Made to Measure",
                    desc: "Width, height, lining, and fitting extras for curtains.",
                  },
                  {
                    title: "Custom Cake",
                    desc: "Size, flavor, dietary needs, message, and pickup date.",
                  },
                  {
                    title: "Personalized Print",
                    desc: "Frame, paper finish, names, and optional dedication.",
                  },
                  {
                    title: "Monogram Embroidery",
                    desc: "Thread color, initials, font, and stitch placement.",
                  },
                  {
                    title: "Pet ID Tag",
                    desc: "Tag shape, pet name, phone number, and engraved back.",
                  },
                ].map((tpl, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-[10px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 transition-colors"
                  >
                    <h4 className="text-[14px] font-[600] text-[#050C1A]">{tpl.title}</h4>
                    <p className="text-[12px] text-[#5B6376] leading-relaxed mt-0.5">{tpl.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-05-templates.jpg"
                    alt="Countless Options — 12 Ready-to-Use Product Option Templates"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Template Library · 12 Ready-to-Use Presets
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">One-Click Clone</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 06: CART-TO-ORDER & ARCHITECTURE (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-06-architecture.jpg"
                    alt="Countless Options Cart-to-Order Architecture & Shopify Fulfillment"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Cart to Order · Native Shopify Pipeline
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Online Store 2.0</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                06 — Cart-to-Order & Technical Approach
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Every Answer and Charge Carries Straight to Fulfillment.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Engineered natively for modern Shopify Online Store 2.0 themes, Countless Options embeds cleanly as a Theme App Block—never injecting brittle theme modifications or slowing down your storefront.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    title: "Theme App Block Integration",
                    desc: "Position the Product Options block anywhere inside your Shopify Theme Editor with zero Liquid edits.",
                  },
                  {
                    title: "Accurate Checkout Add-On Charges",
                    desc: "Selected paid add-ons are reflected clearly in the cart and charged automatically at Shopify checkout.",
                  },
                  {
                    title: "Fulfillment-Ready Order Details",
                    desc: "Every custom answer—engraving text, gift message, font choice, and delivery date—is saved neatly on the Shopify order.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8] shrink-0 mt-2" />
                    <div>
                      <h4 className="text-[14px] font-[600] text-[#050C1A]">{item.title}</h4>
                      <p className="text-[13px] text-[#5B6376] leading-relaxed mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-[13px] text-slate-600 leading-relaxed border-l-2 border-[#023CF8]/80 pl-3.5">
                Designed from day one to preserve native Shopify inventory tracking, theme upgrade safety, and fast storefront load times.
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 07: LIVE IN THREE STEPS (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                07 — Merchant Onboarding
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Live in Three Steps. Zero Code Required.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                We designed the merchant onboarding flow to go from initial installation to a live, revenue-generating custom product page in minutes.
              </p>

              <div className="space-y-3.5 pt-2">
                {[
                  {
                    step: "01",
                    title: "Install the App",
                    desc: "Connect Countless Options to your Shopify store and approve permissions directly inside your Shopify admin.",
                  },
                  {
                    step: "02",
                    title: "Create an Option Set",
                    desc: "Start from one of the 12 ready-to-use templates or build from scratch, then assign by product, collection, tag, or category.",
                  },
                  {
                    step: "03",
                    title: "Add the Block to Your Theme",
                    desc: "Open the Shopify Theme Editor, add the Product Options block to your product page template, and hit save. Done.",
                  },
                ].map((area) => (
                  <div
                    key={area.step}
                    className="p-4 sm:p-5 rounded-[12px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 hover:shadow-xs transition-all flex items-start gap-4"
                  >
                    <span className="w-8 h-8 rounded-[8px] bg-[#023CF8]/10 text-[#023CF8] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {area.step}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-[15px] sm:text-[16px] font-[600] text-[#050C1A]">
                        {area.title}
                      </h4>
                      <p className="text-[13px] sm:text-[14px] text-[#5B6376] leading-relaxed">
                        {area.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/countless-07-setup.jpg"
                    alt="Countless Options — Live in Three Steps Onboarding Flow"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Merchant Experience · 3-Step Setup
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">No Code Needed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CLOSING BANNER (DEEP MIDNIGHT & ROYAL COBALT MATCHING SITE THEME)
           ========================================================================= */}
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
              Go Beyond Three Options on Your Shopify Store.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Install Countless Options to unlock unlimited product options, smart conditional logic, and live paid add-ons—without variant bloat or theme code edits.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={INSTALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Install Countless Options</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <ContactUsButton
                label="Contact Us"
                defaultTopic="Countless Options (Shopify)"
                showIcon
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/30 text-white text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
