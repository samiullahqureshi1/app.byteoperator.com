"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-8 sm:pt-16 sm:pb-10 md:pt-20 md:pb-12 bg-[#F7F8FA]">
      {/* Subtle dot coordinate pattern matching SaaSFrame */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20 text-center">
        {/* 1. Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 tracking-normal">
              Thoughtfully Built Shopify Apps for Modern Ecommerce Businesses
            </span>
          </div>
        </div>

        {/* 2. Main Headline (Exact Onest Variable, 68px, 600 weight, 69.36px line height) */}
        <h1
          style={{
            fontFamily:
              '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
          }}
          className="text-4xl sm:text-6xl lg:text-[68px] font-[600] tracking-[-0.03em] leading-[1.08] lg:leading-[69.36px] max-w-4xl mx-auto select-none"
        >
          <span className="text-[#111319] block">
            Find the apps your store
          </span>
          <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
            needs to thrive.
          </span>
        </h1>

        {/* 3. Description */}
        <p className="mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
          Explore a growing collection of innovative Shopify applications designed to solve everyday ecommerce challenges, improve shopping experiences, increase sales opportunities, and simplify the way merchants manage and grow their online stores.
        </p>

        {/* 4. Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/apps"
            className="inline-flex items-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-xs hover:shadow transition-all hover:-translate-y-0.5 select-none"
          >
            <span>Explore Our Apps</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="https://byteoperator.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-2xs transition-colors"
          >
            <span>Discover ByteOperator</span>
            <ArrowUpRight className="w-4 h-4 text-slate-400" />
          </a>
        </div>

        {/* 5. Supporting Text */}
        <p className="mt-4 text-[13px] text-slate-500 font-normal">
          Built with a focus on simplicity, performance, and real merchant needs.
        </p>
      </div>
    </section>
  );
}
