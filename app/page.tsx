import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedAppsSection } from "@/components/sections/FeaturedAppsSection";
import { SaleLoopShowcase } from "@/components/sections/SaleLoopShowcase";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { CTASection } from "@/components/sections/CTASection";
import { appsData } from "@/data/apps";

export default function HomePage() {
  const saleLoop = appsData.find((app) => app.slug === "saleloop") || appsData[0];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Section 2: Hero */}
      <HeroSection />

      {/* Section 3: Featured Applications */}
      <FeaturedAppsSection />

      {/* Section 4: Featured Product: SaleLoop */}
      <SaleLoopShowcase app={saleLoop} />

      {/* Section 5: Why ByteOperator Apps? */}
      <WhyChooseUs />

      {/* Section 6: Our Product Philosophy */}
      <PhilosophySection />

      {/* Section 7: Final CTA */}
      <CTASection />
    </div>
  );
}
