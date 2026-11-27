import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedAppsSection } from "@/components/sections/FeaturedAppsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Discover Our Shopify Applications & SaleLoop */}
      <FeaturedAppsSection />

      {/* Section 3: Why Choose ByteOperator Apps */}
      <WhyChooseUs />

      {/* Section 4: Thoughtfully Engineered Software for Modern Commerce */}
      <PhilosophySection />

      {/* Section 5: From Discovery to Growth, Made Simple */}
      <HowItWorksSection />

      {/* Section 6: Better tools are just a click away */}
      <CTASection />
    </div>
  );
}
