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
  Zap,
} from "lucide-react";

const INSTALL_URL = "https://apps.shopify.com/ai-page-speed-optimizer";

export const metadata: Metadata = {
  title: "SpeedifyAI: Boost SEO & Speed — AI Shopify Page Speed Optimizer",
  description:
    "Boost your Shopify store speed instantly with AI-powered page speed tests, smart recommendations, and automatic image, script, and app optimization—no coding needed.",
  alternates: {
    canonical: `${siteConfig.url}/apps/speedifyai`,
  },
  openGraph: {
    title: "SpeedifyAI: Boost SEO & Speed for Shopify Stores",
    description:
      "AI-powered page speed & SEO optimization for Shopify. Faster mobile & desktop storefronts, smoother navigation, and higher add-to-cart conversions.",
    url: `${siteConfig.url}/apps/speedifyai`,
  },
};

export default function SpeedifyAIPage() {
  const app = appsData.find((a) => a.slug === "speedifyai");

  if (!app) {
    notFound();
  }

  // Schema.org SoftwareApplication JSON-LD
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SpeedifyAI: Boost SEO & Speed",
    operatingSystem: "Shopify",
    applicationCategory: "BusinessApplication",
    description:
      "AI-powered Shopify page speed and SEO optimizer. Run instant page speed tests, receive personalized speed fixes, and automatically optimize images, scripts, and apps with no coding needed.",
    url: `${siteConfig.url}/apps/speedifyai`,
    installUrl: INSTALL_URL,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <div className="relative overflow-hidden py-10 sm:py-16 md:py-20 bg-transparent">
      {/* Royal cobalt ambient illumination at top */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-[#023CF8]/[0.16] via-[#023CF8]/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Background dot coordinate pattern matching the site */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8 sm:mb-10">
          <Link href="/" className="hover:text-[#050C1A] transition-colors">
            Home
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/apps" className="hover:text-[#050C1A] transition-colors">
            Apps
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-[#050C1A] font-medium">SpeedifyAI</span>
        </nav>

        {/* =========================================================================
            HERO PRODUCT HEADER (UNBOXED, CONTENT LEFT, SHOWCASE RIGHT)
           ========================================================================= */}
        <div className="mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Metadata & Overview */}
            <div className="lg:col-span-6 space-y-6">
              {/* Badges Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white border border-[#E2E6EB] shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                    Shopify Speed & SEO App
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-[6px]">
                  Live on Shopify App Store
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-1 rounded-[6px] inline-flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#023CF8]" />
                  No Coding Needed
                </span>
              </div>

              {/* Title with Official SpeedifyAI Logo */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden shadow-xs shrink-0">
                  <Image
                    src="/images/speedifyai-icon.png"
                    alt="SpeedifyAI Official Logo"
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
                    className="text-3xl sm:text-5xl lg:text-[54px] font-[600] text-[#050C1A] tracking-[-0.03em] leading-tight"
                  >
                    SpeedifyAI
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-slate-500 mt-1">
                    Boost SEO & Speed for Shopify Stores
                  </p>
                </div>
              </div>

              {/* Tagline / Subtitle */}
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-snug"
              >
                Boost Your Store Speed Instantly With Intelligent AI Insights.
              </h2>

              {/* Description */}
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  SpeedifyAI: Boost SEO & Speed is an AI-powered Shopify page speed and performance optimization app built to give merchants faster storefronts, stronger Core Web Vitals, and higher conversion rates—without touching Liquid theme code.
                </p>
                <p>
                  Run instant mobile and desktop speed tests, receive personalized AI recommendations, and automatically optimize images, scripts, and third-party apps so every shopper enjoys a smooth, responsive path to checkout.
                </p>
              </div>

              {/* Quick Feature Checks */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Instant page speed tests
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Auto-optimize images, scripts & apps
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Higher add-to-cart engagement
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={INSTALL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Install on Shopify App Store</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <Link
                  href="/apps"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-4 h-4 text-[#023CF8]" />
                </Link>
              </div>
            </div>

            {/* Right Column: Hero Showcase Graphic */}
            <div className="lg:col-span-6">
              <div className="rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/speedifyai-showcase.svg"
                    alt="SpeedifyAI — AI Shopify Page Speed & SEO Optimization Showcase"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    AI Page Speed & Core Web Vitals Optimizer
                  </span>
                  <span className="font-medium text-slate-700">Live on Shopify App Store</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            CHAPTER 01: THE CHALLENGE (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                01 — The Challenge
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Slow Storefronts Quietly Drain SEO Rankings &amp; Sales.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  As Shopify stores grow, high-resolution product photos, marketing pixels, and third-party app scripts pile up quickly. Even a two-second delay on mobile causes impatient shoppers to abandon before the Add-to-Cart button finishes rendering.
                </p>
                <p>
                  Meanwhile, hiring performance developers to manually audit Liquid templates, defer blocking scripts, and compress media libraries is expensive and breaks whenever themes or apps update.
                </p>
              </div>

              <div className="pt-4 border-t border-[#F1F3F6] space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Performance hurdles SpeedifyAI resolves:
                </h3>
                <div className="space-y-2.5">
                  {[
                    "Heavy uncompressed product images slowing down Largest Contentful Paint (LCP).",
                    "Render-blocking JavaScript and leftover app code dragging down mobile responsiveness.",
                    "Weak Core Web Vitals hurting organic Google search visibility and ad quality scores.",
                    "Sluggish page transitions causing shoppers to bounce before exploring collections.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#023CF8] shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/speedifyai-01-challenge.svg"
                    alt="SpeedifyAI Challenge — Resolving Shopify Storefront Speed Bottlenecks"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    The Challenge · Storefront Latency
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 02: INSTANT PAGE SPEED TESTING (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/speedifyai-02-speed-diagnostics.svg"
                    alt="SpeedifyAI Instant Mobile & Desktop Page Speed Diagnostics"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Instant Diagnostics · Mobile &amp; Desktop Audits
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Core Web Vitals</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                02 — Instant Speed Diagnostics
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Run Instant Page Speed Tests Across Your Entire Store.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Stop guessing why pages feel sluggish. SpeedifyAI runs instant mobile and desktop speed tests across your homepage, collection grids, and product pages—translating raw Core Web Vitals into clear, merchant-friendly action items.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  {
                    title: "Mobile & Desktop Scoring",
                    desc: "Track real storefront speed across both mobile shoppers and desktop visitors.",
                  },
                  {
                    title: "Template-Level Audits",
                    desc: "Measure Homepage, Collection, and Product page load profiles independently.",
                  },
                  {
                    title: "Core Web Vitals Clarity",
                    desc: "Monitor LCP, INP, and CLS metrics without deciphering developer console logs.",
                  },
                  {
                    title: "Before & After Verification",
                    desc: "Re-test immediately after applying AI fixes to see real load-time gains.",
                  },
                ].map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-[12px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 transition-colors space-y-1"
                  >
                    <h4 className="text-[14px] font-[600] text-[#050C1A]">{feat.title}</h4>
                    <p className="text-[13px] text-[#5B6376] leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 03: AI SMART RECOMMENDATIONS (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                03 — AI-Powered Smart Recommendations
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Automatically Optimize Images, Scripts &amp; Apps — No Coding Needed.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Instead of handing you a dense technical checklist, SpeedifyAI generates personalized speed fixes tailored to your exact Shopify theme and automatically applies optimizations safely in the background.
              </p>

              <div className="space-y-3 pt-1">
                {[
                  {
                    title: "Personalized AI Speed Fixes",
                    desc: "Intelligent diagnostics rank optimizations by real conversion and speed impact.",
                  },
                  {
                    title: "Automated Image & Media Optimization",
                    desc: "Shrinks bloated storefront imagery and enables smart lazy loading with crisp visual quality.",
                  },
                  {
                    title: "Script & Third-Party App Tuning",
                    desc: "Reduces JavaScript blocking time and keeps third-party apps from freezing storefront interactions.",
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
                    src="/images/speedifyai-03-ai-recommendations.svg"
                    alt="SpeedifyAI Intelligent AI Recommendations & One-Click Optimization"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Smart AI Fixes · Zero Theme Code Edits
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Auto-Optimized</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 04: FASTER STORE, HIGHER SALES (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/speedifyai-04-conversions.svg"
                    alt="SpeedifyAI — Faster Shopify Store, Smoother Navigation & Higher Sales"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Storefront Growth · Higher Add-to-Cart Rate
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Mobile + Desktop</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                04 — Conversions &amp; SEO Impact
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Faster Shopify Store. Higher Conversions &amp; Organic Reach.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Speed isn&apos;t just a technical score—it directly drives merchant revenue. When mobile and desktop pages load effortlessly, shoppers browse more products, stay active longer, and convert at higher rates.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  "Optimize mobile & desktop shopping experience across every device.",
                  "Smooth navigation and instant transitions for a frictionless buying flow.",
                  "Improve add-to-cart rate and active session engagement effortlessly.",
                  "Strengthen organic search visibility with faster Core Web Vitals.",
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
              Built by ByteOperator Apps · Shopify App Store
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Speed Up Your Shopify Store Effortlessly.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Install SpeedifyAI: Boost SEO &amp; Speed directly from the Shopify App Store to run instant page speed tests and apply smart AI performance fixes—no coding required.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={INSTALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Install SpeedifyAI on Shopify</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <ContactUsButton
                label="Contact Us"
                defaultTopic="SpeedifyAI: Boost SEO & Speed (Shopify)"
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
