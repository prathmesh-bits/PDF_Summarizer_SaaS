import Image from "next/image";
import "./globals.css";
import { Button } from "@/components/ui/button";
import React from "react";
import HeroSection from "@/components/Home/hero-section";
import BackgroundGradient from "@/components/common/bg-gradient";
import DemoSection from "@/components/Home/demo-section";
import HowItWorks from "@/components/Home/howitworks";
import PricingSection from "@/components/Home/pricing-section";
import SiteEnding from "@/components/Home/cta-section";
export default function Home() {
  return (
    <div className="relative w-full m">
      <BackgroundGradient/>
      <div className="flex flex-col relative z-10">
        <HeroSection />
        {/* <DemoSection/> / */}
              <HowItWorks/>
              <PricingSection/>
              <SiteEnding/>
      </div>

    </div>
  );
}
