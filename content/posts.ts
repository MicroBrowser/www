export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  image: "new-tab" | "search" | "performance" | "notes" | "focus" | "setting-new" | "setting-bookmarks" | "setting-ads" | "split";
  guide: string;
  sections: [string, ...string[]][];
};

export const posts: Post[] = [
  {
    slug: "take-notes-beside-a-source", title: "Keep your source beside your notes",
    description: "Capture a link, compare sources across tabs and leave yourself a trail you can follow when you sit down to write.",
    date: "2026-12-22", category: "Research", image: "notes", guide: "notes",
    sections: [
      ["Start with the source", "Suppose you’re writing about a proposed bus route. You have a city map, a draft timetable and a public meeting agenda open. By tomorrow, you’ll want to know which document promised a bus every fifteen minutes.", "On the timetable page, choose New note from page. Micro adds its title and URL. Write down the proposed frequency, the hours it applies to and the date printed on the document. Now you have a claim you can check."],
      ["Read on the right, write on the left", "Press Ctrl+Shift+E to open Notes beside the page. Type / to see formatting options. Give the morning and evening schedules their own headings so exceptions are easy to spot.", "When the map needs more room, switch to Floating preview. Drag the note away from the route and resize it. It stays with you when you switch to the agenda. Full view gives you room to draft without leaving the page."],
      ["Connect the documents", "Start a new note with Ctrl+Alt+N for the meeting. Type [[ and select the timetable note by title. Add the question you want to ask about weekend service. Now the meeting note points back to the evidence."],
      ["Keep a copy", "Choose Show Notes folder to find the Markdown files for this profile. To move them to another PC, select Saved notes when you export an encrypted backup. If you accidentally delete a note, check Recently Deleted within 30 days."]
    ]
  },
  {
    slug: "move-browser-profiles", title: "Move to Micro without losing your place",
    description: "Bring bookmarks and history from another browser or move a Micro profile to a new Windows PC.",
    date: "2026-12-22", category: "Getting started", image: "setting-bookmarks", guide: "profiles",
    sections: [
      ["Choose where your data belongs", "If your work and personal browsers have different logins, create two profiles in Settings → Profiles. Switch to the destination profile before importing. Spaces within one profile share a bookmark collection and sign-ins."],
      ["Import from another browser", "Close the old browser. In Settings → General, open Import or restore. Pick the detected browser and profile, then select bookmarks, recent history or both. If you don’t see the source, choose HTML or CSV and select a bookmark HTML or history CSV export.", "Micro keeps existing bookmarks, skips duplicate links and flattens folders. History has room for 250 distinct addresses. When space is limited, the newest imported visits fill the available slots. Sign in to your sites again after the move."],
      ["Transfer Micro to a different PC", "Choose Encrypted backup and select the profiles and data to include. Protect your .micro file with a password of at least 12 characters. Store it separately because Micro cannot recover it. On the new PC, select Micro, unlock the file with your password, choose the profiles you want and click Restore. Each restored profile gets a new identity."],
      ["Check before retiring the old machine", "Open a saved tab, check a task list and look through a familiar space. Cookies, private tabs and downloaded files stay behind. Saved notes and pins transfer when selected. Unsaved drafts and recently deleted notes stay behind."]
    ]
  },
  {
    slug: "focus-on-one-task", title: "Turn a full tab bar into one task",
    description: "Plan a focused work session with a task list, a timer and a short list of sites to set aside.",
    date: "2026-12-22", category: "Workflows", image: "focus", guide: "tasks",
    sections: [
      ["Give the session a finish line", "You’re comparing three venues for a community screening. You’ve opened a dozen tabs, but the decision comes down to capacity, cost and accessibility. Press Ctrl+Shift+K and make a task called Shortlist two venues. Add a subtask for each question.", "If you’re waiting for a venue to answer, mark that task as blocked. Give the follow-up a date and time. The next time you open a tab, the due summary can remind you to check the reply."],
      ["Make a short blocklist", "In Settings → Time and Focus, choose a session length and add the sites most likely to interrupt the comparison. The rule covers subdomains, so check whether a site also hosts a tool you need. Start a focus round and leave your venue pages open."],
      ["Use the break to decide", "When the timer ends, write down which question remains. If you still need another round, enable repeating breaks. Micro offers a longer break after every fourth round."],
      ["Check where the time went", "If you’ve enabled website time, press Ctrl+Shift+F and filter the report by site. A site you opened repeatedly for a few seconds might deserve a place on the next blocklist. Time is recorded locally while Micro is in front. You can change the retention period or turn tracking off."]
    ]
  },
  {
    slug: "compare-pages-in-split-view", title: "Compare two pages without losing your place",
    description: "Keep a timetable beside a map, move the divider and send a search to the right pane.",
    date: "2026-12-22", category: "Workflows", image: "split", guide: "split-view",
    sections: [
      ["Put the two pages together", "Open the train timetable, then the walking map. Keep both tabs together in the same group, with both pinned or both unpinned. Press Ctrl+Shift+S to pair the current tab with the one you just used. If you opened something else in between, hold Ctrl and select both tabs. Right-click either one and choose Arrange split view → Add tabs to split view."],
      ["Give the map more room", "Drag the divider until you can read the street names without cutting off the departure times. On a narrow display, stack the pages instead. Ctrl+Shift+X swaps their positions."],
      ["Search in the right place", "Click the timetable and press Ctrl+F to find a station. The address bar, back button and reload control follow the focused pane. Check the focus outline before replacing the timetable with a return schedule."],
      ["Keep or separate the pair", "Drag the pair in the tab list to move both pages together. When the trip is planned, press Ctrl+Shift+S again. Each page stays open in its own tab."]
    ]
  },
  {
    slug: "understand-blocked-requests", title: "What does the blocked count actually mean?",
    description: "Read Micro’s daily counter, adjust ad and tracker settings independently and diagnose a missing page element.",
    date: "2026-12-22", category: "Privacy", image: "setting-ads", guide: "privacy",
    sections: [
      ["Count requests, not rectangles", "One advertising slot can make several requests. A page can also contact a tracking service without showing an ad. Micro counts blocked requests, so the daily total can rise even when the page looks exactly the same.", "The counter carries across restarts during the day. It can’t tell you how many visible ads disappeared or how much faster a page loaded."],
      ["Choose each control separately", "Open Settings → Privacy. Ad blocking targets known advertising domains. Tracker blocking covers tracking requests. A site can still show ads it delivers directly. Cookie banner hiding changes which prompts you see and does not make a consent choice for you."],
      ["Test one change at a time", "If an embedded video disappears, first reload the page. Then try a site exception and reload again. If the video is still missing, restore the original setting. If it returns, you can decide whether the exception is worth keeping.", "For a consent prompt you need to reach, try turning off banner hiding first. That leaves your request blocking preferences in place."]
    ]
  },
  {
    slug: "customize-micro-for-reading", title: "Make Micro easier to read",
    description: "Adjust sidebar text, page zoom and space colors independently, then choose what you see on a new tab.",
    date: "2026-12-22", category: "Appearance", image: "setting-new", guide: "appearance",
    sections: [
      ["Start with a page you know", "Open a long article and look at its tab title. If the title is hard to read but the article looks fine, open Settings → Appearance. Change the interface font and size, check the sample text, then look at the title again."],
      ["Adjust the article separately", "Use Ctrl and the plus or minus key to change the page zoom. Ctrl+0 returns to the default. If you repeat this on most sites, change the default zoom in Appearance. A wider sidebar can also reveal more of a title without shrinking the text."],
      ["Recognize your space at a glance", "Give your work space a cool palette and personal browsing a warmer one. The color of the frame can change with your space while brightness follows Windows. Adjust the edge texture if you prefer a quieter frame."],
      ["Choose what greets you", "In New tab settings, pick a built-in wallpaper, local image or solid color. Try the Classic and Modern clocks against the background. Hide the greeting or date if the page feels crowded, then open a new tab to see the result."]
    ]
  },
  {
    slug: "organize-tabs-with-spaces",
    title: "Three spaces for one busy sidebar",
    description: "Separate a coding session, a weekend film project and tonight’s dinner plans with spaces and tab groups in MicroBrowser for Windows.",
    date: "2026-12-20",
    category: "Workflows",
    image: "new-tab",
    guide: "tabs",
    sections: [
      ["Start with the switch you make most often",
        "It’s Friday afternoon. You’ve got a terminal reference, two model cards and a half-finished training notebook open. You also need a shot list for Saturday. Closing the notebook will make Monday harder. Leaving it between two lighting tutorials makes today harder.",
        "Open the space menu above the sidebar and create Work, Hobbies and Personal. Give each a color you can recognize at a glance. Switching spaces changes the tabs in front of you while keeping your bookmarks available everywhere."],
      ["Keep projects together inside Work",
        "Pin a tool you open every morning, like GitHub. Then hold Ctrl and select the tabs for a single task. Right-click the selection and choose Add tabs to group. Give the group a short name, like Frontend, CLI & tools or AI & machine learning.",
        "Collapse the groups you’re finished with for the day. If you’re debugging a layout, the CSS reference stays in view and the training notebook is a click away."],
      ["Leave a starting point for Saturday",
        "In Hobbies, group the shot list, a lighting tutorial and the edit notes under Filmmaking. Keep freestyle football drills and weekend programming projects in their own groups. When you switch back, the first thing you see is the project you meant to pick up."],
      ["Make room for the ordinary stuff",
        "Personal can be as simple as a YouTube set for the train ride home, a recipe and a hiking map. If you keep fishing a page out of one space to use it in another, press Ctrl+D. A shared bookmark is easier to maintain than three copies of the same tab."]
    ]
  },
  {
    slug: "find-an-open-tab",
    title: "Find the tab you already opened",
    description: "Use MicroBrowser’s address bar to return to an open tab, find a bookmark or search a specific site without opening its homepage first.",
    date: "2026-12-20",
    category: "Shortcuts",
    image: "search",
    guide: "search",
    sections: [
      ["Search by the part you remember",
        "You remember reading about CSS grid on MDN. Was it open, bookmarked or just something you read yesterday? Press Ctrl+L and type CSS. The address bar can show matches from all three places."],
      ["Read the label on the right",
        "Choose the result marked Tab to return to the page that’s already open. A Bookmark is a page you saved on purpose. History is useful for the page you closed before you realized you needed it.",
        "If several results share the same title, add a distinctive word from the URL. Try grid instead of the broader CSS."],
      ["Go straight to a site",
        "For a fresh search, type !gh tauri to look for projects on GitHub or !yt freestyle football to find a trick tutorial on YouTube. Typing just !yt opens YouTube itself.",
        "To add a search you use often, open Settings → Search. Give the site a shortcut and replace the search words in its HTTPS results URL with {query}. Test it with a phrase you know should return a result."]
    ]
  },
  {
    slug: "how-tab-sleep-works",
    title: "What happens when a tab sleeps?",
    description: "Learn how MicroBrowser handles inactive pages on Windows, when the sleep timer applies and how to keep a site awake.",
    date: "2026-12-20",
    category: "Under the hood",
    image: "performance",
    guide: "performance",
    sections: [
      ["A tab and a running page are different things",
        "The row in your sidebar is a way back to a page. Behind it, a Windows webview runs the site. Even a page you haven’t touched in an hour can hold on to memory. Micro can pause an inactive page while leaving its tab in place.",
        "Open Settings → Performance to choose the delay. It starts at 30 minutes. An eligible tab can sleep once the timer expires, but the pages you’ve used most recently get special treatment."],
      ["Choose how many recent pages stay ready",
        "Balanced keeps the two most recent background tabs awake. That’s useful when you’re moving between a draft and a couple of references. Performance keeps three ready. Memory saver lets every eligible background tab sleep once its timer expires.",
        "Critical memory pressure can override that preference. There’s also a separate limit of 64 live pages. If Micro unloads a page to stay within that limit, selecting its tab loads it again."],
      ["Keep a particular site awake",
        "Both visible panes in split view stay active. Media playback and edited forms also protect a tab from routine sleep. For a dashboard you need to keep running in the background, add its domain under Always keep these sites awake. The exception includes subdomains."]
    ]
  }
];

export const postPath = (post: Post) => "/blog/" + post.slug;

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
export const displayDate = (date: string) => dateFormat.format(new Date(date));
