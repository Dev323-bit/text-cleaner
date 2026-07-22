# Text Cleaner

**Tool #12/30 — Aura Utility Challenge**

Clean messy text instantly. Trim, deduplicate spaces, strip empty lines, join paragraphs, and transform case — all in real time, entirely in your browser.

🔗 **Live demo:** [text-cleaner-orpin.vercel.app](https://text-cleaner-orpin.vercel.app)

---

## About

Text Cleaner is a lightweight, privacy-first utility for tidying up messy pasted text — copy-pasted content from PDFs, chat logs, emails, or scraped web pages that comes riddled with inconsistent spacing, stray blank lines, or broken formatting.

It's part of the **Aura 30-Day Utility Challenge**, a series of small, focused, client-side web tools built one per day with no backend and no data collection.

## Features

- **Trim lines** — removes leading/trailing whitespace from every line
- **Remove extra spaces** — collapses multiple spaces/tabs into a single space
- **Remove empty lines** — deletes blank lines from the text
- **Remove line breaks** — joins all lines into a single paragraph
- **Case transform** — None, UPPERCASE, lowercase, Title Case, Sentence case
- **Live stats** — character, word, and line counts update in real time for both input and output
- **Example loader** — one click populates the input with sample messy text to try all options
- **Copy & Download** — copy cleaned text to clipboard or download it as a `.txt` file
- **Fully client-side** — nothing is ever sent to a server; text never leaves your browser

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, flexbox/grid layout, responsive design
- **Vanilla JavaScript** — no frameworks, no build step, no dependencies
- **Vercel** — static deployment

Fonts: `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (text areas)

## Project Structure

```
text-cleaner/
├── index.html      # Markup and layout
├── styles.css       # Design system: colors, layout, responsive rules
├── app.js           # Cleaning logic, stats, case transforms, clipboard/download
└── vercel.json      # Deployment config
```

## Running Locally

No build tools or dependencies required.

```bash
git clone https://github.com/Dev323-bit/text-cleaner.git
cd text-cleaner
```

Then simply open `index.html` in your browser, or serve it locally:

```bash
npx serve .
```

## Deployment

Deployed on [Vercel](https://vercel.com) as a static site — push to `main` and Vercel auto-deploys.

```bash
git add .
git commit -m "your message"
git push origin main
```

## Design Philosophy

Text Cleaner follows the Aura suite's shared design language:

- Deep black background with violet (`#8b5cf6`) and electric blue (`#3b82f6`) accents
- Rounded card-based panel layout: Input → Options → Output
- Instant, no-submit-button interactivity — every keystroke or toggle updates the result live
- Minimal, distraction-free UI focused entirely on the task

## Part of the Aura Utility Challenge

This is tool **12 of 30** in an ongoing challenge to build a new privacy-first, client-side web utility every day. Check out the full suite on the [Aura Hub](#).

| # | Tool |
|---|------|
| 1 | To-Do List |
| 2 | Live Weather |
| 3 | BG Remover |
| 4 | PDF Merger |
| 5 | Image Converter |
| 6 | Image Compressor |
| 7 | Color Palette Extractor |
| 8 | PDF Splitter |
| 9 | PDF Compressor |
| 10 | Text→PDF Converter |
| 11 | JSON Formatter |
| **12** | **Text Cleaner** |

## License

MIT — free to use, modify, and distribute.

## Author

Built by [@Dev323-bit](https://github.com/Dev323-bit)
