import { cache, Suspense } from "react";

const starCount = cache(async () => {
  // Shields caches GitHub's public count when the shared API quota runs out.
  for (const url of ["https://api.github.com/repos/MicroBrowser/Micro", "https://img.shields.io/github/stars/MicroBrowser/Micro.json"]) {
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "MicroBrowser-www" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(1500),
      });
      if (!response.ok) continue;
      const data = await response.json();
      const count = data.stargazers_count ?? data.value;
      if (typeof count === "number" && Number.isSafeInteger(count) && count >= 0)
        return count.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 });
      if (typeof count === "string" && /^\d+(\.\d+)?[kmb]?$/i.test(count)) return count;
    } catch {
      // A missing count must not break navigation.
    }
  }
  return null;
});

async function Count() {
  const count = await starCount();
  return count ? <>{count}<span className="sr-only"> stars</span></> : null;
}

export default function RepoStars() {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm tabular-nums">
      <svg aria-hidden="true" className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="m12 2 3.1 6.4 7 1-5 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-5 7-1Z"/>
      </svg>
      <Suspense fallback={null}><Count /></Suspense>
    </span>
  );
}
