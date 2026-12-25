"use client";

import { useRouter } from "next/navigation";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { PropertyShowcase } from "@/components/PropertyShowcase";
import { MarketInsightsSection } from "@/components/MarketInsightsSection";
import { ValuesSection, ContactSection } from "@/components/ValuesAndContact";

export default function HomePage() {
  const router = useRouter();

  const handleInquiry = (title: string) => {
    router.push(`/contact?inquiry=${encodeURIComponent(title)}`);
  };

  return (
    <>
      <Hero onBookVisit={() => handleInquiry("Consultation & Site Visit")} />
      <ServicesSection />
      <PropertyShowcase onInquire={handleInquiry} />
      <MarketInsightsSection />
      <ValuesSection />
      <ContactSection />
    </>
  );
}
