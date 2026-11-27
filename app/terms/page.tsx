import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service and software licensing conditions for ByteOperator Apps.",
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
};

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#F7F8FA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            Last Updated: January 2026 • Configuration Placeholder
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900">
          <strong>Configuration Notice:</strong> This document represents the operational baseline terms for ByteOperator Apps. Finalized legal agreements will be synchronized with Shopify Billing APIs upon public launch. Contact {siteConfig.contact.supportEmail} for legal questions.
        </div>

        <div className="prose prose-slate max-w-none text-sm text-slate-700 space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By installing, testing, or using any software provided by ByteOperator Apps, you agree to be bound by these Terms of Service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Software License & Shopify Compatibility</h2>
            <p>
              We grant you a non-exclusive, revocable license to utilize our applications on your designated Shopify stores in accordance with your subscription tier.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Billing & Partner Development Stores</h2>
            <p>
              All applications are free of charge for Shopify Partner and development stores. Production stores are billed through Shopify&apos;s standard Billing API.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Support & Maintenance</h2>
            <p>
              ByteOperator Apps commits to maintaining compatibility with standard Shopify API releases and providing technical assistance via{" "}
              <a href={`mailto:${siteConfig.contact.supportEmail}`} className="text-blue-600 underline">
                {siteConfig.contact.supportEmail}
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
