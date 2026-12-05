import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { ContactUsButton } from "@/components/contact/ContactModalProvider";
import {
  ArrowRight,
  ExternalLink,
  Layers,
  ShieldCheck,
  Zap,
  TrendingUp,
  Clock,
  Check,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — ByteOperator Apps",
  description:
    "Learn about ByteOperator Apps, the dedicated software division of ByteOperator building thoughtful, high-performance SaaS applications for Shopify merchants.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description:
      "Learn about ByteOperator Apps, the software product division of ByteOperator.",
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About ByteOperator Apps",
    description:
      "ByteOperator Apps is the dedicated Shopify SaaS application division of ByteOperator.",
    url: `${siteConfig.url}/about`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      parentOrganization: {
        "@type": "Organization",
        name: siteConfig.parentCompany.name,
        url: siteConfig.parentCompany.url,
      },
    },
  };

  return (
    <div className="relative overflow-hidden py-12 sm:py-16 md:py-20 bg-transparent">
      {/* Royal cobalt ambient illumination at top */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-gradient-to-b from-[#023CF8]/[0.16] via-[#023CF8]/[0.05] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Background dot coordinate pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
                ABOUT BYTEOPERATOR APPS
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
            <span className="text-[#050C1A] block">Thoughtful software engineered</span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              for simpler ecommerce.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-2xl leading-relaxed font-normal">
            ByteOperator Apps is the dedicated Shopify SaaS application division of ByteOperator. We develop focused, reliable applications that empower merchants to grow order values, build predictable recurring subscriber relationships, and eliminate app sprawl.
          </p>
        </div>

        {/* =========================================================================
            2. OUR ORIGIN & PHILOSOPHY (CONTENT LEFT, GRAPHIC RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-[#023CF8]/10 text-[#023CF8] flex items-center justify-center text-xs font-bold">
                  01
                </span>
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase">
                  OUR ORIGIN & PHILOSOPHY
                </span>
              </div>

              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Built on Simplicity, Not App Clutter.
              </h2>

              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  ByteOperator established its software products division with a straightforward premise: modern ecommerce merchants don&apos;t need more bloated apps that inject megabytes of messy scripts into their stores.
                </p>
                <p>
                  They need lean, beautifully architected tools that do essential sales jobs with extraordinary precision. Drawing on software engineering and ecommerce domain expertise, we build software designed from the ground up for the modern Shopify platform.
                </p>
              </div>

              {/* Unboxed Principles */}
              <div className="space-y-4 pt-2">
                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">
                    Performance First
                  </h3>
                  <p className="text-[14px] text-[#5B6376] mt-0.5 leading-relaxed">
                    Zero unnecessary client-side JavaScript libraries. Calculations run server-side via Shopify Functions.
                  </p>
                </div>

                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">
                    Merchant Clarity
                  </h3>
                  <p className="text-[14px] text-[#5B6376] mt-0.5 leading-relaxed">
                    Accessible settings and straightforward configuration controls that any store owner can set up without a developer.
                  </p>
                </div>

                <div>
                  <h3 className="text-[15px] font-[600] text-[#050C1A]">
                    Native Platform Alignment
                  </h3>
                  <p className="text-[14px] text-[#5B6376] mt-0.5 leading-relaxed">
                    100% compliance with Shopify Online Store 2.0, Theme App Extensions, and native customer account portals.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Graphic */}
            <div className="lg:col-span-6">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-02-solution.png"
                    alt="ByteOperator Apps Philosophy and Software Engineering"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                    priority
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#023CF8]" />
                    Software Architecture · Modern Shopify SaaS
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. PARENT COMPANY & FOUNDATION (IMAGE LEFT, CONTENT RIGHT)
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Graphic */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="group relative rounded-[16px] overflow-hidden border border-[#E2E6EB] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/saleloop-05-merchant-experience.png"
                    alt="ByteOperator Parent Company and Engineering Division"
                    fill
                    sizes="(max-width: 1024px) 100vw, 650px"
                    className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5 bg-[#FAFBFC] border-t border-[#E2E6EB] flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Layers className="w-3.5 h-3.5 text-amber-600" />
                    Dedicated SaaS Product Division · ByteOperator
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">1600 × 900</span>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-slate-100 text-slate-700 flex items-center justify-center text-xs font-bold">
                  02
                </span>
                <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase">
                  OUR DIVISION & LINEAGE
                </span>
              </div>

              <h2
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
              >
                Backed by Engineering Heritage.
              </h2>

              <div className="text-[15px] sm:text-[16px] text-[#475569] leading-relaxed space-y-3 font-normal">
                <p>
                  While <strong>ByteOperator</strong> continues to deliver comprehensive software engineering and digital consulting solutions, <strong>ByteOperator Apps</strong> operates specifically as our product division focused on independent, recurring SaaS applications for ecommerce merchants.
                </p>
                <p>
                  This structure gives merchants the best of both worlds: the agility and customer dedication of a focused product team, backed by the deep engineering rigor and stability of an established technology firm.
                </p>
              </div>

              {/* Unboxed Highlights */}
              <div className="space-y-2.5 pt-2">
                {[
                  "Independent product division dedicated exclusively to Shopify merchants.",
                  "Zero outside investor pressure — built for sustainable, long-term software quality.",
                  "Direct access to software engineers for merchant support inquiries.",
                  "Automated regression testing and development-store validation across all updates.",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                    <Check className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Parent Company Link */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <a
                  href={siteConfig.parentCompany.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-black bg-white border border-[#E2E6EB] hover:border-slate-300 px-4 py-2.5 rounded-[8px] shadow-2xs transition-colors"
                >
                  <span>Visit ByteOperator Parent Company</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                <Link
                  href="/apps"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#023CF8] hover:text-[#023CF8] transition-colors"
                >
                  <span>Browse Our App Portfolio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. FOUR PILLARS OF OUR CRAFT
           ========================================================================= */}
        <section className="py-14 sm:py-20 border-t border-[#E2E6EB]/80">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold tracking-wider text-slate-500 uppercase block mb-2">
              HOW WE BUILD
            </span>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-2xl sm:text-4xl font-[600] text-[#050C1A] tracking-[-0.02em] leading-tight"
            >
              Four commitments guiding every product release.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">01</span>
              <h3 className="text-base font-[600] text-[#050C1A]">Purpose First</h3>
              <p className="text-[14px] text-[#5B6376] leading-relaxed">
                We never ship gimmicks or bloated feature sets. Every capability exists to solve a proven ecommerce problem.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">02</span>
              <h3 className="text-base font-[600] text-[#050C1A]">Designed for People</h3>
              <p className="text-[14px] text-[#5B6376] leading-relaxed">
                Software should make everyday work simpler. Interfaces are built to be intuitive without requiring hours of onboarding.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">03</span>
              <h3 className="text-base font-[600] text-[#050C1A]">Built to Evolve</h3>
              <p className="text-[14px] text-[#5B6376] leading-relaxed">
                We continuously maintain, test, and adapt our applications to match the latest Shopify APIs and checkout standards.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400">04</span>
              <h3 className="text-base font-[600] text-[#050C1A]">Transparent Support</h3>
              <p className="text-[14px] text-[#5B6376] leading-relaxed">
                When merchants reach out, they speak directly with the engineers who build and maintain the codebase.
              </p>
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
              Grow Your Store With Us
            </div>
            <h2
              style={{
                fontFamily:
                  '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
              }}
              className="text-3xl sm:text-4xl font-[600] text-white tracking-[-0.02em]"
            >
              Explore our Shopify applications today.
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Discover SaleLoop, our flagship app combining volume discounts and recurring subscriptions, or learn more about our upcoming pipeline.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/apps/saleloop"
                className="inline-flex items-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[14px] font-medium px-6 py-3 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
              >
                <span>Discover SaleLoop</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/apps"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors"
              >
                <span>Browse Apps Directory</span>
              </Link>

              <ContactUsButton
                label="Contact Us"
                showIcon
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-[#050C1A] hover:text-[#023CF8] text-[14px] font-medium px-5 py-3 rounded-[8px] shadow-2xs transition-colors cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
