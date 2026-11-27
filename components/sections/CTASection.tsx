"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 bg-[#F7F8FA]">
      {/* Background dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Large Rounded Dark Navy Container */}
        <div className="relative rounded-[20px] sm:rounded-[24px] bg-[#0B1120] border border-slate-800/80 p-8 sm:p-12 lg:p-16 text-center overflow-hidden shadow-[0_12px_40px_rgba(11,17,32,0.15)]">
          {/* Subtle Ambient Radial Glow & Abstract Pattern in Background */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-b from-emerald-500/15 via-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            {/* 1. Eyebrow with Small Green Indicator */}
            <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white/10 border border-white/15 backdrop-blur-xs text-slate-200 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-[11px] sm:text-[12px] font-medium tracking-wide uppercase">
                  YOUR NEXT STEP TOWARD SMARTER ECOMMERCE STARTS HERE
                </span>
              </div>
            </div>

            {/* 2. Main Heading (Crisp White, Max 2 Lines on Desktop) */}
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl lg:text-[52px] font-[600] tracking-[-0.03em] leading-[1.12] text-white max-w-2xl mx-auto select-none"
            >
              <span className="block">Better tools</span>
              <span className="block mt-1 sm:mt-1.5 text-slate-200">
                are just a click away.
              </span>
            </h2>

            {/* 3. Description (Soft Gray) */}
            <p className="mt-4 sm:mt-5 text-[14px] sm:text-[16px] text-slate-300/90 max-w-2xl mx-auto leading-relaxed font-normal">
              Discover thoughtfully built Shopify applications that help you simplify store operations, create better customer experiences, and unlock new opportunities for growth. Find the right tools to move your business forward.
            </p>

            {/* 4. Primary CTA (White Button with Dark Text & Hover Animation, Full-Width on Mobile) */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/apps"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-[#0B1120] text-[14px] font-semibold px-7 py-3.5 rounded-[8px] shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 select-none"
              >
                <span>Explore Our Apps</span>
                <ArrowRight className="w-4 h-4 text-[#0B1120]" />
              </Link>
            </div>

            {/* 5. Supporting Text (Soft Muted Gray) */}
            <p className="mt-4 text-[12px] sm:text-[13px] text-slate-400 font-normal max-w-lg mx-auto">
              Made for merchants who want to spend less time managing tools and more time growing their business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
