"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28 bg-[#F7F8FA] border-t border-[#E2E6EB]/70">
      {/* Subtle dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20 text-center">
        {/* 1. Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 tracking-wide uppercase">
              YOUR NEXT STEP TOWARD SMARTER ECOMMERCE STARTS HERE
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
            Better tools
          </span>
          <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
            are just a click away.
          </span>
        </h2>

        {/* 3. Description */}
        <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
          Discover thoughtfully built Shopify applications that help you simplify store operations, create better customer experiences, and unlock new opportunities for growth. Find the right tools to move your business forward.
        </p>

        {/* 4. Primary CTA Button */}
        <div className="mt-8 flex items-center justify-center">
          <Link
            href="/apps"
            className="inline-flex items-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-xs hover:shadow transition-all hover:-translate-y-0.5 select-none"
          >
            <span>Explore Our Apps</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 5. Supporting Text */}
        <p className="mt-4 text-[13px] text-slate-500 font-normal max-w-lg mx-auto">
          Made for merchants who want to spend less time managing tools and more time growing their business.
        </p>
      </div>
    </section>
  );
}
