import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { appsData } from "@/data/apps";
import { AppCard } from "@/components/sections/AppCard";
import { siteConfig } from "@/data/siteConfig";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  Layers,
  Tag,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Apps Directory",
  description:
    "Explore thoughtfully engineered Shopify apps by ByteOperator Apps. Built for conversion, customer retention, and seamless merchant workflows.",
  alternates: {
    canonical: `${siteConfig.url}/apps`,
  },
  openGraph: {
    title: `Apps Directory | ${siteConfig.name}`,
    description:
      "Explore thoughtfully engineered Shopify apps by ByteOperator Apps.",
    url: `${siteConfig.url}/apps`,
  },
};

export default function AppsPage() {
  const saleLoop = appsData.find((app) => app.slug === "saleloop") || appsData[0];
  const countless = appsData.find((app) => app.slug === "countless-options");
  const collabix = appsData.find((app) => app.slug === "collabix");

  return (
    <div className="relative overflow-hidden py-12 sm:py-16 md:py-20 bg-transparent">
      {/* Royal cobalt ambient illumination at top of directory */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-[#023CF8]/[0.16] via-[#023CF8]/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Background dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* 1. Page Header (Exact Landing Page Styling & Typography) */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-[#023CF8]/40 transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
              <span className="text-[12px] sm:text-[13px] font-medium text-[#050C1A] tracking-wide uppercase">
                SHOPIFY APPLICATION DIRECTORY
              </span>
            </div>
          </div>

          {/* Heading (Onest Variable, Two-Tone Contrast) */}
          <h1
            style={{
              fontFamily:
                '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
            className="text-4xl sm:text-5xl lg:text-[58px] font-[600] tracking-[-0.03em] leading-[1.1] select-none"
          >
            <span className="text-[#050C1A] block">
              Thoughtfully built tools
            </span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              for modern ecommerce stores.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl leading-relaxed font-normal">
            Explore our collection of Shopify applications engineered to solve real merchant challenges, streamline store operations, and increase customer lifetime value.
          </p>
        </div>

        {/* 2. Flagship App Showcase: SaleLoop (Hero-Level Side-by-Side Presentation) */}
        <div className="mb-14 sm:mb-18">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Flagship Application
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Featured Release
            </span>
          </div>

          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:border-[#023CF8]/40 hover:shadow-[0_12px_36px_rgba(2,60,248,0.08)] transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: App Information & Features */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-2xs shrink-0 border border-[#E2E6EB] bg-white">
                      <Image
                        src="/images/saleloop-icon.svg"
                        alt="SaleLoop Logo"
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                        priority
                      />
                    </div>
                    <div>
                      <h2
                        style={{
                          fontFamily:
                            '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                        }}
                        className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                      >
                        SaleLoop
                      </h2>
                      <span className="text-xs font-medium text-slate-500">
                        Shopify Merchant Application · Quantity Discounts & Subscriptions
                      </span>
                    </div>
                  </div>

                  <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                    Increase order value with quantity discounts and encourage repeat purchases with flexible subscriptions—all from one Shopify app.
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-[600] text-[#050C1A]">
                        Quantity Breaks & Volume Discounts
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                        Tiered discount tables that encourage shoppers to add more units to their cart.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-[600] text-[#050C1A]">
                        Subscribe & Save Subscriptions
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                        Flexible recurring delivery schedules with self-service customer portal controls.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status Notice */}
                <div className="p-2.5 rounded-[8px] bg-[#023CF8]/[0.06] border border-[#023CF8]/20 inline-flex items-center gap-2 text-xs text-[#023CF8] font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#023CF8] shrink-0" />
                  <span>Available on Shopify Partner Stores</span>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/apps/saleloop"
                    className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                  >
                    <span>Explore SaleLoop</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={saleLoop.productWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-colors"
                  >
                    <span>Visit Site</span>
                    <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                  </a>
                </div>
              </div>

              {/* Right Column: Crisp Preview Frame */}
              <div className="lg:col-span-7">
                <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                  <Image
                    src="/images/saleloop-showcase.jpg"
                    alt="SaleLoop — Storefront Preview"
                    width={1024}
                    height={561}
                    className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    priority
                  />

                  <Link
                    href="/apps/saleloop"
                    className="absolute inset-0 z-10"
                    title="Click to explore SaleLoop"
                  >
                    <span className="sr-only">Explore SaleLoop details</span>
                  </Link>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Available for testing on Shopify partner stores
                  </span>
                  <Link
                    href="/apps/saleloop"
                    className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline"
                  >
                    View technical specs →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2B. Second Flagship App Showcase: Countless Options */}
        {countless && (
          <div className="mb-14 sm:mb-18">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Product Options & Personalization
              </span>
              <span className="text-xs text-[#023CF8] font-semibold">
                New Release
              </span>
            </div>

            <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:border-[#023CF8]/40 hover:shadow-[0_12px_36px_rgba(2,60,248,0.08)] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column: Crisp Preview Frame */}
                <div className="lg:col-span-7 order-2 lg:order-1">
                  <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                    <Image
                      src="/images/countless-showcase-v2.jpg"
                      alt="Countless Options — Storefront Preview"
                      width={1280}
                      height={720}
                      className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    />

                    <Link
                      href="/apps/countless-options"
                      className="absolute inset-0 z-10"
                      title="Click to explore Countless Options"
                    >
                      <span className="sr-only">Explore Countless Options details</span>
                    </Link>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                      Theme App Block · 12 ready-to-use templates
                    </span>
                    <Link
                      href="/apps/countless-options"
                      className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline"
                    >
                      Read complete case study →
                    </Link>
                  </div>
                </div>

                {/* Right Column: App Information & Features */}
                <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-2xs shrink-0 border border-[#E2E6EB] bg-white">
                        <Image
                          src="/images/countless-options-icon.svg"
                          alt="Countless Options Logo"
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h2
                          style={{
                            fontFamily:
                              '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                          }}
                          className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                        >
                          Countless Options
                        </h2>
                        <span className="text-xs font-medium text-slate-500">
                          Shopify Merchant Application · Product Options & Paid Add-Ons
                        </span>
                      </div>
                    </div>

                    <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                      Shopify stops at three options. You don&apos;t have to. Add engraving, gift wrap, custom text, swatches, conditional logic, and paid add-ons—no variants, no code.
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-[600] text-[#050C1A]">
                          Unlimited Options & Conditional Logic
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                          Swatches, pill buttons, dropdowns, dates, and text with smart follow-up visibility.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-[600] text-[#050C1A]">
                          Flat, Per-Unit & Per-Letter Paid Add-Ons
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                          Live pricing on product pages carrying every answer and charge to checkout & fulfillment.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status Notice */}
                  <div className="p-2.5 rounded-[8px] bg-[#023CF8]/[0.06] border border-[#023CF8]/20 inline-flex items-center gap-2 text-xs text-[#023CF8] font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#023CF8] shrink-0" />
                    <span>Live on Shopify App Store</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/apps/countless-options"
                      className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                    >
                      <span>Explore Countless Options</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {countless.shopifyStoreUrl && (
                      <a
                        href={countless.shopifyStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-colors"
                      >
                        <span>Install on Shopify</span>
                        <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2C. Third Flagship Showcase: Collabix (Standalone Web & Desktop SaaS) */}
        {collabix && (
          <div className="mb-14 sm:mb-18">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Standalone Web & Desktop SaaS Platform
              </span>
              <span className="text-xs font-semibold text-[#050C1A] bg-slate-200/70 px-2.5 py-0.5 rounded-[4px]">
                Agency Operations
              </span>
            </div>

            <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:border-[#023CF8]/40 hover:shadow-[0_12px_36px_rgba(2,60,248,0.08)] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column: App Information & Features */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-2xs shrink-0">
                        <Image
                          src="/images/collabix-icon.png"
                          alt="Collabix Logo"
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h2
                          style={{
                            fontFamily:
                              '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                          }}
                          className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                        >
                          Collabix
                        </h2>
                        <span className="text-xs font-medium text-slate-500">
                          Web & Desktop SaaS · Agency Operations & Time Tracking
                        </span>
                      </div>
                    </div>

                    <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                      Run projects, track time with automated desktop proof of work, balance team capacity heatmaps, and collaborate with clients in real time without tool sprawl.
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-[600] text-[#050C1A]">
                          Kanban Boards, Milestones & Collabix AI / MCP
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                          Scaffold structured client scopes, sprint milestones, and checklists synced live with billable hours.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-[600] text-[#050C1A]">
                          Desktop Proof of Work & Live Capacity Heatmaps
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                          10-minute work diary screenshots, idle & sleep detection, member utilization bars, and client channels.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status Notice */}
                  <div className="p-2.5 rounded-[8px] bg-[#023CF8]/[0.06] border border-[#023CF8]/20 inline-flex items-center gap-2 text-xs text-[#023CF8] font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#023CF8] shrink-0" />
                    <span>Live — Free Forever Plan Available</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/apps/collabix"
                      className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                    >
                      <span>Explore Collabix</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {collabix.productWebsite && (
                      <a
                        href={collabix.productWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-colors"
                      >
                        <span>Visit thecollabix.com</span>
                        <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Crisp Preview Frame */}
                <div className="lg:col-span-7">
                  <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                    <Image
                      src="/images/collabix-showcase-v2.jpg"
                      alt="Collabix — Agency Operations & Time Tracking Preview"
                      width={1280}
                      height={720}
                      className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    />

                    <Link
                      href="/apps/collabix"
                      className="absolute inset-0 z-10"
                      title="Click to explore Collabix"
                    >
                      <span className="sr-only">Explore Collabix details</span>
                    </Link>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                      Web App + Desktop Time Tracker · Not a Shopify app
                    </span>
                    <Link
                      href="/apps/collabix"
                      className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline"
                    >
                      Read complete case study →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Portfolio & Development Pipeline */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E6EB]">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
              <Layers className="w-4 h-4 text-[#023CF8]" />
              <span>Complete Product Portfolio</span>
            </div>
            <span className="text-xs text-slate-400">
              Shopify applications & standalone Web/Desktop SaaS platforms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {/* Active Applications & SaaS Platforms */}
            {appsData.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>

          {/* Upcoming Pipeline Row */}
          <div className="pt-4">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Upcoming Development Pipeline
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">

            {/* Pipeline App 1: Checkout Extensibility & Bundles */}
            <div className="p-6 sm:p-7 rounded-[16px] bg-white border border-dashed border-slate-300 hover:border-[#023CF8]/50 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#023CF8]/10 border border-[#023CF8]/25 text-[#023CF8] flex items-center justify-center shadow-2xs">
                    <Tag className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#023CF8] bg-[#023CF8]/10 border border-[#023CF8]/25 px-2.5 py-1 rounded-[6px] whitespace-nowrap">
                    In Engineering
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily:
                      '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                  }}
                  className="text-lg font-[600] text-[#050C1A] tracking-[-0.01em]"
                >
                  Checkout Enhancements & Bundles
                </h3>

                <p className="text-[14px] text-slate-500 leading-relaxed font-normal mt-2">
                  Post-purchase offers, custom checkout blocks, and dynamic order-bump capabilities using Shopify checkout extensibility.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1F3F6] flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Phase 2 Development</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
              </div>
            </div>

            {/* Pipeline App 2: Merchant Automation */}
            <div className="p-6 sm:p-7 rounded-[16px] bg-white border border-dashed border-slate-300 hover:border-[#023CF8]/50 hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#050C1A]/10 border border-[#050C1A]/20 text-[#050C1A] flex items-center justify-center shadow-2xs">
                    <Workflow className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-[6px] whitespace-nowrap">
                    In Planning
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily:
                      '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                  }}
                  className="text-lg font-[600] text-[#050C1A] tracking-[-0.01em]"
                >
                  Merchant Operations Assistant
                </h3>

                <p className="text-[14px] text-slate-500 leading-relaxed font-normal mt-2">
                  Automated inventory alerts, back-in-stock notifications, and lightweight merchant workflow triggers.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1F3F6] flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Phase 3 Planning</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#050C1A]/40" />
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
