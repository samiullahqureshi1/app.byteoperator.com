"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative mt-8 sm:mt-12 bg-[#050C1A] text-slate-400 rounded-t-[36px] sm:rounded-t-[48px] lg:rounded-t-[56px] border-t border-slate-800/80 shadow-[0_-8px_40px_rgba(5,12,26,0.18)] overflow-hidden">
      {/* Subtle top edge royal cobalt ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-24 bg-gradient-to-b from-[#023CF8]/15 via-white/5 to-transparent blur-2xl pointer-events-none" />

      <div className="relative z-10 w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-14 pb-12 sm:pt-18 sm:pb-14">
        {/* Top Multi-Column Structure Matching Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 sm:pb-16 border-b border-slate-800/80">
          {/* Left Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center group focus-visible:outline-none"
            >
              <Image
                src="/images/byteoperator-apps-logo.png"
                alt="ByteOperator Apps"
                width={180}
                height={36}
                className="h-7 sm:h-8 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity"
              />
            </Link>

            <p className="text-[13px] sm:text-[14px] text-slate-400 leading-relaxed max-w-sm font-normal">
              Thoughtfully engineered Shopify applications designed to simplify store operations, boost sales, and create better shopping experiences.
            </p>

            <div className="pt-1 space-y-2.5">
              <a
                href="mailto:info@byteoperator.com"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 bg-white/10 border border-white/15 hover:bg-white/15 px-3 py-1.5 rounded-[6px] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>info@byteoperator.com</span>
              </a>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#023CF8]" />
                <span>Software product division of ByteOperator</span>
              </div>
            </div>
          </div>

          {/* Right Navigation Columns (5 Distinct Structure Columns) */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
            {/* Column 1: Applications */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-white tracking-tight">
                Applications
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-400 font-normal">
                <li>
                  <Link
                    href="/apps/saleloop"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-slate-300">SaleLoop</span>
                    <span className="text-[10px] bg-[#023CF8]/15 text-[#023CF8] font-medium px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/30">
                      Featured
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/countless-options"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-slate-300">Countless Options</span>
                    <span className="text-[10px] bg-[#023CF8]/15 text-[#023CF8] font-medium px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/30">
                      Shopify
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/speedifyai"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-slate-300">SpeedifyAI</span>
                    <span className="text-[10px] bg-[#023CF8]/15 text-[#40AAF8] font-medium px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/30">
                      SEO & Speed
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/collabix"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-slate-300">Collabix</span>
                    <span className="text-[10px] bg-white/10 text-slate-200 font-medium px-1.5 py-0.5 rounded-[4px] border border-white/15">
                      SaaS
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/replex-engine"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-slate-300">Replex Engine</span>
                    <span className="text-[10px] bg-[#023CF8]/15 text-[#40AAF8] font-medium px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/30">
                      Lead AI
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/aivisionaudit"
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-slate-300">AI Vision Audit</span>
                    <span className="text-[10px] bg-[#023CF8]/15 text-[#40AAF8] font-medium px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/30">
                      SEO Audit
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="hover:text-white transition-colors text-slate-300 font-medium pt-1 block"
                  >
                    All Products →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Solutions */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-white tracking-tight">
                Solutions
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-400 font-normal">
                <li>
                  <Link
                    href="/solutions#aov"
                    className="hover:text-white transition-colors"
                  >
                    Higher Order Value
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions#subscriptions"
                    className="hover:text-white transition-colors"
                  >
                    Recurring Revenue
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions#consolidation"
                    className="hover:text-white transition-colors"
                  >
                    App Consolidation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions#performance"
                    className="hover:text-white transition-colors"
                  >
                    Native Checkout Sync
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions"
                    className="hover:text-white transition-colors text-slate-300 font-medium pt-1 block"
                  >
                    All Solutions →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: For Merchants */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-white tracking-tight">
                For Merchants
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-400 font-normal">
                <li>
                  <span className="text-slate-400 block">
                    Shopify Partner Stores
                  </span>
                </li>
                <li>
                  <span className="text-slate-400 block">
                    Development Stores
                  </span>
                </li>
                <li>
                  <span className="text-slate-400 block">
                    Native Shopify Checkout
                  </span>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="hover:text-white transition-colors"
                  >
                    Setup Guidance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="hover:text-white transition-colors"
                  >
                    FAQ & Help Center
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Company */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-white tracking-tight">
                Company
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-400 font-normal">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About ByteOperator
                  </Link>
                </li>
                <li>
                  <a
                    href={siteConfig.parentCompany.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>Parent Company</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="hover:text-white transition-colors"
                  >
                    Support & Help
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:info@byteoperator.com"
                    className="hover:text-white transition-colors"
                  >
                    Contact Team
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Legal & Policies */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-white tracking-tight">
                Legal & Policies
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-400 font-normal">
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-white transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <span className="text-slate-400 block text-xs leading-normal">
                    Shopify App Review Disclosure
                  </span>
                </li>
                <li>
                  <span className="text-slate-400 block text-xs leading-normal">
                    Merchant Data Protection
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} ByteOperator. All rights reserved.</p>
          <p className="text-slate-500 text-center sm:text-right">
            ByteOperator Apps is an independent software product division. Shopify is a registered trademark of Shopify Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
