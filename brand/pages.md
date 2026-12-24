# Page decisions

[Brand guide](README.md) · [Visual system](visual-system.md)

## Navigation

Keep the logo and name on the left, page links centered, and GitHub and download actions on the right. Below 940 px the menu replaces the full link row. Put the theme switcher in the footer and at the end of each documentation article.

The centered header stays visible as the page scrolls. Anchor destinations have 6 rem of scroll padding to clear it. Check the links and menu in both themes.

## Home

| Decision | Reason |
| --- | --- |
| Give Download for Windows the solid pill and Star on GitHub the outlined pill | Visitors can distinguish the product action from project support. Use 48 px minimum heights and a 12 px gap. Center the 271 px download control and the 171 px GitHub link on separate rows when their combined width exceeds the available space. At 721 px the GitHub link grows to 179 px. The download label and chevron open the same options dialog. |
| Show the new tab screenshot at 16∶10 | Match the selected theme and keep the browser frame visible. Show spaces, split view and Performance settings in the scrolling walkthrough. |
| Reveal the hero curve on scroll | The first view shows the product. The curve then leads into the feature walkthrough. |
| Use different spaces for work, hobbies and personal browsing | Real tasks explain why someone would switch spaces. Use fictional data and keep screenshots free of personal accounts. |
| Keep the full catalog at `/features` | The homepage introduces the main use cases. The catalog lets someone scan the rest and follow a guide. The header opens the catalog and the footer goes to the homepage overview. |
| Split Get involved into two columns | Anyone can report an issue. Contributors with access get a separate Windows setup path. Keep feedback first on mobile and let long commands wrap. |
| Finish with a static download curve | The final action stays with the footer and never covers reading or navigation. |

The hero uses layered gradients, grain and slow transforms. Respect reduced motion and keep the first screenshot visible before hydration. Match the preview to the selected theme. See `components/home/sections` and `components/home/layout`.

## Reading pages

Features, What’s New and Blog use a left summary and a right reading area on wide screens. The summary supplies context while the content scrolls. Fade the divider near the header. Use the shared width for the outside edges and constrain long paragraphs within it. On Features, keep the current section highlighted as the reader moves.

## Documentation

![MicroBrowser documentation with search, guide and outline](screens/docs.png)

Start with the task. Give a short explanation, then put each step on its own line. Use the visible labels from the Windows app. Include a keyboard shortcut when it saves time.

Keep search, navigation and page outline available while reading. Give the article the primary scroll area. Leave out the marketing footer. Browser theory, developer guides and the interactive Canvas live in [browser-internals-learning](https://github.com/MicroBrowser/browser-internals-learning).

## Implementation map

| Change | Start here |
| --- | --- |
| Navigation and theme persistence | `components/home/layout/Header.tsx`, `Footer2.tsx`, `ThemePicker.tsx`, `app/layout.tsx` |
| Hero and preview behavior | `components/home/sections/HeroSection.tsx`, `BrowserPreview.tsx`, `HeroCurve.tsx` |
| Download status | `components/home/layout/DownloadAction.tsx` |
| Shared reading layout | `app/(site)/blog/blog.module.css` |
| Guide layout and navigation | `app/docs/docs.css`, `app/docs/GuideNav.tsx` |
| Color, typography and motion | `app/globals.css` |
