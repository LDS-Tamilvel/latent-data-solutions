import { HeroSection } from "@/components/home/HeroSection";
import { MetricsBar } from "@/components/home/MetricsBar";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { CTABanner } from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-8 md:space-y-20 md:py-12">
      <HeroSection />
      <MetricsBar />
      <ServicesPreview />
      <CTABanner />
    </div>
  );
}
