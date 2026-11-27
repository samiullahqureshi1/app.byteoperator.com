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
  Menu,
  X,
  TrendingUp,
  Repeat,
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
                  className="flex items-center gap-1.5 hover:text-[#111319] transition-colors cursor-pointer select-none"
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
                  <div className="absolute top-full left-0 mt-3 w-72 bg-white rounded-[8px] border border-slate-200/90 shadow-xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Current Applications
                    </div>
                    <Link
                      href="/apps/saleloop"
                      onClick={() => setAppsDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-slate-50 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-[6px] bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-slate-900 text-xs">
                            SaleLoop
                          </span>
                          <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.2 rounded">
                            Featured
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                          Quantity breaks & recurring subscriptions
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/apps"
                      onClick={() => setAppsDropdownOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-[6px] hover:bg-slate-50 text-xs text-blue-600 font-semibold border-t border-slate-100 mt-1"
                    >
                      <span>Browse All Apps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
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
                  className="flex items-center gap-1.5 hover:text-[#111319] transition-colors cursor-pointer select-none"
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
                  <div className="absolute top-full left-0 mt-3 w-80 bg-white rounded-[8px] border border-slate-200/90 shadow-xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Ecommerce Capabilities
                    </div>
                    <Link
                      href="/solutions#aov"
                      onClick={() => setSolutionsDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-slate-50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-[6px] bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900 text-xs block">
                          Volume Discounts & AOV
                        </span>
                        <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                          Tiered pricing breaks applied automatically
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/solutions#subscriptions"
                      onClick={() => setSolutionsDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-[6px] hover:bg-slate-50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-[6px] bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Repeat className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900 text-xs block">
                          Subscribe & Save Retention
                        </span>
                        <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                          Flexible customer recurring deliveries
                        </p>
                      </div>
                    </Link>

                    <div className="mt-1 pt-1.5 border-t border-slate-100">
                      <Link
                        href="/solutions"
                        onClick={() => setSolutionsDropdownOpen(false)}
                        className="flex items-center justify-between p-2 rounded-[6px] hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-colors"
                      >
                        <span>View All Solutions Overview</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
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
