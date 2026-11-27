"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative mt-8 sm:mt-12 bg-white rounded-t-[28px] sm:rounded-t-[36px] border-t border-[#E2E6EB] shadow-[0_-4px_30px_rgba(0,0,0,0.02)] overflow-hidden">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-14 pb-12 sm:pt-18 sm:pb-14">
        {/* Top Multi-Column Structure Matching Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 sm:pb-16 border-b border-[#F1F3F6]">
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
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </Link>

            <p className="text-[13px] sm:text-[14px] text-slate-500 leading-relaxed max-w-sm font-normal">
              Thoughtfully engineered Shopify applications designed to simplify store operations, boost sales, and create better shopping experiences.
            </p>

            <div className="pt-1 space-y-2.5">
              <a
                href="mailto:info@byteoperator.com"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 bg-[#F7F8FA] border border-[#E2E6EB] hover:border-slate-300 px-3 py-1.5 rounded-[6px] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>info@byteoperator.com</span>
              </a>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Software product division of ByteOperator</span>
              </div>
            </div>
          </div>

          {/* Right Navigation Columns (5 Distinct Structure Columns) */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
            {/* Column 1: Applications */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-[#111319] tracking-tight">
                Applications
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-500 font-normal">
                <li>
                  <Link
                    href="/apps/saleloop"
                    className="hover:text-[#111319] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>SaleLoop</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 font-medium px-1.5 py-0.5 rounded-[4px] border border-emerald-200/60">
                      Featured
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/saleloop"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Quantity Discounts
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/saleloop"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Subscribe & Save
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Volume Breaks
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="hover:text-[#111319] transition-colors text-slate-700 font-medium pt-1 block"
                  >
                    Apps Directory →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Solutions */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-[#111319] tracking-tight">
                Solutions
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-500 font-normal">
                <li>
                  <Link
                    href="/apps/saleloop"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Higher Order Value
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps/saleloop"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Recurring Revenue
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Checkout Sync
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Self-Service Portal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apps"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Store Automation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: For Merchants */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-[#111319] tracking-tight">
                For Merchants
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-500 font-normal">
                <li>
                  <span className="text-slate-600 block">
                    Shopify Partner Stores
                  </span>
                </li>
                <li>
                  <span className="text-slate-600 block">
                    Development Stores
                  </span>
                </li>
                <li>
                  <span className="text-slate-600 block">
                    Native Shopify Checkout
                  </span>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Setup Guidance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="hover:text-[#111319] transition-colors"
                  >
                    FAQ & Help Center
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Company */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-[#111319] tracking-tight">
                Company
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-500 font-normal">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#111319] transition-colors"
                  >
                    About ByteOperator
                  </Link>
                </li>
                <li>
                  <a
                    href={siteConfig.parentCompany.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#111319] transition-colors inline-flex items-center gap-1"
                  >
                    <span>Parent Company</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.saleLoopSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#111319] transition-colors inline-flex items-center gap-1"
                  >
                    <span>SaleLoop Website</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Support & Help
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:info@byteoperator.com"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Contact Team
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 5: Legal & Policies */}
            <div className="space-y-3.5">
              <h4 className="text-[13px] font-[600] text-[#111319] tracking-tight">
                Legal & Policies
              </h4>
              <ul className="space-y-2 text-[13px] text-slate-500 font-normal">
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-[#111319] transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <span className="text-slate-500 block text-xs leading-normal">
                    Shopify App Review Disclosure
                  </span>
                </li>
                <li>
                  <span className="text-slate-500 block text-xs leading-normal">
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
          <p className="text-slate-400 text-center sm:text-right">
            ByteOperator Apps is an independent software product division. Shopify is a registered trademark of Shopify Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
