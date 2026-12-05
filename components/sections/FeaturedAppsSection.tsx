"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { appsData } from "@/data/apps";
import { ContactUsButton } from "@/components/contact/ContactModalProvider";
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

export function FeaturedAppsSection() {
  const saleLoop = appsData.find((app) => app.slug === "saleloop") || appsData[0];
  const countless = appsData.find((app) => app.slug === "countless-options");
  const collabix = appsData.find((app) => app.slug === "collabix");
  const replex = appsData.find((app) => app.slug === "replex-engine");
  const speedify = appsData.find((app) => app.slug === "speedifyai");
  const aiVisionAudit = appsData.find((app) => app.slug === "aivisionaudit");

  return (
    <section
      id="apps"
      className="relative overflow-hidden pt-8 sm:pt-10 md:pt-12 pb-16 sm:pb-20 md:pb-24 bg-transparent border-t border-[#E2E6EB]/80"
    >
      {/* Subtle royal cobalt background ambient glow */}
      <div className="absolute top-1/2 -right-48 w-[450px] h-[450px] bg-[#023CF8]/[0.06] rounded-full blur-3xl pointer-events-none" />

      {/* Subtle dot coordinate pattern matching Hero */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          {/* 1. Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-[#023CF8]/40 transition-colors">
              <span className="w-2 h-2 rounded-full bg-[#023CF8] animate-pulse" />
              <span className="text-[12px] sm:text-[13px] font-medium text-[#050C1A] tracking-wide uppercase">
                DISCOVER OUR APPLICATIONS & SAAS PRODUCTS
              </span>
            </div>
          </div>

          {/* 2. Main Heading (Onest Variable, Two-Tone Contrast) */}
          <h2
            style={{
              fontFamily:
                '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
            className="text-4xl sm:text-5xl lg:text-[56px] font-[600] tracking-[-0.03em] leading-[1.1] max-w-3xl mx-auto select-none"
          >
            <span className="text-[#050C1A] block">
              Explore apps built
            </span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              to help you grow.
            </span>
          </h2>

          {/* 3. Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl mx-auto leading-relaxed font-normal">
            From increasing order value to simplifying everyday store operations, discover thoughtfully designed applications that help Shopify merchants work smarter, sell more, and create better shopping experiences.
          </p>
        </div>

        {/* Clean Unboxed Two-Column Layout (Outer Main Card Container Removed) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: App Information, Features & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-3.5 mb-3">
                <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-sm shrink-0">
                  <Image
                    src="/images/saleloop-icon.svg"
                    alt="SaleLoop Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily:
                        '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                    }}
                    className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                  >
                    SaleLoop
                  </h3>
                  <span className="text-xs font-medium text-slate-500">
                    Shopify Merchant Application
                  </span>
                </div>
              </div>

              <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                Increase order value with quantity discounts and encourage repeat purchases with flexible subscriptions—all from one Shopify app.
              </p>
            </div>

            {/* Core Features */}
            <div className="space-y-3.5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-[600] text-[#050C1A]">
                    Quantity Breaks & Volume Discounts
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                    Tiered discount tables that encourage shoppers to add more units to their cart.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-[600] text-[#050C1A]">
                    Subscribe & Save Subscriptions
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                    Flexible recurring delivery schedules with self-service customer portal controls.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/apps/saleloop"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Explore SaleLoop</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <ContactUsButton
                label="Contact Us"
                defaultTopic="SaleLoop (Shopify)"
                showIcon
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-all hover:-translate-y-0.5 cursor-pointer"
              />
            </div>
          </div>

          {/* Right Column: Crisp Preview Frame */}
          <div className="lg:col-span-7">
            <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
              <Image
                src="/images/saleloop-showcase.jpg"
                alt="SaleLoop — Quantity Breaks and Subscriptions Preview"
                width={1024}
                height={561}
                className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                priority
              />

              {/* Clickable overlay to SaleLoop */}
              <Link
                href="/apps/saleloop"
                className="absolute inset-0 z-10"
                title="Click to explore SaleLoop"
              >
                <span className="sr-only">Explore SaleLoop details</span>
              </Link>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                Available for testing on Shopify partner stores
              </span>
              <Link
                href="/apps/saleloop"
                className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline transition-colors"
              >
                View full specs →
              </Link>
            </div>
          </div>
        </div>

        {/* Second Featured App: Countless Options (Alternating Layout) */}
        {countless && (
          <div className="mt-16 sm:mt-20 pt-14 sm:pt-18 border-t border-[#E2E6EB]/70 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Crisp Preview Frame */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                <Image
                  src="/images/countless-showcase-v2.jpg"
                  alt="Countless Options — Unlimited Shopify Product Options & Paid Add-Ons Preview"
                  width={1280}
                  height={720}
                  className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                />

                {/* Clickable overlay to Countless Options */}
                <Link
                  href="/apps/countless-options"
                  className="absolute inset-0 z-10"
                  title="Click to explore Countless Options"
                >
                  <span className="sr-only">Explore Countless Options details</span>
                </Link>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Theme App Block · 12 ready-to-use templates
                </span>
                <Link
                  href="/apps/countless-options"
                  className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline transition-colors"
                >
                  View case study →
                </Link>
              </div>
            </div>

            {/* Right Column: App Information, Features & CTAs */}
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-sm shrink-0 border border-[#E2E6EB] bg-white">
                    <Image
                      src="/images/countless-options-icon.svg"
                      alt="Countless Options Logo"
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily:
                          '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                      }}
                      className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                    >
                      Countless Options
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Shopify Product Options & Paid Add-Ons
                    </span>
                  </div>
                </div>

                <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                  Shopify stops at three options. You don&apos;t have to. Add engraving, gift wrap, custom text, swatches, conditional logic, and paid add-ons—no variants, no code.
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Unlimited Options & Conditional Logic
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Swatches, buttons, dropdowns, dates, and text with smart follow-up rules. Hidden fields are never charged.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Paid Add-Ons & Cart-to-Order Sync
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Flat, per-unit, or per-letter charges update live on the product page and carry straight through checkout to fulfillment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/apps/countless-options"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Explore Countless Options</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {countless.shopifyStoreUrl && (
                  <a
                    href={countless.shopifyStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <span>Install on Shopify</span>
                    <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Third Featured Product: Collabix (Standalone Web & Desktop SaaS) */}
        {collabix && (
          <div className="mt-16 sm:mt-20 pt-14 sm:pt-18 border-t border-[#E2E6EB]/70 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: App Information, Features & CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#050C1A] text-white text-[11px] font-semibold tracking-wide uppercase mb-3">
                  <span>Web & Desktop SaaS · Independent Product</span>
                </div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-sm shrink-0">
                    <Image
                      src="/images/collabix-icon.png"
                      alt="Collabix Logo"
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily:
                          '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                      }}
                      className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                    >
                      Collabix
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Agency Operations Software & Time Tracking
                    </span>
                  </div>
                </div>

                <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                  Run projects, track time with automated desktop proof of work, balance workload heatmaps, and collaborate with clients in real time—all in one workspace without tool sprawl.
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Kanban Boards, Milestones & Collabix AI / MCP
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Turn client scopes into sprint roadmaps, checklists, and live retainer budgets in seconds.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Desktop Proof of Work & Live Team Capacity
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      10-minute work diary captures, idle & sleep detection, workload heatmaps, and scoped client channels.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/apps/collabix"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Explore Collabix</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {collabix.productWebsite && (
                  <a
                    href={collabix.productWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <span>Visit thecollabix.com</span>
                    <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Crisp Preview Frame */}
            <div className="lg:col-span-7">
              <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                <Image
                  src="/images/collabix-showcase-v2.jpg"
                  alt="Collabix — Agency Operations Software & Proof-of-Work Time Tracking Preview"
                  width={1280}
                  height={720}
                  className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                />

                {/* Clickable overlay to Collabix */}
                <Link
                  href="/apps/collabix"
                  className="absolute inset-0 z-10"
                  title="Click to explore Collabix"
                >
                  <span className="sr-only">Explore Collabix details</span>
                </Link>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Live Web & Desktop SaaS · Free forever starter plan
                </span>
                <Link
                  href="/apps/collabix"
                  className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline transition-colors"
                >
                  View case study →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Fourth Featured Product: Replex Engine (Alternating Layout — Image Left, Content Right) */}
        {replex && (
          <div className="mt-16 sm:mt-20 pt-14 sm:pt-18 border-t border-[#E2E6EB]/70 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Crisp Preview Frame */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                <Image
                  src="/images/replex-showcase.svg"
                  alt="Replex Engine — Lead Email Automation for IT Agencies Preview"
                  width={1600}
                  height={900}
                  className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                />

                {/* Clickable overlay to Replex Engine */}
                <Link
                  href="/apps/replex-engine"
                  className="absolute inset-0 z-10"
                  title="Click to explore Replex Engine"
                >
                  <span className="sr-only">Explore Replex Engine details</span>
                </Link>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  No-code AI lead workflows · Free to start, no card required
                </span>
                <Link
                  href="/apps/replex-engine"
                  className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline transition-colors"
                >
                  View case study →
                </Link>
              </div>
            </div>

            {/* Right Column: App Information, Features & CTAs */}
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#023CF8]/10 text-[#023CF8] border border-[#023CF8]/25 text-[11px] font-semibold tracking-wide uppercase mb-3">
                  <span>Web SaaS · IT Agencies & Shopify Partners</span>
                </div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-sm shrink-0 border border-[#E2E6EB] bg-white">
                    <Image
                      src="/images/replex-icon.svg"
                      alt="Replex Engine Logo"
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily:
                          '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                      }}
                      className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                    >
                      Replex Engine
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      AI Email & Lead Reply Automation
                    </span>
                  </div>
                </div>

                <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                  Automate your lead replies and never miss a lead again. Build visual no-code flows to detect AI intent, reply to prospects in seconds, apply smart delays, and automate follow-ups.
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Instant AI Replies & Intent Detection
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Connect your lead inbox, detect project urgency and context, and deliver contextual replies in seconds.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Visual Flows & Automated Follow-Ups
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Apply smart delays and run multi-step follow-up sequences that auto-stop the moment a lead responds.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/apps/replex-engine"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Explore Replex Engine</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {replex.productWebsite && (
                  <a
                    href={replex.productWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <span>Visit replexengine.com</span>
                    <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Fifth Featured Product: SpeedifyAI (Alternating Layout — Content Left, Preview Right) */}
        {speedify && (
          <div className="mt-16 sm:mt-20 pt-14 sm:pt-18 border-t border-[#E2E6EB]/70 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: App Information, Features & CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#023CF8]/10 text-[#023CF8] border border-[#023CF8]/25 text-[11px] font-semibold tracking-wide uppercase mb-3">
                  <span>Shopify App · AI Page Speed & SEO</span>
                </div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-sm shrink-0 border border-[#E2E6EB] bg-[#050C1A]">
                    <Image
                      src="/images/speedifyai-icon.png"
                      alt="SpeedifyAI: Boost SEO & Speed Logo"
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily:
                          '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                      }}
                      className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                    >
                      SpeedifyAI
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Boost SEO & Speed for Shopify Stores
                    </span>
                  </div>
                </div>

                <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                  Boost your Shopify store speed instantly with AI. Run instant mobile and desktop speed tests, get personalized AI recommendations, and automatically optimize images, scripts, and apps—no coding needed.
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Instant Speed Tests & AI Smart Recommendations
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Run real-time mobile & desktop diagnostics and automatically optimize images, scripts, and third-party apps.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Faster Shopify Store, Higher Sales & SEO
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Deliver smooth storefront navigation, stronger Core Web Vitals, and higher add-to-cart engagement.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/apps/speedifyai"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Explore SpeedifyAI</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {speedify.shopifyStoreUrl && (
                  <a
                    href={speedify.shopifyStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <span>Install on Shopify</span>
                    <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Crisp Preview Frame */}
            <div className="lg:col-span-7">
              <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                <Image
                  src="/images/speedifyai-showcase.svg"
                  alt="SpeedifyAI: Boost SEO & Speed — AI Shopify Page Speed Optimizer Preview"
                  width={1600}
                  height={900}
                  className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                />

                {/* Clickable overlay to SpeedifyAI */}
                <Link
                  href="/apps/speedifyai"
                  className="absolute inset-0 z-10"
                  title="Click to explore SpeedifyAI"
                >
                  <span className="sr-only">Explore SpeedifyAI details</span>
                </Link>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Live on Shopify App Store · Zero coding needed
                </span>
                <Link
                  href="/apps/speedifyai"
                  className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline transition-colors"
                >
                  View case study →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Sixth Featured Product: AI Vision Audit (Alternating Layout — Preview Left, Content Right) */}
        {aiVisionAudit && (
          <div className="mt-16 sm:mt-20 pt-14 sm:pt-18 border-t border-[#E2E6EB]/70 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Crisp Preview Frame */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="group relative rounded-[14px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(2,60,248,0.1)] transition-all duration-300">
                <Image
                  src="/images/aivisionaudit-showcase.svg"
                  alt="AI Vision Audit — Shopify Store SEO, Speed & Schema Audit Platform Preview"
                  width={1600}
                  height={900}
                  className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
                />

                {/* Clickable overlay to AI Vision Audit */}
                <Link
                  href="/apps/aivisionaudit"
                  className="absolute inset-0 z-10"
                  title="Click to explore AI Vision Audit"
                >
                  <span className="sr-only">Explore AI Vision Audit details</span>
                </Link>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                  Free store audit · 258 checks · No Shopify admin access needed
                </span>
                <Link
                  href="/apps/aivisionaudit"
                  className="font-medium text-slate-700 hover:text-[#023CF8] hover:underline transition-colors"
                >
                  View case study →
                </Link>
              </div>
            </div>

            {/* Right Column: App Information, Features & CTAs */}
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#023CF8]/10 text-[#023CF8] border border-[#023CF8]/25 text-[11px] font-semibold tracking-wide uppercase mb-3">
                  <span>Web SaaS · Shopify Store Audit &amp; Schema</span>
                </div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-sm shrink-0 border border-[#E2E6EB] bg-white">
                    <Image
                      src="/images/aivisionaudit-icon.svg"
                      alt="AI Vision Audit Logo"
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily:
                          '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                      }}
                      className="text-2xl sm:text-3xl font-[600] text-[#050C1A] tracking-[-0.02em]"
                    >
                      AI Vision Audit
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Shopify SEO, Speed, AI Search &amp; JSON-LD Platform
                    </span>
                  </div>
                </div>

                <p className="text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                  Find out what&apos;s stopping your Shopify store from selling. Run 258 automated speed, SEO, accessibility, and AI search checks with clear Shopify fix steps and instant JSON-LD schema validation.
                </p>
              </div>

              {/* Core Features */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      258 SEO, Core Web Vitals &amp; AI Search Checks
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Audit mobile load speed, Google &amp; ChatGPT search visibility, sitemaps, and prioritized Shopify fix guides.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#023CF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-[600] text-[#050C1A]">
                      Instant JSON-LD Schema Generator &amp; Validator
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                      Generate and validate Google-compliant structured data for products, FAQs, organizations, articles, and local businesses.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/apps/aivisionaudit"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Explore AI Vision Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {aiVisionAudit.productWebsite && (
                  <a
                    href={aiVisionAudit.productWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-4 py-2.5 rounded-[8px] shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <span>Visit aivisionaudit.com</span>
                    <ExternalLink className="w-4 h-4 text-[#023CF8]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
