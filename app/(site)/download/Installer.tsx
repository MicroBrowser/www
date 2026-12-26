"use client";

import { track } from "@vercel/analytics";
import { useEffect, useState } from "react";
import WindowsIcon from "@/components/icons/WindowsIcon";
import styles from "./download.module.css";

import { windowsRelease } from "@/content/windows-release";

const { installer } = windowsRelease;

export default function Installer() {
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("start") !== "windows") return;

    // Consume the request before navigation so refresh and Back cannot repeat it.
    url.searchParams.delete("start");
    window.history.replaceState(window.history.state, "", url);
    setRequested(true);
    track("Installer requested", { version: windowsRelease.version, source: "automatic" });
    window.location.assign(installer);
  }, []);

  return (
    <div className={styles.action}>
      <a href={installer} onClick={() => {
        setRequested(true);
        track("Installer requested", { version: windowsRelease.version, source: "manual" });
      }}>
        <WindowsIcon /> {requested ? "Download again" : "Download for Windows"}
      </a>
      <p>Version {windowsRelease.version} · {windowsRelease.downloadMB} MB download · {windowsRelease.installedMB} MB installed</p>
      <p role="status">{requested ? "Your download should start automatically. If it doesn’t, try again." : "Windows 10 or 11 · x64 · Free and open source"}</p>
    </div>
  );
}
