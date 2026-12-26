export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  image: "pets" | "desktop" | "quiet" | "voice" | "history" | "scroll" | "tabs" | "resize" | "new-tab" | "search" | "performance" | "notes" | "focus" | "setting-new" | "profiles" | "setting-ads" | "split";
  guide: string;
  sections: [string, ...string[]][];
};

export const posts: Post[] = [
  {
    slug: "when-google-sign-in-stalls", title: "Gmail opens, but Sign in with Google does nothing",
    description: "Why a working inbox and a silent sign-in button can happen in the same browser.",
    date: "2026-12-26", category: "Guides", image: "search", guide: "sign-in",
    sections: [
      ["Two clicks with different jobs", "You can read your email in one tab. In another, you click Sign in with Google to join a shared project. Nothing changes. Before resetting your password, check which page is waiting for a reply.", "Gmail only needs to know that you signed in to Google. The project site needs a separate answer from Google before it can open your workspace."],
      ["What the second page is waiting for", "Some sites take you to Google and bring you back in the same tab. Others open a small window so the project stays on screen. After you choose an account, that window sends a reply to the page that opened it.", "Earlier versions of Micro opened popup addresses like ordinary links. That works for a help article, but it can break the return trip for a login. In the upcoming Windows update, a sign-in popup can keep its connection to the page that opened it. That also helps when a site starts with an empty window and fills it in later."],
      ["Try the shortest test", "Open mail.google.com directly in the same profile. If your inbox opens, return to the project and click Sign in with Google. Keep the project open while you choose your account. If you see an orange dot on Site controls beside the address bar, check which site is asking. For a site you trust, set Automatic popups to Allow, then try again. You can switch it back to Block afterward. If Google is the only choice, open the project itself in another browser and finish there.", "If Gmail itself fails to load, that is a different clue. Record the exact error before changing settings. Clearing every cookie would sign you out of other sites and could leave the original problem in place."]
    ]
  },
  {
    slug: "work-and-personal-inboxes", title: "Keep two inboxes open without switching accounts",
    description: "Use a profile for each account and a space for each project. Here is how to tell which one you need.",
    date: "2026-12-26", category: "Guides", image: "profiles", guide: "profiles",
    sections: [
      ["The calendar test", "You open a meeting invitation from work and the calendar asks for access. Look at the account picture first. If you see your personal address, a tidy row of work tabs alone will not solve the problem.", "A space groups pages. Two spaces in the same profile still share the cookies a site uses to remember you. A second profile gives the site a separate place to remember another account."],
      ["Give work its own profile", "Finish any edits, then open Profiles in Settings. Create a profile called Work and pick a picture you can recognize at a glance. Switch to Work, open your calendar directly and sign in with your work address.", "Switch back to Personal and open the same calendar address. Check the email address shown in each account menu. You can now return to either calendar by changing profiles without signing out."],
      ["Keep projects inside the account", "If you manage two clients with one work address, create a space for each client inside Work. Keep the relevant calendar, brief and files together. When you share a document, check the sending address and recipients before you click Send.", "Profiles help prevent mix-ups. Anyone with access to your Windows account can switch between them, so give other people their own Windows accounts on a shared PC."]
    ]
  },
  {
    "slug": "clean-up-a-recipe",
    "title": "Put the ingredients above the story",
    "description": "Make a recipe you cook every week easier to follow, and undo a change if you hide too much.",
    "date": "2026-12-25",
    "category": "Guides",
    "image": "resize",
    "guide": "page-tools",
    "sections": [
      [
        "Start with the next thing you need",
        "Your hands are covered in flour. The oven is hot. You need the amount of salt, and the ingredient list is somewhere below a newsletter signup and a dozen photographs. Set up the page once before you cook."
      ],
      [
        "Clear a little space",
        "Press Ctrl+Shift+H and move the pointer over the signup. Watch the highlighted outline. If it surrounds the entire recipe, move closer to the signup text until only the box is selected. Click to hide it. Ctrl+Z undoes the last change."
      ],
      [
        "Move the list",
        "Hold the ingredient list until the pointer changes. Drag it above the introduction and release. Press Esc to finish. Reload the recipe and check the layout at the width you actually use in the kitchen."
      ],
      [
        "Leave yourself a way back",
        "Press Ctrl+Shift+U to see what you hid. Restore a section if a redesign makes part of the page disappear. For a temporary change, try the site style editor with Ctrl+Shift+Y and press Esc to discard the preview."
      ]
    ]
  },
  {
    "slug": "one-focus-round",
    "title": "One focus round, one finished task",
    "description": "Work through a reading list with a timer, a floating note and a clear stopping point.",
    "date": "2026-12-25",
    "category": "Guides",
    "image": "notes",
    "guide": "overlays",
    "sections": [
      [
        "Write a task you can check off",
        "“Research trains” could take all afternoon. Try “Choose the last train that gets me home by ten.” Put that in Tasks. Now you know exactly when to stop looking."
      ],
      [
        "Choose what can interrupt you",
        "Open Settings → Time. Add the sites you tend to visit when a timetable gets tedious. Leave the railway site and the map available. Start a focus round in Time, then switch back to the timetable. The countdown follows you at the bottom."
      ],
      [
        "Keep one note in sight",
        "Choose Preview under Open Notes in. Write down the departure, arrival and number of changes. Switch to the second timetable. The same floating note stays over the page, so you can compare both routes without memorizing either one."
      ],
      [
        "Close the loop",
        "Write the winning departure at the top of the note and check off the task. When the timer ends, use the notice as a stopping point. Tomorrow you can open the note and buy the ticket without repeating the search."
      ]
    ]
  },
  {
    "slug": "measuring-tab-memory",
    "title": "Why we ran the forty-tab test twice",
    "description": "A second run changed what we could say about memory use on Windows.",
    "date": "2026-12-25",
    "category": "Engineering",
    "image": "performance",
    "guide": "performance",
    "sections": [
      [
        "What counts as memory?",
        "A browser with twenty open tabs might be showing one article while nineteen pages wait in the background. For change #127 we measured private working set, the memory resident in RAM that belongs to individual processes. Shared pages fall outside that number."
      ],
      [
        "Give each build the same work",
        "We opened the same local pages in a 1200 × 800 window on Windows. Both builds used Balanced mode with a thirty-minute timeout. We sampled after 78, 85 and 92 seconds from the last page load and took the median."
      ],
      [
        "Reverse the order",
        "With twenty tabs the median fell from 693.0 to 459.5 MiB. With eight it rose from 344.3 to 353.6 MiB. Forty tabs looked promising at first, falling from 822.3 to 695.0 MiB. When we reversed the order of the builds, the older build used 505.0 MiB and the newer one used 521.7 MiB."
      ],
      [
        "Go back to the oldest tab",
        "Lower memory can come with a cost. In the twenty-tab test the wait for the second frame on return went from 49 to 101 milliseconds. That is why we track the return trip alongside memory. These runs tell us about open pages. They cannot tell us how much memory an empty browser uses."
      ]
    ]
  },
  {
    slug: "find-one-page-in-forty-tabs", title: "Finding one page among forty tabs",
    description: "Use a position when you know it, a title when you remember it and a space when you need the whole project.",
    date: "2026-12-24", category: "Guides", image: "tabs", guide: "tabs",
    sections: [
      ["Start with what you remember", "You opened a train timetable yesterday. Today you have forty tabs and the page is somewhere in the middle. Press Ctrl+Shift+A and type the station name. Micro matches open page titles, addresses and space names. Use the arrow keys and Enter to open the match."],
      ["Keep the shortcuts predictable", "Ctrl+1 through Ctrl+8 take you straight to the first eight tabs in the current space. Ctrl+9 goes to the last one. With forty tabs open that means tab forty. Ctrl+0 still resets page zoom."],
      ["Give a project a home", "Ctrl-click the train timetable, hotel and map. Right-click your selection and choose Add tabs to group. Call it Weekend. Fold the group while you work. The pages are still searchable."],
      ["Close only what you mean to", "When focus is in the tab strip, Ctrl+A selects the whole space. A folded group can contain tabs you cannot see. Press Esc to return to one tab before closing anything. To remove a folder and leave its pages open, choose Ungroup tabs."]
    ]
  },
  {
    "slug": "meet-the-pets",
    "title": "Meet the 15 companions in MicroBrowser",
    "description": "Try a fox, a pixel frog or a miniature CRT monitor. Each has its own way of saying hello.",
    "date": "2026-12-23",
    "category": "Design",
    "image": "pets",
    "guide": "pets",
    "sections": [
      [
        "Start with a movement",
        "Give two characters the same job and watch the difference. Bit takes deliberate, blocky steps. Rusty trots with a waving tail. Dash, a lynx in a teal football kit, dribbles a ball as he runs. You can also choose Ronaldo in Settings → Pets. Dot, a tiny CRT monitor, squashes down like a spring. We wanted each character to be recognizable even at 24 pixels."
      ],
      [
        "A casting call in Settings",
        "In the Windows development build, open Settings → Pets. Search for fox to compare Rusty and Volt. Try Classic desktop to meet Dot and Mac, the floppy disk. Select a portrait, switch to Full body and try Walk. Use this pet confirms your choice.",
        "Maple, Mochi, Orbit, Pip, Fern, Jelly, Wisp and Sunny round out the cast. Try Sleep on a few before you decide. Some of the best differences are in how little they move."
      ],
      [
        "Keep the one you like",
        "The whole catalog comes with Micro. Artwork and reactions work offline, and the companion starts switched off. For a still portrait, choose Original and turn off Animate companion."
      ]
    ]
  },
  {
    "slug": "the-desktop-pet",
    "title": "Give a companion room on the Windows desktop",
    "description": "Move a pet outside the browser, try a gentle toss and bring it back when you want a clear desktop.",
    "date": "2026-12-23",
    "category": "Windows",
    "image": "desktop",
    "guide": "pets",
    "sections": [
      [
        "Switch to your sketchbook",
        "Imagine following a drawing lesson in MicroBrowser and switching to a sketchbook app to try the next stroke. A pet inside the browser disappears behind the canvas. Desktop mode lets the same character stay in view while Micro remains open."
      ],
      [
        "Find a quiet corner",
        "Open Settings → Pets and turn on Desktop mode. Drag the pet slowly toward a clear edge and release it gently to place it. Repeat the gesture with a quick flick and watch how it travels toward the boundary.",
        "Try Follow cursor as you move between tools. If you keep reaching for the same group of buttons, switch following off and drag the character away from them."
      ],
      [
        "Bring it home",
        "Right-click the desktop companion, choose Pet settings and turn off Desktop mode to return it to the browser. Closing Micro ends the desktop session. There’s no separate pet app to find and quit."
      ]
    ]
  },
  {
    "slug": "a-quieter-pet",
    "title": "A companion that gives you room to read",
    "description": "Three adjustments for long articles, shared screens and moments when you want a still page.",
    "date": "2026-12-23",
    "category": "Accessibility",
    "image": "quiet",
    "guide": "pets",
    "sections": [
      [
        "How much movement feels right?",
        "A little hop feels different on a new tab and halfway through a dense paragraph. MicroBrowser separates movement from the choice of character, so you can keep a favorite face in the browser while making the page around it quieter."
      ],
      [
        "Try one change at a time",
        "Start by switching off Follow cursor in Settings → Pets. Move your pointer along a few lines of text. If you still find your attention drifting, turn off Animate companion. Compare Original with Full body to choose the simpler silhouette.",
        "Try 24 px on a small display, then compare it with 30 or 36 px at your usual reading distance. You can keep a different body style for each pet."
      ],
      [
        "Before you share a screen",
        "To show a colleague only the page, turn off Enable browser companion. Returning a desktop pet to the browser changes where it lives and leaves it enabled."
      ]
    ]
  },
  {
    "slug": "search-from-a-pet",
    "title": "Three ways to choose where a search goes",
    "description": "Use a prefix, a provider menu or a spoken phrase to send your query to the right site.",
    "date": "2026-12-23",
    "category": "Search",
    "image": "search",
    "guide": "companion-search",
    "sections": [
      [
        "From code to a demonstration",
        "Suppose you’re learning how a sorting algorithm works. You want an implementation first and a visual explanation second. Enable a pet and Click your pet to search under Settings → Pets. Click the pet or press Ctrl+Alt+P."
      ],
      [
        "Try the automatic route",
        "With the default shortcuts available, type gh merge sort. The GitHub shortcut lights up. Review the terms and submit. Next time, try search YouTube for merge sort animation. Choose a video from the results.",
        "Already know the destination? Pick it from the provider menu and type only the topic. This helps when the first word of a query is also one of your shortcuts."
      ],
      [
        "Trim the menu",
        "Open Search providers in the companion settings. Start with Select all and uncheck sites you rarely use. You can keep a longer set of shortcuts in the address bar for occasional searches."
      ]
    ]
  },
  {
    "slug": "voice-with-a-review-step",
    "title": "What happens after you press the microphone",
    "description": "Dictate a query on Windows, correct a misheard name and decide when to send it.",
    "date": "2026-12-23",
    "category": "Privacy",
    "image": "voice",
    "guide": "companion-search",
    "sections": [
      [
        "The correction is part of the search",
        "Try saying “search GitHub for SQLite” and look closely at the last word. A recognizer might hear ordinary words where you meant a project name. MicroBrowser leaves the transcription in the search field so you can correct it."
      ],
      [
        "One request at a time",
        "With the companion, search and Voice input enabled, use the microphone or press Ctrl+Shift+M. Micro uses local Windows speech recognition. Check the text and destination before choosing Search. The website receives your query when you submit it, and loading results requires a connection."
      ],
      [
        "When both hands are busy",
        "Open listening controls with Ctrl+Alt+M. Optional “Hey Micro” listening keeps the microphone active for this session and can use more memory and battery. Say the phrase, pause, then dictate. The wake phrase pauses while the panel is open.",
        "Click to speak is the recommended default. Switching profiles, entering private browsing or closing Micro stops session listening."
      ]
    ]
  },
  {
    "slug": "two-search-lists",
    "title": "Why clearing recent searches can leave a suggestion",
    "description": "Learn how the companion remembers recent queries and frequent choices, and clear either list independently.",
    "date": "2026-12-23",
    "category": "Privacy",
    "image": "history",
    "guide": "companion-search",
    "sections": [
      [
        "A list and a pattern",
        "You might search for a train timetable every morning and look up a birthday present once. Recency puts the gift near the top. Frequency favors the timetable. MicroBrowser keeps those signals separate."
      ],
      [
        "Inspect your current profile",
        "Open companion history with Ctrl+Alt+H. Each profile can keep up to 50 recent and 50 frequent entries separately. Repeat visits can also influence which providers the panel suggests. Removing a provider from the menu keeps it out of those suggestions."
      ],
      [
        "Start fresh",
        "In Settings → Pets, clear the records for Save companion search history and Suggest frequent searches. Turn off both options to stop recording future queries in those lists. Private browsing skips these companion records.",
        "Pages you opened can still appear in normal browser history. Manage that history separately, and check the search provider’s account controls if you signed in on the destination site."
      ]
    ]
  },
  {
    "slug": "scrolling-7500-pixels",
    "title": "What changed over 7,500 pixels of scrolling",
    "description": "The page kept drawing at the same pace. A trace showed how much work went away between frames.",
    "date": "2026-12-23",
    "category": "Engineering",
    "image": "scroll",
    "guide": "rendering",
    "sections": [
      [
        "The test page",
        "We built a reading list with 120 entries, a sticky heading and a thumbnail beside each entry. Then we scrolled 7,500 pixels in two seconds. Serving the page locally let us run the same motion without waiting for an ad, image server or network connection."
      ],
      [
        "Where the paint went",
        "MicroBrowser used to draw a custom scrollbar on every page. We removed those rules and let the site and WebView2 handle the scrollbar. In two separate diagnostic pairs, the median count of paint events fell from 122 to 13. Raster tasks, which turn drawing instructions into pixels, fell from about 160 to 38. Both versions delivered 120 animation callbacks."
      ],
      [
        "What you might notice",
        "The scrollbar can now look wider or follow a site’s own design. In six untraced Windows release comparisons, total CPU time for the scroll fell from 1,070 to 773 milliseconds. The browser process alone used more CPU, even as the full process group used less. A busy feed with live video may behave differently."
      ]
    ]
  },
  {
    "slug": "a-faster-tab-switch",
    "title": "The cost of fading a tab highlight",
    "description": "A tiny color transition kept the browser painting after the next page was already on screen.",
    "date": "2026-12-23",
    "category": "Engineering",
    "image": "tabs",
    "guide": "tabs",
    "sections": [
      [
        "A small rectangle with a long tail",
        "Switch between a reference and a draft ten times. Each switch changes two labels. One becomes active and the other loses its highlight. If both fade over several frames, the browser can still be painting the previous selection as you make the next one."
      ],
      [
        "Keep the useful cue",
        "MicroBrowser now applies the selected state immediately. A pointer hovering over a tab still gets a color transition when motion preferences allow it. This also gives the keyboard user a clear indication of which tab is active."
      ],
      [
        "Ten switches, two warm pages",
        "We selected two already loaded tabs through Windows accessibility controls. The test waited for each visible page to run two animation callbacks. Across six paired release runs, median switch time moved from 129 to 116 milliseconds. CPU in the GPU process for ten switches fell from 969 to 414 milliseconds.",
        "The builds also differed in scrollbar and background painting. The comparison measures the combination. Opening a new page involves different work, which is why we measured navigation separately."
      ]
    ]
  },
  {
    "slug": "after-restore",
    "title": "When a cheaper resize means a slower window",
    "description": "How we check that a browser is doing useful work while you drag a window edge.",
    "date": "2026-12-23",
    "category": "Engineering",
    "image": "resize",
    "guide": "rendering",
    "sections": [
      [
        "The misleading number",
        "A stalled page can consume surprisingly little CPU. If the window moves but the page stops responding, a chart of processor time alone can make the stalled version look excellent. We needed a second question. Did the page keep up?"
      ],
      [
        "Two trips through the same sizes",
        "We minimized MicroBrowser, restored an animated page and moved the window through the same sequence of sizes twice. The first pass requested 60 changes a second, the next 30. We checked that the page became hidden, resumed its animation and returned to the starting viewport dimensions."
      ],
      [
        "What held steady",
        "In six paired release runs, the median 95th-percentile animation interval stayed near 17 milliseconds at both speeds. Rapid resizing used about 4% less GPU-process CPU, with 126 sampled callbacks versus 133 previously. Slower resizing used about 12% less.",
        "Separate traces counted a median of four GPU output surface reshapes per build during rapid resizing. That leaves a useful open question about how to reduce allocation during a drag. A lower CPU figure alone cannot answer it."
      ]
    ]
  },
  {
    "slug": "measuring-browser-work",
    "title": "What a 28% CPU reduction actually covers",
    "description": "Read the workload, the slower result and the limits behind one MicroBrowser performance number.",
    "date": "2026-12-23",
    "category": "Engineering",
    "image": "performance",
    "guide": "rendering",
    "sections": [
      [
        "A small browsing session",
        "We warmed two local pages in a Windows release build, switched tabs ten times, scrolled a reading list and followed three article links. We alternated which build launched first, set aside a warm-up for each and collected six pairs. The baseline already included the earlier resize improvements."
      ],
      [
        "Add first, then compare",
        "For each run we added the CPU time across the three activities. The median fell from 4,797 to 3,445 milliseconds across Micro and its child processes. The combined total fell in every pair. CPU milliseconds add up across cores. They measure processor work. We time the wait for a page separately."
      ],
      [
        "The result that went the other way",
        "Article navigation alone used about 9% more CPU at the median. The page readiness measure moved from 53.5 to 54 milliseconds. That cost would be easy to miss if we published only the combined figure.",
        "These are local measurements on one Windows PC. They don’t predict a battery-life increase, a speedup on every website or a reduction in video memory."
      ]
    ]
  },
  {
    "slug": "the-scrollbar-we-left-out",
    "title": "The scrollbar we decided to leave out",
    "description": "An experiment inspired by Zephium improved scrolling and made the rest of our test more expensive.",
    "date": "2026-12-23",
    "category": "Engineering",
    "image": "setting-new",
    "guide": "rendering",
    "sections": [
      [
        "A promising idea",
        "Zephium uses a native overlay scrollbar on Windows. We tried that option in MicroBrowser alongside changes to how overlapping windows paint and the order in which the browser resizes its views. An overlay can sit on top of content and leave more room for the page."
      ],
      [
        "Expand the test",
        "In our first six release pairs, scrolling CPU time dropped by about 29%. Then we included switching tabs and following links. The median CPU cost of the combined session rose about 15%. Several changes traveled together in that experiment, so we couldn’t assign the increase to the scrollbar alone."
      ],
      [
        "What we kept",
        "We removed the trial settings and let WebView2 choose its default scrollbar. We also stopped drawing a custom thumb over every site and limited tab color transitions to hover. The smaller change performed better across the complete local workload. The practical lesson is to test the actions on either side of the one you’re tuning."
      ]
    ]
  },
  {
    slug: "take-notes-beside-a-source", title: "Keep your source beside your notes",
    description: "Capture a link, compare sources across tabs and leave yourself a trail you can follow when you sit down to write.",
    date: "2026-12-22", category: "Research", image: "notes", guide: "notes",
    sections: [
      ["Start with the source", "Suppose you’re writing about a proposed bus route. You have a city map, a draft timetable and a public meeting agenda open. By tomorrow, you’ll want to know which document promised a bus every fifteen minutes.", "On the timetable page, choose New note from page. Micro adds its title and URL. Write down the proposed frequency, the hours it applies to and the date printed on the document. Now you have a claim you can check."],
      ["Read on the right, write on the left", "Press Ctrl+Shift+E to open Notes beside the page. Type / to see formatting options. Give the morning and evening schedules their own headings so exceptions are easy to spot.", "When the map needs more room, switch to Floating preview. Drag the note away from the route and resize it. It stays with you when you switch to the agenda. Full view gives you room to draft without leaving the page."],
      ["Connect the documents", "Start a new note with Ctrl+Alt+N for the meeting. Type [[ and select the timetable note by title. Add the question you want to ask about weekend service. Now the meeting note points back to the evidence."],
      ["Keep a copy", "Choose Show local files to find the Markdown files for this profile. To move them to another PC, select Saved notes when you export an encrypted backup. If you accidentally delete a note, check Recently Deleted within 30 days."]
    ]
  },
  {
    slug: "move-browser-profiles", title: "Move to Micro without losing your place",
    description: "Bring bookmarks and history from another browser or move a Micro profile to a new Windows PC.",
    date: "2026-12-22", category: "Getting started", image: "profiles", guide: "profiles",
    sections: [
      ["Choose where your data belongs", "If your work and personal browsers have different logins, create two profiles in Settings → Profiles. Switch to the destination profile before importing. Spaces within one profile share a bookmark collection and sign-ins."],
      ["Import from another browser", "Close the old browser. Open Settings → Backup & transfer → Import. Pick the detected browser and profile, then select bookmarks, recent history or both. If you don’t see the source, choose HTML or CSV and select a bookmark HTML or history CSV export.", "Micro keeps existing bookmarks, skips duplicate links and flattens folders. History has room for 250 distinct addresses. When space is limited, the newest imported visits fill the available slots. Sign in to your sites again after the move."],
      ["Transfer Micro to a different PC", "Open Settings → Backup & transfer → Export. Choose Encrypted backup and select the profiles and data to include. Protect your .micro file with a password of at least 12 characters. Store it separately because Micro cannot recover it. On the new PC, select Micro, unlock the file with your password, choose the profiles you want and click Restore. Each restored profile gets a new identity."],
      ["Check before retiring the old machine", "Open a saved tab, check a task list and look through a familiar space. Cookies, private tabs and downloaded files stay behind. Saved notes and pins transfer when selected. Unsaved drafts and recently deleted notes stay behind."]
    ]
  },
  {
    slug: "focus-on-one-task", title: "Turn a full tab bar into one task",
    description: "Plan a focused work session with a task list, a timer and a short list of sites to set aside.",
    date: "2026-12-22", category: "Workflows", image: "focus", guide: "tasks",
    sections: [
      ["Give the session a finish line", "You’re comparing three venues for a community screening. You’ve opened a dozen tabs, but the decision comes down to capacity, cost and accessibility. Press Ctrl+Shift+K and make a task called Shortlist two venues. Add a subtask for each question.", "If you’re waiting for a venue to answer, mark that task as blocked. Give the follow-up a date and time. The next time you open a tab, the due summary can remind you to check the reply."],
      ["Make a short blocklist", "In Settings → Time, choose a session length and add the sites most likely to interrupt the comparison. The rule covers subdomains, so check whether a site also hosts a tool you need. Start a focus round and leave your venue pages open."],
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
        "In Settings → Performance, the default unload delay is 30 minutes. Micro can pause an idle page after one to five minutes without unloading it."],
      ["Choose how many recent pages stay ready",
        "Balanced considers how many pages are open and how much memory they use. Performance favors quick switching. Memory saver can pause heavy pages sooner.",
        "When Windows runs low on memory, Micro can unload older pages earlier. Selecting an unloaded tab loads its page again."],
      ["Keep a particular site awake",
        "Both visible panes in split view stay active. Media playback and edited forms also protect a tab from routine sleep. For a dashboard you need to keep running in the background, add its domain under Always keep these sites awake. The exception includes subdomains."]
    ]
  }
];

export const postPath = (post: Post) => "/blog/" + post.slug;

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
export const displayDate = (date: string) => dateFormat.format(new Date(date));
