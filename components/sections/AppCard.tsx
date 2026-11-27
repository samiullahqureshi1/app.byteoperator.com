import React from "react";
import Link from "next/link";
import { SoftwareApp } from "@/data/apps";
import { ArrowRight, CheckCircle2, Clock, Layers, Sparkles } from "lucide-react";

interface AppCardProps {
  app: SoftwareApp;
}

export function AppCard({ app }: AppCardProps) {
  return (
    <div className="bg-white rounded-[12px] border border-[#E2E6EB] shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Card Header */}
        <div className="p-6 sm:p-7 border-b border-[#F1F3F5]">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-[8px] bg-gradient-to-tr from-[#0B1120] to-[#1E293B] text-white flex items-center justify-center font-bold text-xl shadow-2xs group-hover:scale-105 transition-transform">
                <Layers className="w-6 h-6 text-[#0052FF]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-[600] text-[#111319] group-hover:text-[#0052FF] transition-colors">
                    {app.name}
                  </h3>
                  <span className="text-[11px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-[6px] border border-slate-200">
                    {app.platform}
                  </span>
                </div>
                <p className="text-[12px] font-medium text-[#0052FF] mt-0.5">
                  {app.category}
                </p>
              </div>
            </div>

            <span className="text-[11px] font-semibold text-[#0052FF] bg-[#0052FF]/10 border border-[#0052FF]/20 px-2.5 py-1 rounded-[6px]">
              {app.badge}
            </span>
          </div>

          <p className="text-[14px] text-slate-600 leading-relaxed font-normal">
            {app.shortDescription}
          </p>
        </div>

        {/* Feature 1 & Feature 2 Highlights */}
        <div className="p-6 bg-[#FAFBFC] border-b border-[#F1F3F5] space-y-3">
          <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#0052FF]" />
            Core Capabilities
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="flex items-start gap-2 text-xs font-medium text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0 mt-0.5" />
              <span>{app.keyFeatures[0]}</span>
            </div>
            <div className="flex items-start gap-2 text-xs font-medium text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-[#0052FF] shrink-0 mt-0.5" />
              <span>{app.keyFeatures[1]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Status & CTA */}
      <div className="p-6 sm:p-7 space-y-4">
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
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B1120] hover:bg-[#0052FF] text-white text-[13px] font-medium py-2.5 px-4 rounded-[8px] shadow-xs transition-colors"
          >
            <span>Explore {app.name}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
