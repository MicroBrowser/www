import StructuredData from "@/components/StructuredData";
import MainContentSection from "@/components/home/sections/MainContentSection";
import { absolute, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  "MicroBrowser - A little browser for a lot of the web",
  "Meet MicroBrowser for Windows. Organize vertical tabs into spaces, preview links, compare pages in split view and put inactive tabs to sleep.",
);

const schema = {
  "@graph": [
    { "@type": "WebSite", name: "MicroBrowser", url: absolute("/") },
    { "@type": "Organization", name: "MicroBrowser", url: absolute("/"), logo: absolute("/icon-512.png"), sameAs: ["https://github.com/MicroBrowser"] },
    { "@type": "SoftwareApplication", name: "MicroBrowser", operatingSystem: "Windows", applicationCategory: "BrowserApplication", url: absolute("/"), description: metadata.description, screenshot: absolute("/previews/new-tab-dark.webp") },
  ],
};

export default function Home() {
  return (
    <>
      <StructuredData data={schema} />
      <MainContentSection />
    </>
  );
}
