import Footer from "@/components/home/layout/Footer2";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <div className="site-content contents">{children}<Footer /></div>;
}
