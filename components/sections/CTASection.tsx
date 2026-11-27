"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 bg-[#F7F8FA] border-t border-[#E2E6EB]/70">
      {/* Background dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Clean Theme Card Container matching Philosophy & Hero Aesthetic */}
        <div className="relative rounded-[16px] sm:rounded-[20px] bg-white border border-[#E2E6EB] shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_44px_rgba(0,0,0,0.06)] hover:border-slate-300 transition-all duration-300 p-8 sm:p-12 lg:p-16 text-center overflow-hidden group">
          {/* Subtle Ambient Light Glow at Top of Card */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-gradient-to-b from-slate-100 via-slate-50/50 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            {/* 1. Eyebrow Badge matching Theme */}
            <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#F7F8FA] border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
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
              className="text-3xl sm:text-4xl lg:text-[52px] font-[600] tracking-[-0.03em] leading-[1.12] max-w-2xl mx-auto select-none"
            >
              <span className="text-[#111319] block">
                Better tools
              </span>
              <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
                are just a click away.
              </span>
            </h2>

            {/* 3. Description (Clean, Airy Typography) */}
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
              Discover thoughtfully built Shopify applications that help you simplify store operations, create better customer experiences, and unlock new opportunities for growth. Find the right tools to move your business forward.
            </p>

            {/* 4. Action Buttons with Smooth Hover Animations */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/apps"
                className="group/btn inline-flex items-center gap-2.5 bg-[#0B1120] hover:bg-black text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 select-none"
              >
                <span>Explore Our Apps</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
              </Link>

              <a
                href="https://byteoperator.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs hover:shadow-xs transition-all duration-200 hover:-translate-y-0.5 select-none"
              >
                <span>Discover ByteOperator</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* 5. Supporting Text */}
            <p className="mt-5 text-[13px] text-slate-500 font-normal max-w-lg mx-auto">
              Made for merchants who want to spend less time managing tools and more time growing their business.
            </p>

            {/* 6. Subtle Trust Pillars Strip */}
            <div className="mt-8 pt-6 border-t border-[#F1F3F6] flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                </div>
                <span>Purpose-Built for Shopify</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                </div>
                <span>Intuitive & Clean Setup</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                </div>
                <span>Reliable Merchant Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
