const questions = [
  ["What’s the difference between a folder, a space and a profile?", "A folder groups tabs in one space. A space gives a project its own sidebar and pins while sharing bookmarks and sign-ins. Use a separate profile when you need different accounts, history or tasks."],
  ["How do I find one page among dozens of tabs?", "Press Ctrl+Shift+A and type part of the title, website address or space name. Use the arrows and Enter to open a match. Ctrl+1 through Ctrl+8 jump to the first eight tabs. Ctrl+9 always takes you to the last one."],
  ["Where are my notes stored?", "Micro saves Markdown on this device. Organize notes in nested folders and filter by status or tag. To move the organization with the notes, include Saved notes in a password-protected Micro backup."],
  ["Can I import my current browser?", "Yes. Open Settings → Backup & transfer → Import. Choose a detected browser profile or import bookmarks from HTML and history from CSV. Passwords and sign-ins stay in your old browser."],
  ["Will sleeping a tab interrupt music or a form?", "Automatic tab sleep skips playing media, edited forms and both visible split panes. For a dashboard you need running in the background, use Ctrl+Alt+K to keep the site awake."],
  ["Does Micro block every ad?", "Micro blocks requests to known advertising domains. Ads delivered directly by the site may still appear. You can control trackers and cookie banners separately in Privacy settings."],
  ["Can I move my setup to another PC?", "Choose Settings → Backup & transfer → Export → Encrypted backup. Select the profiles and data you want, including saved notes. Use your backup password to restore the file. Copy downloads separately. You’ll need to sign in to websites again."],
  ["Can I use a pet without turning on the microphone?", "Yes. In the Windows development build, open Settings → Pets and choose a companion. All 13 characters and their reactions work offline. Leave listening off and type your searches, or turn off companion search entirely. Opening web results requires a connection."],
  ["Which platforms does Micro support?", "Micro is being developed for Windows using WebView2. The public installer is still in preparation."],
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
