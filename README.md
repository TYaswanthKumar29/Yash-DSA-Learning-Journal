# DSA Learning Journal

A frontend-only progress tracker + learning diary for Striver's A2Z DSA Sheet.
Built with React, Vite, Tailwind CSS, and `localStorage` — no backend, no
database, no auth.

## 1. How to run the project

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview   # serves the built dist/ folder locally
```

## 2. Project structure

```
src/
├── components/
│   ├── Sidebar.jsx        desktop rail + mobile bottom nav
│   ├── Header.jsx         page title/subtitle/action row
│   ├── StatCard.jsx       dashboard stat tile
│   ├── LearningCard.jsx   entry preview card
│   ├── RoadmapSection.jsx one roadmap section rendered as a trail of nodes
│   ├── ConfirmDialog.jsx  reusable "are you sure?" modal
│   └── EmptyState.jsx     empty-state placeholder used on Dashboard/My Learning
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Roadmap.jsx
│   ├── AddLearning.jsx    also used for editing (?id=<entryId>)
│   ├── MyLearning.jsx
│   ├── LearningDetails.jsx
│   └── Settings.jsx
│
├── data/
│   └── roadmap.js         the full Striver A2Z section/topic list
│
├── utils/
│   └── storage.js         every localStorage read/write goes through here
│
├── App.jsx                routes + layout shell
├── main.jsx                entry point, wraps App in BrowserRouter
└── index.css
```

## 3. How LocalStorage is used

Two keys hold everything:

- `dsa_learning_entries` — an array of learning entries:
  ```js
  {
    id: "uuid",
    date: "2026-08-10",
    topic: "Time Complexity",
    topicId: "basics-maths",
    sectionKey: "basics",
    learned: "Today I learned...",
    concepts: "Big-O, O(n), O(n²)",
    completed: true,
    createdAt: "2026-08-10T09:12:00.000Z"
  }
  ```
- `dsa_roadmap_progress` — a map of `topicId -> status`, where status is
  `"not_started" | "in_progress" | "completed"`.

All reads/writes are centralized in `src/utils/storage.js`:
`getEntries`, `saveEntry`, `updateEntry`, `deleteEntry`, `getRoadmapProgress`,
`saveRoadmapProgress`, `setTopicStatus`, `getStats` (topics completed, notes
count, current/longest streak, last learning date), and
`exportAllData` / `importAllData` / `clearAllData` for Settings.

Nothing else in the app touches `localStorage` directly, so if you ever want
to swap in a real backend later, this is the only file you'd need to change.

Streaks are computed from the **unique set of dates** with at least one
entry — consecutive calendar days extend the streak; a missed day resets the
*current* streak (the *longest* streak stays recorded).

## 4. How to add new roadmap topics

Everything roadmap-related lives in `src/data/roadmap.js`. To add a topic,
find its section in the `ROADMAP` array and add an item:

```js
{
  key: 'graphs',
  title: 'Graphs',
  emoji: '🕸️',
  items: [
    // ...existing items
    { id: 'graph-bridges', name: 'Bridges & Articulation Points' },
  ],
},
```

- `id` must be unique across the whole file — it's used as the
  `localStorage` progress key and as the `<option>` value on the Add
  Learning form, so pick something stable and don't rename it later (that
  would orphan any saved progress/entries tied to the old id).
- To add a whole new section, add a new object to the `ROADMAP` array with a
  `key`, `title`, `emoji`, and `items` array, then add a matching entry to
  `FILTER_SECTIONS` if you want it selectable in the My Learning filter
  chips.

Everything downstream (the dropdown on Add Learning, the roadmap trail, the
filter chips) reads from this one file automatically.

## 5. How to export / import data

**Settings → Export Data** downloads a JSON file containing both
`localStorage` keys plus an export timestamp. Keep this somewhere safe (or
back it up periodically) — clearing your browser's site data will otherwise
delete your journal permanently.

**Settings → Import Data** lets you pick a previously exported JSON file. It
overwrites your current entries and roadmap progress with the contents of
the file, then reloads the page.

**Settings → Clear All Data** wipes both keys after a confirmation dialog.
This cannot be undone unless you have an exported backup.

## Notes

- Everything is scoped to the browser you're using — there's no sync between
  devices or browsers unless you export/import manually.
- Refreshing the page never loses data; the app rehydrates entirely from
  `localStorage` on load.
