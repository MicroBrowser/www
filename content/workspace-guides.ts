import type { Guide } from "./guides";

export const setupGuides: Guide[] = [
  {
    slug: "profiles", group: "Getting started", title: "Profiles and sign-ins",
    intro: "Use separate profiles for work and personal accounts, even when you use the same websites.",
    sections: [
      ["Choose a space or a profile", "Want a different set of tabs? Use a space. Want to sign in to two different email accounts on the same site? Use a separate profile for each account."],
      ["Create a profile", "Open the browser menu and select your name.\nChoose Profiles in Settings and create a profile.\nGive it a name and picture you’ll recognize. Your original tabs and bookmarks stay in Personal."],
      ["Switch accounts", "Save unfinished edits and let downloads finish. Select another avatar in the profile menu. The same window restores that profile’s tabs, spaces, bookmarks, history, tasks and notes.", "Language, keyboard shortcuts and performance preferences carry over. Each profile has its own list of sites to keep awake."],
      ["Remove a profile", "Switch away from the profile first. Open Profiles, choose the added profile you want to remove and type its name to confirm. Files you downloaded stay on disk. Export anything you want to keep before deleting the profile.", "Anyone using the same Windows account can switch profiles. Use separate Windows accounts if you share your computer with someone else."]
    ]
  },
  {
    slug: "import", group: "Getting started", title: "Import bookmarks and history",
    intro: "Bring saved pages and recent visits from another Windows browser into the right Micro profile.",
    sections: [
      ["Import during setup", "Close your old browser and select its profile. Choose bookmarks, recent history or both when available. Select Import now. When the import finishes, Micro shows the results on the layout screen. If the profile takes too long to open, close the other browser and retry. Choose Start fresh to import later."],
      ["Move from Micro", "Choose Micro during setup. Select a .micro backup, enter your backup password and choose Unlock backup. Pick one or all profiles and review any site changes before choosing Restore profiles. Use the profile menu after setup to switch to a restored profile. Your current profile stays intact.", "To add bookmarks and history to your current profile instead, select HTML and CSV files together or separately and choose Import now."],
      ["Choose the destination", "Switch to the Micro profile where you want the saved pages to appear. Close your old browser. In Micro, open Settings → Backup & transfer → Import."],
      ["Pick a browser", "Choose Brave, Chrome, Chromium, Edge, Firefox, LibreWolf, Opera, Opera GX, Vivaldi or Zen when detected. Select the source profile, check Bookmarks or History, then choose Import.", "Passwords, cookies and sign-ins stay in the previous browser. Sign in again on the websites you use."],
      ["Use HTML or CSV", "If the browser is missing, export its bookmarks as HTML or its history as CSV. Select HTML or CSV in Micro and choose the file. History accepts Micro’s own export or a log with date,title,url columns and ISO dates."],
      ["Check the results", "Press Ctrl+Shift+O for bookmarks and Ctrl+H for history. Micro flattens imported bookmark folders and skips duplicate or unsupported links. Existing history stays in place. Recent imports fill the remaining slots up to 250 unique addresses."],
      ["Export a readable copy", "Choose Settings → Backup & transfer → Export → Unencrypted files to save bookmarks as HTML or history as CSV. Anyone with those files can read them. For a move between Micro installations, choose Encrypted backup instead."]
    ]
  },
  {
    slug: "backup", group: "Getting started", title: "Back up and restore Micro",
    intro: "Move one profile or several to another Windows PC with a password-protected .micro file.",
    sections: [
      ["Choose what to back up", "Save any notes you’re still writing.\nOpen Settings → Backup & transfer → Export → Encrypted backup. Choose one profile or all of them.\nUnder What to back up, choose the categories you need. Settings includes keyboard shortcuts and close warnings. Saved notes includes note folders, tags, statuses and pins. To take just your notes, select only Saved notes.", "Profile names are always included. Leaving history out also removes the list of pages you could go back or forward to in each tab. The files must fit within 64 MB before encryption."],
      ["Save the file", "Choose a password of at least 12 characters and export the .micro file. Store the password separately. Micro cannot recover a lost backup password."],
      ["Restore on another PC", "On the new PC, open Settings → Backup & transfer → Import.\nChoose Micro and select the .micro file you saved.\nEnter your backup password and click Unlock.\nChoose the profiles to bring over and click Restore. Micro creates new profiles and adds a number to any duplicate names."],
      ["What stays behind", "Sign-ins, cookies, site storage, private tabs and downloaded files stay on the original PC. To move hidden elements, moved elements and custom CSS, select Site customizations in the encrypted backup and approve trusted websites individually after unlocking. This option is off by default. Unsaved drafts and recently deleted notes are excluded. Restore any deleted notes you need before exporting."]
    ]
  }
];

