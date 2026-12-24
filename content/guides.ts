import { setupGuides, workspaceGuides } from "./workspace-guides";

export type Guide = {
  slug: string;
  group: string;
  title: string;
  intro: string;
  sections: [string, ...string[]][];
  references?: [string, string][];
};

export const guides: Guide[] = [
  {
    slug: "", group: "Getting started", title: "Welcome to Micro",
    intro: "New to Micro? Start by opening a page, then learn how to keep two pages side by side or bring your bookmarks with you.",
    sections: [
      ["Get Micro", "Micro is a web browser for Windows. The public installer is still on the way. If you already have a test build, try the steps below."],
      ["Open your first pages", "Click the plus sign beside your tabs to open a new tab.\nType a website address or something you want to find, like “weekend weather”.\nPress Enter. Open another tab to look up a map, then click either tab to switch between them."],
      ["Set up your workspace", "The list of pages on the left is your sidebar. Each page has its own tab. A space is a separate set of tabs. For example, you could keep your map and hotel bookings in a Travel space and leave work pages in another."],
      ["Choose your tools", "Choose a companion in Settings → Pets. Under Features in the Settings sidebar, open Notes, Tasks or Time and Focus to configure each tool."],
      ["Find a setting", "Click the gear to open Settings, or press Ctrl+,. Type a word like “zoom” in the search box. In these guides, Settings → Appearance means open Settings and then choose Appearance."]
    ]
  },
  ...setupGuides,
  {
    slug: "tabs", group: "Browsing", title: "Tabs, groups and spaces",
    intro: "A tab holds one web page. A group keeps related tabs in a folder. A space gives you a separate set of tabs for a project.",
    sections: [
      ["Keep tools handy", "If you open the same site every morning, right-click its tab and choose Pin. Pinned tabs stay in place while you scroll through other tabs. When both kinds are open, pins can take up to 40% of the tab area. Scroll over the pins to see more. A faded edge shows where more pins are hidden. Press Ctrl+Alt+S to collapse or expand the sidebar."],
      ["Choose a layout", "Open Settings → Appearance → Layout. Choose Left, Top or Right. With a sidebar on either side, swipe horizontally over it to switch spaces.", "Choose Hide completely or Show icons only to decide what happens when you collapse the sidebar. If the sidebar is hidden, hover over its edge to show it temporarily without moving the page. Click the edge handle or the button above the icons to keep it open."],
      ["Jump to a tab", "Hold Ctrl to see tab numbers. Ctrl+1 through Ctrl+8 select the first eight tabs in your space. Ctrl+9 takes you to the last tab. Change these shortcuts in Settings → Shortcuts."],
      ["Follow your reading", "The active tab fills with grey as you scroll. This is on by default for new profiles. Change Show how far you’ve read in Settings → Appearance."],
      ["Control background media", "With vertical tabs, use the player at the foot of the sidebar to pause or resume a supported video or audio track. Select its title to go to the tab. You can hide the player in Settings → Appearance."],
      ["Use warmer colors", "In Settings → Appearance → Night light, choose On now or Scheduled. Set the warmth and local start and end times. A schedule from 21:00 to 07:00 ends the next morning. Choose Off to remove the tint."],
      ["Get help", "Open the profile menu and choose Help. Replay the Micro tour, review shortcuts or copy basic diagnostics before reporting a problem. Diagnostics include the version, engine, layout, language and theme."],
      ["Choose what happens when you quit", "Open Settings → General to start fresh or continue where you left off. Choose when Micro asks for confirmation, including Ctrl+Q, closing a window with multiple tabs, closing the last tab and closing a group."],
      ["Change the frame", "On Windows 11 22H2 or later, open Settings → Appearance → Glass. Frosted adds a stronger tint. Liquid shows more of the blurred windows behind your tabs and frame. Webpages stay opaque. For a solid frame, choose Off. If the blur is missing, check Windows Settings → Accessibility → Visual effects → Transparency effects."],
      ["Move and close tabs", "Drag a tab to reorder it. Press Ctrl+Tab to move forward or Ctrl+Shift+Tab to go back. Middle-click a tab to close it, or use Ctrl+W on the active tab."],
      ["Group related pages", "Hold Ctrl and click the tabs you want to put together.\nRight-click one of them and choose Add tabs to group.\nGive the group a name like “Trip ideas”. Click the folder to hide or show its pages without closing them.", "Use the three dots beside a folder to rename it, change its color or ungroup its tabs. Ungrouping leaves your pages open."],
      ["Nest a group", "When creating or editing a group, choose a Parent group from the same space. A parent can contain tabs and several subgroups. Choose Top level to move a subgroup out. Closing a parent closes its tabs and all tabs in its subgroups. Ungroup tabs keeps the pages open and promotes the subgroups." ],
      ["Switch projects", "Create a space from the space menu. Switch spaces to return to a different set of open pages. Bookmarks are shared across spaces.", "Deleting a space closes its tabs after confirmation. Bookmark any pages you want to keep before you delete it."]
    ]
  },
  {
    slug: "overlays", group: "Browsing", title: "Overlays and floating controls",
    intro: "Some controls follow you between tabs. Others stay with the page you are editing.",
    sections: [
      ["Focus timer", "Start a round in Time and switch tabs. The countdown appears at the bottom of the window. Select it to return to Time. A notification temporarily takes its place. Open search or return to the Time tab to put it out of view. When time runs out, Micro shows a notice. With repeating rounds, the notice tells you when a break or the next round begins. Ending a session early skips the alert."],
      ["Floating video and Peek", "Press Ctrl+Shift+P on a supported video to keep it in a floating player. Choose Back to tab to return. Shift-click a link to preview it in Peek. Press Esc to close the preview."],
      ["Page tools", "Ctrl+Shift+H highlights elements to hide or move. Ctrl+Shift+U opens the restore list. Ctrl+Shift+Y opens the site style editor. Esc leaves the tool. Saved page changes stay in place."],
      ["Add and search", "With a single pane, use Add to choose a second pane. The menu closes when you make a choice. Click a pet to open search. Press Esc to dismiss it. In Desktop mode the pet can move outside the browser, while its search opens in Micro."]
    ]
  },
  {
    slug: "split-view", group: "Browsing", title: "Split view",
    intro: "Keep a reference open while you write, or compare two pages without switching tabs.",
    sections: [
      ["Start with one page", "Open a page and select Add. With tabs across the top, look beside the address bar. With a sidebar, move the pointer to the window controls. Choose Webpage, Notes or Tasks, or search for an open tab by name. Micro opens your choice in the second pane."],
      ["Use the keyboard", "Press Ctrl+Shift+S to pair the active page with the previous compatible tab. Press it again to separate the tabs. If nothing happens, open two ordinary pages in the same space and group. Both must be pinned or both unpinned."],
      ["Drag a tab into place", "Drag another tab over the page toward an edge. Release when the split preview appears. Use the left or right edge for side by side, or the top or bottom for a stack. Press Esc before dropping to cancel."],
      ["Preview a link", "Shift-click a link to peek at the destination. Keep it in a tab or move it into split view to read both pages together."],
      ["Pair two pages", "Open two tabs in the same space, such as a recipe and a shopping list.\nClick the first tab. Hold Ctrl and click the second one.\nRight-click either selected tab and choose Open in Split View. You should now see both pages in one window."],
      ["Find the Add button", "Add is available on new tabs and pages while there is only one pane. Check Settings → Appearance → Show the Add button for split view if it’s missing. Notes and Tasks appear when enabled in Settings."],
      ["Bring in an open tab", "In Settings → New tab → Content, turn on “Show open tabs in split view”. It’s off by default. When a webpage is paired with a new tab, choose a row under “Or bring in an open tab” below the search bar. The list shows pages in the same space and tab group with the same pin status. If there are no matches, you can still search or type an address."],
      ["Navigate one pane", "Click the page you want to use. The outline shows which side is selected. Back, Reload and the address bar now work on that side."],
      ["Change the arrangement", "Drag the divider or focus it and press an arrow key to resize. Double-click it or press Enter to return to an even split. To put one above the other, right-click either tab and choose Arrange Split View → Show stacked. Press Ctrl+Shift+X to swap positions."],
      ["Leave split view", "Right-click a paired tab and choose Arrange Split View → Unsplit tabs. Both pages stay open. You can also press Ctrl+Shift+S."]
    ]
  },
  {
    slug: "search", group: "Browsing", title: "Address bar and search",
    intro: "Search with your preferred engine or go straight to a particular website using a shortcut.",
    sections: [
      ["Choose a search engine", "Click the address bar and type a question or website address. Press Enter to go there. To search from any page, press Ctrl+L. If a matching tab appears, click it to go back to that page.", "Micro uses DuckDuckGo by default. Open Settings → Search to choose Google, Bing, Brave Search or Startpage instead."],
      ["Try a site shortcut", "Type !yt piano lessons in the address bar and press Enter to search YouTube. Try !w lunar eclipse for Wikipedia or !gh tauri for GitHub."],
      ["Add your own site", "To add a shortcut for a site you search often, search that site for a unique word like yellowbird. Copy the results page address. In Settings → Search, enter a name and a short keyword. Paste the address and replace yellowbird with {query}. Save the shortcut, then try it from the address bar."],
      ["Find text on a page", "Press Ctrl+F to search within the active page. In split view, click the intended pane first."]
    ]
  },
  {
    slug: "page-tools", group: "Browsing", title: "Peek, video and page tools",
    intro: "Check a link, keep a video in view or capture what’s on screen.",
    sections: [
      ["Preview a link", "Shift-click a link to open Peek. Choose Open as tab to keep reading, open it in split view to compare or press Esc to dismiss it."],
      ["Float a video", "Press Ctrl+Shift+P while a supported video plays on the main page. To let the video follow you when you switch tabs, enable automatic floating video in Settings → Tabs. The source tab stays awake."],
      ["Control playback", "In the floating player, Space pauses or resumes and M toggles sound. The left and right arrows skip ten seconds on seekable videos. Use Back to tab to return. To mute an ordinary tab, click its speaker."],
      ["Edit site style", "On a website, press Ctrl+Shift+Y or right-click the tab strip and choose Edit site style. Enter CSS to preview it in the active tab. Turn off Live preview to compare with the original page. Save with Ctrl+S to apply your CSS across pages on this site, including after a restart. Cancel or press Esc to discard the draft."],
      ["Manage saved changes", "Open Settings → Site customizations. Search for a website or filter by Hidden, Moved or CSS. Choose a site to see its changes by page. Restore a hidden element to make it visible, or restore a move to put it back in its original position. Each action leaves the other change intact."],
      ["Edit or reset a website", "Change the saved stylesheet and choose Save CSS to update open tabs. Remove CSS keeps element changes. To undo everything on that site, choose Reset site and confirm. This includes every page on the displayed origin. Other profiles, subdomains and ports are separate. Private edits stay out of this list."],
      ["Reset a site style", "Open Edit site style, choose Reset and confirm. Other websites, profiles and hidden or moved elements stay unchanged. Subdomains, different ports and HTTP and HTTPS sites have separate styles. Private styles last for the private session. Only use CSS you trust. Styles can load external resources. Put CSS directly in the editor because @import is unsupported."],
      ["Hide or move page elements", "Press Ctrl+Shift+H on a website. Click to hide an element, or hold until the cursor changes, drag and release to place it. Press Ctrl+Z to undo the last change. Esc cancels an unfinished drag and exits the tool."],
      ["Saved positions", "Micro remembers your changes in this profile across reloads and restarts. Moves are offsets from the original layout. The same site and page path share changes even when query parameters or fragments change. A site redesign can affect which elements match. Private changes disappear when you end the private session."],
      ["Restore hidden or moved elements", "Press Ctrl+Shift+U to see your changes. Click an element or choose Restore in the list. If you hid an element after moving it, you can restore its visibility and position separately. Restore all resets this page. Press Esc to finish. Change either shortcut in Settings → Shortcuts."],
      ["Inspect an element", "Right-click text, a picture or a link on a website and choose Inspect to open the developer tools at that element. If a site shows its own menu, press Ctrl+Shift+I to open Web Inspector for the active page. You can reassign the shortcut in Settings → Shortcuts."],
      ["Inspect a failed load", "Right-click the error page, choose Inspect and open Network. Retry the page to capture a new request."],
      ["Save or share a page", "Press Ctrl+Alt+E to save the visible part of the page as a JPEG in Downloads. Press Ctrl+Shift+C to copy the current address."]
    ]
  },
  {
    slug: "bookmarks-downloads", group: "Browsing", title: "Bookmarks and downloads",
    intro: "Keep frequently used pages close and choose where Micro saves files.",
    sections: [
      ["Save a page", "Press Ctrl+D to bookmark the active page. Press it again to remove the bookmark. You can also right-click a tab and choose Bookmark tab. Search by title or URL in the bookmarks manager."],
      ["Find saved pages", "Press Ctrl+Shift+O to open the bookmarks manager or Ctrl+H for browsing history. To bookmark all tabs together, press Ctrl+Shift+D."],
      ["Show favorites", "Press Ctrl+Shift+B to show or hide bookmarks. With top tabs, the bar sits below the address bar. With vertical tabs, expand the sidebar to see your saved pages. You can change each layout separately in Settings → Tabs. The new tab page has its own switch in Settings → New tab."],
      ["Track a transfer", "During a download, hover over the progress ring beside the bookmark button to see received bytes. The ring shows a combined percentage when every active file has a known size. Click it to open Downloads."],
      ["Find a download", "Open the browser menu and choose Downloads, or press Ctrl+J.\nFind the file and choose Show in folder to see where Windows saved it.\nTo change where future files go, open Settings → General → Downloads and pick a folder or ask each time.", "Clearing the download list leaves the files on your computer."]
    ]
  },
  ...workspaceGuides,
  {
    slug: "appearance", group: "Preferences", title: "Appearance and new tabs",
    intro: "Choose a theme, adjust the size of pages and decide what appears when you open a tab.",
    sections: [
      ["Window colors", "Open Settings → Appearance → Theme. Choose Light, Dark or System to match Windows, then pick a browser palette. Font and text size are also in Appearance. You can give each space its own color and choose whether light websites also darken at night."],
      ["Page zoom", "If the words on a website are too small, hold Ctrl and press the plus key. Use the minus key to make them smaller. Press Ctrl+0 to go back to your usual size."],
      ["Clock and greeting", "Open Settings → New tab to customize the greeting and time. With the clock enabled, choose Modern or Classic and a 12-hour, 24-hour or system format. Turn Show date on or off."],
      ["Wallpaper", "Under New tab background, choose the built-in wallpaper, a solid color or a custom image. Pick a color or choose a local wallpaper, then open a new tab to preview it."],
      ["Start over", "Use the reset option in Settings → General to restore preferences while keeping your bookmarks and wallpaper image."]
    ]
  },
  {
    slug: "privacy", group: "Preferences", title: "Privacy and blocking",
    intro: "Control which requests Micro blocks on Windows and remove browsing data for a single site or across sites.",
    sections: [
      ["Ads and trackers", "Some websites ask other companies to show ads or record your visit. In Settings → Privacy, you can block ads and trackers separately. Ads that come from the website itself may still appear."],
      ["Allow a website", "If part of a site stops working, try adding its address under Site exceptions. Reload the page. This allows ads and trackers on the site and its subdomains. If nothing changes, remove the exception."],
      ["Read the daily total", "The number on a new tab shows how many times Micro blocked an ad or tracker today. One ad can make several requests, so the count may be higher than the number of ads you noticed. It resets at midnight."],
      ["Clear site data", "A cookie is a small piece of information a site saves, often to remember that you signed in. In Settings → Privacy, you can clear data for one site. You may need to sign in again afterward."],
      ["Site colors", "Open Site controls in the address bar. Follow settings lets Micro use a site’s own dark theme first when automatic darkening is on. Choose Use site colors to leave the page alone or Always darken to force darkening. If images or text look wrong, switch back to Use site colors."],
      ["Site permissions", "Open site controls in the address bar to review cookies and set the camera, microphone, location or notifications to Ask, Allow or Block. In Notifications settings, silence requests without changing saved permissions."],
      ["Private browsing", "Press Ctrl+Shift+N to switch to private browsing. Private pages stay out of history and saved sessions. Close all private windows to end the session. Downloaded files remain on disk."],
      ["Site icons", "In Settings → Appearance, set Favicons to Site icons, Letters or Off. Letters use the first character of each website’s hostname and skip www."]
    ]
  },
  {
    slug: "pets", group: "Preferences", title: "Browser and desktop pets",
    intro: "In the Windows development build, choose a free offline companion or leave pets off. You can preview the catalog before enabling a pet.",
    sections: [
      ["Choose a character", "Open Settings → Pets. Search by name, animal or style. Select a portrait and try Idle, Loading and Sleep. Select Full body to try Walk. Choose Use this pet to enable it."],
      ["Change the look", "Set a nickname of up to 32 characters. Choose 24, 30 or 36 px. Micro remembers Original or Full body separately for each character."],
      ["Move or pause", "Turn on Animate companion to use Follow cursor. Drag to place your pet or flick it toward an edge. Turn off animation to keep the portrait still."],
      ["Switch to the Windows desktop", "Enable Desktop mode while Micro is running. Drag the companion to reposition it. Right-click your pet and choose Pet settings or Hide pet. Turn off Desktop mode in Pets to return it to the browser."],
      ["Keep clicks for reactions", "Turn off Click your pet to search if you prefer a companion without a search panel. Searching external sites requires a connection."]
    ]
  },
  {
    slug: "companion-search", group: "Preferences", title: "Companion search and voice",
    intro: "Use your existing search shortcuts from a pet. You decide which providers are available, whether to use the microphone and what the profile remembers.",
    sections: [
      ["Start with typing", "Enable a browser companion and Click your pet to search in Settings → Pets. Click it or press Ctrl+Alt+P. Slide through the provider row or type yt jazz for YouTube or gh rust for GitHub. The matching provider lights up. Press Enter or the arrow to open results in a new tab. The bubble confirms where the search went."],
      ["Choose sites", "Expand Search providers. Use Select all and uncheck any you want to leave out. Filter by name or shortcut to select or clear just the matching sites. If no site is available, enable at least one here and check its shortcut in Settings → Search. Select a different provider to replace a typed shortcut. Select it again to return to automatic search."],
      ["Dictate locally", "Turn on Voice input. Click the microphone or press Ctrl+Shift+M. Check the transcription, correct any mistakes and submit. If dictation fails, check Windows microphone access and speech recognition or type instead. If results fail to load, check the connection and destination site."],
      ["Optional wake phrase", "Click to speak is recommended. Press Ctrl+Alt+M to open listening controls. Always listen for “Hey Micro” keeps the microphone active and can use more battery and memory. Say the phrase, pause and then speak. This setting ends on profile switch, private browsing or exit."],
      ["Review and clear", "Press Ctrl+Alt+H for companion history. Settings → Pets has separate controls for up to 50 recent and 50 frequent entries. Clear both lists to remove all companion records. Turn off both preferences to stop saving them. Private browsing skips these lists. Browser history and account activity on search sites are separate."],
      ["Change the keys", "Open Settings → Shortcuts and select a companion action to record a different key combination."]
    ]
  },
  {
    slug: "rendering", group: "Preferences", title: "Scrolling and window performance",
    intro: "Narrow down a slowdown by checking one page, one window action and one setting at a time.",
    sections: [
      ["Scroll a familiar page", "Micro uses the web runtime’s scrollbar by default. Its width and appearance may vary by site. Compare the same page at the same zoom before changing settings."],
      ["Check a restored window", "Minimize Micro, restore it and drag a window edge. Check whether the page follows the frame and reaches the right size when you stop. For split view, check both panes."],
      ["Separate sleep from resizing", "A sleeping tab marked Zz needs to wake when selected. Repeat the action on an already visible page to isolate the delay. Include your Windows version, display scale and tab layout when reporting a problem."],
      ["Interpret measurements", "GPU-process CPU measures processor time spent by the graphics process. Hardware utilization and video memory are separate measurements. Compare frame intervals and the amount of work completed alongside CPU."]
    ]
  },
  {
    slug: "performance", group: "Preferences", title: "Tab sleep",
    intro: "Micro can pause pages you haven’t used in a while. They stay in your tab list so you can pick up where you left off.",
    sections: [
      ["Set a delay", "Open Settings → Performance.\nTurn on Put inactive tabs to sleep.\nChoose how long to wait, from one minute to two hours. A sleeping tab shows Zz. Click it to use the page again.", "The usual delay is 30 minutes. If you’re unsure, start there."],
      ["Choose a resource preference", "Choose Balanced if you’re unsure. Try Memory saver if your PC slows down with lots of tabs open. Pick Performance if you often switch back and forth and want recent tabs to stay ready."],
      ["Keep a site awake", "If you need a page such as a live scoreboard to keep updating, add its address under Always keep these sites awake. Micro also keeps music, forms you’ve edited and both pages in split view awake during normal use."]
    ]
  },
  {
    slug: "windows", group: "Preferences", title: "Windows, language and alerts",
    intro: "Choose how Micro opens, change the language and manage notifications.",
    sections: [
      ["Startup and home", "Under Settings → General → Startup, choose whether Micro starts at Windows sign-in. Set a home address for Alt+Home or leave it empty to open a new tab. Choose whether to continue your last session."],
      ["Set the default browser", "Select Make Micro my default browser under General. Confirm the choice in Windows Default apps. Open a web link from another app to check it."],
      ["Change language", "Under General → Languages, choose one of 18 interface languages or match Windows. Untranslated controls fall back to English. This setting leaves website language preferences unchanged."],
      ["Choose alerts", "Use Notifications to manage pinned counts, download alerts, bookmark confirmations and protection messages. You can also silence website notifications without resetting individual permissions."]
    ]
  },
  {
    slug: "shortcuts", group: "Reference", title: "Keyboard shortcuts",
    intro: "These are the Windows defaults. If you’ve reassigned a key, the binding shown in Settings takes precedence.",
    sections: [
      ["Default shortcuts", "Hold down the first key while you press the next one. For example, Ctrl+T means hold Ctrl, tap T and then release both keys. This opens a new tab."],
      ["Reassign a shortcut", "Open Settings → Shortcuts. Select the binding for an action and press the new combination. Use Ctrl or Alt with a letter, number, comma, Tab or left or right arrow. If another action already uses the combination, choose a different one. Press Escape to cancel.", "Select Restore default shortcuts to reset all bindings."]
    ]
  },
];

export const guideUrl = (slug: string) => slug ? "/docs/" + slug : "/docs";
