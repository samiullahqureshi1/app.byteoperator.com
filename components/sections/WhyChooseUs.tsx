"use client";

import React from "react";
import {
  Sliders,
  Boxes,
  TrendingUp,
  Layers,
} from "lucide-react";

interface ValuePropCard {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const valueProps: ValuePropCard[] = [
  {
    number: "01",
    title: "Simple by Design",
    description:
      "Intuitive interfaces that make powerful features easy to set up and manage.",
    icon: Sliders,
  },
  {
    number: "02",
    title: "Seamless Integration",
    description:
      "Purpose-built tools designed to fit naturally into Shopify workflows.",
    icon: Boxes,
  },
  {
    number: "03",
    title: "Focused on Growth",
    description:
      "Practical features that support higher order value and repeat purchases.",
    icon: TrendingUp,
  },
  {
    number: "04",
    title: "More in One Place",
    description:
      "Connected capabilities that help reduce the need to manage multiple separate tools.",
    icon: Layers,
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 bg-transparent border-t border-[#E2E6EB]/80">
      {/* Subtle royal cobalt & midnight background ambient glow */}
      <div className="absolute top-1/3 -left-48 w-[450px] h-[450px] bg-[#023CF8]/[0.05] rounded-full blur-3xl pointer-events-none" />
      {/* Subtle dot coordinate pattern matching Hero & Second section */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          {/* 1. Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-[#023CF8]/40 transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
              <span className="text-[12px] sm:text-[13px] font-medium text-[#050C1A] tracking-wide uppercase">
                WHY CHOOSE BYTEOPERATOR APPS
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
              Better tools.
            </span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              Less complexity.
            </span>
          </h2>

          {/* 3. Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
            We create thoughtfully designed ecommerce applications that simplify everyday challenges, streamline store operations, and give merchants the tools they need to build better shopping experiences and grow their businesses with confidence.
          </p>
        </div>

        {/* 4 Value Proposition Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {valueProps.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.number}
                className="group p-6 sm:p-7 rounded-[14px] bg-white border border-[#E2E6EB] shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:border-[#023CF8]/40 hover:shadow-[0_12px_36px_rgba(2,60,248,0.08)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Icon Box */}
                  <div className="w-11 h-11 rounded-[10px] bg-[#023CF8]/10 border border-[#023CF8]/25 text-[#023CF8] flex items-center justify-center mb-5 group-hover:bg-[#023CF8] group-hover:text-white group-hover:border-[#023CF8] transition-all duration-200 shadow-2xs">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>

                  {/* Card Title */}
                  <h3
                    style={{
                      fontFamily:
                        '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                    }}
                    className="text-lg font-[600] text-[#050C1A] tracking-[-0.01em]"
                  >
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-[14px] text-slate-600 leading-relaxed font-normal mt-2">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Detail Strip */}
                <div className="mt-6 pt-4 border-t border-[#E2E6EB]/60 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>Principle {card.number}</span>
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
