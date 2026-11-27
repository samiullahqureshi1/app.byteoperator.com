"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import {
  ChevronDown,
  Layers,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  TrendingUp,
  Repeat,
  Zap,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appsDropdownOpen, setAppsDropdownOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);

  const appsDropdownRef = useRef<HTMLDivElement>(null);
  const solutionsDropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        appsDropdownRef.current &&
        !appsDropdownRef.current.contains(event.target as Node)
      ) {
        setAppsDropdownOpen(false);
      }
      if (
        solutionsDropdownRef.current &&
        !solutionsDropdownRef.current.contains(event.target as Node)
      ) {
        setSolutionsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-[#F7F8FA] transition-all duration-200 border-b border-slate-200/80",
        isScrolled ? "bg-[#F7F8FA]/95 backdrop-blur-md shadow-2xs" : ""
      )}
    >
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* 1. Left: Official Brand Logo with integrated 'apps' */}
          <div className="flex items-center shrink-0">
            <Link
              href="/"
              className="flex items-center group focus-visible:outline-none"
            >
              <Image
                src="/images/byteoperator-apps-logo.png"
                alt="ByteOperator Apps"
                width={185}
                height={38}
                className="h-8 sm:h-9 w-auto object-contain"
                priority
              />
            </Link>
          </div>

          {/* 2. Center: Navigation Links (Clean inline links without enclosing box) */}
          <div className="hidden lg:flex items-center">
            <nav className="flex items-center gap-8 text-[14px] font-medium text-[#1e293b]">
              {/* Apps Dropdown */}
              <div className="relative" ref={appsDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setAppsDropdownOpen(!appsDropdownOpen);
                    setSolutionsDropdownOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 transition-colors cursor-pointer select-none outline-none focus:outline-none focus-visible:outline-none",
                    appsDropdownOpen
                      ? "text-[#111319] font-semibold"
                      : "text-[#475569] hover:text-[#111319]"
                  )}
                >
                  <span>Apps</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200 text-[#475569]",
                      appsDropdownOpen && "rotate-180 text-[#111319]"
                    )}
                  />
                </button>

                {/* Dropdown Menu */}
                {appsDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3.5 w-[380px] bg-white rounded-[16px] border border-[#E2E6EB] shadow-[0_20px_48px_-8px_rgba(17,19,25,0.12),0_1px_3px_rgba(17,19,25,0.04)] p-3.5 z-50 animate-in fade-in zoom-in-[0.98] duration-150">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1">
                      Featured Application
                    </div>

                    {/* SaleLoop Flagship Card */}
                    <Link
                      href="/apps/saleloop"
                      onClick={() => setAppsDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E2E6EB] transition-all group w-full"
                    >
                      <div className="relative w-10 h-10 rounded-[8px] overflow-hidden border border-[#E2E6EB] bg-white shadow-2xs shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                        <Image
                          src="/images/saleloop-icon.svg"
                          alt="SaleLoop Icon"
                          width={40}
                          height={40}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-[600] text-slate-900 text-[13px]">
                            SaleLoop
                          </span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-1.5 py-0.5 rounded-[4px] border border-emerald-200/60">
                            Shopify SaaS
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                          Quantity volume discounts & Subscribe & Save recurring orders.
                        </p>
                      </div>
                    </Link>

                    {/* Pipeline Apps */}
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mt-2.5 mb-1.5 px-1">
                      In Development
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between p-2 rounded-[8px] bg-[#F7F8FA] border border-[#E2E6EB]/60 w-full">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                          <span className="text-xs font-medium text-slate-700">
                            Checkout Enhancements & Bundles
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500 bg-white px-1.5 py-0.5 rounded-[4px] border border-slate-200">
                          Engineering
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-[8px] bg-[#F7F8FA] border border-[#E2E6EB]/60 w-full">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          <span className="text-xs font-medium text-slate-700">
                            Merchant Operations Assistant
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500 bg-white px-1.5 py-0.5 rounded-[4px] border border-slate-200">
                          Planning
                        </span>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="-mx-3.5 -mb-3.5 mt-3 px-3.5 py-2.5 rounded-b-[16px] bg-[#F7F8FA] border-t border-[#E2E6EB] flex items-center justify-between">
                      <Link
                        href="/apps"
                        onClick={() => setAppsDropdownOpen(false)}
                        className="text-xs font-semibold text-slate-800 hover:text-black flex items-center gap-1.5 transition-colors"
                      >
                        <span>Explore Full Apps Directory</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] text-slate-400 font-medium">
                        3 Products
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Solutions Dropdown */}
              <div className="relative" ref={solutionsDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setSolutionsDropdownOpen(!solutionsDropdownOpen);
                    setAppsDropdownOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 transition-colors cursor-pointer select-none outline-none focus:outline-none focus-visible:outline-none",
                    solutionsDropdownOpen
                      ? "text-[#111319] font-semibold"
                      : "text-[#475569] hover:text-[#111319]"
                  )}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200 text-[#475569]",
                      solutionsDropdownOpen && "rotate-180 text-[#111319]"
                    )}
                  />
                </button>

                {/* Solutions Dropdown Menu */}
                {solutionsDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3.5 w-[380px] bg-white rounded-[16px] border border-[#E2E6EB] shadow-[0_20px_48px_-8px_rgba(17,19,25,0.12),0_1px_3px_rgba(17,19,25,0.04)] p-3.5 z-50 animate-in fade-in zoom-in-[0.98] duration-150">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1">
                      Ecommerce Capabilities
                    </div>

                    <div className="space-y-1">
                      <Link
                        href="/solutions#aov"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E2E6EB] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-black transition-colors">
                            Volume Discounts & AOV
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Tiered pricing breaks applied automatically at checkout.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/solutions#subscriptions"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E2E6EB] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                          <Repeat className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-black transition-colors">
                            Subscribe & Save Retention
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Recurring delivery frequencies & customer account portal.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/solutions#consolidation"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E2E6EB] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-black transition-colors">
                            App Consolidation
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Combine volume offers & subscriptions in one app.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/solutions#performance"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-2.5 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E2E6EB] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-black transition-colors">
                            Native Checkout Extensibility
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Server-side Shopify Functions with zero storefront drag.
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="-mx-3.5 -mb-3.5 mt-3 px-3.5 py-2.5 rounded-b-[16px] bg-[#F7F8FA] border-t border-[#E2E6EB] flex items-center justify-between">
                      <Link
                        href="/solutions"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="text-xs font-semibold text-slate-800 hover:text-black flex items-center gap-1.5 transition-colors"
                      >
                        <span>Explore All Solutions</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Overview →
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* About Link */}
              <Link
                href="/about"
                className={cn(
                  "hover:text-[#111319] transition-colors",
                  pathname === "/about" ? "text-[#111319] font-semibold" : ""
                )}
              >
                About
              </Link>

              {/* Support Link */}
              <Link
                href="/support"
                className={cn(
                  "hover:text-[#111319] transition-colors",
                  pathname === "/support" ? "text-[#111319] font-semibold" : ""
                )}
              >
                Support
              </Link>
            </nav>
          </div>

          {/* 3. Right: Action Buttons (ByteOperator.com, Explore Apps) */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Secondary link: ByteOperator.com */}
            <a
              href={siteConfig.parentCompany.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-xl hover:bg-slate-200/60 transition-colors"
              title="Visit ByteOperator parent services website"
            >
              <span>ByteOperator.com</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>

            {/* Primary Black Button (SaaSFrame "Get started" style) */}
            <Link
              href="/apps"
              className="bg-slate-950 hover:bg-slate-800 active:bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-[8px] shadow-xs transition-all hover:shadow hover:-translate-y-0.5 select-none"
            >
              Explore Apps
            </Link>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 focus:outline-none cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-[#F7F8FA] px-4 pt-3 pb-6 space-y-4">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60"
            >
              Home
            </Link>
            <Link
              href="/apps"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60"
            >
              Apps Directory
            </Link>
            <Link
              href="/apps/saleloop"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60 pl-6"
            >
              <span>SaleLoop (Shopify)</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-[4px] border border-emerald-200/60">
                Featured
              </span>
            </Link>
            <Link
              href="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60"
            >
              Solutions
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60"
            >
              About
            </Link>
            <Link
              href="/support"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60"
            >
              Support & Help
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <a
              href={siteConfig.parentCompany.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-xs font-semibold text-slate-500 hover:text-slate-800 py-2 inline-flex items-center justify-center gap-1"
            >
              <span>Visit ByteOperator Parent Company</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
