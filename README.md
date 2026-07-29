# FollowCheck

Compare your Instagram followers and following lists to instantly see who doesn't follow you back, who you don't follow back, and your mutual followers — all without logging in or sharing your data anywhere.

**Live demo:** https://follow-check-gamma.vercel.app

---

## How it works

Instagram lets you download a full export of your account data as JSON files. FollowCheck reads those files entirely in your browser, compares the two lists locally, and displays the results. No data is ever uploaded to a server.

1. Go to **Instagram → Settings → Account Center → Your information and permissions → Download your information**
2. Request your data in **JSON format**
3. Once the download arrives, unzip it and locate:
   - `followers_and_following/followers_1.json`
   - `followers_and_following/following.json`
4. Upload both files on the site and click **Analyze**

---

## Features

- **Doesn't follow you back** — accounts you follow that aren't following you
- **You don't follow back** — accounts following you that you haven't followed
- **Mutual followers** — accounts you and they both follow each other
- Per-tab search to filter any list by username
- Direct links to each account's Instagram profile
- Summary count cards for a quick overview
- Fully client-side — zero network requests after page load
- Light and dark mode support

---

## Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Components | [shadcn/ui](https://ui.shadcn.com) |
| Icons | [Lucide React](https://lucide.dev) |
| Deployment | [Vercel](https://vercel.com) |

---

## Project structure

```
follow-check/
├── app/
│   ├── layout.tsx              # Root layout and metadata
│   ├── page.tsx                # Main page — upload flow and results view
│   ├── globals.css             # Tailwind base + shadcn token overrides
│   └── components/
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
