# FollowCheck

Compare your Instagram followers and following lists to instantly see who doesn't follow you back, who you don't follow back, and your mutual followers — all without logging in or sharing your data anywhere.

**Live demo:** https://follow-check-gamma.vercel.app

---

## How to get your Instagram data

1. Open Instagram and go to **Settings → Accounts Center**
2. Tap **Your information & permissions → Export your information**
3. Select your Instagram account
4. Choose **Some of your information → Followers and Following**
5. Tap **Export to Device**, then choose **JSON** format and **All time**
6. Download the ZIP, extract it, and upload `followers_1.json` and `following.json` to the site

---

## Features

- **Doesn't follow you back** — accounts you follow that aren't following you
- **You don't follow back** — accounts following you that you haven't followed
- **Mutual followers** — accounts you and they both follow each other
- Per-tab search to filter any list by username
- Direct links to each account's Instagram profile
- Summary count cards for a quick overview
- Dark mode by default with a light/dark toggle
- Fully client-side — zero network requests after page load

---

## Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Components | [shadcn/ui](https://ui.shadcn.com) |
| Icons | [Lucide React](https://lucide.dev) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Deployment | [Vercel](https://vercel.com) |

---

## Project structure

```
follow-check/
├── app/
│   ├── layout.tsx              # Root layout and metadata
│   ├── page.tsx                # Main page — upload flow and results view
│   ├── providers.tsx           # next-themes ThemeProvider wrapper
│   ├── globals.css             # Design tokens (light + dark), Tailwind base
│   └── components/
│       ├── ThemeToggle.tsx     # Light/dark mode toggle button
│       ├── UploadBox.tsx       # Drag-and-drop / click file uploader
│       ├── ResultsTable.tsx    # Searchable table with profile links
│       ├── SummaryCard.tsx     # Stat card with color-coded top border
│       └── SearchBar.tsx       # Inline search input with clear button
├── components/
│   └── ui/                     # shadcn/ui primitives (auto-generated)
├── lib/
│   ├── parser.ts               # Parses Instagram JSON export formats
│   ├── compare.ts              # Set-based follower comparison logic
│   └── utils.ts                # cn() utility (shadcn)
└── types/
    └── index.ts                # Shared TypeScript types
```

---

## Running locally

```bash
git clone https://github.com/yousefalnaggar/follow-check.git
cd follow-check
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Privacy

FollowCheck processes everything locally in your browser using the [File API](https://developer.mozilla.org/en-US/docs/Web/API/File_API). Your Instagram data is never sent to any server, stored, or logged. You can verify this by running the app offline after the page loads.
