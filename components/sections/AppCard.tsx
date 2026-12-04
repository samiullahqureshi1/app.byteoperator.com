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
  const externalUrl = app.shopifyStoreUrl || app.productWebsite;

  return (
    <div className="bg-white rounded-[16px] border border-[#E2E6EB] shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:border-[#023CF8]/40 hover:shadow-[0_12px_36px_rgba(2,60,248,0.08)] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Card Header */}
        <div className="p-6 sm:p-7 border-b border-[#F1F3F5]">
          {/* Top Status & Badge Bar */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-medium text-slate-500">
              {app.platform} Application
            </span>
            <span className="text-[11px] font-semibold text-[#023CF8] bg-[#023CF8]/10 border border-[#023CF8]/25 px-2.5 py-1 rounded-[6px] whitespace-nowrap">
              {app.badge}
            </span>
          </div>

          {/* Logo & Title */}
          <div className="flex items-center gap-3.5 mb-3">
            {app.iconPath ? (
              <div className="relative w-12 h-12 rounded-[12px] overflow-hidden shadow-2xs shrink-0 group-hover:scale-105 transition-transform duration-200 border border-[#E2E6EB] bg-white">
                <Image
                  src={app.iconPath}
                  alt={`${app.name} Logo`}
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-[12px] bg-[#050C1A] text-white flex items-center justify-center font-bold text-lg shadow-2xs shrink-0">
                {app.name.charAt(0)}
              </div>
            )}

            <div>
              <h3
                style={{
                  fontFamily:
                    '"Onest Variable", Onest, system-ui, -apple-system, "Segoe UI", sans-serif',
                }}
                className="text-xl sm:text-2xl font-[600] text-[#050C1A] tracking-[-0.02em]"
              >
                {app.name}
              </h3>
              <p className="text-[13px] font-medium text-slate-500">
                {app.category}
              </p>
            </div>
          </div>

          <p className="text-[14px] text-[#475569] leading-relaxed font-normal mt-3">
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
              <div key={idx} className="flex items-start gap-2.5 text-xs font-medium text-[#050C1A]">
                <CheckCircle2 className="w-4 h-4 text-[#023CF8] shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer: Status & CTAs */}
      <div className="p-6 sm:p-8 space-y-4">
        {/* Status disclosure */}
        <div className="p-2.5 rounded-[8px] bg-[#023CF8]/[0.06] border border-[#023CF8]/20 flex items-center gap-2 text-xs text-[#023CF8] font-medium">
          <Clock className="w-3.5 h-3.5 text-[#023CF8] shrink-0" />
          <span>
            <strong>Status:</strong> {app.statusText}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/apps/${app.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#023CF8] hover:bg-[#0133D4] text-white text-[13px] font-medium py-2.5 px-4 rounded-[8px] shadow-[0_4px_16px_rgba(2,60,248,0.28)] hover:shadow-[0_8px_24px_rgba(2,60,248,0.38)] transition-all hover:-translate-y-0.5 select-none"
          >
            <span>Explore {app.name}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={app.externalActionLabel || `Open ${app.name}`}
              className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 border border-[#E2E6EB] hover:border-[#023CF8]/40 text-[#050C1A] hover:text-[#023CF8] text-[13px] font-medium py-2.5 px-3.5 rounded-[8px] shadow-2xs transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-[#023CF8]" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
