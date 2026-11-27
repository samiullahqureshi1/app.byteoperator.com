"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { appsData } from "@/data/apps";
import {
  Mail,
  ChevronDown,
  Layers,
  ExternalLink,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How do I install ByteOperator apps on my Shopify store?",
    a: "Once an app has completed the Shopify App Store review process, you can install it directly from the Shopify App Store with one click. For apps currently in review like SaleLoop, merchants can request early access or install immediately onto Shopify partner/development stores via the dedicated product site.",
  },
  {
    q: "What is the current status of SaleLoop?",
    a: "SaleLoop has been submitted for official Shopify App Store review. During this review phase, full documentation, interactive demos, and development store access are available on https://saleloop.byteoperator.com.",
  },
  {
    q: "Will your apps slow down my Shopify store's loading speed?",
    a: "No. All ByteOperator Apps are engineered using Shopify's native Theme App Extensions and Checkout Extensibility. This guarantees that scripts load asynchronously without blocking your primary storefront rendering or hurting your Core Web Vitals score.",
  },
  {
    q: "How do I get technical assistance or report an issue?",
    a: `You can reach our dedicated technical support team directly by emailing ${siteConfig.contact.supportEmail}. Our engineers review all inquiries and typically respond within 24 business hours.`,
  },
  {
    q: "Are your apps compatible with Online Store 2.0 themes?",
    a: "Yes. All our apps are 100% compliant with Shopify Online Store 2.0. Widgets can be added, customized, and reordered directly in the Shopify Theme Editor without modifying Liquid template code.",
  },
  {
    q: "Can I test the apps before paying for a subscription?",
    a: "Yes. All ByteOperator applications are completely free to test, configure, and evaluate on Shopify partner and development stores for as long as you need before publishing to a production store.",
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedProduct, setSelectedProduct] = useState<string>("saleloop");

  return (
    <div className="py-12 sm:py-20 bg-[#F7F8FA]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
              Support Center
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            How can we help you?
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Find quick answers about our Shopify apps, review status, setup guides, and direct ways to contact our engineering team.
          </p>
        </div>

        {/* Product Selection & Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1: Direct Email Support */}
          <div className="p-6 rounded-2xl border border-slate-200/90 bg-slate-50/60 flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Email Engineering Support
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Direct email communication with the developers of ByteOperator Apps.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={`mailto:${siteConfig.contact.supportEmail}?subject=Support Request - ByteOperator Apps`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-white border border-slate-200 px-3.5 py-2 rounded-lg shadow-2xs hover:border-slate-300 transition-colors"
              >
                <span>{siteConfig.contact.supportEmail}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Card 2: SaleLoop Dedicated Hub */}
          <div className="p-6 rounded-2xl border border-slate-200/90 bg-slate-50/60 flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                SaleLoop Product Site
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Documentation, live storefront demonstrations, and setup resources.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={siteConfig.links.saleLoopSite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-white border border-slate-200 px-3.5 py-2 rounded-lg shadow-2xs hover:border-slate-300 transition-colors"
              >
                <span>Visit saleloop.byteoperator.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Card 3: Response Expectation */}
          <div className="p-6 rounded-2xl border border-slate-200/90 bg-slate-50/60 flex flex-col justify-between space-y-4">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Merchant-First SLA
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Responses typically delivered within 24 business hours directly from software engineers.
              </p>
            </div>
            <div className="pt-2 text-xs text-emerald-700 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Dedicated Merchant Support</span>
            </div>
          </div>
        </div>

        {/* Product Selection Tab Bar */}
        <div className="mb-8 p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Select Product:
            </span>
            <div className="flex gap-2">
              {appsData.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedProduct(app.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer",
                    selectedProduct === app.id
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  )}
                >
                  {app.name}
                </button>
              ))}
            </div>
          </div>

          <span className="text-xs text-slate-500">
            Selected product:{" "}
            <strong className="text-slate-800">
              {appsData.find((a) => a.id === selectedProduct)?.name}
            </strong>
          </span>
        </div>

        {/* FAQ Section with interactive accordion */}
        <div className="max-w-4xl pt-8 border-t border-slate-100">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Common questions from Shopify merchants regarding installation, pricing, and themes.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="border border-slate-200/80 rounded-xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/60 transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200",
                        isOpen && "transform rotate-180 text-blue-600"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-slate-900 text-white text-center max-w-4xl mx-auto space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold">
            Still have questions or need assistance?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
            Our team is happy to assist with development store setups, feature inquiries, or compatibility reviews.
          </p>
          <div className="pt-2">
            <a
              href={`mailto:${siteConfig.contact.supportEmail}?subject=General Inquiry - ByteOperator Apps`}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-xs transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact {siteConfig.contact.supportEmail}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
