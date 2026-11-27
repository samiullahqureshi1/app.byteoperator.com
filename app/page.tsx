import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedAppsSection } from "@/components/sections/FeaturedAppsSection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Discover Our Shopify Applications & SaleLoop */}
      <FeaturedAppsSection />
    </div>
  );
}
