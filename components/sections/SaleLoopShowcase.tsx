import React from "react";
import { SoftwareApp } from "@/data/apps";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { WidgetPreview } from "@/components/interactive/WidgetPreview";
import {
  TrendingUp,
  Repeat,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Check,
  Info,
} from "lucide-react";

interface SaleLoopShowcaseProps {
  app: SoftwareApp;
}

export function SaleLoopShowcase({ app }: SaleLoopShowcaseProps) {
  return (
    <section className="py-16 sm:py-24 bg-[#F7F8FA] border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-medium px-3 py-1 rounded-[6px] bg-[#0052FF]/10 text-[#0052FF] border border-[#0052FF]/20">
              Featured Flagship Application
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Shopify App Store Submission
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1120] tracking-tight">
            Meet <span className="text-[#0052FF]">SaleLoop</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            {app.shortDescription}
          </p>
        </div>

        {/* Interactive Feature Demo & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                Two Proven Growth Levers in One Lightweight App
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Rather than cluttering your Shopify theme with multiple uncoordinated plugins, SaleLoop unifies Quantity Breaks and Subscribe & Save into a single high-performance engine.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-3">
              {app.keyFeatures.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Verification Status Notice */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                <Info className="w-4 h-4 text-blue-600" />
                <span>Shopify App Store Review Status</span>
              </div>
              <p>
                SaleLoop has been submitted for official Shopify App Store review. Early access and development store previews are accessible via the product website.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button href={`/apps/${app.slug}`} size="lg">
                <span>View SaleLoop Details</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              <Button
                href={app.productWebsite}
                variant="outline"
                size="lg"
                isExternal
              >
                <span>Visit SaleLoop.com</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>

          {/* Interactive Widget Preview */}
          <div className="lg:col-span-7">
            <WidgetPreview />
          </div>
        </div>

        {/* Section 4 Two Distinct Feature Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          {/* Panel 1: Sell More Per Order */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-8 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <Badge variant="default">{app.corePanels.panel1.badge}</Badge>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {app.corePanels.panel1.title}
                </h3>
                <p className="text-sm font-medium text-blue-600 mt-0.5">
                  {app.corePanels.panel1.subtitle}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {app.corePanels.panel1.description}
              </p>

              <div className="pt-2 space-y-2.5">
                {app.corePanels.panel1.points.map((point, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100 mt-6">
              <div className="text-xs text-slate-500 font-medium">
                Ideal for consumables, multipacks, apparel, and bundling.
              </div>
            </div>
          </div>

          {/* Panel 2: Bring Customers Back */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-8 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Repeat className="w-5 h-5" />
                </div>
                <Badge variant="indigo">{app.corePanels.panel2.badge}</Badge>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {app.corePanels.panel2.title}
                </h3>
                <p className="text-sm font-medium text-indigo-600 mt-0.5">
                  {app.corePanels.panel2.subtitle}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {app.corePanels.panel2.description}
              </p>

              <div className="pt-2 space-y-2.5">
                {app.corePanels.panel2.points.map((point, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100 mt-6">
              <div className="text-xs text-slate-500 font-medium">
                Empower customers with self-service pause, skip, and frequency adjustments.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
