"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { appsData } from "@/data/apps";
import {
  ArrowRight,
  ExternalLink,
  Clock,
  Sparkles,
  CheckCircle2,
  PackageCheck,
} from "lucide-react";

export function FeaturedAppsSection() {
  const saleLoop = appsData.find((app) => app.slug === "saleloop") || appsData[0];

  return (
    <section
      id="apps"
      className="relative overflow-hidden pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24 bg-[#F7F8FA] border-t border-[#E2E6EB]/70"
    >
      {/* Subtle dot coordinate pattern matching Hero */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Exact Hero Styling & Structure) */}
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
          {/* 1. Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 tracking-wide uppercase">
                DISCOVER OUR SHOPIFY APPLICATIONS
              </span>
            </div>
          </div>

          {/* 2. Main Heading (Onest Variable, Two-Tone Contrast) */}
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

          {/* 3. Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
            From increasing order value to simplifying everyday store operations, discover thoughtfully designed applications that help Shopify merchants work smarter, sell more, and create better shopping experiences.
          </p>
        </div>

        {/* Featured Showcase Card: Split Content (Left) & Preview Image (Right) */}
        <div className="bg-white rounded-[16px] border border-[#E2E6EB] shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          {/* Top Bar with Category & Review Status */}
          <div className="px-6 sm:px-8 py-3.5 bg-[#FAFBFC] border-b border-[#E2E6EB] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Featured App
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-semibold text-[#0052FF]">
                Quantity Discounts & Subscriptions
              </span>
            </div>

            {/* Status Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>Coming Soon — Under Shopify Review</span>
            </div>
          </div>

          {/* 2-Column Grid Layout: App Details Left, Crisp Preview Image Right */}
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: App Information, Features & CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-[10px] bg-gradient-to-tr from-[#0B1120] to-[#1E293B] text-white flex items-center justify-center font-bold text-lg shadow-2xs">
                    <PackageCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily:
                          '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                      }}
                      className="text-2xl sm:text-3xl font-[600] text-[#111319] tracking-[-0.02em]"
                    >
                      SaleLoop
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Shopify Merchant Application
                    </span>
                  </div>
                </div>

                <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed mt-3">
                  Increase order value with quantity discounts and encourage repeat purchases with flexible subscriptions—all from one Shopify app.
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#111319]">
                      Quantity Breaks & Volume Discounts
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Tiered discount tables that encourage shoppers to add more units to their cart.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-[10px] bg-[#F7F8FA] border border-[#E2E6EB] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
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
              <div className="group relative rounded-[12px] overflow-hidden border border-[#E2E6EB] bg-[#F7F8FA] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-md transition-shadow">
                {/* Visual Preview Header Bar */}
                <div className="px-4 py-2.5 bg-white/90 backdrop-blur-xs border-b border-[#E2E6EB] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">
                    Storefront & Customer Portal Preview
                  </span>
                </div>

                {/* Natural-Ratio High-Res Image (rendered at crisp ~580px width from 1024px source) */}
                <div className="relative overflow-hidden">
                  <Image
                    src="/images/saleloop-showcase.jpg"
                    alt="SaleLoop — Quantity Breaks and Subscriptions Preview"
                    width={1024}
                    height={561}
                    className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    priority
                  />

                  {/* Clickable overlay to SaleLoop */}
                  <Link
                    href="/apps/saleloop"
                    className="absolute inset-0 z-10"
                    title="Click to explore SaleLoop"
                  >
                    <span className="sr-only">Explore SaleLoop details</span>
                  </Link>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Available for testing on Shopify partner stores
                </span>
                <Link
                  href="/apps/saleloop"
                  className="font-medium text-[#0052FF] hover:underline"
                >
                  View full specs →
                </Link>
              </div>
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
              <span className="text-xs text-slate-500 font-normal">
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
