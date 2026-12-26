import { windowsRelease } from "@/content/windows-release";
import StructuredData from "@/components/StructuredData";
import MainContentSection from "@/components/home/sections/MainContentSection";
import { absolute, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  "MicroBrowser - A little browser for a lot of the web",
  `Micro is a free, open-source browser for Windows that takes up ${windowsRelease.installedMB} MB on disk. Compare startup time, memory use and features across seven browsers.`,
);

const schema = {
  "@graph": [
    { "@type": "WebSite", name: "MicroBrowser", url: absolute("/") },
    { "@type": "Organization", name: "MicroBrowser", url: absolute("/"), logo: absolute("/icon-512.png"), sameAs: ["https://github.com/MicroBrowser"] },
    { "@type": "SoftwareApplication", name: "MicroBrowser", operatingSystem: "Windows", applicationCategory: "BrowserApplication", softwareVersion: windowsRelease.version, downloadUrl: windowsRelease.installer, url: absolute("/"), description: metadata.description, screenshot: absolute("/previews/new-tab-dark.webp") },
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
