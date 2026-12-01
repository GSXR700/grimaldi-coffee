import { HeroSection } from "@/components/sections/HeroSection";
import { HeritageTimeline } from "@/components/sections/HeritageTimeline";
import { MenuShowcase } from "@/components/sections/MenuShowcase";
import { EventsSection } from "@/components/sections/EventsSection";
import { LocationMapSection } from "@/components/sections/LocationMapSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HeritageTimeline />
      <MenuShowcase />
      <EventsSection />
      <LocationMapSection />
    </>
  );
}
