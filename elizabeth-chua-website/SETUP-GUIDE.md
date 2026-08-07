# Site setup — one-time steps

This site is now a small folder instead of one file, so it can publish new
Market Pulse pages automatically every week. You do the steps below **once**.
After that, you never touch hosting again — new pages appear on their own.

## Why GitHub + Netlify

Netlify can watch a GitHub repo and auto-publish it every time something
changes in it — no redeploy button, no re-upload. That "something changes"
event is exactly what your weekly Cowork automation will do: write a new
page into the repo. This is the standard, zero-maintenance way to get
auto-publishing without running your own server.

## 1. Create the GitHub repo (10 min, one time)

1. Go to github.com, sign up if you don't have an account (free).
2. Create a new **private** repository, e.g. `elizabeth-chua-website`.
3. Upload this whole folder into it (drag-and-drop works fine on GitHub's
   web UI for the first upload) — `index.html`, `elizabeth-photo.jpg`,
   the `pulse/` folder, `pulse-manifest.json`, and `scripts/`.

## 2. Connect Netlify (5 min, one time)

1. Go to netlify.com → sign up with your GitHub account.
2. "Add new site" → "Import an existing project" → pick your
   `elizabeth-chua-website` repo.
3. Leave the build command blank (it's plain HTML — nothing to build) and
   set the publish directory to `/` (the repo root).
4. Deploy. Netlify gives you a `*.netlify.app` URL immediately — this is
   already live and auto-publishing.
5. Domain settings → add your custom domain (`elizabethchua.sg`) and
   follow Netlify's DNS instructions. Takes up to 24h to propagate; the
   site works on the netlify.app URL in the meantime.

From this point on: **any push to this repo's main branch goes live on
your site within about 30 seconds, automatically.** That's the whole
mechanism the weekly automation relies on.

## 3. Fill in CONFIG (one time)

In `index.html`, near the top of the closing `<script>` block:

```js
const CONFIG = {
  SHEET_ID: "...",              // your Google Sheet ID
  WHATSAPP_NUMBER: "65XXXXXXXX",
  FORM_ENDPOINT: "...",         // Formspree URL
};
```

And in `<head>`, set your Meta Pixel ID:

```js
window.META_PIXEL_ID = "...";
```

Commit and push that change once it's filled in — Netlify redeploys it
automatically.

## 4. Update the Cowork weekly task

Your existing weekly Cowork task researches the market and drafts the
4-item digest. Add these steps to the end of that task's instructions:

```
After the four digest items are drafted and approved:

1. Also write a short, keyword-focused title for the week (not "Market
   Pulse — Week of Aug 10", but something like "Singapore HDB Resale
   Prices Hold Steady — Week of Aug 10") and a one-sentence meta
   description summarising all four items.

2. For each of the four items, also write a longer 150–250 word version
   (more context and 1-2 more concrete figures than the homepage summary
   needs) — this is what goes on the permanent archive page.

3. Save this as JSON in the shape scripts/generate_pulse_page.py expects
   (see the docstring at the top of that file), to a temp file.

4. Run: python3 scripts/generate_pulse_page.py <path to that JSON file>
   This creates pulse/<date>.html, updates pulse-manifest.json, and
   regenerates pulse/index.html.

5. Also write the four short-form items into the Google Sheet's
   MarketPulse tab as before (unchanged — this still drives the
   homepage's live snapshot).

6. Commit and push all changed files (pulse/, pulse-manifest.json) to the
   GitHub repo's main branch. Netlify will publish the new page
   automatically — no further action needed.
```

Keep the approval step before step 6 (reviewing the four sentences) —
that's still your compliance and voice-consistency check before anything
publishes.

## How it fits together

- **Homepage** (`index.html`) — unchanged mechanism: reads the
  `MarketPulse` tab in your Google Sheet live, shows this week's 4 cards,
  and now also shows the 4 most recent archive links (reads
  `pulse-manifest.json`).
- **Archive pages** (`pulse/<date>.html`) — one permanent page per week,
  each with its own search-friendly title, meta description, and
  structured data (Schema.org `Article`) so Google can index and rank
  each week individually over time.
- **Archive index** (`pulse/index.html`) — auto-regenerated list of every
  week published so far.
- **`pulse-manifest.json`** — the small file that ties it together; the
  homepage reads it to show recent links, the generator script maintains
  it automatically.

Once a handful of weeks are live, submit the sitemap
(`elizabethchua.sg/pulse/index.html` is a good starting point — a proper
`sitemap.xml` is a nice-to-have later) to Google Search Console so new
pages get indexed quickly rather than waiting to be discovered.
