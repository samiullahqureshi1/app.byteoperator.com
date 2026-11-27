"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Repeat,
  Layers,
  HelpCircle,
  FileText,
  ArrowUpRight,
} from "lucide-react";

export function HeroSection() {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  // Handle ⌘K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const searchItems = [
    {
      title: "SaleLoop",
      category: "Featured App",
      description: "Quantity Breaks & Subscribe & Save for Shopify",
      href: "/apps/saleloop",
      icon: Layers,
    },
    {
      title: "Quantity Breaks",
      category: "Feature",
      description: "Tiered volume discounts directly at Shopify checkout",
      href: "/apps/saleloop",
      icon: TrendingUp,
    },
    {
      title: "Subscribe & Save",
      category: "Feature",
      description: "Recurring subscriptions with self-service customer portal",
      href: "/apps/saleloop",
      icon: Repeat,
    },
    {
      title: "All Apps Directory",
      category: "Portfolio",
      description: "Browse the complete software product catalog",
      href: "/apps",
      icon: Sparkles,
    },
    {
      title: "About ByteOperator Apps",
      category: "Company",
      description: "Our ecommerce philosophy and engineering standards",
      href: "/about",
      icon: FileText,
    },
    {
      title: "Merchant Support & FAQs",
      category: "Help",
      description: "Installation, billing, and technical guidance",
      href: "/support",
      icon: HelpCircle,
    },
  ];

  const filteredItems = searchItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28 bg-[#F7F8FA]">
        {/* Subtle dot coordinate pattern matching SaaSFrame */}
        <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* 1. Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-[8px] bg-white border border-[#E2E6EB] shadow-2xs hover:border-slate-300 transition-colors">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[12px] font-medium text-slate-700 tracking-wider uppercase">
                SOFTWARE BUILT FOR ECOMMERCE
              </span>
            </div>
          </div>

          {/* 2. Main Headline (Exact Onest Variable, 68px, 600 weight, 69.36px line height) */}
          <h1
            style={{
              fontFamily: '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
            }}
            className="text-4xl sm:text-6xl lg:text-[68px] font-[600] tracking-[-0.03em] leading-[1.08] lg:leading-[69.36px] max-w-4xl mx-auto select-none"
          >
            <span className="text-[#111319] block">
              Smarter Apps.
            </span>
            <span className="block mt-1 sm:mt-1.5 text-[#5B6376]">
              Better Commerce.
            </span>
          </h1>

          {/* 3. Supporting Description */}
          <p className="mt-5 text-[15px] sm:text-[16px] text-[#475569] max-w-xl mx-auto leading-relaxed font-normal">
            Discover powerful Shopify apps designed to boost sales, simplify operations, and help your business grow.
          </p>

          {/* 4. Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/apps"
              className="inline-flex items-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-xs hover:shadow transition-all hover:-translate-y-0.5 select-none"
            >
              <span>Explore Our Apps</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="https://byteoperator.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[14px] font-medium px-5 py-2.5 rounded-[8px] shadow-2xs transition-colors"
            >
              <span>About ByteOperator</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* 5. Small Supporting Text */}
          <p className="mt-3 text-[13px] text-slate-500 font-normal">
            A growing collection of ecommerce tools by ByteOperator.
          </p>

          {/* 6. Center Search Bar with ⌘K Badge */}
          <div className="mt-9 max-w-xl mx-auto">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="w-full bg-white hover:bg-slate-50/70 border border-[#E2E6EB] hover:border-slate-300 py-3 px-4 rounded-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all flex items-center justify-between text-left group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
                <span className="text-[13px] sm:text-[14px] text-slate-400 group-hover:text-slate-600 font-normal">
                  Search &ldquo;SaleLoop&rdquo;, &ldquo;pricing page&rdquo;, &ldquo;subscriptions&rdquo;...
                </span>
              </div>
              <div className="flex items-center gap-1 font-mono text-[10px] bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded-[6px] text-slate-500 shadow-2xs">
                <span>⌘</span>
                <span>K</span>
              </div>
            </button>

            {/* Quick Category Filter Pills */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/apps/saleloop"
                className="text-[13px] font-normal text-slate-700 bg-white hover:bg-slate-50 border border-[#E2E6EB] px-3.5 py-1.5 rounded-[8px] shadow-2xs transition-colors"
              >
                Pricing pages
              </Link>
              <Link
                href="/apps/saleloop"
                className="text-[13px] font-normal text-slate-700 bg-white hover:bg-slate-50 border border-[#E2E6EB] px-3.5 py-1.5 rounded-[8px] shadow-2xs transition-colors"
              >
                Quantity breaks
              </Link>
              <Link
                href="/apps/saleloop"
                className="text-[13px] font-normal text-slate-700 bg-white hover:bg-slate-50 border border-[#E2E6EB] px-3.5 py-1.5 rounded-[8px] shadow-2xs transition-colors"
              >
                Subscriptions
              </Link>
              <Link
                href="/about"
                className="text-[13px] font-normal text-slate-700 bg-white hover:bg-slate-50 border border-[#E2E6EB] px-3.5 py-1.5 rounded-[8px] shadow-2xs transition-colors"
              >
                Native checkout
              </Link>
              <Link
                href="/apps"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white bg-[#0B1120] hover:bg-black px-4 py-1.5 rounded-[8px] shadow-xs transition-colors"
              >
                <span>Browse all apps</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 7. Animated Floating Tag Preview */}
          <div className="mt-12 inline-flex items-center gap-2 bg-white border border-[#E2E6EB] px-3 py-1.5 rounded-[8px] shadow-2xs text-[12px]">
            <span className="font-normal text-slate-700">
              &ldquo;saleloop&rdquo;
            </span>
            <span className="text-[11px] font-semibold text-[#0052FF] bg-[#EEF2FF] px-2 py-0.5 rounded-[6px]">
              Live preview available
            </span>
          </div>
        </div>
      </section>

      {/* ⌘K Search Modal Dialog */}
      {searchModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-start justify-center pt-24 p-4 animate-in fade-in duration-150"
          onClick={() => setSearchModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Box */}
            <div className="p-3.5 border-b border-slate-200 flex items-center gap-3">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search applications, features, solutions..."
                className="w-full text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs px-1.5 py-0.5 rounded border border-slate-200"
              >
                ESC
              </button>
            </div>

            {/* Filtered Search Results */}
            <div className="p-2 max-h-80 overflow-y-auto space-y-1">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSearchModalOpen(false);
                        router.push(item.href);
                      }}
                      className="w-full text-left p-3 rounded-xl hover:bg-slate-50 flex items-center justify-between group transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 flex items-center justify-center shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-900">
                              {item.title}
                            </span>
                            <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.2 rounded font-medium">
                              {item.category}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-500 block leading-tight mt-0.5">
                            {item.description}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 transition-colors" />
                    </button>
                  );
                })
              ) : (
                <div className="p-6 text-center text-xs text-slate-400">
                  No matching results found for &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                <span>Navigate: <strong>↑ ↓</strong></span>
                <span>Select: <strong>↵</strong></span>
              </div>
              <span>Press <strong>ESC</strong> to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
