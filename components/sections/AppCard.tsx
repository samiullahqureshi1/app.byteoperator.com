"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SoftwareApp } from "@/data/apps";
import { ArrowRight, CheckCircle2, Clock, ExternalLink } from "lucide-react";

interface AppCardProps {
  app: SoftwareApp;
}

export function AppCard({ app }: AppCardProps) {
  const isSaleLoop = app.slug === "saleloop";

  return (
    <div className="bg-white rounded-[16px] border border-[#E2E6EB] shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:border-slate-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Card Header */}
        <div className="p-6 sm:p-8 border-b border-[#F1F3F5]">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3.5">
              {isSaleLoop ? (
                <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-2xs shrink-0 group-hover:scale-105 transition-transform duration-200">
                  <Image
                    src="/images/saleloop-icon.svg"
                    alt={`${app.name} Logo`}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-[12px] bg-[#0B1120] text-white flex items-center justify-center font-bold text-lg shadow-2xs shrink-0">
                  {app.name.charAt(0)}
                </div>
              )}

              <div>
                <div className="flex items-center gap-2">
                  <h3
                    style={{
                      fontFamily:
                        '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                    }}
                    className="text-xl sm:text-2xl font-[600] text-[#111319] tracking-[-0.02em]"
                  >
                    {app.name}
                  </h3>
                  <span className="text-[11px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-[6px] border border-slate-200">
                    {app.platform}
                  </span>
                </div>
                <p className="text-[13px] font-medium text-slate-500 mt-0.5">
                  {app.category}
                </p>
              </div>
            </div>

            <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-[6px]">
              {app.badge}
            </span>
          </div>

          <p className="text-[14px] text-[#475569] leading-relaxed font-normal">
            {app.shortDescription}
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="p-6 bg-[#FAFBFC] border-b border-[#F1F3F5] space-y-3">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Core Capabilities
          </p>
          <div className="grid grid-cols-1 gap-2.5">
            {app.keyFeatures.slice(0, 2).map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs font-medium text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer: Status & CTAs */}
      <div className="p-6 sm:p-8 space-y-4">
        {/* Status disclosure */}
        <div className="p-2.5 rounded-[8px] bg-amber-50/80 border border-amber-200/70 flex items-center gap-2 text-xs text-amber-800 font-medium">
          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span>
            <strong>Status:</strong> {app.statusText}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/apps/${app.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B1120] hover:bg-black text-white text-[13px] font-medium py-2.5 px-4 rounded-[8px] shadow-xs hover:shadow transition-all hover:-translate-y-0.5 select-none"
          >
            <span>Explore {app.name}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {app.productWebsite && (
            <a
              href={app.productWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-slate-300 text-slate-700 text-[13px] font-medium py-2.5 px-3.5 rounded-[8px] shadow-2xs transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
