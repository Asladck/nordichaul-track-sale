import HeroSection from "@/components/sections/HeroSection";
import FeaturedTrucks from "@/components/sections/FeaturedTrucks";
import SustainabilitySection from "@/components/sections/SustainabilitySection";
import TechnologySection from "@/components/sections/TechnologySection";
import AIAdvisorTeaser from "@/components/sections/AIAdvisorTeaser";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NordicHaul — Driving the Future of Transport",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedTrucks />
      <SustainabilitySection />
      <TechnologySection />
      <AIAdvisorTeaser />
      <TestimonialsSection />
    </>
  );
}
