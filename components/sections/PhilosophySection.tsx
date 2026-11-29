"use client";

import React from "react";
import { Target, MousePointerClick, LayoutGrid } from "lucide-react";

export function PhilosophySection() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 bg-transparent border-t border-[#E2E6EB]/80">
      {/* Subtle dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Main Philosophy Card Container (Exact Match to Uploaded Design) */}
        <div className="rounded-[16px] bg-white border border-[#E2E6EB] p-8 sm:p-10 lg:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          {/* Top Section */}
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              THOUGHTFULLY ENGINEERED SOFTWARE FOR MODERN COMMERCE
            </span>

            {/* Heading */}
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-3xl lg:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-snug"
            >
              Great software should make business easier.
            </h2>

            {/* Description */}
            <p className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] text-[#475569] leading-relaxed font-normal">
              At ByteOperator, we believe technology should simplify the way businesses operate, not make it more complicated. That&apos;s why we focus on building practical, thoughtfully designed ecommerce applications that solve real merchant challenges, remove unnecessary complexity, and help businesses create better experiences for their customers.
            </p>
          </div>

          {/* Dividing Line */}
          <div className="my-8 sm:my-10 border-t border-[#E2E6EB]" />

          {/* Bottom 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {/* Column 1: Purpose First */}
            <div>
              <div className="w-9 h-9 rounded-[8px] bg-[#023CF8]/10 border border-[#023CF8]/25 text-[#023CF8] flex items-center justify-center mb-3 shadow-2xs">
                <Target className="w-5 h-5 stroke-[1.8]" />
              </div>
              <h3
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-base sm:text-lg font-[600] text-[#050C1A] tracking-[-0.01em]"
              >
                Purpose First
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 leading-normal font-normal">
                Every product starts with a real problem worth solving.
              </p>
            </div>

            {/* Column 2: Designed for People */}
            <div>
              <div className="w-9 h-9 rounded-[8px] bg-[#023CF8]/10 border border-[#023CF8]/25 text-[#023CF8] flex items-center justify-center mb-3 shadow-2xs">
                <MousePointerClick className="w-5 h-5 stroke-[1.8]" />
              </div>
              <h3
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-base sm:text-lg font-[600] text-[#050C1A] tracking-[-0.01em]"
              >
                Designed for People
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 leading-normal font-normal">
                Powerful capabilities, delivered through simple experiences.
              </p>
            </div>

            {/* Column 3: Built to Evolve */}
            <div>
              <div className="w-9 h-9 rounded-[8px] bg-[#023CF8]/10 border border-[#023CF8]/25 text-[#023CF8] flex items-center justify-center mb-3 shadow-2xs">
                <LayoutGrid className="w-5 h-5 stroke-[1.8]" />
              </div>
              <h3
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-base sm:text-lg font-[600] text-[#050C1A] tracking-[-0.01em]"
              >
                Built to Evolve
              </h3>
              <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 leading-normal font-normal">
                Flexible software that can grow alongside merchant needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
