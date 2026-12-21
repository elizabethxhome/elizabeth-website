# elizabethchua.sg

Personal website for Elizabeth Chua, PropNex. Plain HTML — no build step, no dependencies.

## What's in here

| File | What it is |
|---|---|
| `index.html` | The entire site. Both pages, all styling, all code. |
| `elizabeth-photo.jpg` | Headshot. Opens the home page and the story page. |
| `family-close.jpg` | Story page — after "Then I had my daughter". |
| `family-play.jpg` | Home page teaser, and the left half of the story pair. |
| `family-sofa.jpg` | Story page — right half of the pair. |
| `family-three.jpg` | Story page — before "I'm in the middle of it myself". |
| `reel-*.jpg` (5) | Track Record thumbnails. |
| `SETUP-GUIDE.md` | Google Sheet, video tours, hosting, the daily news task. |

### Reel thumbnails

The five Track Record cards use `reel-punggol.jpg`, `reel-300.jpg`, `reel-duplex.jpg`,
`reel-20.jpg` and `reel-first.jpg` — screenshots of each reel's opening frame. To swap
one, save the new screenshot under the same filename. To add another case study, copy a
block in the `REELS` list inside `index.html`.

## Two pages, one file

- Home: `yoursite.com`
- My Story: `yoursite.com/#story`

The nav switches between them without loading a new page.

## Things to change before going live

1. **Publish the Google Sheet.** In the sheet: **File → Share → Publish to web →
   Entire document → Publish**, and **Share → Anyone with the link → Viewer**.
   Both are needed. Until then the site shows sample listings and a note saying so.
2. **Contact form** — currently shows a pop-up. Section 6 of the setup guide
   connects it to Formspree so it emails you.

Done already: CEA number (R071732B) and the Sheet ID are both in the file.

### Sheet tabs

`Listings` and `MarketPulse` are wired up and live. `HomeTours` and `YouTubeLearn`
exist in the sheet but nothing on the site reads them yet.

`MarketPulse` now runs daily and has a `for_upgraders` column — see section 7 of the
setup guide. Subscribe buttons appear once you paste a link into `TELEGRAM_URL`,
`IG_CHANNEL_URL` or `EMAIL_FORM_URL` in `CONFIG`; section 8 covers setting those up.

`Listings` has a `tour_url` column. Paste a reel, TikTok or YouTube link and that card
gets a 'Watch the home tour' button; leave it blank and no button shows.

## Day-to-day

Listings and the weekly market update are read live from a Google Sheet. Editing the
Sheet changes the site immediately — no re-upload. Everything else (your story, the
frameworks, contact details) lives in `index.html`.
