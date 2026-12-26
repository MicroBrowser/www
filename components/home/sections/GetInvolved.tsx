/* Adapted from github.com/Atnatewoss/website under MPL-2.0. https://mozilla.org/MPL/2.0/ */
import type { CSSProperties } from "react";
import GithubIcon from "@/components/icons/Size19pxIcon";
import DownloadButton from "../layout/DownloadButton";
import RepoStars from "@/components/RepoStars";
import styles from "./community.module.css";

const repo = "https://github.com/MicroBrowser/Micro";
const places = [
  ["GitHub", "Browse the source code", repo, ""],
  ["Contribute", "Build Micro on Windows", repo + "#run-from-source", "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"],
  ["Issues", "Report a bug or suggest a feature", repo + "/issues", "M12 7v6m0 4v-.5M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0"],
  ["Release notes", "See what changed", "/release-notes", "M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3"],
];

async function Contributors() {
  type User = { type: string; login: string; avatar_url: string };
  let people: User[] = [];
  try {
    const res = await fetch("https://api.github.com/repos/MicroBrowser/Micro/contributors?per_page=100", {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(2500),
    });
    if (res.ok) people = (await res.json() as User[]).filter(person => person.type === "User");
  } catch {
    // Stars and links still work without the contributor list.
  }
  const faces = await Promise.all(people.slice(0, 12).map(async ({ login, avatar_url }) => {
    if (!avatar_url.startsWith("https://avatars.githubusercontent.com/")) return null;
    try {
      const url = new URL(avatar_url);
      url.searchParams.set("s", "80");
      const res = await fetch(url, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(2500) });
      const type = res.headers.get("content-type");
      if (!res.ok || !type?.startsWith("image/")) return null;
      return <li key={login}><a href={`https://github.com/${login}`} aria-label={`@${login} on GitHub`}>
        <img src={`data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`} width={40} height={40} alt="" />
      </a></li>;
    } catch { return null; }
  }));
  return (
    <div className={styles.people} data-reveal style={{ "--delay": "0.14s" } as CSSProperties}>
      {faces.some(Boolean) && <ul className={styles.faces} aria-label="Contributors">{faces}</ul>}
      <span className={styles.stat}><RepoStars />{people.length > 0 && ` · ${people.length} contributor${people.length === 1 ? "" : "s"}`}</span>
    </div>
  );
}

export default function GetInvolved() {
  return (
    <section id="get-involved" className={styles.section} aria-labelledby="community-title">
      <picture className={styles.sky}>
        <img src="/sky/sunset.webp" alt="" loading="lazy" decoding="async" />
      </picture>
      <div className={`container-page ${styles.grid}`}>
        <div className={styles.intro}>
          <h2 id="community-title" data-reveal>Built in the open.</h2>
          <p data-reveal style={{ "--delay": "0.08s" } as CSSProperties}>
            Help shape MicroBrowser. Try it with the sites you visit every day, tell us what breaks, or send a fix.
          </p>
          <Contributors />
        </div>
        <ul className={styles.places}>
          {places.map(([name, note, href, icon], index) => (
            <li key={name} data-reveal style={{ "--delay": `${index * .05}s` } as CSSProperties}>
              <a href={href} className={styles.place}>
                {icon ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg> : <GithubIcon />}
                <b>{name}</b><span>{note}</span>
                <svg className={styles.go} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-page">
        <div className={styles.release} data-reveal>
          <div className="grid items-center gap-5 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Micro is available for Windows</h2>
              <p className="mt-1 text-white/80">Download the first preview for Windows x64. Free and open source.</p>
            </div>
            <DownloadButton className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-zinc-950 hover:bg-zinc-100" />
          </div>
        </div>
      </div>
    </section>
  );
}
