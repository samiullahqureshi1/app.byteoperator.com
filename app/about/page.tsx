import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { Layers, ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ByteOperator Apps, the software product division of ByteOperator dedicated to building clean, high-performance Shopify applications.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description:
      "Learn about ByteOperator Apps, the software product division of ByteOperator.",
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              About ByteOperator Apps
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Software Engineered for <br />
            <span className="text-blue-600">Simpler Commerce.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
            ByteOperator Apps is the dedicated software products division of ByteOperator. We develop focused, reliable applications that empower ecommerce merchants to build resilient, profitable businesses.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-20 border-b border-slate-100">
          <div className="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Our Division & Lineage
            </h2>
            <p>
              ByteOperator established its software products division with a simple premise: modern ecommerce merchants don&apos;t need more bloated apps that inject megabytes of messy scripts into their stores. They need lean, beautifully architected tools that do one or two essential jobs with extraordinary quality.
            </p>
            <p>
              Drawing on deep software development and ecommerce domain expertise from our parent company ByteOperator, we build software designed from the ground up for the contemporary Shopify ecosystem — leveraging modern App Bridge standards, checkout extensibility, and theme app extensions.
            </p>

            <div className="pt-4 space-y-3">
              <h3 className="text-lg font-bold text-slate-900">
                What Guides Every Product We Release
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="font-bold text-slate-900 block">Performance First</span>
                  <span className="text-slate-600">Zero unnecessary JavaScript dependencies or store slowdowns.</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="font-bold text-slate-900 block">Merchant Clarity</span>
                  <span className="text-slate-600">Settings and dashboards that any merchant can navigate without a manual.</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="font-bold text-slate-900 block">Native Extensibility</span>
                  <span className="text-slate-600">Tight alignment with Shopify&apos;s latest checkout and platform APIs.</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="font-bold text-slate-900 block">Long-Term Maintenance</span>
                  <span className="text-slate-600">Dedicated engineering teams providing continuous updates and support.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Relationship with ByteOperator card */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Parent Company
                </span>
                <span className="font-bold text-slate-900 text-base">
                  ByteOperator
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              While ByteOperator continues to deliver comprehensive technology and software solutions, <strong>ByteOperator Apps</strong> operates specifically as our product division focused on independent, recurring SaaS applications for the global ecommerce market.
            </p>

            <div className="pt-2 border-t border-slate-200/80 flex flex-col gap-3">
              <Button
                href={siteConfig.parentCompany.url}
                variant="outline"
                isExternal
                className="w-full text-xs"
              >
                <span>Visit ByteOperator Website</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1 text-slate-400" />
              </Button>
              <Button href="/apps" variant="primary" className="w-full text-xs">
                <span>Browse Our Applications</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
