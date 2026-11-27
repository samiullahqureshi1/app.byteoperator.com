"use client";

import React, { useState } from "react";
import { Check, Sparkles, RefreshCw, ShoppingCart, Percent, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function WidgetPreview() {
  const [activeTab, setActiveTab] = useState<"volume" | "subscription">("volume");

  // Quantity breaks state
  const [selectedTier, setSelectedTier] = useState<number>(2);

  // Subscription state
  const [purchaseType, setPurchaseType] = useState<"one-time" | "subscription">("subscription");
  const [frequency, setFrequency] = useState<string>("30 days");

  const basePrice = 45;

  const tiers = [
    { qty: 1, discount: 0, label: "Standard", price: 45, badge: null },
    { qty: 2, discount: 10, label: "Save 10%", price: 40.5, badge: "Most Popular" },
    { qty: 4, discount: 20, label: "Save 20%", price: 36.0, badge: "Best Value" },
  ];

  const currentTier = tiers.find((t) => t.qty === selectedTier) || tiers[0];
  const totalPrice = currentTier.price * currentTier.qty;
  const originalTotal = basePrice * currentTier.qty;
  const totalSaved = originalTotal - totalPrice;

  const subscriptionPrice = basePrice * 0.85; // 15% discount

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.05)] overflow-hidden transition-all">
      {/* Widget Header with Interactive Switcher */}
      <div className="bg-slate-50/90 border-b border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
          </div>
          <span className="text-xs font-medium text-slate-500 pl-2">
            Live Storefront Widget Preview
          </span>
        </div>

        {/* Tab Controls */}
        <div className="flex p-0.5 bg-slate-200/70 rounded-lg text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab("volume")}
            className={cn(
              "px-3 py-1 rounded-md transition-all cursor-pointer",
              activeTab === "volume"
                ? "bg-white text-blue-600 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Quantity Breaks
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("subscription")}
            className={cn(
              "px-3 py-1 rounded-md transition-all cursor-pointer",
              activeTab === "subscription"
                ? "bg-white text-blue-600 shadow-xs font-semibold"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            Subscribe & Save
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {/* Mock Product Information */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 mb-5">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Merchants Demo Product
            </span>
            <h4 className="text-base sm:text-lg font-semibold text-slate-900">
              Artisan Roast Coffee Beans (12oz)
            </h4>
          </div>
          <div className="text-right">
            <span className="text-base sm:text-lg font-bold text-slate-900">
              ${basePrice.toFixed(2)}
            </span>
            <span className="block text-[11px] text-slate-400">Regular Price</span>
          </div>
        </div>

        {/* Tab 1: Quantity Breaks Interactive Panel */}
        {activeTab === "volume" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-2">
              <span className="flex items-center gap-1.5 text-blue-600 font-semibold">
                <Percent className="w-3.5 h-3.5" />
                Select Quantity & Save Automatically
              </span>
              <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-semibold border border-emerald-200/50">
                Tiered Discounts
              </span>
            </div>

            <div className="space-y-2.5">
              {tiers.map((tier) => {
                const isSelected = selectedTier === tier.qty;
                const tierTotal = tier.price * tier.qty;

                return (
                  <button
                    key={tier.qty}
                    type="button"
                    onClick={() => setSelectedTier(tier.qty)}
                    className={cn(
                      "w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-center justify-between cursor-pointer",
                      isSelected
                        ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600 shadow-xs"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-4 h-4 rounded-full border flex items-center justify-center transition-colors",
                          isSelected
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-300 bg-white"
                        )}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-900 text-sm">
                            Buy {tier.qty} {tier.qty === 1 ? "unit" : "units"}
                          </span>
                          {tier.badge && (
                            <Badge
                              variant={tier.qty === 4 ? "indigo" : "default"}
                              className="text-[10px] py-0 px-2"
                            >
                              {tier.badge}
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-slate-500">
                          ${tier.price.toFixed(2)} each {tier.discount > 0 && `(Save ${tier.discount}%)`}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-slate-900 text-sm block">
                        ${tierTotal.toFixed(2)}
                      </span>
                      {tier.discount > 0 ? (
                        <span className="text-[11px] text-emerald-600 font-medium">
                          Save ${(basePrice * tier.qty - tierTotal).toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">Regular</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Checkout Calculation Bar */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="text-slate-500 block">Total at Checkout:</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-slate-900">
                    ${totalPrice.toFixed(2)}
                  </span>
                  {totalSaved > 0 && (
                    <span className="text-xs line-through text-slate-400">
                      ${originalTotal.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
              {totalSaved > 0 ? (
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100/70 font-semibold px-2.5 py-1 rounded-md text-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    You save ${totalSaved.toFixed(2)}
                  </span>
                  <span className="block text-[10px] text-slate-400 mt-0.5">
                    Applied automatically at checkout
                  </span>
                </div>
              ) : (
                <span className="text-slate-400 text-xs">Select 2+ to unlock discounts</span>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Subscribe & Save Interactive Panel */}
        {activeTab === "subscription" && (
          <div className="space-y-4">
            <div className="space-y-2.5">
              {/* Option 1: One-time */}
              <button
                type="button"
                onClick={() => setPurchaseType("one-time")}
                className={cn(
                  "w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-center justify-between cursor-pointer",
                  purchaseType === "one-time"
                    ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border flex items-center justify-center",
                      purchaseType === "one-time"
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-300 bg-white"
                    )}
                  >
                    {purchaseType === "one-time" && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900 text-sm block">
                      One-time purchase
                    </span>
                    <span className="text-xs text-slate-500">Standard single order</span>
                  </div>
                </div>
                <span className="font-bold text-slate-900 text-sm">
                  ${basePrice.toFixed(2)}
                </span>
              </button>

              {/* Option 2: Subscribe & Save */}
              <div
                className={cn(
                  "p-3.5 rounded-xl border transition-all duration-150 cursor-pointer",
                  purchaseType === "subscription"
                    ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                )}
                onClick={() => setPurchaseType("subscription")}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-4 h-4 rounded-full border flex items-center justify-center",
                        purchaseType === "subscription"
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 bg-white"
                      )}
                    >
                      {purchaseType === "subscription" && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 text-sm">
                          Subscribe & Save 15%
                        </span>
                        <Badge variant="indigo" className="text-[10px] py-0 px-2">
                          Auto-Ship
                        </Badge>
                      </div>
                      <span className="text-xs text-slate-500">
                        Cancel or pause anytime
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 text-sm block">
                      ${subscriptionPrice.toFixed(2)}
                    </span>
                    <span className="text-[11px] text-emerald-600 font-medium">
                      Save ${(basePrice - subscriptionPrice).toFixed(2)}/shipment
                    </span>
                  </div>
                </div>

                {/* Frequency selector when subscription is active */}
                {purchaseType === "subscription" && (
                  <div className="mt-3.5 pt-3 border-t border-blue-200/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <label className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                      <RefreshCw className="w-3 h-3 text-blue-600" />
                      Delivery frequency:
                    </label>
                    <select
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      className="text-xs font-medium bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <option value="15 days">Every 15 days</option>
                      <option value="30 days">Every 30 days (Recommended)</option>
                      <option value="60 days">Every 60 days</option>
                      <option value="90 days">Every 90 days</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Subscriber Perks */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
              <span className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider block mb-2">
                Subscriber Benefits
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>15% recurring discount</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Skip or reschedule anytime</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Zero commitment / cancel easily</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Free doorstep delivery</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add to Cart Simulation Button */}
        <div className="mt-5">
          <div className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-3 px-4 font-medium text-sm flex items-center justify-center gap-2 shadow-xs transition-colors">
            <ShoppingCart className="w-4 h-4" />
            <span>
              {activeTab === "volume"
                ? `Add ${selectedTier} to Cart — $${totalPrice.toFixed(2)}`
                : purchaseType === "subscription"
                ? `Subscribe ($${subscriptionPrice.toFixed(2)} / ${frequency})`
                : `Add to Cart — $${basePrice.toFixed(2)}`}
            </span>
          </div>
          <p className="text-[11px] text-center text-slate-400 mt-2 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
            Live customer preview widget rendered on store product page
          </p>
        </div>
      </div>
    </div>
  );
}
