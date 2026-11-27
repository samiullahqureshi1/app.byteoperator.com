import React from "react";
import { appsData } from "@/data/apps";
import { AppCard } from "@/components/sections/AppCard";

export function FeaturedAppsSection() {
  return (
    <section id="apps" className="py-20 sm:py-28 bg-[#F7F8FA] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <span className="text-xs font-semibold tracking-wider text-[#0052FF] uppercase">
            Curated Software Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1120] tracking-tight">
            Apps Built to Help Your Business Grow
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-normal">
            Discover tools that solve real ecommerce challenges.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {appsData.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}

          {/* Coming Soon Card to show platform extensibility */}
          <div className="p-8 rounded-2xl border border-dashed border-slate-300 bg-white/60 flex flex-col items-center justify-center text-center space-y-4 min-h-[380px]">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center font-bold text-xl">
              +
            </div>
            <div className="space-y-1.5 max-w-xs">
              <h3 className="text-lg font-bold text-slate-800">
                More Apps in Active Development
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We are actively developing targeted Shopify apps to optimize store operations, customer journeys, and post-purchase engagement.
              </p>
            </div>
            <span className="inline-flex items-center text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              Quarterly Roadmap
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
