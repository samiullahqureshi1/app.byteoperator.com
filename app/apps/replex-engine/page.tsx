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
  Mail,
} from "lucide-react";

const REPLEX_URL = "https://replexengine.com/";

export const metadata: Metadata = {
  title: "Replex Engine — Automate Your Lead Replies. Never Miss a Lead Again.",
  description:
    "AI email and lead reply automation built for IT agencies and Shopify Partners. Build visual no-code flows to detect intent, reply in seconds, apply delays, and automate follow-ups.",
  alternates: {
    canonical: `${siteConfig.url}/apps/replex-engine`,
  },
  openGraph: {
    title: "Replex Engine — AI Lead Reply Automation for IT Agencies",
    description:
      "Capture, understand, and reply to every agency lead in seconds. Visual no-code workflows, AI intent detection, smart delays, and automated follow-ups.",
    url: `${siteConfig.url}/apps/replex-engine`,
  },
};

export default function ReplexEnginePage() {
  const app = appsData.find((a) => a.slug === "replex-engine");

  if (!app) {
    notFound();
  }

  // Schema.org SoftwareApplication JSON-LD
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Replex Engine",
    operatingSystem: "Web",
    applicationCategory: "BusinessApplication",
    description:
      "AI-powered email and lead reply automation platform for IT agencies and Shopify Partners. Build visual automation flows to reply to leads instantly, apply delays, and automate follow-ups without writing code.",
    url: `${siteConfig.url}/apps/replex-engine`,
    sameAs: REPLEX_URL,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      description: "Get started for free. No credit card required.",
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
          <span className="text-[#050C1A] font-medium">Replex Engine</span>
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
                    Web SaaS · Email Automation
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-[6px]">
                  IT Agencies & Shopify Partners
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-1 rounded-[6px] inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#023CF8]" />
                  Never Miss a Lead Again
                </span>
              </div>

              {/* Title with Official Replex Engine Logo */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden shadow-xs shrink-0 border border-[#E2E6EB] bg-white">
                  <Image
                    src="/images/replex-icon.svg"
                    alt="Replex Engine Official Logo"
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
                    className="text-3xl sm:text-5xl lg:text-6xl font-[600] text-[#050C1A] tracking-[-0.03em] leading-tight"
                  >
                    Replex Engine
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-slate-500 mt-1">
                    Automate Your Lead Replies. Never Miss a Lead Again.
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
                Turn Your Agency Inbox Into an Automated 24/7 Sales Workflow.
              </h2>

              {/* Description */}
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Replex Engine is a dedicated email and lead reply automation platform engineered for IT agencies and Shopify Partners. Build visual automation flows to capture inbound inquiries, detect customer intent and urgency with AI, reply in seconds, and run timed follow-up sequences—without writing a single line of code.
                </p>
                <p>
                  Whether a high-value prospect reaches out from the United States, United Kingdom, Germany, Canada, or Australia while your sales team is asleep, Replex Engine responds immediately with the right context and keeps every deal warm.
                </p>
              </div>

              {/* Quick Feature Checks */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  No-code workflows
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Instant AI replies
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Automated follow-ups
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={REPLEX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Visit replexengine.com</span>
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
                    src="/images/replex-showcase.svg"
                    alt="Replex Engine — Lead Reply Automation & Active Agency Scenario"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Active Agency Lead Pipeline · Instant AI Replies
                  </span>
                  <span className="font-medium text-slate-700">replexengine.com</span>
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
                Slow Replies Cost IT Agencies Their Best Deals.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  When a merchant or enterprise buyer submits a project inquiry through the Shopify Partners directory or an agency contact form, they almost always message three to five agencies at once. The agency that replies first with relevant context wins the discovery call.
                </p>
                <p>
                  Yet busy founders and delivery leads are buried in client sprints, meetings, and timezone gaps. Leads sit unread in shared inboxes for hours—and forgotten follow-ups silently leak pipeline revenue every week.
                </p>
              </div>

              <div className="pt-4 border-t border-[#F1F3F6] space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Agency sales bottlenecks Replex Engine eliminates:
                </h3>
                <div className="space-y-2.5">
                  {[
                    "High-intent inbound inquiries sitting unread overnight across international timezones.",
                    "Generic auto-responders that feel robotic and fail to answer the prospect's real scope.",
                    "Sales teams forgetting to send Day 2 and Day 5 follow-ups after an initial reply.",
                    "Zero visibility into reply speed, lead quality score, or scenario completion rates.",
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
                    src="/images/replex-01-challenge.svg"
                    alt="Replex Engine Challenge — Slow Inbox Replies vs Instant AI Automation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    The Challenge · Speed-to-Lead Gap
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 02: INBOX CAPTURE & AI INTENT (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/replex-02-inbox-capture.svg"
                    alt="Replex Engine Inbox Capture & AI Intent Detection"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Inbox & AI · Real-Time Intent & Lead Scoring
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Zero Code Setup</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                02 — Inbox Capture & AI Intent
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Capture, Understand, and Qualify Every Lead in Minutes.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Connect your agency lead inbox or forwarding address in minutes. The instant an inquiry arrives, Replex Engine reads the message context, classifies the service requested, evaluates urgency, and assigns an automatic lead score.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  {
                    title: "Connect Any Lead Inbox",
                    desc: "Sync Shopify Partner notifications, contact forms, or dedicated sales aliases effortlessly.",
                  },
                  {
                    title: "AI Intent Classification",
                    desc: "Distinguishes Shopify Plus migrations, custom web apps, retainers, and support inquiries.",
                  },
                  {
                    title: "Urgency & Lead Scoring",
                    desc: "Scores every prospect (e.g., 92% match) based on timeline, budget signals, and service fit.",
                  },
                  {
                    title: "Automatic Template Routing",
                    desc: "Triggers the exact scenario matching the prospect's project type and region.",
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
            CHAPTER 03: NO-CODE VISUAL FLOWS (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                03 — Visual Automation Builder
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Build Visual Automation Flows — Without Writing Code.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Every IT agency has its own qualification playbook. Replex Engine replaces rigid email rules with an intuitive visual workflow builder where founders and operations leads can map triggers, AI intent branches, instant replies, and timed delays in minutes.
                </p>
                <p>
                  Launch separate flows for high-budget enterprise RFPs, Shopify theme builds, or ongoing development retainers—and toggle scenarios live with one click.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {[
                  "Drag-and-drop visual nodes: Trigger → AI Intent → Instant Reply → Smart Delay → Follow-Up.",
                  "Conditional routing based on lead score, service type, or client geography.",
                  "Zero engineering maintenance or fragile Zapier webhooks required.",
                  "Real-time scenario status tracking from Lead Captured through Won.",
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                    <Check className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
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
                    src="/images/replex-03-visual-flows.svg"
                    alt="Replex Engine No-Code Visual Automation Workflow Builder"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Visual Flows · No-Code Lead Builder
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">One-Click Publish</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 04: INSTANT AI REPLIES (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/replex-04-ai-replies.svg"
                    alt="Replex Engine Instant Contextual AI Replies in 18 Seconds"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Instant AI Replies · Contextual Agency Responses
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">18s Response Time</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                04 — Instant AI Replies
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Reply in Seconds With Tailored, Human-Quality Context.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Unlike blunt "we received your message" tickets, Replex Engine drafts and delivers thoughtful responses tailored to the exact project scope, attaching matching portfolio links and direct discovery-call booking slots.
              </p>

              <div className="space-y-3 pt-1">
                {[
                  {
                    title: "Context-Aware Personalization",
                    desc: "References the prospect's name, platform, and project goals naturally inside the very first email.",
                  },
                  {
                    title: "Instant Calendar & Portfolio Delivery",
                    desc: "Gets relevant case studies and scoping-call availability into the prospect's inbox while intent is highest.",
                  },
                  {
                    title: "24/7 Speed-to-Lead Advantage",
                    desc: "Engages international leads in seconds even when your agency team is offline.",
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
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 05: SMART DELAYS & FOLLOW-UPS (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                05 — Smart Delays & Follow-Up Sequences
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Send the Right Email at the Perfect Time.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Most agency deals aren&apos;t won on the first email—they&apos;re won on consistent, well-timed follow-ups. Replex Engine lets you schedule smart delays (48 hours, 5 days, or custom business windows) that keep your agency top of mind.
                </p>
                <p>
                  The moment a prospect replies or books a call, Replex Engine automatically pauses the remaining steps so you never send an awkward follow-up to an active conversation.
                </p>
              </div>

              <div className="pt-2 text-[13px] text-slate-600 leading-relaxed border-l-2 border-[#023CF8]/80 pl-3.5">
                Designed for global agency growth—delivering reliable, timezone-aware lead coverage across the United States, United Kingdom, Germany, Canada, Australia, and beyond.
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/replex-05-followups.svg"
                    alt="Replex Engine Smart Delays & Automated Multi-Step Follow-Ups"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Automated Follow-Ups · Auto-Stop on Reply
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Multi-Step Sequences</span>
                </div>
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
              Built by ByteOperator Apps · Lead Automation SaaS
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Never Miss a High-Value Agency Lead Again.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Get started for free on Replex Engine—no credit card required. Connect your lead inbox, build visual flows, and reply to every prospect in seconds.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={REPLEX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Start Free at replexengine.com</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <ContactUsButton
                label="Contact Us"
                defaultTopic="Replex Engine (Lead Automation SaaS)"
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
