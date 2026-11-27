"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { appsData } from "@/data/apps";
import { ArrowRight, ExternalLink, Clock, Sparkles } from "lucide-react";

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
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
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
          <p className="mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
            From increasing order value to simplifying everyday store operations, discover thoughtfully designed applications that help Shopify merchants work smarter, sell more, and create better shopping experiences.
          </p>
        </div>

        {/* Featured Showcase Card with Uploaded Graphic */}
        <div className="bg-white rounded-[16px] border border-[#E2E6EB] shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-hidden">
          {/* Top Bar with Category & Review Status */}
          <div className="px-6 sm:px-8 py-4 bg-[#FAFBFC] border-b border-[#E2E6EB] flex flex-wrap items-center justify-between gap-3">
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

          {/* The Showcase Image */}
          <div className="relative w-full aspect-[1024/561] bg-[#F7F8FA] overflow-hidden">
            <Image
              src="/images/saleloop-showcase.jpg"
              alt="SaleLoop — Bigger orders. Repeat customers."
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover w-full h-full"
              priority
            />

            {/* Subtle interactive hover overlay */}
            <Link
              href="/apps/saleloop"
              className="absolute inset-0 z-10"
              title="View SaleLoop Details"
            >
              <span className="sr-only">View SaleLoop Details</span>
            </Link>
          </div>

          {/* Bottom Action Strip */}
          <div className="px-6 sm:px-8 py-4 bg-white border-t border-[#E2E6EB] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Available for testing on Shopify partner and development stores</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link
                href="/apps/saleloop"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[13px] font-medium px-5 py-2.5 rounded-[8px] shadow-xs transition-colors"
              >
                <span>Explore SaleLoop</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={saleLoop.productWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] text-slate-700 text-[13px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-colors"
              >
                <span>Visit Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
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
