import RepoStars from "@/components/RepoStars";
import Header from "@/components/home/layout/Header";
import { site } from "@/lib/seo";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: site,
  applicationName: "MicroBrowser",
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  icons: { icon: "/favicon.png", apple: "/icon-512.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html data-theme="light" data-scroll-behavior="smooth" className="h-full antialiased" lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("micro-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}` }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-[16px] focus:left-[16px] focus:z-[100] focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header stars={<RepoStars />} />
        {children}
      </body>
    </html>
  );
}
