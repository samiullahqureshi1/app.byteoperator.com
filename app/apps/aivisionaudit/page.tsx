import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { appsData } from "@/data/apps";
import { siteConfig } from "@/data/siteConfig";
import { ContactUsButton } from "@/components/contact/ContactModalProvider";
import {
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Check,
  SearchCheck,
} from "lucide-react";

const AUDIT_URL = "https://www.aivisionaudit.com/";

export const metadata: Metadata = {
  title: "AI Vision Audit — Free Shopify Store SEO, Speed & Schema Audit Platform",
  description:
    "Discover AI Vision Audit by ByteOperator Apps: run 258 SEO, Core Web Vitals, AI search visibility, and JSON-LD schema checks on any Shopify store—free, no credit card, and no Shopify admin access needed.",
  alternates: {
    canonical: `${siteConfig.url}/apps/aivisionaudit`,
  },
  openGraph: {
    title: "AI Vision Audit — Shopify Store Audit, SEO & Schema Platform",
    description:
      "Find out what's stopping your Shopify store from selling. 258 on-page & technical checks, prioritized Shopify fix guides, and instant JSON-LD schema validation.",
    url: `${siteConfig.url}/apps/aivisionaudit`,
    type: "website",
    images: [
      {
        url: "/images/aivisionaudit-showcase.svg",
        width: 1600,
        height: 900,
        alt: "AI Vision Audit — Shopify Store Audit & Schema Markup Platform",
      },
    ],
  },
};

