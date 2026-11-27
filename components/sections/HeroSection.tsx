import React from "react";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-[#F7F8FA]">
      {/* Background Subtle SaaS Grid and Radial Glow */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 radial-glow pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Subtle pill badge */}
        <div className="inline-flex items-center gap-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-colors">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-700">
              ByteOperator Software Division
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-xs text-slate-500">Shopify Ecosystem</span>
          </div>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-950 tracking-tight max-w-4xl mx-auto leading-[1.08]">
          Powerful Apps. <br />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 bg-clip-text text-transparent">
            Simpler Commerce.
          </span>
        </h1>

        {/* Hero Supporting Copy */}
        <p className="mt-6 text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          {siteConfig.heroDescription}
        </p>

        {/* Hero CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href={siteConfig.links.primaryCTA.href} size="lg" className="w-full sm:w-auto">
            <span>Explore Our Apps</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>

          <Button
            href={siteConfig.links.secondaryCTA.href}
            variant="outline"
            size="lg"
            isExternal
            className="w-full sm:w-auto"
          >
            <span>About ByteOperator</span>
            <ArrowUpRight className="w-4 h-4 ml-1 text-slate-400" />
          </Button>
        </div>

        {/* Trust Badges / Principles Strip */}
        <div className="mt-16 pt-10 border-t border-slate-100 max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Built for Modern Shopify</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Zero Store Performance Penalties</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Focused on Practical Merchant Growth</span>
          </div>
        </div>
      </div>
    </section>
  );
}
