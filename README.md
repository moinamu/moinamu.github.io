# Dr. Moin Uddin — Academic Website

Static academic website for GitHub Pages: no framework, no build step. Edit a file, commit, push. The site is live at `https://moinamu.github.io` within 1–3 minutes.

## What is on the site

| Page | File | Highlights |
| --- | --- | --- |
| Home | `index.html` | Live Riemannian gradient descent on the sphere (drag/click), about, research interests, news, recent papers, contact |
| Publications | `publications.html` | Search, topic filters, BibTeX for each paper, "copy citation", download all as `.bib` |
| Talks | `talks.html` | Talks, workshops, research visit |
| Education | `education.html` | Degrees |
| Teaching & CV | `teaching.html` | Teaching interests, skills, CV download |

Site-wide: dark mode (remembers the visitor's choice), mobile menu, print-friendly styles, Google-friendly structured data (schema.org `Person`), and a social preview image for LinkedIn/WhatsApp (`assets/images/og-card.png`).

## Which file should I edit?

**Almost everything lives in `assets/data.js`.** Publications, News, BibTeX and talks are all built from it.

| Change | Where |
| --- | --- |
| Add / edit a publication | `publications` list in `assets/data.js` |
| Paper under review | `underReview` list in `assets/data.js` |
| New co-author (country / affiliation in the network) | `coauthors` in `assets/data.js` |
| Talk, workshop or visit | `talks` in `assets/data.js` |
| News item | `news` in `assets/data.js` (papers from the last 12 months and a new position appear automatically) |
| Current position | `currentPosition` in `assets/data.js` |
| Profile links (Scholar, ORCID …) and emails | `profiles`, `emails` in `assets/data.js` |
| "Last updated" date in the footer | `site.lastUpdated` in `assets/data.js` |
| About text, research themes | `index.html` |
| Education / teaching text | `education.html`, `teaching.html` |
| Colours, fonts, spacing | `assets/site.css` (colour variables at the top) |
| Photo | replace `assets/images/moin-uddin.png` (keep the name) |
| CV | replace `assets/Moin-Uddin-CV.pdf` (keep the name) |

## Add a new publication

Copy one complete item at the top of the `publications` list in `assets/data.js` and change its fields:

```js
{ year: "2027", title: "Paper title",
  authors: ["Q. H. Ansari", "Moin Uddin", "New Co-Author"],
  journal: "Journal Name", volume: "12", number: "3", pages: "100–120",
  doi: "10.xxxx/xxxxx", topics: ["riemannian"] },
```

- `authors` is a list; write your name exactly as `"Moin Uddin"` so it is highlighted.
- Use `doi` when there is one; otherwise `url: "https://..."`. Optional: `article: "117993"`, `arxiv: "2607.25203"`.
- `topics` can include `"riemannian"`, `"variational"`, `"complexity"`, `"splitting"`, `"newton"` (they become the filter buttons).
- If a co-author is new, add them to `coauthors` with affiliation and country.
- Keep the comma after `}`. A missing comma stops the lists from appearing — open the browser console (F12) to see the error.

## Visitor counter (optional)

Create a free account at goatcounter.com, then set `goatcounter: "yourcode"` in `site` in `assets/data.js`. The total appears in the footer.

## Publish changes from PowerShell

```powershell
cd "C:\Users\moin.uddin\Downloads\moinuddin.github.io"
git add .
git commit -m "Update website"
git push
```

Or edit directly on github.com (pencil icon → **Commit changes**). After updating, press `Ctrl + F5` to bypass the browser cache.

## First-time GitHub Pages setup

1. Create a public repository named `moinamu.github.io`.
2. Upload all files, including `.nojekyll` and the `assets` and `notes` folders.
3. **Settings → Pages → Deploy from a branch**, choose `main` and `/(root)`, then save.
