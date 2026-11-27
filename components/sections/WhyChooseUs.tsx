import React from "react";
import { valueProps } from "@/data/apps";
import { Sliders, ShoppingBag, HeartHandshake, Sparkles } from "lucide-react";

const iconMap = {
  Sliders,
  ShoppingBag,
  HeartHandshake,
  Sparkles,
};

export function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F8FA] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <span className="text-xs font-semibold tracking-wider text-[#0052FF] uppercase">
            The ByteOperator Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1120] tracking-tight">
            Built for Merchants. Designed for Growth.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-normal">
            We reject the bloated, confusing complexity typical of old-school Shopify apps. Every product we build adheres to four non-negotiable principles.
          </p>
        </div>

        {/* 4 Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {valueProps.map((prop, index) => {
            const IconComponent = iconMap[prop.icon as keyof typeof iconMap] || Sparkles;

            return (
              <div
                key={index}
                className="p-6 rounded-2xl border border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-5">
                    <IconComponent className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {prop.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span>Principle {index + 1}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
