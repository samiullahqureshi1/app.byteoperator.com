import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { appsData } from "@/data/apps";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { WidgetPreview } from "@/components/interactive/WidgetPreview";
import {
  TrendingUp,
  Repeat,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  Check,
  ArrowRight,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SaleLoop — Quantity Breaks & Subscribe & Save for Shopify",
  description:
    "Increase order value and encourage repeat purchases with quantity discounts and subscriptions in one simple Shopify app. Submitted for Shopify App Store review.",
  alternates: {
    canonical: `${siteConfig.url}/apps/saleloop`,
  },
  openGraph: {
    title: "SaleLoop | ByteOperator Apps",
    description:
      "Increase order value and encourage repeat purchases with quantity discounts and subscriptions in one simple Shopify app.",
    url: `${siteConfig.url}/apps/saleloop`,
  },
};

export default function SaleLoopPage() {
  const app = appsData.find((a) => a.slug === "saleloop");

  if (!app) {
    notFound();
  }

  // Schema.org SoftwareApplication JSON-LD
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    operatingSystem: "Shopify",
    applicationCategory: "BusinessApplication",
    description: app.shortDescription,
    url: `${siteConfig.url}/apps/${app.slug}`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: "19.00",
      priceCurrency: "USD",
      description: "Monthly subscription for live stores; free on development stores.",
    },
  };

  return (
    <div className="py-12 sm:py-20 bg-[#F7F8FA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>
          <span>/</span>
          <Link href="/apps" className="hover:text-slate-900">
            Apps
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-medium">{app.name}</span>
        </nav>

        {/* Product Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-16 border-b border-slate-100">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="indigo" className="text-xs py-1">
                {app.badge}
              </Badge>
              <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-medium border border-slate-200">
                {app.platform} Ecosystem
              </span>
              <span className="text-xs bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full font-medium inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-amber-600" />
                {app.statusText}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight">
              {app.name}
            </h1>

            <p className="text-xl font-medium text-slate-700">
              {app.tagline}
            </p>

            <p className="text-base text-slate-600 leading-relaxed font-normal max-w-2xl">
              {app.description}
            </p>

            {/* CTAs & Official Links */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button href={app.productWebsite} size="lg" isExternal>
                <span>Visit Dedicated SaleLoop Website</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </Button>
              <Button href="/support" variant="outline" size="lg">
                <span>Inquire About Early Access</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 text-xs text-slate-600 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-semibold text-slate-800">
                  Shopify App Store Status Disclosure:
                </span>
                <p>
                  SaleLoop is currently under formal review by Shopify. We do not claim public App Store approval until review completion. Merchants and partners can test on development stores immediately via the dedicated product site.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Live Storefront Preview */}
          <div className="lg:col-span-5">
            <WidgetPreview />
          </div>
        </div>

        {/* Core Pillars: Quantity Breaks + Subscribe & Save */}
        <div className="py-16 sm:py-24 space-y-16">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-wider text-emerald-600 uppercase">
              Two Engine Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Engineered to Maximize Customer Lifetime Value
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              SaleLoop unifies the two highest-impact revenue mechanics for Shopify merchants into one cohesive merchant experience.
            </p>
          </div>

          {/* Pillar 1: Sell More Per Order */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50/80 rounded-3xl p-8 sm:p-12 border border-slate-200/80">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600">
                <TrendingUp className="w-4 h-4" />
                Pillar 01 — Volume Discounts
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {app.corePanels.panel1.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {app.corePanels.panel1.description}
              </p>
              <ul className="space-y-3 pt-2">
                {app.corePanels.panel1.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Merchant Configuration Preview
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-emerald-50/60 rounded-lg border border-emerald-100 flex justify-between items-center">
                  <span className="font-semibold text-slate-800">Tier 1: Buy 2+</span>
                  <span className="text-emerald-700 font-bold">10% OFF</span>
                </div>
                <div className="p-3 bg-emerald-50/60 rounded-lg border border-emerald-100 flex justify-between items-center">
                  <span className="font-semibold text-slate-800">Tier 2: Buy 4+</span>
                  <span className="text-emerald-700 font-bold">20% OFF</span>
                </div>
                <div className="p-3 bg-emerald-50/60 rounded-lg border border-emerald-100 flex justify-between items-center">
                  <span className="font-semibold text-slate-800">Tier 3: Buy 6+</span>
                  <span className="text-emerald-700 font-bold">30% OFF</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400">
                Discounts automatically sync with Shopify Checkout without requiring discount codes.
              </p>
            </div>
          </div>

          {/* Pillar 2: Bring Customers Back */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50/80 rounded-3xl p-8 sm:p-12 border border-slate-200/80">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                <Repeat className="w-4 h-4" />
                Pillar 02 — Subscriptions
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {app.corePanels.panel2.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {app.corePanels.panel2.description}
              </p>
              <ul className="space-y-3 pt-2">
                {app.corePanels.panel2.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Customer Portal Capabilities
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-indigo-50/60 rounded-lg border border-indigo-100 space-y-1">
                  <span className="font-semibold text-slate-800 block">Skip Shipment</span>
                  <span className="text-slate-500 text-[11px]">Customers can pause when on vacation</span>
                </div>
                <div className="p-3 bg-indigo-50/60 rounded-lg border border-indigo-100 space-y-1">
                  <span className="font-semibold text-slate-800 block">Change Frequency</span>
                  <span className="text-slate-500 text-[11px]">Switch between 15, 30, or 60 days</span>
                </div>
                <div className="p-3 bg-indigo-50/60 rounded-lg border border-indigo-100 space-y-1">
                  <span className="font-semibold text-slate-800 block">Swap Products</span>
                  <span className="text-slate-500 text-[11px]">Switch flavors or sizes on next renewal</span>
                </div>
                <div className="p-3 bg-indigo-50/60 rounded-lg border border-indigo-100 space-y-1">
                  <span className="font-semibold text-slate-800 block">One-Click Cancel</span>
                  <span className="text-slate-500 text-[11px]">Transparent merchant retention rules</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400">
                Reduces customer support tickets and empowers shoppers with frictionless self-management.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Features Grid */}
        <div className="py-16 border-t border-slate-100">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold tracking-wider text-emerald-600 uppercase">
              Feature Deep-Dive
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Everything Included in SaleLoop
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {app.detailedFeatures.map((feat, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all space-y-2.5"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#111319] flex items-center justify-center font-bold text-sm">
                  0{i + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Transparent Pricing Summary */}
        {app.pricingSummary && (
          <div className="py-16 border-t border-slate-100">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <span className="text-xs font-semibold tracking-wider text-emerald-600 uppercase">
                Transparent Pricing
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
                Simple, Fair Merchant Pricing
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Test and configure completely free on any Shopify partner or development store.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {app.pricingSummary.map((plan, index) => (
                <div
                  key={index}
                  className={`p-8 rounded-3xl border transition-all flex flex-col justify-between ${
                    plan.isPopular
                      ? "border-[#0B1120] ring-1 ring-[#0B1120] bg-white shadow-md relative"
                      : "border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div>
                    {plan.isPopular && (
                      <span className="absolute -top-3 left-8 bg-[#0B1120] text-white text-[11px] font-semibold px-3 py-0.5 rounded-full uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-slate-900">
                      {plan.name}
                    </h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-slate-950">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {plan.frequency}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mt-6 pt-6 border-t border-slate-200/80 space-y-2.5">
                      {plan.features.map((item, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <Button
                      href={app.productWebsite}
                      variant={plan.isPopular ? "primary" : "outline"}
                      className="w-full"
                      isExternal
                    >
                      <span>Explore on SaleLoop.com</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
