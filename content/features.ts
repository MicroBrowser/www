export const groups = [
  {
    id: "tabs", title: "Tabs, folders and spaces", guide: "tabs",
    items: [
      ["Tab layouts", "Choose Left, Top or Right in Settings → Appearance. Press Ctrl+Alt+S to hide the sidebar or keep just the icons. Press it again to expand."],
      ["Spaces", "Give work, hobbies and personal browsing separate tabs, pins and color palettes. Switch spaces without closing a project."],
      ["Tab folders", "Ctrl-click several tabs and choose Add tabs to group. Name, color, collapse or reopen a folder. Ungroup it to keep the pages open."],
      ["Pinned tabs", "Drag a tab into the pinned area to keep it above your other tabs. Clear closes loose tabs without asking and keeps pins, folders and split views. Show unread counts when a page includes a count in its title."],
      ["Find an open tab", "Press Ctrl+Shift+A to find a title, address or space. Use the arrows and Enter to open a match, even in another space."],
      ["Tab selection", "Ctrl-click to pick individual tabs, Shift-click a range or press Ctrl+A with the tab strip focused to select the whole space. Ctrl+Shift+T reopens a closed tab."],
      ["Smart top tabs", "Open related tabs beside their source, fold sleeping pages to icons and use the tab count to find an open page. Turn on Smart in Settings → Tabs."],
      ["Tab clean-up", "Review tabs you haven’t used for a day or set an automatic closing interval. Both options start off. Sleeping a tab leaves it open."],
      ["Session restore", "Reopen your previous session at startup. Restored pages can load as you return to them."],
    ],
  },
  {
    id: "pages", title: "Split view and page tools", guide: "split-view",
    items: [
      ["Split view", "Pair the current tab with a previous tab in the same group and pin state with Ctrl+Shift+S, or drag a tab into a split. Stack pages, resize them, swap sides by dropping one partner onto the other or pressing Ctrl+Shift+X or move the pair together."],
      ["Hide or move elements", "Press Ctrl+Shift+H to hide distractions or drag an element into place. Micro remembers your changes on that page. Press Ctrl+Shift+U to restore them."],
      ["Site customizations", "Find a website in Settings to restore a single change, edit its CSS or reset every page on the site."],
      ["Site styles", "Press Ctrl+Shift+Y to preview your own CSS and save it for the site in this profile."],
      ["Peek", "Shift-click a link to preview it. Open the preview as a tab or in split view, or press Esc to close it."],
      ["Floating video", "Press Ctrl+Shift+P on a supported video or let it float when you switch tabs. Play, pause, mute, seek and return to the original tab."],
      ["Tab audio", "Click the speaker to mute one tab or mute several selected tabs together."],
      ["Find and zoom", "Find text with Ctrl+F. Use the zoom controls in the top bar or hover at the top of a sidebar layout. Change the page zoom, reset it with Ctrl+0 or set a default for new pages."],
      ["Capture and share", "Save the visible page as a JPEG with Ctrl+Alt+E or copy its link with Ctrl+Shift+C."],
      ["Developer tools", "Right-click a page element or link and choose Inspect, or press Ctrl+Shift+I to open Web Inspector. Reload without cache with Ctrl+Shift+R."],
    ],
  },
  {
    id: "search", title: "Search and navigation", guide: "search",
    items: [
      ["Autocomplete", "Use Tab to complete a suggestion from open tabs, bookmarks or history. Control this in Settings → Search."],
      ["Address overlay", "Press Ctrl+L over a page to find an open tab, bookmark or history entry. Use Tab to complete a suggestion."],
      ["Search engines", "Choose DuckDuckGo, Google, Bing, Brave Search or Startpage, or add a custom HTTPS search provider."],
      ["Site search", "Start a query with !yt, !gh or !w to search YouTube, GitHub or Wikipedia. Add your own keywords and search URLs."],
      ["Page navigation", "Go back, forward or home and reload or stop a page. In split view the controls follow the pane you select."],
    ],
  },
  {
    id: "organize", title: "Tasks and Time", guide: "tasks",
    items: [
      ["Tasks", "Open Tasks with Ctrl+Shift+K. Capture a page for later, add subtasks, set priorities and organize lists or keep a task unfiled."],
      ["Planning", "Switch between lists and boards, search tasks, mark blocked work, set due dates and optional times, and check what’s due on a new tab."],
      ["Task views", "Check the Inbox for unfiled tasks, Today for overdue work and Upcoming for future deadlines. Review completed work separately."],
      ["Task cleanup", "Complete tasks, review discarded items in Trash and confirm before emptying it."],
      ["Focus sessions", "Choose a daily target, set short and long breaks and follow the countdown across tabs. Reading time counts by default. On Windows you can pause credit after five minutes of inactivity."],
      ["Focus blocklist", "Keep distracting sites and their subdomains out of reach during focus rounds. Edit the list in Settings → Time."],
      ["Website time", "Press Ctrl+Shift+F to review time and visits by site. Choose a time range, filter sites and set how long records stay on this device."],
      ["Optional tools", "Turn off Pets, Notes, Tasks or Time on their own Settings pages without erasing saved data. Turning off Time ends the session and pauses tracking."],
    ],
  },
  {
    id: "blocking", title: "Privacy and site controls", guide: "privacy",
    items: [
      ["Ads blocked", "Micro blocks requests to known advertising domains by default. Open a new tab to check the daily blocked request count. Some ads served by the site itself may still appear."],
      ["Tracker protection", "Control tracker blocking separately from ads. Make exceptions for sites that need them."],
      ["Cookie banners", "Hide supported cookie prompts. Hiding a banner does not accept or reject cookies."],
      ["Private browsing", "Press Ctrl+Shift+N to switch to private browsing. Private pages stay out of saved sessions and history. Downloaded files remain on disk."],
      ["Site data", "Review cookies and detected storage by site. Filter the list and remove several sites at once, or clear selected categories across a profile."],
      ["Automatic popups", "An orange dot on Site controls shows when Micro blocks a popup. Allow a trusted site to open windows without a click, then switch it back to Block at any time."],
      ["Site permissions", "Open site controls in the address bar to review cookies and choose Ask, Allow or Block for the camera, microphone, location and notifications."],
      ["Website notifications", "Ask, allow or block notifications for a site. Silence notifications and new requests while preserving saved permissions."],
    ],
  },
  {
    id: "rendering", title: "Scrolling and window performance", guide: "rendering",
    items: [
      ["Native scrolling", "Use the runtime’s scrollbar and keep a site’s own styling. Micro skips extra paint work behind a loaded page."],
      ["Window resizing", "Micro groups rapid window changes and applies the latest size to the visible pages, including both sides of a split."],
    ],
  },
  {
    id: "performance", title: "Memory and tab sleep", guide: "performance",
    items: [
      ["Built-in tab suspender", "Idle pages can pause after 1–5 minutes. Choose when to unload them, from one minute to two hours. Unloaded pages reload when selected."],
      ["Resource preferences", "Balanced adapts to the number of open tabs and memory use. Memory saver pauses heavy pages sooner. Performance keeps more recent tabs ready."],
      ["Keep awake", "Press Ctrl+Alt+K to exempt a site. Both split panes, playing media and edited forms stay awake during automatic tab sleep."],
    ],
  },
  {
    id: "notes", title: "Markdown notes", guide: "notes",
    items: [
      ["Write beside a page", "Open Notes with Ctrl+Shift+E or start a note with Ctrl+Alt+N. Dock the editor on either side, switch to full view or move and resize a floating panel across tabs."],
      ["Save a source", "Choose New note from page to capture its title and URL. Type / to format text or [[ to link another note by title."],
      ["Folders, tags and status", "Open one folder at a time, move notes between projects and filter by tags or status. Use Back to go up a level."],
      ["Local files", "Show local files opens the profile’s Markdown files. Notes and their organization stay on your device. Recently Deleted keeps notes for 30 days."],
    ],
  },
  {
    id: "library", title: "Bookmarks, history and downloads", guide: "bookmarks-downloads",
    items: [
      ["Shared bookmarks", "Save one page with Ctrl+D or all tabs with Ctrl+Shift+D. Search your bookmarks across spaces, undo a bookmark action and show favorites on the bookmarks bar or new tabs."],
      ["History", "Search your recent pages with Ctrl+H. Micro keeps up to 250 unique addresses with visit counts and last visit times."],
      ["Downloads", "Track progress in the toolbar or Library. Use site icons to spot files. Filter recent downloads by file type or date with Ctrl+Shift+J or search the full list with Ctrl+J. Pick a folder or ask each time, reveal a file in its folder and clear the list without deleting files."],
    ],
  },
  {
    id: "profiles", title: "Profiles and migration", guide: "profiles",
    items: [
      ["Local profiles", "Create, rename and switch profiles in one window. Separate accounts, bookmarks, history, tabs, spaces, tasks and notes. The profile menu restores your tabs when you switch."],
      ["Profile controls", "Customize a profile’s avatar and name. To remove an added profile, switch away first and confirm its name. Downloaded files stay on disk."],
      ["Browser import", "Bring bookmarks and recent history from Chrome, Chromium, Edge, Brave, Firefox, LibreWolf, Opera, Opera GX, Vivaldi or Zen. Choose the source profile and which data to import."],
      ["File import and export", "Choose Micro during setup to import HTML bookmarks and CSV history together or restore an encrypted .micro backup. Import skips duplicate links and flattens bookmark folders."],
      ["Micro backup", "Export one or all profiles as a password-protected .micro file. Restore selected profiles as new ones, including tabs, groups, tasks, wallpaper and preferences. Include saved Markdown notes, pins, folders, tags and statuses by selecting Saved notes."],
    ],
  },
  {
    id: "pets", title: "Browser and desktop pets", guide: "pets",
    items: [
      ["Pet catalog", "Preview 27 free companions in Settings → Pets. Try a reaction, choose Original or Full body and set a nickname. Artwork and motion work offline."],
      ["Movement", "Choose a size, turn off animation or let your pet follow the cursor. Drag and flick to send it toward an edge."],
      ["Desktop mode", "Keep up to three pets on the Windows desktop while Micro is open. Right-click for Pet settings or Hide pet."],
    ],
  },
  {
    id: "companion-search", title: "Companion search", guide: "companion-search",
    items: [
      ["Search providers", "Click your pet or use Ctrl+Alt+P. Choose which of your search sites appear in the panel."],
      ["Voice input", "Press Ctrl+Shift+M to dictate with Windows and review the words before searching. Optional wake phrase listening lasts for one session."],
      ["Search records", "Control recent history and frequent suggestions independently for each profile. Private browsing skips both lists."],
    ],
  },
  {
    id: "appearance", title: "Appearance and new tabs", guide: "appearance",
    items: [
      ["Themes and palettes", "Choose Light, Dark or System in Settings → Appearance → Theme. Give each space its own window colors and adjust the texture around the edges."],
      ["Dark websites", "Choose whether Micro darkens light websites when the browser is in dark mode."],
      ["Typography", "Choose a browser font or preview and import one from your device. Adjust interface text separately from page zoom."],
      ["Toolbar buttons", "Reorder bookmarks, history, downloads, find and settings by dragging the preview. Hide the controls you rarely use."],
      ["Night light", "Choose a warmer tint now or schedule it for local evenings, even across midnight."],
      ["Wallpapers", "Use the default cloud wallpaper, match the browser theme, pick a solid color or use your own image. Preview the edge dithering as you adjust it."],
      ["New tab", "Choose whether to focus the address bar, display today’s blocked requests and show a greeting, date, favorites and clock. Pick Modern or Classic and a 12-hour, 24-hour or system time format."],
      ["Sidebar and icons", "Choose a left or right sidebar, adjust its width and switch between site icons and letters. Swipe horizontally over the sidebar to switch spaces."],
      ["Glass", "Choose Frosted or Liquid on Windows to see a blurred desktop through the frame, or keep it solid."],
      ["Tab indicators", "See your reading progress and hold Ctrl for shortcut hints. Ctrl+1 through Ctrl+8 select the first eight tabs. Ctrl+9 selects the last."],
      ["Background playback", "Pause or resume supported media from the sidebar, or click the title to jump to its tab. Sharing playback across profiles is optional."],
    ],
  },
  {
    id: "windows", title: "Windows and shortcuts", guide: "shortcuts",
    items: [
      ["Startup and home", "Launch Micro when you sign in to Windows. Set a home page for Alt+Home or leave the address blank to open a new tab."],
      ["Default browser", "Open Windows Default apps from General settings to route web links from other apps to Micro."],
      ["Keyboard shortcuts", "Reassign browser actions in Settings → Shortcuts. Navigate tabs in either direction with Ctrl+Tab and Ctrl+Shift+Tab."],
      ["Interface language", "Choose from 18 languages or match Windows. This changes the browser controls independently of website languages."],
      ["Alerts", "Choose which download, bookmark and protection messages to see and whether pinned tabs show unread counts."],
      ["Command line", "Open a URL in a compact window, start a private window or check the installed version and available flags with micro.exe --help."],
      ["Close warnings", "Choose separate warnings for a group, your last tab, a window with several tabs and quitting by keyboard."],
      ["Help and updates", "Replay the tour, copy diagnostics or contact support by email or GitHub in Help. Check the version, engine, license and available update options in About. Select Check for updates to check now or turn on Update automatically to get updates when you close Micro."],
    ],
  },
];
