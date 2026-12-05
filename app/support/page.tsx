"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { appsData } from "@/data/apps";
import {
  Mail,
  ChevronDown,
  Layers,
  ExternalLink,
  ShieldCheck,
  Clock,
  ArrowRight,
  Check,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ContactUsButton } from "@/components/contact/ContactModalProvider";

const faqs = [
  {
    category: "Installation",
    q: "How do I install ByteOperator apps on my Shopify store?",
    a: "Once an app has completed the Shopify App Store review process, you can install it directly from the Shopify App Store with one click. For apps currently in review like SaleLoop, merchants can request early access or development store testing directly by emailing info@byteoperator.com.",
  },
  {
    category: "Review Status",
    q: "What is the current status of SaleLoop?",
    a: "SaleLoop has been submitted for official Shopify App Store review. During this review phase, full technical specifications are available on our SaleLoop case study page, and development store access can be requested at info@byteoperator.com.",
  },
  {
    category: "Architecture & Speed",
    q: "Will your apps slow down my Shopify store's loading speed?",
    a: "No. All ByteOperator Apps are engineered using Shopify's native Theme App Extensions and Checkout Extensibility. Calculations execute server-side via Shopify Functions without blocking primary storefront rendering or dragging down Core Web Vitals scores.",
  },
  {
    category: "Store Compatibility",
    q: "Are your apps compatible with Online Store 2.0 themes?",
    a: "Yes. All our apps are 100% compliant with Shopify Online Store 2.0. Widgets can be added, customized, and reordered directly in the Shopify Theme Editor without modifying Liquid template code or breaking theme updates.",
  },
  {
    category: "Billing & Testing",
    q: "Can I test the apps before paying for a subscription?",
    a: "Yes. All ByteOperator applications are completely free to test, configure, and evaluate on Shopify partner and development stores for as long as you need before publishing to a live production store.",
  },
  {
    category: "Support & SLA",
    q: "How do I get technical assistance or report an issue?",
    a: `You can reach our dedicated technical support team directly by emailing ${siteConfig.contact.supportEmail}. Our software engineers review all inquiries directly and typically respond within 24 business hours.`,
  },
  {
    category: "Discounts & Checkout",
    q: "How do discount combinations work with native Shopify checkout?",
    a: "Our discount engines leverage Shopify Functions to respect your store's native discount combination rules. You can configure whether quantity tier discounts combine with promotional coupon codes, order discounts, or free shipping rules directly from the app dashboard.",
  },
  {
    category: "Subscriptions",
    q: "Can customers manage their own recurring subscriptions?",
    a: "Yes. SaleLoop includes a native customer account portal extension. Customers can view upcoming renewal dates, skip the next scheduled delivery, pause or resume subscriptions, adjust delivery frequencies, and update payment details without opening merchant support tickets.",
  },
  {
    category: "Product Options",
    q: "How does Countless Options bypass Shopify's 3-option limit without creating extra variants?",
    a: "Countless Options lets you keep core attributes like size and color as native Shopify variants while attaching unlimited custom fields—swatches, dropdowns, dates, checkboxes, and text inputs—via reusable option sets rendered through a Theme App Block. Every customer answer and paid add-on charge carries cleanly through cart and checkout onto the Shopify order.",
  },
  {
    category: "Product Options",
    q: "Are hidden conditional fields in Countless Options ever charged at checkout?",
    a: "No. Countless Options' conditional logic only reveals follow-up fields when an earlier selection calls for them (for example, showing engraving text only when Engraving is checked). Hidden fields are automatically excluded and never charged at checkout.",
  },
  {
    category: "Collabix SaaS",
    q: "Is Collabix a Shopify app or a standalone software platform?",
    a: "Collabix is an independent Web & Desktop SaaS platform built for agencies, software studios, and service teams—not a Shopify app. You can access it directly at https://thecollabix.com/ with a free forever starter plan and optional desktop time-tracking app.",
  },
  {
    category: "Collabix SaaS",
    q: "How does Collabix's desktop proof-of-work tracking work?",
    a: "Team members log project hours through the lightweight Collabix Desktop App, which automatically captures 10-minute Work Diary activity snapshots, detects idle and sleep states, and updates milestone budgets and live team capacity heatmaps in real time.",
  },
  {
    category: "Lead Automation",
    q: "Who is Replex Engine built for?",
    a: "Replex Engine is built for IT agencies, software studios, and Shopify Partners who want to never miss an inbound lead again. It connects to your lead inbox or forwarding address, detects AI intent and urgency, replies in seconds, and runs timed follow-up sequences automatically.",
  },
  {
    category: "Lead Automation",
    q: "Do I need to write code to build email workflows in Replex Engine?",
    a: "No. Replex Engine includes a visual no-code workflow builder where you configure triggers, AI intent routing, instant replies, and smart delays in minutes—and sequences automatically pause the moment a prospect replies.",
  },
  {
    category: "SEO & Speed",
    q: "How does SpeedifyAI optimize my Shopify store without editing Liquid code?",
    a: "SpeedifyAI runs instant mobile and desktop speed tests across your storefront, generates AI-powered smart recommendations, and automatically optimizes heavy product images, render-blocking scripts, and third-party app drag—all without requiring manual Liquid or theme code edits.",
  },
  {
    category: "SEO & Speed",
    q: "Will SpeedifyAI improve both mobile and desktop Core Web Vitals?",
    a: "Yes. SpeedifyAI diagnoses both mobile and desktop templates independently, prioritizing fixes that improve Largest Contentful Paint (LCP), smooth out storefront navigation, strengthen organic SEO visibility, and keep shoppers active through add-to-cart.",
  },
  {
    category: "Store Audits & Schema",
    q: "Does AI Vision Audit require access to my Shopify admin or a credit card?",
    a: "No. You can run a free Shopify store audit at https://www.aivisionaudit.com/ simply by entering your store URL and confirming your email—no credit card and no access to your Shopify admin is required.",
  },
  {
    category: "Store Audits & Schema",
    q: "What does AI Vision Audit check in a store report?",
    a: "AI Vision Audit runs 258 on-page and technical checks covering Site Health, mobile and desktop Core Web Vitals, broken metadata, sitemap and canonical diagnostics, Google and ChatGPT AI search visibility, prioritized Shopify fix steps, and Google-compliant JSON-LD schema markup validation.",
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedProduct, setSelectedProduct] = useState<string>("saleloop");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Installation",
    "Product Options",
    "Collabix SaaS",
    "Lead Automation",
    "SEO & Speed",
    "Store Audits & Schema",
    "Architecture & Speed",
    "Billing & Testing",
    "Subscriptions",
  ];

  const filteredFaqs =
    selectedCategory === "All"
      ? faqs
      : faqs.filter(
          (f) =>
            f.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
            selectedCategory.toLowerCase().includes(f.category.toLowerCase())
        );

  return (
    <div className="relative overflow-hidden py-12 sm:py-16 md:py-20 bg-transparent">
      {/* Royal cobalt ambient illumination at top */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-[#023CF8]/[0.16] via-[#023CF8]/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Background dot coordinate pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* =========================================================================
            1. PAGE HERO HEADER
           ========================================================================= */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
              <span className="text-[12px] sm:text-[13px] font-medium text-slate-700 tracking-wide uppercase">
                SUPPORT & ASSISTANCE
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1
            style={{
              fontFamily:
                '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
            className="text-4xl sm:text-5xl lg:text-[58px] font-[600] tracking-[-0.03em] leading-[1.1] select-none"
          >
            <span className="text-[#050C1A] block">Helpful support delivered</span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              directly by our software engineers.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl leading-relaxed font-normal">
            Find quick answers about our Shopify applications, review status, setup resources, or reach our technical team directly at{" "}
            <a
              href={`mailto:${siteConfig.contact.supportEmail}`}
              className="font-medium text-[#050C1A] underline underline-offset-2 hover:text-[#023CF8] transition-colors"
            >
              {siteConfig.contact.supportEmail}
            </a>
            .
          </p>
        </div>

        {/* =========================================================================
            2. THREE SUPPORT CHANNELS (UNBOXED 3-COLUMN PILLARS)
           ========================================================================= */}
        <section className="py-10 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Channel 1: Direct Email Support */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-[10px] bg-[#023CF8]/10 text-[#023CF8] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-[600] text-[#050C1A]">
                Email Engineering Support
              </h3>
              <p className="text-[14px] text-[#5B6376] leading-relaxed">
                Direct email communication with the developers of ByteOperator Apps. We review all inquiries and respond within 24 business hours.
              </p>
              <div className="pt-1">
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}?subject=Support Request - ByteOperator Apps`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-black bg-white border border-[#E2E6EB] hover:border-slate-300 px-3.5 py-2 rounded-[6px] shadow-2xs transition-colors"
                >
                  <span>{siteConfig.contact.supportEmail}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Channel 2: Product Case Studies & Guides */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-[10px] bg-indigo-50 text-indigo-700 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-[600] text-[#050C1A]">
                Apps &amp; Case Studies Hub
              </h3>
              <p className="text-[14px] text-[#5B6376] leading-relaxed">
                Explore technical walkthroughs, architecture guides, and product specifications across every ByteOperator application.
              </p>
              <div className="pt-1">
                <Link
                  href="/apps"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-black bg-white border border-[#E2E6EB] hover:border-slate-300 px-3.5 py-2 rounded-[6px] shadow-2xs transition-colors"
                >
                  <span>Browse Apps Directory</span>
                  <ArrowRight className="w-3 h-3 text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Channel 3: Free Development Store Testing */}
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-[10px] bg-slate-100 text-slate-700 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-[600] text-[#050C1A]">
                Partner & Dev Store Testing
              </h3>
              <p className="text-[14px] text-[#5B6376] leading-relaxed">
                All applications are 100% free to test, configure, and evaluate on Shopify partner and development stores before publishing live.
              </p>
              <div className="pt-1 text-xs text-[#023CF8] font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                <span>Zero Billing on Dev Stores</span>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. PRODUCT STATUS & SELECTION
           ========================================================================= */}
        <section className="py-10 border-t border-[#E2E6EB]/80">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-1">
                APPLICATION DIRECTORY
              </span>
              <h2 className="text-xl sm:text-2xl font-[600] text-[#050C1A]">
                Select a product for specific help
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {appsData.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedProduct(app.id)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-[6px] text-xs font-semibold transition-all cursor-pointer outline-none select-none",
                    selectedProduct === app.id
                      ? "bg-[#023CF8] text-white shadow-xs"
                      : "bg-white text-slate-700 hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 hover:text-[#023CF8]"
                  )}
                >
                  {app.name}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Product Overview (Unboxed) */}
          {selectedProduct === "saleloop" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  SaleLoop — Quantity Discounts & Subscriptions
                </span>
                <span className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-[4px] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  Submitted for Shopify App Store Review
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                SaleLoop combines quantity discount campaign breaks with native Subscribe & Save recurring orders. Tested with automated regression suites across Online Store 2.0 themes.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/apps/saleloop"
                  className="text-[#023CF8] hover:text-[#023CF8] flex items-center gap-1"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}?subject=SaleLoop%20Early%20Access`}
                  className="text-slate-600 hover:text-black flex items-center gap-1"
                >
                  <span>Request Dev Store Access</span>
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {selectedProduct === "countless-options" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  Countless Options — Unlimited Product Options & Paid Add-Ons
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-0.5 rounded-[4px] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Live on Shopify App Store
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                Add unlimited swatches, buttons, dropdowns, dates, custom text, conditional logic, and flat/per-unit/per-letter paid add-ons via an Online Store 2.0 Theme App Block—with 12 ready-to-use templates and zero theme code edits.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/apps/countless-options"
                  className="text-[#023CF8] hover:text-[#0133D4] flex items-center gap-1"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://apps.shopify.com/countless-options"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-[#050C1A] flex items-center gap-1"
                >
                  <span>Install from Shopify App Store</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {selectedProduct === "collabix" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  Collabix — Agency Operations Software & Time Tracking
                </span>
                <span className="text-xs font-medium text-white bg-[#050C1A] px-2.5 py-0.5 rounded-[4px] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#40AAF8]" />
                  Web & Desktop SaaS · Live
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                Standalone agency operations platform featuring Kanban boards, sprint milestones, Collabix AI & MCP workflow agents, lightweight desktop proof-of-work time tracking, live team capacity heatmaps, and scoped client channels.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/apps/collabix"
                  className="text-[#023CF8] hover:text-[#0133D4] flex items-center gap-1"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://thecollabix.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-[#050C1A] flex items-center gap-1"
                >
                  <span>Visit thecollabix.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {selectedProduct === "replex-engine" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  Replex Engine — AI Email & Lead Reply Automation
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-0.5 rounded-[4px] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Web SaaS · Free to Start
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                Built for IT agencies and Shopify Partners to never miss a lead again. Connect your lead inbox, let AI detect intent and urgency, reply in seconds, and run timed no-code follow-up sequences automatically.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/apps/replex-engine"
                  className="text-[#023CF8] hover:text-[#0133D4] flex items-center gap-1"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://replexengine.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-[#050C1A] flex items-center gap-1"
                >
                  <span>Visit replexengine.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {selectedProduct === "speedifyai" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  SpeedifyAI: Boost SEO & Speed — AI Page Speed Optimizer
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-0.5 rounded-[4px] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Live on Shopify App Store
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                Run instant mobile and desktop page speed tests, apply AI-powered smart recommendations, and automatically optimize images, scripts, and third-party apps with zero coding needed for stronger SEO and higher add-to-cart rates.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/apps/speedifyai"
                  className="text-[#023CF8] hover:text-[#0133D4] flex items-center gap-1"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://apps.shopify.com/ai-page-speed-optimizer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-[#050C1A] flex items-center gap-1"
                >
                  <span>Install from Shopify App Store</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {selectedProduct === "aivisionaudit" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  AI Vision Audit — Shopify Store SEO, Speed &amp; Schema Audit Platform
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-0.5 rounded-[4px] inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Web SaaS · Free Audit Available
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                Run 258 on-page, Core Web Vitals, AI search visibility, and JSON-LD schema checks on any Shopify store—with prioritized Shopify fix steps, audit comparisons, and zero Shopify admin access required.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <Link
                  href="/apps/aivisionaudit"
                  className="text-[#023CF8] hover:text-[#0133D4] flex items-center gap-1"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://www.aivisionaudit.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-[#050C1A] flex items-center gap-1"
                >
                  <span>Visit aivisionaudit.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {selectedProduct === "bundles" && (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  Checkout Enhancements & Bundles
                </span>
                <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-[4px] border border-slate-200">
                  In Engineering
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                Currently under active development. Designed for post-purchase upsell blocks and dynamic product bundling via Shopify Functions.
              </p>
            </div>
          )}

          {selectedProduct === "merchant-assistant" && (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-sm font-[600] text-slate-900">
                  Merchant Operations Assistant
                </span>
                <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-[4px] border border-slate-200">
                  In Planning
                </span>
              </div>
              <p className="text-[14px] text-[#5B6376] leading-relaxed max-w-3xl">
                Currently in architectural design. Focused on automated inventory reordering alerts and low-stock back-in-stock notifications.
              </p>
            </div>
          )}
        </section>

        {/* =========================================================================
            4. FREQUENTLY ASKED QUESTIONS (PROFESSIONAL SPLIT LAYOUT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Heading, Subtitle & Category Filter */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              <div>
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h2
                  style={{
                    fontFamily:
                      '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                  }}
                  className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
                >
                  Common questions from Shopify merchants.
                </h2>
                <p className="mt-3 text-[15px] text-[#5B6376] leading-relaxed">
                  Clear, direct answers regarding installation, store speed, theme compatibility, and Shopify App Store review status.
                </p>
              </div>

              {/* Category Filters */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Filter by Topic:
                </span>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setOpenFaq(0);
                      }}
                      className={cn(
                        "px-3.5 py-1.5 rounded-[6px] text-xs font-medium transition-all duration-150 cursor-pointer outline-none select-none hover:-translate-y-0.5",
                        selectedCategory === cat
                          ? "bg-[#023CF8] text-white shadow-2xs hover:bg-[#0133D4]"
                          : "bg-white text-slate-700 hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 hover:text-[#023CF8] hover:shadow-2xs"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direct Help Callout */}
              <div className="pt-4 border-t border-[#E2E6EB]/60 space-y-2.5">
                <span className="text-xs font-semibold text-slate-900 block">
                  Have a specific question about your store?
                </span>
                <p className="text-xs text-[#5B6376] leading-relaxed">
                  Our engineers are ready to review your theme architecture or test store setup directly.
                </p>
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}?subject=Merchant Question - ByteOperator Apps`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#023CF8] hover:text-[#023CF8] group transition-colors"
                >
                  <span>Ask a question via email</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                </a>
              </div>
            </div>

            {/* Right Column: Sleek Interactive Accordion List with Hover Micro-Interactions */}
            <div className="lg:col-span-7 space-y-2.5">
              {filteredFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className={cn(
                      "group rounded-[14px] p-4 sm:p-5 border transition-all duration-200 cursor-pointer",
                      isOpen
                        ? "bg-white border-[#E2E6EB] shadow-xs"
                        : "bg-white/50 hover:bg-white border-transparent hover:border-[#E2E6EB] hover:shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:-translate-y-0.5"
                    )}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <button
                      type="button"
                      className="w-full text-left flex items-start justify-between gap-4 outline-none select-none cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <div className="space-y-1 pr-2">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 group-hover:text-[#023CF8] transition-colors block">
                          {faq.category}
                        </span>
                        <h3 className="font-[600] text-slate-900 text-[15px] sm:text-[16px] group-hover:text-black group-hover:translate-x-0.5 transition-all duration-200 leading-snug">
                          {faq.q}
                        </h3>
                      </div>
                      <div
                        className={cn(
                          "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200",
                          isOpen
                            ? "bg-[#023CF8] text-white border-[#023CF8] shadow-xs rotate-180"
                            : "bg-white text-slate-500 border-[#E2E6EB] group-hover:border-[#023CF8]/40 group-hover:text-[#023CF8] group-hover:scale-105 group-hover:shadow-2xs"
                        )}
                      >
                        <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" />
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3.5 pt-3.5 text-[14px] sm:text-[15px] text-[#5B6376] leading-relaxed pr-6 border-t border-[#F1F3F6] animate-in fade-in duration-150"
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. CLOSING CTA BANNER (DEEP MIDNIGHT & ROYAL COBALT)
           ========================================================================= */}
        <div className="mt-8 rounded-[20px] sm:rounded-[24px] bg-gradient-to-b from-[#050C1A] via-[#050C1A] to-[#081024] border border-slate-800 p-8 sm:p-14 text-center shadow-[0_20px_60px_-15px_rgba(5,12,26,0.35)] relative overflow-hidden group">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-gradient-to-b from-[#023CF8]/40 via-[#023CF8]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-white">
              Need Direct Assistance?
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Our software engineers are here to help.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Whether you have technical questions about Shopify checkout extensibility, dev store setups, or feature inquiries, reach out directly.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <ContactUsButton
                label={`Contact Us (${siteConfig.contact.supportEmail})`}
                showIcon
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none cursor-pointer"
              />

              <Link
                href="/apps"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
              >
                <span>Browse All Apps</span>
              </Link>

              <Link
                href="/solutions"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
              >
                <span>View Solutions</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