export const workspaceGuides: Guide[] = [
  {
    slug: "notes", group: "Workspace", title: "Write and find notes",
    intro: "Write beside a page, save its address with your notes and link related ideas.",
    sections: [
      ["Start from a page", "Open a page you want to remember.\nOpen the browser menu and choose Notes.\nChoose New note from page. Micro adds the page title and link so you can find the source later.", "Press Ctrl+Shift+E to open Notes or Ctrl+Alt+N to start a blank note."],
      ["Choose a view", "Dock Notes on the left or right, use Floating preview to carry a note between tabs, or open Full view. Set the default under Settings → Notes."],
      ["Create nested folders", "Choose New folder, name it Travel and press Enter. Open Travel with its arrow, then create a folder called Flights. Only the current level appears. Use Back to go up one level. Create notes inside Flights or use the folder menu under a note’s title to move it."],
      ["Organize a note", "Choose Active, On hold, Completed or Dropped, or leave the status empty. Enter a tag and press Enter or comma. In the folder list, filter by tag and status together. Clear filters to see the whole folder again."],
      ["Rename or remove a folder", "Open the folder and choose Rename folder. To delete it, move its notes elsewhere and remove its subfolders first. Recently Deleted can still contain notes from the folder."],
      ["Where your notes live", "Micro keeps notes on this device and does not upload or sync them. Show local files opens the profile’s Markdown files. Folder names, tags and statuses are stored separately. To preserve the organization on another PC, include Saved notes in an encrypted backup."],
      ["Format and link", "Type / to see ways to format your text. Type [[ and pick another note by name to link to it. Pin a note to keep it handy."],
      ["Locate or recover a note", "If you deleted a note by mistake, look in Recently Deleted within 30 days. To find the files on your computer, choose Show local files. Each note is a plain text file with a .md ending."],
      ["If a note is missing", "Check the active profile, leave private browsing and confirm Notes is enabled under Settings → Notes. Encrypted backups include saved notes and their organization when Saved notes is selected. Drafts and Recently Deleted stay behind."]
    ]
  },
  {
    slug: "tasks", group: "Workspace", title: "Tasks and lists",
    intro: "Turn a page into a task and decide what needs attention today.",
    sections: [
      ["Add a task", "Open the browser menu and choose Tasks.\nType something specific like “Book train tickets” and add the task.\nLeave it in Inbox or create a list called “Weekend trip” and move it there."],
      ["Plan the work", "Open the task to add subtasks, choose a priority and keep a relevant link. Use the date picker to choose a due date and an optional time. Mark a task as blocked if it depends on someone else."],
      ["Review the day", "Today includes overdue work. Upcoming shows future deadlines. Switch between list and board layouts or search by title. Enable the due summary on new tabs if you want a reminder when you open a page."],
      ["Find completed or deleted tasks", "Check Completed for finished work and Trash for discarded tasks. Review the contents before confirming an empty Trash action. If the entire tool is missing, check Settings → Tasks and the active profile."]
    ]
  },
  {
    slug: "time-and-focus", group: "Workspace", title: "Time",
    intro: "See which websites take your time and set up focus rounds with breaks.",
    sections: [
      ["Review website time", "Open the browser menu and choose Time. Pick a date range to see how long you spent on each website while Micro was in front. Opens shows how often you switched to that site."],
      ["Set a focus round", "In Settings → Time, choose a session length and daily target. Enable Repeat with breaks and adjust the short and long breaks. Every fourth round gets the longer break. Switch tabs to see the countdown. Click it to return to Time. Micro notifies you when the timer ends or the phase changes."],
      ["Count reading time", "Running focus time counts toward the goal by default. Breaks do not count. On Windows, Pause credit when idle stops counting after five minutes without keyboard or pointer input while the timer continues. Leave this off for reading or lectures."],
      ["Block distractions", "Under Sites blocked during Focus, enter a website you want to avoid until the timer ends. This includes related addresses. For example, blocking example.com also blocks news.example.com."],
      ["Control tracking", "Turn Count time on websites on or off and choose how long to keep records. Time data stays on this device. Private windows do not contribute.", "Disabling Time under Settings → Time stops the current session and pauses tracking. It preserves existing data."]
    ]
  }
];
