import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedAppsSection } from "@/components/sections/FeaturedAppsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Discover Our Shopify Applications & SaleLoop */}
      <FeaturedAppsSection />

      {/* Section 3: Why ByteOperator Apps? */}
      <WhyChooseUs />

      {/* Section 4: Our Product Philosophy */}
      <PhilosophySection />

      {/* Section 5: Final CTA */}
      <CTASection />
    </div>
  );
}
