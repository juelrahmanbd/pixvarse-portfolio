import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeAreAndServices } from "@/components/home/WhoWeAreAndServices";
import { SuccessStoriesSection } from "@/components/home/SuccessStoriesSection";
import { GrowthEngineSticky } from "@/components/home/GrowthEngineSticky";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WhyPixvarseSection } from "@/components/home/WhyPixvarseSection";
import { FounderSection } from "@/components/home/FounderSection";
import { OurApproachSection } from "@/components/home/OurApproachSection";
import { ResourcesAndCtaSection } from "@/components/home/ResourcesAndCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeAreAndServices />
      <SuccessStoriesSection />
      <GrowthEngineSticky />
      <TestimonialsSection />
      <WhyPixvarseSection />
      <FounderSection />
      <OurApproachSection />
      <ResourcesAndCtaSection />
    </>
  );
}
