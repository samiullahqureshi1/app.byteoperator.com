"use client";

import React from "react";
import {
  Compass,
  DownloadCloud,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";

interface StepItem {
  step: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const stepsData: StepItem[] = [
  {
    step: "Step 01",
    title: "Discover Your App",
    description:
      "Browse our growing collection of Shopify applications and find solutions that fit your store's needs.",
    icon: Compass,
  },
  {
    step: "Step 02",
    title: "Install on Shopify",
    description:
      "Choose your app and follow its Shopify App Store installation process to connect it with your store.",
    icon: DownloadCloud,
  },
  {
    step: "Step 03",
    title: "Set Up Your Way",
    description:
      "Configure settings, customize features, and create experiences that match your business goals.",
    icon: SlidersHorizontal,
  },
  {
    step: "Step 04",
    title: "Start Growing",
    description:
      "Put your tools to work to improve shopping experiences and discover new sales opportunities.",
    icon: TrendingUp,
  },
];

export function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 bg-transparent border-t border-[#E2E6EB]/80">
      {/* Subtle dot coordinate pattern matching Hero & preceding sections */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          {/* 1. Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-[#023CF8]/40 transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
              <span className="text-[12px] sm:text-[13px] font-medium text-[#050C1A] tracking-wide uppercase">
                FROM DISCOVERY TO GROWTH, MADE SIMPLE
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
            <span className="text-[#050C1A] block">
              Getting started
            </span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              is easier than you think.
            </span>
          </h2>

          {/* 3. Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
            Discover the right tools for your store, explore features that match your business needs, and get started with applications designed to make everyday ecommerce operations simpler and more effective.
          </p>
        </div>

        {/* 4 Step Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {stepsData.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.step}
                className="group p-6 sm:p-7 rounded-[14px] bg-white border border-[#E2E6EB] shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:border-[#023CF8]/40 hover:shadow-[0_12px_36px_rgba(2,60,248,0.08)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar inside Card: Icon + Step Pill */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-[10px] bg-[#023CF8]/10 border border-[#023CF8]/25 text-[#023CF8] flex items-center justify-center group-hover:bg-[#023CF8] group-hover:text-white group-hover:border-[#023CF8] transition-colors duration-200 shadow-2xs">
                      <Icon className="w-5 h-5 stroke-[1.8]" />
                    </div>

                    <span className="px-2.5 py-1 rounded-[6px] bg-[#FCFCFC] border border-[#E2E6EB] text-[11px] font-semibold text-slate-600 tracking-wider uppercase font-mono">
                      {item.step}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3
                    style={{
                      fontFamily:
                        '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                    }}
                    className="text-lg font-[600] text-[#050C1A] tracking-[-0.01em]"
                  >
                    {item.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-[14px] text-slate-600 leading-relaxed font-normal mt-2">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Step Indicator */}
                <div className="mt-6 pt-4 border-t border-[#E2E6EB]/60 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>Phase {index + 1} of 4</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
