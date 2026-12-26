"use client";

import { useEffect, useState } from "react";
import WindowsIcon from "@/components/icons/WindowsIcon";
import styles from "./download.module.css";

const installer = "https://github.com/MicroBrowser/Micro/releases/latest/download/Micro-Windows-x64-setup.exe";

export default function Installer() {
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("start") !== "windows") return;

    // Consume the request before navigation so refresh and Back cannot repeat it.
    url.searchParams.delete("start");
    window.history.replaceState(window.history.state, "", url);
    setRequested(true);
    window.location.assign(installer);
  }, []);

  return (
    <div className={styles.action}>
      <a href={installer} onClick={() => setRequested(true)}>
        <WindowsIcon /> {requested ? "Download again" : "Download for Windows"}
      </a>
      <p role="status">{requested ? "Your download should start automatically. If it doesn’t, try again." : "Windows 10 or 11 · x64 · Free and open source"}</p>
    </div>
  );
}
