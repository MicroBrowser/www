"use client";

import { useEffect, useState } from "react";

export default function DownloadCount() {
  const [count, setCount] = useState<string>();
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/downloads", { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => setCount(data?.message))
      .catch(() => {}); // Downloads still work when GitHub is unavailable.
    return () => controller.abort();
  }, []);

  return count ? <span className="whitespace-nowrap" title="Windows installer downloads on GitHub across all stable versions, including updates">{" \u00b7 "}{count} downloads</span> : null;
}
