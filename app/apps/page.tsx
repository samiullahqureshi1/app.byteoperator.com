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

  return (
    <div className="relative overflow-hidden py-12 sm:py-16 md:py-20 bg-[#F7F8FA]">
      {/* Background dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* 1. Page Header (Exact Landing Page Styling & Typography) */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 tracking-wide uppercase">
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
            <span className="text-[#111319] block">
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

          <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: App Information & Features */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-2xs shrink-0">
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
                        className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em]"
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
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-[600] text-[#111319]">
                        Quantity Breaks & Volume Discounts
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                        Tiered discount tables that encourage shoppers to add more units to their cart.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-[600] text-[#111319]">
                        Subscribe & Save Subscriptions
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                        Flexible recurring delivery schedules with self-service customer portal controls.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status Notice */}
                <div className="p-2.5 rounded-[8px] bg-amber-50/80 border border-amber-200/70 inline-flex items-center gap-2 text-xs text-amber-800 font-medium">
                  <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Coming Soon — Under Shopify Review</span>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/apps/saleloop"
                    className="inline-flex items-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-xs hover:shadow transition-all hover:-translate-y-0.5 select-none"
                  >
                    <span>Explore SaleLoop</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={saleLoop.productWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-colors"
                  >
                    <span>Visit Site</span>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </a>
                </div>
              </div>

              {/* Right Column: Crisp Preview Frame */}
              <div className="lg:col-span-7">
                <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow">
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
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Available for testing on Shopify partner stores
                  </span>
                  <Link
                    href="/apps/saleloop"
                    className="font-medium text-slate-700 hover:text-[#111319] hover:underline"
                  >
                    View technical specs →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Portfolio & Development Pipeline */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E6EB]">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
              <Layers className="w-4 h-4 text-slate-500" />
              <span>Full Portfolio & Development Pipeline</span>
            </div>
            <span className="text-xs text-slate-400">
              Targeted Shopify checkout & conversion tools
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {/* SaleLoop Directory Card */}
            <AppCard app={saleLoop} />

            {/* Pipeline App 1: Checkout Extensibility & Bundles */}
            <div className="p-6 sm:p-7 rounded-[16px] bg-white border border-dashed border-slate-300 flex flex-col justify-between hover:border-slate-400 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] text-[#111319] flex items-center justify-center shadow-2xs">
                    <Tag className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-[6px] whitespace-nowrap">
                    In Engineering
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily:
                      '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                  }}
                  className="text-lg font-[600] text-[#111319] tracking-[-0.01em]"
                >
                  Checkout Enhancements & Bundles
                </h3>

                <p className="text-[14px] text-slate-500 leading-relaxed font-normal mt-2">
                  Post-purchase offers, custom checkout blocks, and dynamic order-bump capabilities using Shopify checkout extensibility.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1F3F6] flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Phase 2 Development</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              </div>
            </div>

            {/* Pipeline App 2: Merchant Automation */}
            <div className="p-6 sm:p-7 rounded-[16px] bg-white border border-dashed border-slate-300 flex flex-col justify-between hover:border-slate-400 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] text-[#111319] flex items-center justify-center shadow-2xs">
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
                  className="text-lg font-[600] text-[#111319] tracking-[-0.01em]"
                >
                  Merchant Operations Assistant
                </h3>

                <p className="text-[14px] text-slate-500 leading-relaxed font-normal mt-2">
                  Automated inventory alerts, back-in-stock notifications, and lightweight merchant workflow triggers.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F1F3F6] flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Phase 3 Planning</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
