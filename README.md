# Pluck

> Pluck it from view-only jail.

Download any Google Doc, Sheet, Slide, or Drawing -- even when the owner has disabled the download button.

**Live:** https://pluck-fawn.vercel.app

---

## The Problem

Google Workspace's sharing permissions create constant friction. The "Download, print, and copy" restriction grays out the File menu -- but Google's export API endpoints remain fully functional for anyone with at least Viewer access. Pluck is a URL builder that constructs the correct export URL and hands it to your browser.

**Your files never touch Pluck's servers.** The download goes directly from Google to your browser using your existing Google session cookies.

---

## Supported File Types

| Type | Default Format | All Formats |
|---|---|---|
| Google Sheets | `.xlsx` | xlsx, csv, tsv, pdf, ods |
| Google Docs | `.docx` | docx, pdf, txt, html, odt, rtf, epub |
| Google Slides | `.pptx` | pptx, pdf, txt, odp |
| Google Drawings | `.png` | png, jpg, svg, pdf |
| Google Drive files | Original | original |
| Google Forms | -- | Not exportable (link to open) |

## Supported URL Formats

Paste any of these and Pluck will handle it:

```
# Standard
https://docs.google.com/spreadsheets/d/ID/edit
https://docs.google.com/spreadsheets/d/ID/edit#gid=554830894
https://docs.google.com/document/d/ID/edit
https://docs.google.com/presentation/d/ID/preview

# View-only / htmlview
https://docs.google.com/spreadsheets/d/ID/htmlview
https://docs.google.com/spreadsheets/d/ID/htmlview#gid=554830894

# Published
https://docs.google.com/spreadsheets/d/e/PUBLISHED_ID/pubhtml
https://docs.google.com/spreadsheets/d/e/PUBLISHED_ID/pub?output=csv

# Sharing / copy links
https://docs.google.com/spreadsheets/d/ID/edit?usp=sharing
https://docs.google.com/spreadsheets/d/ID/copy

# Google Drive
https://drive.google.com/file/d/FILE_ID/view
https://drive.google.com/open?id=FILE_ID
```

---

## How It Works

1. Paste a Google link into the input
2. Pluck auto-detects the file type and pre-selects the best export format
3. Pick a format if you want something other than the default
4. Click **Pluck it** -- your browser navigates to the Google export URL with your cookies, and the file downloads

No login required. No data stored server-side. Recent downloads are saved to `localStorage` in your browser only.

---

## Running Locally

```bash
git clone https://github.com/AmitSubhash/pluck

cd pluck
npm install
npm run dev
```

Open http://localhost:3000.

### Running Tests

```bash
npx tsx lib/parser.test.ts
```

21 URL parser test cases covering all supported URL variants.

---

## Project Structure

```
pluck/
├── app/
│   ├── layout.tsx            # Root layout, metadata
│   └── page.tsx              # Main UI page
├── components/
│   ├── DownloadButton.tsx    # Stateful download button (idle/loading/success/error)
│   ├── ErrorMessage.tsx      # Contextual error display with retry/open actions
│   ├── FileTypeDetector.tsx  # Detected file type badge with icon
│   ├── FormatSelector.tsx    # Chip-based format picker
│   ├── HowItWorks.tsx        # Explainer section
│   └── RecentDownloads.tsx   # localStorage-backed download history
├── hooks/
│   ├── useDownloadHistory.ts # localStorage CRUD, 20-entry cap
│   └── usePasteDetection.ts  # Global paste listener
└── lib/
    ├── constants.ts          # Format configs, error messages
    ├── downloader.ts         # Client-side redirect download
    ├── exporter.ts           # Export URL constructor
    ├── parser.ts             # Google URL parser (all formats)
    ├── parser.test.ts        # 21 test cases
    └── types.ts              # TypeScript interfaces
```

---

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) icons
- Deployed on [Vercel](https://vercel.com/)

---

## Legal

Pluck constructs the same export URLs that Google's own UI uses when downloads are enabled. If a user has Viewer access to a file, Google's servers authorize the download. Pluck does not bypass authentication or access controls.

> Pluck helps you download files you already have access to. Please respect the file owner's intentions and applicable copyright.
