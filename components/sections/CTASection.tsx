import React from "react";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Layers } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F7F8FA] border-t border-slate-200/80 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-b from-slate-50 to-white border border-slate-200/90 shadow-xs relative overflow-hidden">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mx-auto mb-6 shadow-xs">
            <Layers className="w-6 h-6" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight max-w-2xl mx-auto">
            Discover Your Next Growth Tool.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            Explore applications built to simplify everyday operations and help your store grow.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={siteConfig.links.primaryCTA.href} size="lg">
              <span>Explore Apps</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              href={siteConfig.parentCompany.url}
              variant="outline"
              size="lg"
              isExternal
            >
              <span>Visit ByteOperator</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
