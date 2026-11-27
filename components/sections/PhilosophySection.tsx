import React from "react";
import { philosophyPoints } from "@/data/apps";

export function PhilosophySection() {
  return (
    <section className="py-20 sm:py-28 bg-slate-950 text-white relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 radial-glow-purple opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              Our Product Philosophy
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Less Complexity. <br />
              <span className="text-slate-400">More Possibilities.</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              We believe great software should make business easier. Our products are designed to bring powerful ecommerce capabilities into intuitive, accessible experiences.
            </p>
            <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
              Developed by ByteOperator engineering with a focus on long-term sustainability and clean architecture.
            </div>
          </div>

          {/* Right Visual Breakdown */}
          <div className="lg:col-span-6 space-y-4">
            {philosophyPoints.map((point) => (
              <div
                key={point.number}
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition-all"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-blue-400 px-2.5 py-1 rounded bg-blue-950/60 border border-blue-900/60">
                    {point.number}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1.5">
                      {point.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
