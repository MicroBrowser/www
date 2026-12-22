# Page decisions

[Brand guide](README.md) · [Visual system](visual-system.md)

## Navigation

Keep the logo and name on the left, page links centered, theme, GitHub and download actions on the right. Equal outer columns keep the links centered even as labels change. Below 1120 px the menu replaces the full link row. The theme control stays within reach.

The fixed header is transparent over the opening hero. After 8 px of scroll and on other pages, the tinted background and blur protect legibility. Anchor destinations have 6 rem of scroll padding to clear it. Keep the active page underline visible in both themes.

## Home

| Decision | Reason |
| --- | --- |
| Give Download for Windows the solid pill and Star on GitHub the outlined pill | Visitors can distinguish the product action from project support. Use 48 px minimum heights and a 12 px gap. Center the 271 px download control and the 171 px GitHub link on separate rows when their combined width exceeds the available space. At 721 px the GitHub link grows to 179 px. The download label and chevron open the same options dialog. |
| Show a working preview at 16∶10 | People can switch tabs, try a split and pause the demo. Keep the controls recognizable and simplify decorative screenshots. |
| Reveal the hero curve on scroll | The first view shows the product. The curve then leads into the feature walkthrough. |
| Use different spaces for work, hobbies and personal browsing | Real tasks explain why someone would switch spaces. Use fictional data and keep screenshots free of personal accounts. |
| Keep the full catalog at `/features` | The homepage introduces the main use cases. The catalog lets someone scan the rest and follow a guide. The header opens the catalog and the footer goes to the homepage overview. |
| Split Get involved into two columns | Anyone can report an issue. Contributors with access get a separate Windows setup path. Keep feedback first on mobile and let long commands wrap. |
| Finish with a static download curve | The final action stays with the footer and never covers reading or navigation. |

The hero uses layered gradients, grain and slow transforms. Respect reduced motion and keep the initial view useful before playback. Match the preview to the selected theme. See `components/home/sections` and `components/home/layout`.

## Reading pages

Features, What’s New and Blog use a left summary and a right reading area on wide screens. The summary supplies context while the content scrolls. Fade the divider near the header. Use the shared width for the outside edges and constrain long paragraphs within it. On Features, keep the current section highlighted as the reader moves.

## Documentation

![MicroBrowser documentation with search, guide and outline](screens/docs.png)

Start with the task. Give a short explanation, then put each step on its own line. Use the visible labels from the Windows app. Include a keyboard shortcut when it saves time.

Keep search, navigation and page outline available while reading. Give the article the primary scroll area. Leave out the marketing footer. Browser theory, developer guides and the interactive Canvas live in [browser-internals-learning](https://github.com/MicroBrowser/browser-internals-learning).

## Implementation map

| Change | Start here |
| --- | --- |
| Navigation and theme persistence | `components/home/layout/Header.tsx`, `ThemePicker.tsx` |
| Hero and preview behavior | `components/home/sections/HeroSection.tsx`, `BrowserDemo.tsx`, `HeroCurve.tsx` |
| Download status | `components/home/layout/DownloadAction.tsx` |
| Shared reading layout | `app/(site)/blog/blog.module.css` |
| Guide layout and navigation | `app/docs/docs.css`, `app/docs/GuideNav.tsx` |
| Color, typography and motion | `app/globals.css` |
