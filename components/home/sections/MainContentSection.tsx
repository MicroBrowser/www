import FeatureGrid from "./FeatureGrid";
import GetInvolved from "./GetInvolved";
import FeatureFAQ from "./FeatureFAQ";
import HeroSection from "./HeroSection";
import BenchmarksSection from "./BenchmarksSection";
import HowItWorksSection from "./HowItWorksSection";

export default function MainContentSection() {
  return (
    <main id="main" className="flex-1">
      <HeroSection />
      <div aria-hidden="true" className="relative z-10 -mt-1 h-2 bg-background" />
      <HowItWorksSection />
      <FeatureGrid />
      <BenchmarksSection />
      <div className="micro-ending">
        <FeatureFAQ />
        <GetInvolved />
      </div>
    </main>
  );
}
