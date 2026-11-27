import React from "react";
import type { Metadata } from "next";
import { appsData } from "@/data/apps";
import { AppCard } from "@/components/sections/AppCard";
import { siteConfig } from "@/data/siteConfig";
import { Layers, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Apps Directory",
  description:
    "Explore thoughtfully engineered Shopify apps by ByteOperator Apps. Built for conversion, customer retention, and seamless merchant workflows.",
  alternates: {
    canonical: `${siteConfig.url}/apps`,
  },
  openGraph: {
    title: `Apps Directory | ${siteConfig.name}`,
    description:
      "Explore thoughtfully engineered Shopify apps by ByteOperator Apps.",
    url: `${siteConfig.url}/apps`,
  },
};

export default function AppsPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#F7F8FA]">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              Directory & Portfolio
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Our Applications
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A curated portfolio of high-utility Shopify apps designed to solve specific ecommerce challenges without introducing complexity or performance overhead.
          </p>
        </div>

        {/* Directory Bar */}
        <div className="pb-6 mb-8 border-b border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-slate-400" />
            <span>Platform: Shopify Ecosystem ({appsData.length} available)</span>
          </div>

          <div className="text-xs text-slate-500">
            Showing all published & submitted applications
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl">
          {appsData.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}

          {/* Extensibility Placeholder Card */}
          <div className="p-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 flex flex-col items-center justify-center text-center space-y-4 min-h-[380px]">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-400 flex items-center justify-center font-bold text-xl shadow-2xs">
              <Sparkles className="w-5 h-5 text-blue-500" />
            </div>
            <div className="space-y-1.5 max-w-xs">
              <h3 className="text-lg font-bold text-slate-800">
                Next Product In Pipeline
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Our product studio is engineering new Shopify solutions focused on checkout enhancements, smart bundling, and customer lifetime value.
              </p>
            </div>
            <span className="inline-flex items-center text-xs font-medium text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded-full">
              Q2/Q3 Pipeline
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
