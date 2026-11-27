import React from "react";
import { SoftwareApp } from "@/data/apps";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check, Sparkles, ExternalLink, ShieldAlert, Layers } from "lucide-react";

interface AppCardProps {
  app: SoftwareApp;
}

export function AppCard({ app }: AppCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between overflow-hidden">
      <div>
        {/* Card Header */}
        <div className="p-6 sm:p-7 border-b border-slate-100">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-xs group-hover:scale-105 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {app.name}
                  </h3>
                  <span className="text-[11px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-full border border-slate-200">
                    {app.platform}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium">{app.category}</p>
              </div>
            </div>

            <Badge variant="indigo" className="text-xs py-1">
              {app.badge}
            </Badge>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            {app.shortDescription}
          </p>
        </div>

        {/* Preview / Visual Feature Snippet */}
        <div className="p-6 bg-slate-50/60 border-b border-slate-100">
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Key Capabilities
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {app.keyFeatures.slice(0, 4).map((feature, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-slate-700 leading-tight"
              >
                <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer with Status & Actions */}
      <div className="p-6 sm:p-7 space-y-4">
        {/* Status indicator note */}
        <div className="p-2.5 rounded-lg bg-amber-50/80 border border-amber-200/70 flex items-start gap-2 text-xs text-amber-800">
          <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
          <span className="leading-tight">
            <strong>Status:</strong> {app.statusText}.
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
          <Button
            href={`/apps/${app.slug}`}
            variant="primary"
            className="w-full sm:flex-1 justify-center"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Button>

          <Button
            href={app.productWebsite}
            variant="outline"
            isExternal
            className="w-full sm:w-auto text-xs px-3.5 text-slate-600 hover:text-slate-900"
          >
            <span>Product Site</span>
            <ExternalLink className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
