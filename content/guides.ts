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
    slug: "", references: [["Official installer and SHA256SUMS", "/download"]], group: "Getting started", title: "Welcome to Micro",
    intro: "New to Micro? Start by opening a page, then learn how to keep two pages side by side or bring your bookmarks with you.",
    sections: [
      ["Get Micro", "Download Micro-Windows-x64-setup.exe from the official MicroBrowser/Micro release on GitHub. Use a Windows 10 or 11 x64 PC.\nThe preview installer has no Windows publisher signature. In PowerShell, run Get-FileHash -Algorithm SHA256 .\\Micro-Windows-x64-setup.exe in the download folder. Compare the result with the installer entry in SHA256SUMS from the same release. Stop if the hashes differ.\nOpen the verified installer. If SmartScreen says “Windows protected your PC”, choose More info, then Run anyway only if you trust the source. If that option is unavailable, follow your device policy.\nFollow the setup prompts and open Micro from the Start menu."],
      ["Windows requirements", "Micro uses the Microsoft Edge WebView2 Evergreen Runtime to display pages. Windows 11 includes it, and most Windows 10 PCs already have it. If it is missing, install the Evergreen Runtime from Microsoft before launching Micro."],
      ["Browser updates", "Open Settings → About and select Check for updates to check now. Update automatically saves your preference for startup and daily checks. Micro downloads the update, verifies it and installs it when you close the browser. If the download fails, select Try again."],
      ["First launch", "Import your data or choose Start fresh. Pick a layout, search engine and sites to pin, then select Start browsing at the end of setup. Your name is optional and appears in the new tab greeting. The guided tour points out profiles, spaces, groups and Settings inside the browser."],
      ["Open your first pages", "Click the plus sign beside your tabs to open a new tab.\nType a website address or something you want to find, like “weekend weather”.\nPress Enter. Open another tab to look up a map, then click either tab to switch between them."],
      ["Set up your workspace", "The list of pages on the left is your sidebar. Each page has its own tab. A space is a separate set of tabs. For example, you could keep your map and hotel bookings in a Travel space and leave work pages in another."],
      ["Choose your tools", "Choose a companion in Settings → Pets. Under Features in the Settings sidebar, open Notes, Tasks or Time to configure each tool."],
      ["Find a setting", "Click the gear to open Settings, or press Ctrl+,. Type a word like “zoom” in the search box. In these guides, Settings → Appearance means open Settings and then choose Appearance."]
    ]
  },
  {
    slug: "sign-in", group: "Getting started", title: "Troubleshoot sign-in and popups",
    intro: "Start with the page where you clicked Sign in. A blank window, a missing window and a wrong account point to different problems.",
    sections: [
      ["Check Google directly", "Type mail.google.com in a new tab in the same Micro profile. If your inbox opens, Google recognizes this session. You still need to sign in separately to other sites that use Google.", "If Gmail shows an error, save the exact wording. Check the account shown on the page. If you see an unsupported browser message, try a browser Google supports."],
      ["Open a sign-in window on Windows", "In Micro 0.1.1 or later, click Sign in with Google on the site you want to use. A separate sign-in window can send your choice back to the original page. Keep that page open until you return. Ordinary links still follow Open pop-up links in a new tab under Settings → Privacy.", "If you have an earlier version, check Settings → About for updates."],
      ["Allow automatic popups for one site", "Micro blocks windows that open without a click by default. When a popup is blocked, an orange dot appears on Site controls at the right of the address bar. If you trust the site, open Site controls → Permissions, set Automatic popups to Allow and try the action again. Choose Block to undo it. An embedded site cannot use the main site’s permission.", "To manage the same list in Settings, open Privacy → Tracking and pop-ups. Under Allow automatic popups, enter the address of the site that starts the sign-in and select Allow. Return to the site and try again.", "Add the site you were using, such as https://portal.example.com. The exception applies to that exact origin in this profile. Other subdomains and private tabs do not inherit it. Choose Remove beside the address to revoke it."],
      ["A blank tab opens or the original page keeps waiting", "Close the unused tab and return to the original site. If the site offers another way to access the same account, try that. Otherwise, open the original site in another browser and complete the whole sign-in there. That session stays in the other browser."],
      ["The wrong account appears", "Check the Micro profile you are using. Switching spaces keeps the same website sign-ins. Switch profiles if you saved the account in another profile."],
      ["Report a problem", "Include the site name, the button label, your Micro version from Settings → About and what appeared after you clicked. Say whether direct sign-in worked. Leave out passwords, verification codes and full sign-in links."]
    ],
    references: [["Google sign-in help", "https://support.google.com/accounts/answer/7675428"]]
  },
  ...setupGuides,
  {
    slug: "tabs", group: "Browsing", title: "Tabs, groups and spaces",
    intro: "A tab holds one web page. A group keeps related tabs in a folder. A space gives you a separate set of tabs for a project.",
    sections: [
      ["Keep tools handy", "If you open the same site every morning, right-click its tab and choose Pin. Pinned tabs stay in place while you scroll through other tabs. When both kinds are open, pins can take up to 40% of the tab area. Scroll over the pins to see more. A faded edge shows where more pins are hidden. Press Ctrl+Alt+S to collapse or expand the sidebar."],
      ["Choose a layout", "Open Settings → Appearance → Layout. Choose Left, Top or Right. With a sidebar on either side, swipe horizontally over it to switch spaces.", "Choose Hide completely or Show icons only to decide what happens when you collapse the sidebar. If the sidebar is hidden, hover over its edge to show it temporarily without moving the page. Click the edge handle or the button above the icons to keep it open."],
      ["Jump to a tab", "Hold Ctrl to see the available shortcuts. Ctrl+1 through Ctrl+8 switch immediately to those positions in the current space. Ctrl+9 goes to the last tab, even with 40 tabs open. Ctrl+0 resets page zoom. Turn off the number hints in Settings → Appearance without changing the shortcuts."],
      ["Find a tab in another space", "Press Ctrl+Shift+A and type part of the title, address or space name. Use the arrow keys and Enter to switch, or Esc to leave the search. For example, type “flights” to find a booking page without remembering its position. Search covers open tabs across spaces in this session."],
      ["Select several tabs", "Ctrl-click individual tabs or Shift-click to extend a selection across visible tabs. With focus in the tab strip, press Ctrl+A to select all tabs in this space, including tabs in folded groups. Press Esc in the strip to return to the active tab."],
      ["Choose how top tabs behave", "In Settings → Tabs, Standard keeps titles visible. Smart opens related tabs beside their source and folds eligible sleeping tabs to icons. Use the tab count beside the plus button to search the current space."],
      ["Clean up old tabs", "Settings → Tabs → Clean up starts at Never. Choose a delay or set your own. Micro counts unused time in this session and protects pinned, grouped, split and playing tabs. To review before closing, leave automatic closing off and enable Suggest a clean-up for tabs unused for a day."],
      ["Follow your reading", "The active tab fills with grey as you scroll. This is on by default for new profiles. Change Show how far you’ve read in Settings → Appearance."],
      ["Control background media", "With vertical tabs, use the player at the foot of the sidebar to pause or resume a supported video or audio track. Select its title to go to the tab. Hide the player in Settings → Appearance. Automatic Picture in Picture starts on for supported video. In Settings → Tabs → Media you can turn it off or opt in to showing playback across profiles."],
      ["Use warmer colors", "In Settings → Appearance → Night light, choose On now or Scheduled. Set the warmth and local start and end times. A schedule from 21:00 to 07:00 ends the next morning. Choose Off to remove the tint."],
      ["Get help", "Open the profile menu and choose Help. Replay the Micro tour, review shortcuts or copy basic diagnostics before reporting a problem. Diagnostics include the version, engine, layout, language and theme."],
      ["Choose what happens when you quit", "Open Settings → General to start fresh or continue where you left off. Micro asks before closing a window with multiple tabs, the last tab in a profile or a group. The separate Ctrl+Q warning starts off.", "Confirming with Don’t ask me again clears only that warning. Cancel leaves it enabled. Turn it back on under Ask before closing. Private browsing does not offer to remember a choice."],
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
      ["Focus timer", "Start a round in Time and switch tabs. The timer starts in the bottom right. Drag it to move it or hide it while the session continues. Select it to return to Time. A notification temporarily takes its place. Open search or return to the Time tab to put it out of view. When time runs out, Micro shows a notice. With repeating rounds, the notice tells you when a break or the next round begins. Ending a session early skips the alert."],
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
      ["Capture a region", "Press Ctrl+Alt+E on a webpage. Drag to select an area and adjust its edges before saving."],
      ["Preview a link", "Shift-click a link to peek at the destination. Keep it in a tab or move it into split view to read both pages together."],
      ["Pair two pages", "Open two tabs in the same space, such as a recipe and a shopping list.\nClick the first tab. Hold Ctrl and click the second one.\nRight-click either selected tab and choose Open in Split View. You should now see both pages in one window."],
      ["Find the Add button", "Add is available on new tabs and pages while there is only one pane. Check Settings → Appearance → Show the Add button for split view if it’s missing. Notes and Tasks appear when enabled in Settings."],
      ["Bring in an open tab", "In Settings → New tab → Content, turn on “Show open tabs in split view”. It’s off by default. When a webpage is paired with a new tab, choose a row under “Or bring in an open tab” below the search bar. The list shows pages in the same space and tab group with the same pin status. If there are no matches, you can still search or type an address."],
      ["Navigate one pane", "Click the page you want to use. The outline shows which side is selected. Back, Reload and the address bar now work on that side."],
      ["Change the arrangement", "Drag the divider or focus it and press an arrow key to resize. Double-click it or press Enter to return to an even split. To put one above the other, right-click either tab and choose Arrange Split View → Show stacked. Press Ctrl+Shift+X or drag one member of the split onto its partner to swap the tabs and their pages."],
      ["Leave split view", "Right-click a paired tab and choose Arrange Split View → Unsplit tabs. Both pages stay open. You can also press Ctrl+Shift+S."]
    ]
  },
  {
    slug: "search", group: "Browsing", title: "Address bar and search",
    intro: "Search with your preferred engine or go straight to a particular website using a shortcut.",
    sections: [
      ["Choose a search engine", "Click the address bar and type a question or website address. Press Enter to go there. To search from any page, press Ctrl+L. If a matching tab appears, click it to go back to that page.", "Micro uses DuckDuckGo by default. Open Settings → Search to choose Google, Bing, Brave Search or Startpage instead."],
      ["Complete a search or address", "Press Tab to accept a completion from open tabs, bookmarks or history. Turn off Autocomplete searches and addresses in Settings → Search if you prefer to type the whole address."],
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
      ["Show bookmarks", "Press Ctrl+Shift+B to show or hide bookmarks. Top tabs put them below the address bar. An expanded sidebar puts them below pinned tabs. Set each layout separately in Settings → Appearance. Bookmarks on new tabs have their own switch in Settings → New tab."],
      ["Track a transfer", "During a download, hover over the progress ring beside the bookmark button to see received bytes. The ring shows a combined percentage when every active file has a known size. Click it to open Downloads."],
      ["Filter downloads", "Press Ctrl+Shift+J for recent downloads. Use the filter to narrow the list by file type or date. Hover over a download to copy its source link."],
      ["Find a download", "Open the browser menu and choose Downloads, or press Ctrl+J.\nFind the file and choose Show in folder to see where Windows saved it.\nTo change where future files go, open Settings → General → Downloads and pick a folder or ask each time.", "Clearing the download list leaves the files on your computer."]
    ]
  },
  ...workspaceGuides,
  {
    slug: "appearance", group: "Preferences", title: "Appearance and new tabs",
    intro: "Choose a theme, adjust the size of pages and decide what appears when you open a tab.",
    sections: [
      ["Window colors", "Open Settings → Appearance → Theme. Choose Light, Dark or System to match Windows, then pick a browser palette. Font and text size are also in Appearance. Upload a custom space icon or choose no icon. You can give each space its own color and choose whether light websites also darken at night."],
      ["Page zoom", "Press Ctrl++ or Ctrl+- to resize a page. With top tabs, open the zoom indicator beside the address bar. With a sidebar, move to the top of the page to reveal the controls. Choose Reset or press Ctrl+0 to return to your default zoom."],
      ["Import a font", "Open Settings → Appearance → Browser font. Choose Import font at the bottom, select a local file and check the preview. Choose Use font or replace the saved font. Remove font clears the imported copy."],
      ["Arrange toolbar buttons", "In Settings → Appearance, find Toolbar buttons. Drag visible buttons left or right in the preview. Select a button to show or hide it. Look beside the address bar with top tabs or at the foot of a sidebar. Restore defaults puts the buttons back."],
      ["Clock and greeting", "Open Settings → New tab to customize the greeting and time. With the clock enabled, choose Modern or Classic and a 12-hour, 24-hour or system format. Turn Show date on or off."],
      ["Wallpaper", "Under New tab background, choose Clouds (default), match the browser theme, pick a solid color or use a custom image. Pick a color or choose a local wallpaper, then open a new tab to preview it."],
      ["Start over", "Use the reset option in Settings → General to restore preferences while keeping your bookmarks and wallpaper image."]
    ]
  },
  {
    slug: "privacy", group: "Preferences", title: "Privacy and blocking",
    intro: "Control which requests Micro blocks on Windows and remove browsing data for a single site or across sites.",
    sections: [
      ["Website analytics", "On microbrowser.app, we use Vercel Web Analytics to measure page views and requests for the Windows installer. These measurements cover this website only. Micro does not report the sites you visit.", "The public download count comes from GitHub. It includes repeat downloads and updates across stable Windows releases. It cannot tell us how many people installed Micro."],
      ["Ads and trackers", "Some websites ask other companies to show ads or record your visit. Micro blocks known ad and tracker domains by default. In Settings → Privacy, you can adjust each protection separately. Ads that come from the website itself may still appear."],
      ["Browser diagnostics", "Micro has no first-party browsing analytics. WebView2 sends required diagnostics to Microsoft. Windows controls optional diagnostics. SmartScreen can send URLs and download information to Microsoft to check for threats."],
      ["Allow a website", "If part of a site stops working, try adding its address under Site exceptions. Reload the page. This allows ads and trackers on the site and its subdomains. If nothing changes, remove the exception."],
      ["Read the daily total", "The number on a new tab shows how many times Micro blocked an ad or tracker today. One ad can make several requests, so the count may be higher than the number of ads you noticed. It resets at midnight."],
      ["Clear browsing data", "In Settings → Privacy, open Clear browsing data. Choose history, cached files, cookies or detected site storage. Review removal shows what you chose. Confirm removal clears those categories for all time in this profile. Clearing cookies can sign you out. Bookmarks and open tabs stay in place."],
      ["Remove data for selected sites", "Open Settings → Privacy → Manage site data to see cookie counts and detected storage. Filter the list, tick individual sites or choose Select matching. Changing the filter resets your selection. Choose Remove selected, check the site names and confirm. This leaves browsing history and cached files alone.", "Look for progress and results inside the panel you used. If a site stores data again, close its tabs and choose Refresh before trying again."],
      ["Site colors", "Open Site controls in the address bar. Follow settings lets Micro use a site’s own dark theme first when automatic darkening is on. Choose Use site colors to leave the page alone or Always darken to force darkening. If images or text look wrong, switch back to Use site colors."],
      ["Site permissions", "Open site controls in the address bar to review cookies and set the camera, microphone, location or notifications to Ask, Allow or Block. In Notifications settings, silence requests without changing saved permissions."],
      ["Private browsing", "Press Ctrl+Shift+N to switch to private browsing. Private pages stay out of history and saved sessions. Close all private windows to end the session. Downloaded files remain on disk."],
      ["Site icons", "In Settings → Appearance, set Favicons to Site icons, Letters or Off. Letters use the first character of each website’s hostname and skip www."]
    ]
  },
  {
    slug: "pets", group: "Preferences", title: "Browser and desktop pets",
    intro: "In Micro for Windows, choose from 27 free offline companions or leave pets off. You can preview the catalog before enabling a pet.",
    sections: [
      ["Choose a character", "Open Settings → Pets. Try Dash or Ronaldo, or search by name, animal or style. Select a portrait and try Idle, Loading and Sleep. Select Full body to try Walk. Choose Use this pet to enable it. Preview another and choose Add to group to display up to three together."],
      ["Change the look", "Set a nickname of up to 32 characters. Choose a size from 24 px to Fit screen. Large pets scale down to fit the available space. Micro remembers Original or Full body separately for each character."],
      ["Move or pause", "Turn on Animate companion to use Follow cursor. The whole group follows together. Drag to place your pet or flick it toward an edge. Turn off animation to keep the portrait still."],
      ["Switch to the Windows desktop", "Enable Desktop mode while Micro is running. Drag each companion independently. Click one to open search on the desktop. Right-click your pet and choose Pet settings or Hide pet. Turn off Desktop mode in Pets to return it to the browser."],
      ["Keep clicks for reactions", "Turn off Click your pet to search if you prefer a companion without a search panel. Searching external sites requires a connection."]
    ]
  },
  {
    slug: "companion-search", group: "Preferences", title: "Companion search and voice",
    intro: "Use your existing search shortcuts from a pet. You decide which providers are available, whether to use the microphone and what the profile remembers.",
    sections: [
      ["Start with typing", "Enable a companion and Click your pet to search in Settings → Pets. Click the pet or press Ctrl+Alt+P. Type y to narrow the providers, then choose YouTube or finish typing yt and press Space. Type your query and press Enter to open the results. You can also pick a provider from the row before typing."],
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
      ["Pause or unload", "With tab sleep enabled, an idle page can pause after 1–5 minutes. A paused page resumes in place. Unloading frees more memory and reloads the page when you return."],
      ["Set the unload delay", "Open Settings → Performance and enable Put inactive tabs to sleep. Under Free memory from idle tabs after, choose from one minute to two hours. The default is 30 minutes.", "Large pages and low available memory can trigger an earlier unload."],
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
      ["Default shortcuts", "Hold Ctrl and tap T to open a new tab. To switch, press Ctrl+1 through Ctrl+8 or Ctrl+9 for the last tab. Press Ctrl+Shift+A to search across spaces. These are the default bindings. Your saved keys appear in Settings → Shortcuts."],
      ["Reassign a shortcut", "Open Settings → Shortcuts. Select the binding for an action and press the new combination. Use Ctrl or Alt with a letter, number, comma, Tab or left or right arrow. If another action already uses the combination, choose a different one. Press Escape to cancel.", "Select Restore default shortcuts to reset all bindings."]
    ]
  },
];

export const guideUrl = (slug: string) => slug ? "/docs/" + slug : "/docs";