export default function AIVisionAuditCaseStudyPage() {
  const app = appsData.find((a) => a.slug === "aivisionaudit");

  if (!app) {
    notFound();
  }

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AI Vision Audit",
    operatingSystem: "Web",
    applicationCategory: "BusinessApplication",
    url: AUDIT_URL,
    description: app.description,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free Shopify store audit with no credit card or admin access required.",
    },
  };

  return (
    <div className="relative overflow-hidden py-10 sm:py-14 md:py-16 bg-transparent">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />

      {/* Ambient royal cobalt illumination */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-[#023CF8]/[0.16] via-[#023CF8]/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Background dot coordinate pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-500 mb-8 sm:mb-10"
        >
          <Link href="/" className="hover:text-[#050C1A] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/apps" className="hover:text-[#050C1A] transition-colors">
            Apps &amp; Platforms
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#050C1A]">AI Vision Audit</span>
        </nav>

        {/* =========================================================================
            HERO SECTION
           ========================================================================= */}
        <section className="pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Product Identity & Overview */}
            <div className="lg:col-span-6 space-y-6">
              {/* Eyebrow & Status Badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white border border-[#E2E6EB] shadow-2xs text-xs font-semibold text-[#050C1A] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8] animate-pulse" />
                  <span>Web SaaS · Precision Auditing &amp; Structured Data</span>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#023CF8]/[0.08] border border-[#023CF8]/25 text-xs font-medium text-[#023CF8]">
                  <SearchCheck className="w-3.5 h-3.5 text-[#023CF8]" />
                  <span>Free Audit · No Admin Access Needed</span>
                </div>
              </div>

              {/* Brand Title + Official Logo */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden shadow-sm shrink-0 border border-[#E2E6EB] bg-white">
                  <Image
                    src="/images/aivisionaudit-icon.svg"
                    alt="AI Vision Audit Official Logo"
                    width={64}
                    height={64}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div>
                  <h1
                    style={{
                      fontFamily:
                        '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                    }}
                    className="text-3xl sm:text-5xl font-[600] text-[#050C1A] tracking-[-0.03em] leading-tight"
                  >
                    AI Vision Audit
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-[#5B6376]">
                    Shopify Store SEO, Speed, AI Search &amp; Schema Platform
                  </p>
                </div>
              </div>

              {/* Tagline */}
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-snug"
              >
                Find out what&apos;s stopping your Shopify store from selling.
              </h2>

              {/* Description */}
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Enter your store address and confirm your email. Within minutes, AI Vision Audit reveals what&apos;s slowing your pages down on mobile, what&apos;s hiding your catalog from Google and AI search (including ChatGPT Search), and what&apos;s putting buyers off—paired with clear Shopify steps to fix every issue.
                </p>
                <p>
                  Built for Shopify merchants, SEO leaders, agencies, and growth teams, AI Vision Audit combines 258 automated technical checks with a Google-compliant JSON-LD Schema Markup generator and live validator—with zero credit card or Shopify admin access required.
                </p>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  258 On-Page &amp; Technical Checks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  No Shopify Admin Access Needed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Instant JSON-LD Schema Validator
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={AUDIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Audit My Store at aivisionaudit.com</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <ContactUsButton
                  label="Contact Us"
                  defaultTopic="AI Vision Audit"
                  showIcon
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors cursor-pointer"
                />
              </div>
            </div>

            {/* Right Column: Hero Showcase Graphic */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/aivisionaudit-showcase.svg"
                    alt="AI Vision Audit — Shopify Store SEO, Speed & AI Search Audit Platform"
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    258 Checks · Core Web Vitals · AI Search &amp; JSON-LD
                  </span>
                  <span className="font-medium text-slate-700">Free Store Audit</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 01: SPEED, VISIBILITY & TRUST REPORT (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                01 — What Your Free Report Checks
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Speed, Visibility, and Buyer Trust in One Clear Report.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Most Shopify store owners know traffic isn&apos;t converting as well as it should, but traditional developer tools dump cryptic logs that don&apos;t explain what actually impacts sales.
                </p>
                <p>
                  AI Vision Audit translates complex technical diagnostics into plain English—checking how fast your pages load on real phones, whether Google and AI engines like ChatGPT Search can read your products, and what accessibility or metadata gaps erode buyer trust.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {[
                  "Flags slow mobile Largest Contentful Paint (e.g., 4.1s load delays on phones).",
                  "Detects product pages missing descriptions for Google & shopping search.",
                  "Identifies images lacking alt text for screen readers and accessibility.",
                  "Verifies whether ChatGPT's search and AI bots can surface your store.",
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/aivisionaudit-01-report.svg"
                    alt="AI Vision Audit — Speed, Visibility and Trust Report Comparison"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Plain-English Store Diagnostics · Google + ChatGPT Search
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Free Report</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 02: COMPLETE SEO & SPEED AUDIT REPORTS (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/aivisionaudit-02-seo-speed.svg"
                    alt="AI Vision Audit — Complete SEO & Speed Audit Dashboard with 258 Checks"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    258 On-Page &amp; Technical Checks · Site Health &amp; CWV
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">PDF / Export / Share</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                02 — Complete SEO &amp; Speed Audit Reports
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                258 Precision Checks Built for SEO Leaders, Agencies &amp; Growth Teams.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                AI Vision Audit crawls your store&apos;s pages to surface broken metadata, slow Core Web Vitals, mobile layout issues, XML sitemap problems, canonical conflicts, and indexing barriers—all organized inside one agency-grade workspace.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  {
                    title: "Site Health & Crawled Pages",
                    desc: "Instant breakdown of healthy pages, pages with issues, and broken 4xx/5xx URLs.",
                  },
                  {
                    title: "Desktop & Mobile Benchmarks",
                    desc: "Tracks LCP, INP, and CLS separately across mobile and desktop templates.",
                  },
                  {
                    title: "Indexability & Canonicals",
                    desc: "Catches robots.txt blocks, sitemap gaps, and Shopify variant canonical traps.",
                  },
                  {
                    title: "Client-Ready Reports",
                    desc: "Export polished PDFs or share live audit links across teams and clients.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[12px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 transition-colors space-y-1"
                  >
                    <h4 className="text-[14px] font-[600] text-[#050C1A]">{item.title}</h4>
                    <p className="text-[12.5px] text-[#5B6376] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 03: AUTOMATED ISSUE DETECTION & SHOPIFY FIXES (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                03 — Automated Issue Detection &amp; Prioritized Fixes
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                See Which Problems Matter Most—and Exact Shopify Steps to Fix Each One.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Stop guessing where to start. Every error, warning, and notice is ordered by importance, linked to the exact affected pages, and paired with step-by-step Shopify instructions so your team resolves high-impact fixes first.
              </p>

              <div className="space-y-3 pt-1">
                {[
                  {
                    title: "Problems Ordered by Importance",
                    desc: "High, Medium, and Low priority scoring separates revenue-blocking errors from minor notices.",
                  },
                  {
                    title: "Shopify Fix Steps for Each Problem",
                    desc: "Actionable \"How to fix\" playbooks written specifically for Shopify Admin, themes, and collections.",
                  },
                  {
                    title: "Compare Audits Over Time",
                    desc: "Track trend lines across Errors, Warnings, and Notices to prove what changed after every sprint.",
                  },
                ].map((area, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[12px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 transition-colors space-y-1"
                  >
                    <h4 className="text-[15px] font-[600] text-[#050C1A]">{area.title}</h4>
                    <p className="text-[13px] text-[#5B6376] leading-relaxed">{area.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/aivisionaudit-03-issue-fixes.svg"
                    alt="AI Vision Audit — Prioritized Issues Table and Step-by-Step Shopify Fix Playbook"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Prioritized Issues · Guided Shopify Fix Steps
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Audit Diff Tracking</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 04: SCHEMA MARKUP & RICH SNIPPETS (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/aivisionaudit-04-schema.svg"
                    alt="AI Vision Audit — Instant JSON-LD Schema Markup Generator and Live Validator"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Google-Compliant JSON-LD · Live Syntax Validator
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Rich Snippets Ready</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                04 — Schema Markup &amp; Rich Snippets
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Generate &amp; Validate Google-Compliant JSON-LD Structured Data.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Stand out in Google Search and AI shopping assistants with clean structured data. AI Vision Audit includes an instant JSON-LD generator and live schema validator covering every key ecommerce entity type.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  "Instant JSON-LD generator for Products, FAQs, Organizations, Articles & Local Businesses.",
                  "Live syntax & schema validator catching missing pricing, stock, or rating fields before deploy.",
                  "Unlock eye-catching star ratings, live pricing, and In Stock rich snippets in Google.",
                  "Give AI search engines structured product context so shoppers discover your store first.",
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CLOSING BANNER (DEEP MIDNIGHT & ROYAL COBALT MATCHING SITE THEME)
           ========================================================================= */}
        <div className="mt-8 rounded-[20px] sm:rounded-[24px] bg-gradient-to-b from-[#050C1A] via-[#050C1A] to-[#081024] border border-slate-800 p-8 sm:p-14 text-center shadow-[0_20px_60px_-15px_rgba(5,12,26,0.35)] relative overflow-hidden group">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-gradient-to-b from-[#023CF8]/40 via-[#023CF8]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-white">
              Built by ByteOperator Apps · Shopify Audit SaaS
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Audit Your Shopify Store for Free in Minutes.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Enter your store URL at aivisionaudit.com to uncover speed bottlenecks, SEO &amp; AI search gaps, and JSON-LD schema improvements—no credit card and no Shopify admin access required.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={AUDIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Audit My Store Free</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <ContactUsButton
                label="Contact Us"
                defaultTopic="AI Vision Audit"
                showIcon
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/30 text-white text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
