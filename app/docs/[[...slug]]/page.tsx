import Link from "next/link";
import GuideSidebar from "../GuideSidebar";
import ThemePicker from "@/components/home/layout/ThemePicker";
import { CopyGuide, Outline } from "../ArticleTools";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { guides, guideUrl } from "@/content/guides";
import shortcuts from "@/content/shortcuts.json";

type Props = { params: Promise<{ slug?: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug: slug ? slug.split("/") : [] }));
}

async function current({ params }: Props) {
  const slug = (await params).slug?.join("/") ?? "";
  return guides.find(guide => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await current(props);
  return pageMetadata(guideUrl(guide.slug), guide.title + " - MicroBrowser Docs", guide.intro);
}

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");


export default async function GuidePage(props: Props) {
  const guide = await current(props);
  const position = guides.indexOf(guide);
  const cards = !guide.slug ? ["tabs", "split-view", "import", "notes", "tasks", "time-and-focus"] : [];
  const outline: [string, string][] = guide.sections.map(([title]) => [anchor(title), title]);
  if (guide.references) outline.push(["references", "Further reading"]);
  return (
    <main id="main" className="guide-page" key={guide.slug}>
      <GuideSidebar current={guide.slug} />
      <article tabIndex={0} aria-label={guide.title} className="min-w-0 focus-visible:outline-accent">
        <div className="guide-title"><h1>{guide.title}</h1><CopyGuide /></div>
        <p className="intro">{guide.intro}</p>
        {!guide.slug && <nav aria-label="Quick links" className="guide-quick">{["profiles", "backup", "search", "shortcuts"].map(slug => <Link href={guideUrl(slug)} key={slug}>{guides.find(item => item.slug === slug)?.title}</Link>)}</nav>}
        {cards.length > 0 && <nav aria-label="Recommended guides" className="guide-cards">
          {guides.filter(g => cards.includes(g.slug)).map(g => (
            <Link key={g.slug} href={guideUrl(g.slug)}><strong>{g.title} ↗</strong><span>{g.intro}</span></Link>
          ))}
        </nav>}
        {guide.sections.map(([title, ...body], i) => (
          <section key={title} id={anchor(title)} className="guide-section">
            <h2 className="text-[22px] font-medium tracking-tight"><a href={"#" + anchor(title)}>{title}</a></h2>
            {body.map(text => text.includes("\n")
              ? <ol key={text} className="guide-steps">{text.split("\n").map(step => <li key={step}>{step}</li>)}</ol>
              : <p className="mt-3" key={text}>{text}</p>)}
            {guide.slug === "shortcuts" && !i && <table className="mt-6 w-full text-sm">
              <thead><tr><th className="text-left">Action</th><th className="text-right">Shortcut</th></tr></thead>
              <tbody>{shortcuts.map(([action, keys]) => <tr key={action} className="border-b"><td className="py-3">{action}</td><td className="text-right"><kbd className="whitespace-nowrap rounded-md border bg-card px-2 py-1 text-xs">{keys}</kbd></td></tr>)}</tbody>
            </table>}
          </section>
        ))}
        {guide.references && <section id="references" className="guide-section">
          <h2 className="text-[22px] font-medium tracking-tight">Further reading</h2>
          <ul className="mt-4 space-y-3">
            {guide.references.map(([label, url]) => <li key={url}>
              <Link className="text-accent hover:underline" href={url}>{label} <span aria-hidden="true">↗</span></Link>
            </li>)}
          </ul>
        </section>}
        {guide.slug && <p className="guide-help">Need help? <Link href="/#get-involved">Report a problem or suggest a correction ↗</Link></p>}
        <nav aria-label="Adjacent guides" className="mt-12 flex justify-between gap-3 border-t pt-6 text-sm font-medium text-accent">
          {[position - 1, position + 1].map((n, i) => guides[n] ? <Link key={n} className="hover:underline last:ml-auto first:ml-0" href={guideUrl(guides[n].slug)}>{!i && "← "}{guides[n].title}{!!i && " →"}</Link> : <span key={n} />)}
        </nav>
        <footer className="mt-8 flex items-center justify-end gap-3 text-sm text-ink/70">
          Theme <ThemePicker />
        </footer>
      </article>
      <Outline sections={outline} />
    </main>
  );
}
