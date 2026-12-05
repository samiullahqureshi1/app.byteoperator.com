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
import { ContactUsButton } from "@/components/contact/ContactModalProvider";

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
        "sticky top-0 z-40 w-full bg-[#F7F8FA]/85 backdrop-blur-md transition-all duration-200 border-b border-[#E2E6EB]/80",
        isScrolled ? "bg-[#F7F8FA]/95 shadow-2xs" : ""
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

                {/* 3-Column Horizontal Mega-Menu Dropdown */}
                {appsDropdownOpen && (
                  <div className="fixed top-[72px] left-1/2 -translate-x-1/2 w-[min(940px,calc(100vw-3rem))] bg-white rounded-[16px] border border-[#E3E4E6] shadow-[0_24px_56px_-10px_rgba(5,12,26,0.16),0_1px_3px_rgba(5,12,26,0.05)] overflow-hidden z-50 animate-in fade-in zoom-in-[0.98] duration-150">
                    <div className="grid grid-cols-3 divide-x divide-[#E3E4E6]/75 p-4">
                      {/* Column 1: Shopify Applications */}
                      <div className="pr-4 flex flex-col">
                        <div className="flex items-center justify-between mb-2.5 px-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Shopify Applications
                          </span>
                          <span className="text-[10px] font-semibold text-[#023CF8] bg-[#023CF8]/10 px-1.5 py-0.5 rounded-[4px]">
                            3 Apps
                          </span>
                        </div>

                        <div className="space-y-1">
                          {/* SaleLoop */}
                          <Link
                            href="/apps/saleloop"
                            onClick={() => setAppsDropdownOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                          >
                            <div className="relative w-9 h-9 rounded-[8px] overflow-hidden border border-[#E3E4E6] bg-white shadow-2xs shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                              <Image
                                src="/images/saleloop-icon.svg"
                                alt="SaleLoop Icon"
                                width={36}
                                height={36}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-[600] text-slate-900 text-[13px] group-hover:text-[#023CF8] transition-colors">
                                  SaleLoop
                                </span>
                                <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                                  Discounts &amp; Subs
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-0.5">
                                Quantity volume discounts &amp; Subscribe &amp; Save recurring orders.
                              </p>
                            </div>
                          </Link>

                          {/* Countless Options */}
                          <Link
                            href="/apps/countless-options"
                            onClick={() => setAppsDropdownOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                          >
                            <div className="relative w-9 h-9 rounded-[8px] overflow-hidden border border-[#E3E4E6] bg-white shadow-2xs shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                              <Image
                                src="/images/countless-options-icon.svg"
                                alt="Countless Options Icon"
                                width={36}
                                height={36}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-[600] text-slate-900 text-[13px] group-hover:text-[#023CF8] transition-colors">
                                  Countless Options
                                </span>
                                <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                                  Options
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-0.5">
                                Unlimited product options, conditional logic &amp; paid add-ons.
                              </p>
                            </div>
                          </Link>

                          {/* SpeedifyAI */}
                          <Link
                            href="/apps/speedifyai"
                            onClick={() => setAppsDropdownOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                          >
                            <div className="relative w-9 h-9 rounded-[8px] overflow-hidden border border-[#E3E4E6] bg-[#050C1A] shadow-2xs shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                              <Image
                                src="/images/speedifyai-icon.png"
                                alt="SpeedifyAI Icon"
                                width={36}
                                height={36}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-[600] text-slate-900 text-[13px] group-hover:text-[#023CF8] transition-colors">
                                  SpeedifyAI
                                </span>
                                <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                                  SEO &amp; Speed
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-0.5">
                                AI page speed tests, smart fixes &amp; image/script optimization.
                              </p>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 2: Web & Desktop SaaS */}
                      <div className="px-4 flex flex-col">
                        <div className="flex items-center justify-between mb-2.5 px-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            Web &amp; Desktop SaaS
                          </span>
                          <span className="text-[10px] font-semibold text-white bg-[#050C1A] px-1.5 py-0.5 rounded-[4px]">
                            3 Platforms
                          </span>
                        </div>

                        <div className="space-y-1">
                          {/* Collabix */}
                          <Link
                            href="/apps/collabix"
                            onClick={() => setAppsDropdownOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                          >
                            <div className="relative w-9 h-9 rounded-[8px] overflow-hidden border border-[#E3E4E6] bg-white shadow-2xs shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                              <Image
                                src="/images/collabix-icon.png"
                                alt="Collabix Icon"
                                width={36}
                                height={36}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-[600] text-slate-900 text-[13px] group-hover:text-[#023CF8] transition-colors">
                                  Collabix
                                </span>
                                <span className="text-[10px] bg-[#050C1A] text-white font-semibold px-1.5 py-0.5 rounded-[4px]">
                                  Agency Ops
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-0.5">
                                Agency operations, desktop proof of work &amp; team capacity.
                              </p>
                            </div>
                          </Link>

                          {/* Replex Engine */}
                          <Link
                            href="/apps/replex-engine"
                            onClick={() => setAppsDropdownOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                          >
                            <div className="relative w-9 h-9 rounded-[8px] overflow-hidden border border-[#E3E4E6] bg-white shadow-2xs shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                              <Image
                                src="/images/replex-icon.svg"
                                alt="Replex Engine Icon"
                                width={36}
                                height={36}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-[600] text-slate-900 text-[13px] group-hover:text-[#023CF8] transition-colors">
                                  Replex Engine
                                </span>
                                <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                                  Lead AI
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-0.5">
                                Automated AI lead replies &amp; email follow-ups for IT agencies.
                              </p>
                            </div>
                          </Link>

                          {/* AI Vision Audit */}
                          <Link
                            href="/apps/aivisionaudit"
                            onClick={() => setAppsDropdownOpen(false)}
                            className="flex items-start gap-2.5 p-2 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                          >
                            <div className="relative w-9 h-9 rounded-[8px] overflow-hidden border border-[#E3E4E6] bg-white shadow-2xs shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                              <Image
                                src="/images/aivisionaudit-icon.svg"
                                alt="AI Vision Audit Icon"
                                width={36}
                                height={36}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-[600] text-slate-900 text-[13px] group-hover:text-[#023CF8] transition-colors">
                                  AI Vision Audit
                                </span>
                                <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-1.5 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                                  SEO Audit
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-0.5">
                                258-point Shopify SEO, speed, AI search &amp; JSON-LD schema audits.
                              </p>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: In Development & Direct Contact */}
                      <div className="pl-4 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2.5 px-1">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                              In Development
                            </span>
                            <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-[4px]">
                              Pipeline
                            </span>
                          </div>

                          <div className="space-y-2">
                            <div className="p-2.5 rounded-[10px] bg-[#F7F8FA] border border-[#E3E4E6]/70">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#023CF8] animate-pulse shrink-0" />
                                  <span className="text-[12.5px] font-[600] text-[#050C1A] truncate">
                                    Checkout Bundles
                                  </span>
                                </div>
                                <span className="text-[10px] font-medium text-[#023CF8] bg-[#023CF8]/10 px-1.5 py-0.5 rounded-[4px] shrink-0">
                                  Engineering
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-1">
                                Post-purchase offers &amp; Shopify checkout extensibility blocks.
                              </p>
                            </div>

                            <div className="p-2.5 rounded-[10px] bg-[#F7F8FA] border border-[#E3E4E6]/70">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#050C1A]/40 shrink-0" />
                                  <span className="text-[12.5px] font-[600] text-[#050C1A] truncate">
                                    Merchant Assistant
                                  </span>
                                </div>
                                <span className="text-[10px] font-medium text-slate-600 bg-white px-1.5 py-0.5 rounded-[4px] border border-[#E3E4E6] shrink-0">
                                  Planning
                                </span>
                              </div>
                              <p className="text-[11px] text-[#5B6376] leading-snug mt-1">
                                Automated inventory alerts &amp; lightweight merchant workflows.
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Direct Contact Mini Callout */}
                        <div className="mt-3 p-3 rounded-[10px] bg-[#050C1A] text-white">
                          <div className="text-[12px] font-[600] leading-snug">
                            Need a custom Shopify app or SaaS?
                          </div>
                          <a
                            href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Custom App Inquiry — ByteOperator Apps")}`}
                            onClick={() => setAppsDropdownOpen(false)}
                            className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#60A5FA] hover:text-white transition-colors"
                          >
                            <span>{siteConfig.contact.email}</span>
                            <ArrowRight className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="px-5 py-3 bg-[#F7F8FA] border-t border-[#E3E4E6] flex items-center justify-between">
                      <Link
                        href="/apps"
                        onClick={() => setAppsDropdownOpen(false)}
                        className="text-xs font-semibold text-slate-800 hover:text-[#023CF8] flex items-center gap-1.5 transition-colors"
                      >
                        <span>Explore Full Apps Directory</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] text-slate-500 font-medium">
                        3 Shopify Apps · 3 SaaS Platforms · 2 In Development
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
                      ? "text-[#050C1A] font-semibold"
                      : "text-[#475569] hover:text-[#050C1A]"
                  )}
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200 text-[#475569]",
                      solutionsDropdownOpen && "rotate-180 text-[#023CF8]"
                    )}
                  />
                </button>

                {/* Solutions Dropdown Menu */}
                {solutionsDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3.5 w-[560px] sm:w-[620px] bg-white rounded-[16px] border border-[#E3E4E6] shadow-[0_20px_48px_-8px_rgba(5,12,26,0.12),0_1px_3px_rgba(5,12,26,0.04)] p-4 z-50 animate-in fade-in zoom-in-[0.98] duration-150">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3 px-1">
                      Ecommerce Capabilities
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href="/solutions#aov"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-3 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-[#023CF8]/10 text-[#023CF8] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 group-hover:bg-[#023CF8] group-hover:text-white transition-all">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-[#023CF8] transition-colors">
                            Volume Discounts & AOV
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Incentivize multi-unit carts with tiered price breaks applied automatically.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/solutions#subscriptions"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-3 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-[#023CF8]/10 text-[#023CF8] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 group-hover:bg-[#023CF8] group-hover:text-white transition-all">
                          <Repeat className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-[#023CF8] transition-colors">
                            Subscribe & Save Retention
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Build recurring revenue with flexible delivery intervals & self-service portal.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/solutions#consolidation"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-3 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-[#050C1A]/10 text-[#050C1A] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 group-hover:bg-[#050C1A] group-hover:text-white transition-all">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-[#023CF8] transition-colors">
                            App Consolidation
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Eliminate multi-app fatigue with unified tools in one cohesive dashboard.
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/solutions#performance"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-start gap-3 p-3 rounded-[10px] hover:bg-[#F7F8FA] border border-transparent hover:border-[#E3E4E6] transition-all group w-full"
                      >
                        <div className="w-8 h-8 rounded-[8px] bg-[#023CF8]/10 text-[#023CF8] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 group-hover:bg-[#023CF8] group-hover:text-white transition-all">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-[600] text-slate-900 text-[13px] block group-hover:text-[#023CF8] transition-colors">
                            Native Checkout Extensibility
                          </span>
                          <p className="text-[11px] text-[#5B6376] leading-relaxed mt-0.5">
                            Shopify Functions server-side speed with zero storefront script drag.
                          </p>
                        </div>
                      </Link>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="-mx-4 -mb-4 mt-3 px-4 py-3 rounded-b-[16px] bg-[#F7F8FA] border-t border-[#E3E4E6] flex items-center justify-between">
                      <Link
                        href="/solutions"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="text-xs font-semibold text-slate-800 hover:text-[#023CF8] flex items-center gap-1.5 transition-colors"
                      >
                        <span>Explore All Ecommerce Solutions</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/solutions"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="text-[11px] text-slate-400 hover:text-[#023CF8] font-medium transition-colors"
                      >
                        Overview →
                      </Link>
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

          {/* 3. Right: Action Buttons (ByteOperator.com, Contact Us) */}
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

            {/* Primary Royal Cobalt Button: Contact Us */}
            <ContactUsButton
              label="Contact Us"
              showIcon
              className="inline-flex items-center gap-1.5 bg-[#023CF8] hover:bg-[#0133D4] text-white text-xs font-semibold px-4 py-2.5 rounded-[8px] shadow-[0_2px_12px_rgba(2,60,248,0.28)] transition-all hover:shadow-[0_4px_18px_rgba(2,60,248,0.38)] hover:-translate-y-0.5 select-none cursor-pointer"
            />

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
              <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-2 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                Featured
              </span>
            </Link>
            <Link
              href="/apps/countless-options"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60 pl-6"
            >
              <span>Countless Options (Shopify)</span>
              <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-2 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                Live
              </span>
            </Link>
            <Link
              href="/apps/speedifyai"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60 pl-6"
            >
              <span>SpeedifyAI (Shopify)</span>
              <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-2 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                SEO & Speed
              </span>
            </Link>
            <Link
              href="/apps/collabix"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60 pl-6"
            >
              <span>Collabix (Web & Desktop)</span>
              <span className="text-[10px] bg-[#050C1A] text-white font-semibold px-2 py-0.5 rounded-[4px]">
                SaaS
              </span>
            </Link>
            <Link
              href="/apps/replex-engine"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60 pl-6"
            >
              <span>Replex Engine (Lead AI)</span>
              <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-2 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                SaaS
              </span>
            </Link>
            <Link
              href="/apps/aivisionaudit"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-slate-800 hover:bg-slate-200/60 pl-6"
            >
              <span>AI Vision Audit (SEO &amp; Schema)</span>
              <span className="text-[10px] bg-[#023CF8]/10 text-[#023CF8] font-semibold px-2 py-0.5 rounded-[4px] border border-[#023CF8]/25">
                SaaS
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
            <ContactUsButton
              label="Contact Us — info@byteoperator.com"
              showIcon
              onAfterClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-xs font-semibold px-4 py-2.5 rounded-[8px] shadow-[0_2px_12px_rgba(2,60,248,0.28)] transition-all cursor-pointer"
            />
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
