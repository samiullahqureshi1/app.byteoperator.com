import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { ArrowUpRight, ShieldCheck, Mail } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-slate-200 bg-[#F7F8FA] text-slate-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 group focus-visible:outline-none"
            >
              <Image
                src="/images/byteoperator-logo.png"
                alt="ByteOperator"
                width={160}
                height={28}
                className="h-7 w-auto object-contain"
              />
              <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 border border-blue-200/60 px-2 py-0.5 rounded-md shadow-2xs">
                Apps
              </span>
            </Link>
            <p className="text-slate-600 text-sm max-w-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>A dedicated software product division of ByteOperator</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <p className="font-semibold text-xs tracking-wider uppercase text-slate-900">
              Product Navigation
            </p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-blue-600 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/apps"
                  className="hover:text-blue-600 transition-colors"
                >
                  All Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/apps/saleloop"
                  className="hover:text-blue-600 transition-colors inline-flex items-center gap-1.5"
                >
                  SaleLoop
                  <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.2 rounded font-medium">
                    Featured
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-blue-600 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="hover:text-blue-600 transition-colors"
                >
                  Support & Help
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Company */}
          <div className="space-y-3">
            <p className="font-semibold text-xs tracking-wider uppercase text-slate-900">
              Ecosystem & Legal
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href={siteConfig.parentCompany.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                >
                  ByteOperator Services
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.saleLoopSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors inline-flex items-center gap-1"
                >
                  SaleLoop Website
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-blue-600 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-blue-600 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.supportEmail}`}
                  className="hover:text-blue-600 transition-colors inline-flex items-center gap-1 text-slate-500"
                >
                  <Mail className="w-3 h-3" />
                  {siteConfig.contact.supportEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} ByteOperator. All rights reserved.</p>
          <p className="text-slate-400">
            ByteOperator Apps is an independent software division. Shopify is a registered trademark of Shopify Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
