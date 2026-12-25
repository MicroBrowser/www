const questions = [
  ["What is MicroBrowser?", "Micro is a free, open-source browser for Windows. It uses Microsoft Edge WebView2 to display websites. You can put tabs across the top or along either side and open two pages side by side."],
  ["Can I download Micro today?", "The Windows installer is still in development. Download for Windows opens the GitHub releases page. To build Micro yourself, follow the instructions in the repository."],
  ["Can I bring my bookmarks and history with me?", "Yes. Open Settings, then Backup & transfer, and choose Import. Select a browser profile or import bookmarks from an HTML file and history from a CSV file. You’ll need to sign in to websites again."],
  ["Can I keep work and personal accounts separate?", "Yes. Create a profile for each account to keep sign-ins, history and bookmarks separate. If you just want to set aside a project without signing out, use a Space to group its tabs and pins."],
  ["Does Micro block ads and trackers?", "Yes. Micro blocks requests to known ad and tracker domains by default. Ads served directly by the page can still appear, and you can make exceptions for individual sites."],
  ["What data does Micro collect?", "Micro saves your history, bookmarks and notes on your PC. The app has no built-in usage analytics. WebView2 sends required diagnostics to Microsoft. Windows settings control optional diagnostics. Websites and search engines receive the requests you send them."],
  ["Will my music stop if a tab goes to sleep?", "Micro keeps tabs awake while they play media. It also skips edited forms and both pages in a split view. To keep a particular dashboard running, add its site under Settings > Performance."],
  ["Can I use Micro on another PC?", "You can move your setup with an encrypted backup. In Settings, open Backup & transfer and choose Export. Select the profiles and data to include, then restore the file on the other PC with your backup password."],
];

export default function FeatureFAQ() {
  return (
    <section aria-labelledby="faq" className="mx-auto max-w-[960px] px-5 py-20 md:py-28">
      <h2 id="faq" className="h2-display mb-10 text-center">Frequently asked questions</h2>
      {questions.map(([question, answer]) => (
        <details key={question} className="group border-t last:border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium">
            {question}<span aria-hidden="true" className="text-2xl font-normal text-ink/60 group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[74ch] pb-6 pr-6 leading-7 text-ink/70">{answer}</p>
        </details>
      ))}
    </section>
  );
}
