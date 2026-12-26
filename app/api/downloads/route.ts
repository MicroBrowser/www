type Release = {
  draft: boolean;
  prerelease: boolean;
  assets: { name: string; download_count: number }[];
};

export async function GET() {
  let total = 0;
  try {
    for (let page = 1; ; page++) {
      const response = await fetch(
        `https://api.github.com/repos/MicroBrowser/Micro/releases?per_page=100&page=${page}`,
        { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) },
      );
      if (!response.ok) throw new Error("Release data unavailable");
      const releases: Release[] = await response.json();
      for (const release of releases) {
        if (release.draft || release.prerelease) continue;
        for (const asset of release.assets) {
          if (asset.name === "Micro-Windows-x64-setup.exe") total += asset.download_count;
        }
      }
      if (releases.length < 100) break;
    }
  } catch {
    return Response.json({ error: "Download count unavailable" }, { status: 503 });
  }

  // The homepage and the Shields README badge share this count.
  return Response.json({
    schemaVersion: 1, label: "installer downloads", message: total.toLocaleString("en-US"),
    color: "2878be",
  }, { headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600" } });
}
