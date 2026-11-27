"use client";

import React from "react";
import Link from "next/link";
import { appsData } from "@/data/apps";
import { WidgetPreview } from "@/components/interactive/WidgetPreview";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
} from "lucide-react";

export function FeaturedAppsSection() {
  const saleLoop = appsData.find((app) => app.slug === "saleloop") || appsData[0];

  return (
    <section
      id="apps"
      className="relative overflow-hidden py-16 sm:py-24 md:py-28 bg-[#F7F8FA] border-t border-[#E2E6EB]"
    >
      {/* Subtle dot coordinate pattern matching Hero */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Exact Hero Styling & Structure) */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          {/* 1. Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 tracking-wide uppercase">
                DISCOVER OUR SHOPIFY APPLICATIONS
              </span>
            </div>
          </div>

          {/* 2. Main Heading (Onest Variable, Two-Tone Contrast, Exact Hero Line Gap) */}
          <h2
            style={{
              fontFamily:
                '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
            className="text-4xl sm:text-5xl lg:text-[56px] font-[600] tracking-[-0.03em] leading-[1.1] max-w-3xl mx-auto select-none"
          >
            <span className="text-[#111319] block">
              Explore apps built
            </span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              to help you grow.
            </span>
          </h2>

          {/* 3. Description (Clean, Airy Hero Typography) */}
          <p className="mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
            From increasing order value to simplifying everyday store operations, discover thoughtfully designed applications that help Shopify merchants work smarter, sell more, and create better shopping experiences.
          </p>
        </div>

        {/* Featured App — SaleLoop Flagship Showcase Container */}
        <div className="bg-white rounded-[16px] border border-[#E2E6EB] shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          {/* Top Bar with Category & Review Status */}
          <div className="px-6 sm:px-8 py-4 bg-[#FAFBFC] border-b border-[#E2E6EB] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Featured App
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-semibold text-[#0052FF]">
                {saleLoop.category}
              </span>
            </div>

            {/* Status Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>{saleLoop.statusText}</span>
            </div>
          </div>

          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: App Information & Features */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-[10px] bg-gradient-to-tr from-[#0B1120] to-[#1E293B] text-white flex items-center justify-center font-bold text-xl shadow-2xs">
                    <Layers className="w-6 h-6 text-[#0052FF]" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily:
                          '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                      }}
                      className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em]"
                    >
                      {saleLoop.name}
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Shopify Ecommerce Application
                    </span>
                  </div>
                </div>

                <p className="text-[15px] text-[#475569] leading-relaxed font-normal pt-2">
                  {saleLoop.shortDescription}
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#111319]">
                      Feature 1: Quantity Breaks & Volume Discounts
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Tiered pricing tables with automatic discounts applied at Shopify checkout.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#111319]">
                      Feature 2: Subscribe & Save Subscriptions
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Flexible delivery schedules with self-service customer portal controls.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link
                  href={`/apps/${saleLoop.slug}`}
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
                  <span>Visit SaleLoop.com</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Right Column: Live Interactive Storefront Widget Preview */}
            <div className="lg:col-span-7">
              <WidgetPreview />
            </div>
          </div>
        </div>

        {/* Future Pipeline Strip */}
        <div className="mt-8 p-6 rounded-[12px] border border-dashed border-slate-300 bg-white/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-blue-50 text-[#0052FF] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-[600] text-[#111319] block">
                More Shopify Apps in Active Development
              </span>
              <span className="text-xs text-slate-500">
                Quarterly roadmap targeting checkout extensibility and merchant automation.
              </span>
            </div>
          </div>

          <Link
            href="/apps"
            className="text-xs font-semibold text-[#0052FF] hover:text-blue-700 hover:underline shrink-0"
          >
            View Applications Directory →
          </Link>
        </div>
      </div>
    </section>
  );
}
