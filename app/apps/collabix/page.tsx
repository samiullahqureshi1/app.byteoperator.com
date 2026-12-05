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
  Monitor,
} from "lucide-react";

const COLLABIX_URL = "https://thecollabix.com/";

export const metadata: Metadata = {
  title: "Collabix — Agency Operations Software & Time Tracking",
  description:
    "Run projects, track time with automated desktop proof of work, balance team capacity heatmaps, and collaborate with clients in real time—all in one agency operations platform.",
  alternates: {
    canonical: `${siteConfig.url}/apps/collabix`,
  },
  openGraph: {
    title: "Collabix — Agency Operations & Proof-of-Work Time Tracking SaaS",
    description:
      "The all-in-one Web & Desktop agency operations platform built by ByteOperator. Kanban boards, Collabix AI & MCP agents, desktop proof-of-work diaries, and team capacity heatmaps.",
    url: `${siteConfig.url}/apps/collabix`,
  },
};

export default function CollabixPage() {
  const app = appsData.find((a) => a.slug === "collabix");

  if (!app) {
    notFound();
  }

  // Schema.org SoftwareApplication JSON-LD
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Collabix",
    operatingSystem: "Web, macOS, Windows, Linux",
    applicationCategory: "BusinessApplication",
    description:
      "All-in-one agency operations platform to manage client deliverables, capture desktop proof-of-work screenshots, balance workload heatmaps, and collaborate in real time without tool sprawl.",
    url: `${siteConfig.url}/apps/collabix`,
    sameAs: COLLABIX_URL,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      description: "Free forever starter plan available. No credit card required.",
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
          <span className="text-[#050C1A] font-medium">Collabix</span>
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
                    Web & Desktop SaaS
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-[6px]">
                  Independent Product
                </span>
                <span className="text-xs font-medium text-[#023CF8] bg-[#023CF8]/[0.08] border border-[#023CF8]/20 px-2.5 py-1 rounded-[6px] inline-flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5 text-[#023CF8]" />
                  Web + Desktop Time Tracker
                </span>
              </div>

              {/* Title with High-Res Logo */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden shadow-xs shrink-0">
                  <Image
                    src="/images/collabix-icon.png"
                    alt="Collabix Icon"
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
                    Collabix
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-slate-500 mt-1">
                    Agency Operations Software & Time Tracking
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
                Run Projects. Track Time With Proof of Work. Manage Team Capacity.
              </h2>

              {/* Description */}
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Collabix is an all-in-one agency operations platform engineered by ByteOperator for software studios, creative agencies, and distributed delivery teams. Unlike our Shopify storefront apps, Collabix is a standalone Web & Desktop SaaS workspace.
                </p>
                <p>
                  It brings client deliverables, Kanban sprint boards, AI & Model Context Protocol (MCP) project scaffolding, lightweight desktop proof-of-work time tracking, live team capacity heatmaps, and dedicated client channels together—eliminating tool sprawl.
                </p>
              </div>

              {/* Quick Highlights */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Free forever starter plan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Desktop tracker & 10-min work diary
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#023CF8]" />
                  Collabix AI & MCP agents
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={COLLABIX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
                >
                  <span>Visit thecollabix.com</span>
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
                    src="/images/collabix-showcase-v2.jpg"
                    alt="Collabix — Agency Operations Software & Time Tracking Showcase"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-4 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Live Web App & Desktop Proof-of-Work Tracker
                  </span>
                  <span className="font-medium text-slate-700">thecollabix.com</span>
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
                Running an Agency Shouldn&apos;t Require Five Disconnected Tools.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Most growing agencies juggle a Kanban board for tasks, a standalone timer for hours, a spreadsheet for weekly team capacity, and separate chat apps for client updates. Because none of these tools share live state, agency owners are forced into constant status check-ins.
                </p>
                <p>
                  When tracked time is disconnected from project milestones and bandwidth heatmaps, retainer budgets silently overrun, key engineers burn out, and clients question invoices due to a lack of transparent work visibility.
                </p>
              </div>

              <div className="pt-4 border-t border-[#F1F3F6] space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Core operational bottlenecks Collabix eliminates:
                </h3>
                <div className="space-y-2.5">
                  {[
                    "Fragmented subscriptions across task boards, time trackers, spreadsheets, and client chat.",
                    "Blind spots around who is overloaded vs. who has open weekly bandwidth.",
                    "Time-consuming status meetings and manual timesheet exports to justify billable retainers.",
                    "Client approvals and design assets buried inside scattered email threads and DMs.",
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
                    src="/images/collabix-01-challenge.svg"
                    alt="Collabix Challenge — Eliminating Agency Tool Sprawl"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    The Challenge · Fragmented Agency Stack
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 02: AGENCY COMMAND CENTER (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/collabix-02-command-center-v2.jpg"
                    alt="Collabix Agency Command Center Dashboard"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Command Center · Live Operational KPIs
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Daily · Weekly · Monthly</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                02 — Agency Command Center
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Every Active Project, Logged Hour, and Team Metric in One View.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                The Collabix Home workspace gives agency founders and operations leads an immediate pulse across their entire studio—customizable across daily, weekly, monthly, or yearly horizons.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  {
                    title: "Live Studio KPIs",
                    desc: "Instant readouts of active projects, open tasks, total logged hours, and available capacity.",
                  },
                  {
                    title: "Project Status & Milestones",
                    desc: "Visual breakdowns across In Progress, Planning, On Hold, and Completed engagements.",
                  },
                  {
                    title: "5-Week Task Velocity",
                    desc: "Compare created vs. completed deliverables week over week to spot bottlenecks early.",
                  },
                  {
                    title: "Upcoming Tasks & Activity",
                    desc: "Priority-tagged deadlines paired with a real-time stream of updates, comments, and files.",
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
            CHAPTER 03: KANBAN, MILESTONES & AI / MCP (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                03 — Structured Projects & Collabix AI
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Turn Client Scopes Into Actionable Project Plans in Seconds.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Organize client engagements with agile Kanban boards, custom stage pipelines, sprint milestones, subtasks, checklists, and client intake forms—all natively wired into your tracked hours.
                </p>
                <p>
                  Built-in <strong>Collabix AI and Model Context Protocol (MCP) agents</strong> assist project leads in scaffolding structured checklists, milestone roadmaps, and daily task plans directly from client scopes in seconds.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {[
                  "Agile Kanban boards with custom columns, subtasks, priority labels, and checklists.",
                  "Sprint milestone timelines linked directly to tracked billable hours and retainer balances.",
                  "Collabix AI & MCP agent integration for instant scope-to-roadmap scaffolding.",
                  "Real-time budget updates the moment team members log time from the desktop app.",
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
                    src="/images/collabix-03-projects-ai-v2.jpg"
                    alt="Collabix Kanban Boards, Milestones & Collabix AI / MCP Agent"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Projects & AI · Kanban + MCP Scaffolding
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Sprint Pipelines</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 04: DESKTOP TRACKER & PROOF OF WORK (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/collabix-04-time-proof-v2.svg"
                    alt="Collabix Desktop Time Tracker & 10-Minute Work Diary Proof of Work"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Time Tracking · Automated Proof of Work
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Desktop App Sync</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                04 — Desktop Time Tracking & Proof of Work
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                100% Client Billing Confidence Without Manual Reports.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Team members track hours directly inside the lightweight Collabix Desktop App—automatically building a transparent, verifiable Work Diary that eliminates billing friction with agency clients.
              </p>

              <div className="space-y-3 pt-1">
                {[
                  {
                    title: "Lightweight Desktop Tracker",
                    desc: "Start, pause, and switch project tasks in one click with zero workflow drag.",
                  },
                  {
                    title: "10-Minute Proof-of-Work Screenshots",
                    desc: "Automated visual captures paired with real activity percentages inside a structured Work Diary.",
                  },
                  {
                    title: "Idle & Sleep Detection + Overtime Tracking",
                    desc: "Automatically detects inactivity or computer sleep so clients are billed fairly and overtime stays visible.",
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
            CHAPTER 05: LIVE TEAM CAPACITY & HEATMAPS (CONTENT LEFT, IMAGE RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                05 — Team Capacity & Workload Heatmaps
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Know Who Has Capacity & Catch Burnout Risks in Real Time.
              </h2>
              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  Live bandwidth heatmaps and weekly schedule allocations show exactly how many hours each team member is booked against their capacity—flagging <strong>At Capacity</strong> and <strong>Overloaded</strong> members immediately.
                </p>
                <p>
                  Project leads can rebalance deliverables, protect retainer profitability, and detect overdue milestones well before they impact client delivery.
                </p>
              </div>

              <div className="pt-2 text-[13px] text-slate-600 leading-relaxed border-l-2 border-[#023CF8]/80 pl-3.5">
                Every logged desktop minute updates member utilization percentages and retainer budget health automatically—zero manual spreadsheet maintenance.
              </div>
            </div>

            {/* Right: Image Frame */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/collabix-05-capacity-v2.svg"
                    alt="Collabix Team Capacity & Live Workload Heatmap"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Team Capacity · Utilization & Retainer Health
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Real-Time Sync</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            CHAPTER 06: CLIENT COLLABORATION & CHANNELS (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Image Frame */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] hover:border-[#023CF8]/40 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/collabix-06-collaboration-v2.svg"
                    alt="Collabix Client Collaboration, Project Channels & Role-Based Permissions"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Communication · Scoped Client Channels
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Role-Based Access</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block">
                06 — Client Collaboration & Project Channels
              </span>
              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Keep Teams and Clients Aligned in Real Time.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed font-normal">
                Invite clients and external guests directly into dedicated project channels with granular role-based permissions. Files, design feedback, milestone approvals, and verified work diaries live right alongside the project itself.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  "Dedicated project channels (#website-redesign, #brand-campaign) & direct team messaging.",
                  "Granular role-based access separating Agency Owners, Team Members, and Client Guests.",
                  "File uploads, milestone comments, and deliverable approvals kept inside full project context.",
                  "Transparent proof-of-work sharing that replaces unnecessary weekly status meetings.",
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
            CHAPTER 07: COMPLETE PLATFORM CAPABILITIES MATRIX
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              07 — Platform Architecture
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
            >
              Four Connected Pillars in One Operations Suite.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                pillar: "Projects & Tasks",
                items: [
                  "Tasks & Subtasks",
                  "Sprint Milestones",
                  "Kanban Project Boards",
                  "Structured Checklists",
                  "Client Intake Forms",
                ],
              },
              {
                pillar: "Time Tracking",
                items: [
                  "Lightweight Desktop Tracker",
                  "10-Min Proof Screenshots",
                  "Visual Work Diary",
                  "Idle & Sleep Detection",
                  "Active & Overtime Logs",
                ],
              },
              {
                pillar: "Team Capacity",
                items: [
                  "Live Team Capacity",
                  "Workload Heatmap",
                  "Member Utilization %",
                  "Retainer Budget Health",
                  "Analytics & Reports",
                ],
              },
              {
                pillar: "Communication",
                items: [
                  "Direct Team Chat",
                  "Dedicated Project Channels",
                  "Group Discussions",
                  "Clients & Guest Roles",
                  "Collabix AI & MCP Agents",
                ],
              },
            ].map((col, idx) => (
              <div
                key={idx}
                className="p-6 rounded-[14px] bg-white border border-[#E2E6EB] hover:border-[#023CF8]/40 hover:shadow-xs transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-[600] text-[#050C1A]">{col.pillar}</h3>
                  <span className="text-xs font-mono font-semibold text-[#023CF8]">
                    0{idx + 1}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-[13px] text-[#475569]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            CLOSING BANNER (DEEP MIDNIGHT & ROYAL COBALT MATCHING SITE THEME)
           ========================================================================= */}
        <div className="mt-8 rounded-[20px] sm:rounded-[24px] bg-gradient-to-b from-[#050C1A] via-[#050C1A] to-[#081024] border border-slate-800 p-8 sm:p-14 text-center shadow-[0_20px_60px_-15px_rgba(5,12,26,0.35)] relative overflow-hidden group">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-gradient-to-b from-[#023CF8]/40 via-[#023CF8]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-white">
              Built by ByteOperator Apps · Web & Desktop SaaS
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Bring Structure to Every Agency Project.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Get started on Collabix for free—unify project boards, automated desktop proof-of-work tracking, team capacity heatmaps, and real-time client channels in one workspace.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={COLLABIX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Explore Collabix at thecollabix.com</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <ContactUsButton
                label="Contact Us"
                defaultTopic="Collabix (Web & Desktop SaaS)"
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
