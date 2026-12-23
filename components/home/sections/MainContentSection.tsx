import Highlights from "./Highlights";
import GetInvolved from "./GetInvolved";
import FeatureFAQ from "./FeatureFAQ";
import FeatureGrid from "./FeatureGrid";
import DownloadArea from "./DownloadArea";
import HeroSection from "./HeroSection";
import BenchmarksSection from "./BenchmarksSection";
import HowItWorksSection from "./HowItWorksSection";

export default function MainContentSection() {
  return (
    <main id="main" className="flex-1">
      <HeroSection />
      <div aria-hidden="true" className="relative z-10 -mt-1 h-2 bg-background" />
      <HowItWorksSection />
      <Highlights />
      <FeatureGrid />
      <BenchmarksSection />
      <GetInvolved />
      <FeatureFAQ />
      <section id="closing">
        <h2 className="h2-display px-5 text-center">Ready to try MicroBrowser?</h2>
        <DownloadArea />
      </section>
    </main>
  );
}
