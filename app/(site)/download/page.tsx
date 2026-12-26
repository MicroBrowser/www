import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import Installer from "./Installer";
import styles from "./download.module.css";

const release = "https://github.com/MicroBrowser/Micro/releases/latest";

export const metadata = pageMetadata("/download", "Download Micro for Windows",
  "Download MicroBrowser for Windows 10 or 11 x64, verify the installer and get started.");

export default function DownloadPage() {
  return (
    <main id="main" className={styles.page}>
      <section className={styles.hero} aria-labelledby="download-title">
        <Image src="/icon-512.png" width={68} height={68} alt="" priority />
        <h1 id="download-title">Micro for Windows</h1>
        <Installer />
      </section>
      <section className={styles.steps} aria-labelledby="setup-title">
        <h2 id="setup-title">Install Micro</h2>
        <ol>
          <li>
            <h3>Check the installer</h3>
            <p>Find <strong>Micro-Windows-x64-setup.exe</strong> in Downloads. The preview installer has no Windows publisher signature. Compare its SHA-256 hash with the installer entry in <a href={release + "/download/SHA256SUMS"}>SHA256SUMS</a>{/* from the <a href={release}>official GitHub release</a> */}. Stop if they differ.</p>
            <details>
              <summary>How to check the file in PowerShell</summary>
              <p>Open PowerShell in the folder containing the installer and run this command. Compare the full hash with the one in the checksum file.</p>
              <pre><code>Get-FileHash -Algorithm SHA256 .\Micro-Windows-x64-setup.exe</code></pre>
            </details>
          </li>
          <li>
            <h3>Open the setup file</h3>
            <p>If SmartScreen says “Windows protected your PC”, select <strong>More info</strong>. Choose <strong>Run anyway</strong> only if the hash matches and you trust the source. If your organization blocks installation, contact your administrator.</p>
          </li>
          <li>
            <h3>Launch Micro</h3>
            <p>Follow the setup prompts, then open <strong>Micro</strong> from the Start menu. Setup may need an internet connection to install Microsoft Edge WebView2.</p>
            <Link href="/docs/import">Bring your bookmarks and history ↗</Link>
          </li>
        </ol>
      </section>
    </main>
  );
}
