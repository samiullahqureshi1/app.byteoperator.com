import React from "react";
import { appsData } from "@/data/apps";
import { AppCard } from "@/components/sections/AppCard";
import { Sparkles } from "lucide-react";

export function FeaturedAppsSection() {
  return (
    <section id="apps" className="py-20 sm:py-28 bg-[#F7F8FA] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3.5 mb-14">
          <div className="inline-flex items-center gap-2">
            <span className="text-[12px] font-semibold tracking-wider text-[#0052FF] uppercase px-3 py-1 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs">
              DISCOVER OUR SHOPIFY APPLICATIONS
            </span>
          </div>

          <h2
            style={{
              fontFamily:
                '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
            className="text-3xl sm:text-5xl font-[600] text-[#111319] tracking-[-0.03em] leading-tight"
          >
            Explore apps built to help you grow.
          </h2>

          <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal max-w-2xl mx-auto">
            From increasing order value to simplifying everyday store operations, discover thoughtfully designed applications that help Shopify merchants work smarter, sell more, and create better shopping experiences.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {appsData.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}

          {/* Coming Soon Card to show portfolio extensibility */}
          <div className="p-8 rounded-[12px] border border-dashed border-slate-300 bg-white/70 flex flex-col items-center justify-center text-center space-y-4 min-h-[380px]">
            <div className="w-12 h-12 rounded-[8px] bg-slate-100 text-slate-400 flex items-center justify-center font-bold text-xl shadow-2xs">
              <Sparkles className="w-5 h-5 text-[#0052FF]" />
            </div>
            <div className="space-y-1.5 max-w-xs">
              <h3 className="text-lg font-[600] text-slate-800">
                More Apps in Active Pipeline
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                Our product studio is engineering new Shopify solutions focused on checkout enhancements, post-purchase engagement, and smart bundling.
              </p>
            </div>
            <span className="inline-flex items-center text-xs font-medium text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-[6px] shadow-2xs">
              Active Development Roadmap
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
