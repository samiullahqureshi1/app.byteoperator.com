import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and merchant data protection principles for ByteOperator Apps.",
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <div className="py-12 sm:py-20 bg-[#F7F8FA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            Last Updated: January 2026 • Configuration Placeholder
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900">
          <strong>Configuration Notice:</strong> This document represents the standard baseline privacy disclosure for ByteOperator Apps. Finalized legal text will be synchronized prior to public commercial distribution. Contact {siteConfig.contact.supportEmail} for inquiries.
        </div>

        <div className="prose prose-slate max-w-none text-sm text-slate-700 space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
            <p>
              ByteOperator Apps (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting the privacy of merchants and their customers. We operate in strict compliance with Shopify&apos;s Partner API requirements and global privacy regulations including GDPR and CCPA.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">2. Merchant Storefront Data</h2>
            <p>
              Our applications only request access to the minimal Shopify API scopes required to deliver core functionality. For applications like SaleLoop, data accessed includes product and variant IDs for configuring volume discounts and subscription frequencies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">3. Customer Personal Data</h2>
            <p>
              We do not sell, rent, or monetize personal identifiable information. Customer details necessary for subscription continuity are processed securely through Shopify&apos;s native checkout infrastructure.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">4. Contact Information</h2>
            <p>
              Questions regarding privacy practices may be directed to our data compliance team at{" "}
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
