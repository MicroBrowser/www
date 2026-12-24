# MicroBrowser website design

**A little browser for a lot of the web.** MicroBrowser is a desktop browser for Windows. Show how someone can get back to a task, compare pages or keep a project together. Show the browser in use with real screenshots.

| Dark · default | Light |
| --- | --- |
| ![Dark homepage with a browser preview](screens/home-dark.png) | ![Light homepage with the matching preview](screens/home-light.png) |

[Visual system](visual-system.md) · [Page decisions](pages.md) · [Review checklist](#review-checklist)

## Identity

Use **MicroBrowser** in the header, page titles and first mention. Use **Micro** in conversation once the product is clear. Keep Windows capitalized. Separate the product name and page description with a hyphen in title metadata.

Use the rounded M from `public/icon-512.png` on the site. Keep the shaded interior and transparent corners. The header pairs a 32 px icon with a 17 px semibold Geist wordmark. The footer uses 40 px and 19 px. When the name is already present, give the image empty alt text so the name is read once. The favicon lives at `public/favicon.png`. The edge-to-edge square background belongs to the organization avatar.

## Voice and claims

Write for someone with a task in mind. Start with the action and explain what changes. Name a shortcut after explaining what it does.

| Context | Example |
| --- | --- |
| Feature | Compare two pages side by side. |
| Guide | Press Ctrl+L and type part of the page title. |
| Closing question | Ready to try MicroBrowser? |
| Availability | MicroBrowser for Windows is in development. |

The installer is pending. Keep that status visible near the closing action. When it ships, update both download buttons, platform FAQ, footer and release notes together. Keep benchmark results unpublished until measurements are available. Use **Star** without an estimated count. Explain private repository access before showing build commands.

## Review checklist

- Run `npm run build` and `npx tsc --noEmit` in the website checkout.
- Check 320, 390, 768, 1024, 1440 and 1920 px. Check the transition to full navigation at 940 px and the two-column contribution section at 1024 px. At 320 px check code wrapping and the menu.
- Switch themes on the same page. Verify the screenshots, text, code, navigation and menu together. Reload and follow a deep link.
- Use Tab, Shift+Tab and Enter to reach navigation, demo controls, FAQ rows and calls to action. Check that focused items clear the fixed header.
- Check reduced motion, 200% zoom, long headings and empty search results. Verify that an animation never gates access to content.
- Refresh the reference images after a deliberate redesign. Use a 1360 × 820 CSS viewport, sample data and reduced motion. Store references here, outside the public website.

## Keeping decisions current

When a pattern changes, record the reason, the affected pages and how to check it in the same change. The CSS and components determine the live values. Keep this guide close enough to the implementation that a reviewer can spot drift.
