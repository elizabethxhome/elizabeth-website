# Google Sheets setup

Your site reads four tabs from one Google Sheet, live, every time someone
loads the page. This is the only guide you need for setting that sheet up
and keeping it correct — the site code doesn't need to change again once
this is right.

## 1. Create the sheet

1. Go to sheets.google.com → Blank spreadsheet.
2. Name it anything (e.g. "Elizabeth Chua Website Data").
3. Rename the four tabs at the bottom to **exactly** these names
   (case-sensitive): `Listings`, `MarketPulse`, `HomeTours`, `YouTubeLearn`.
4. Delete any other default tabs (e.g. `Sheet1` if it's not one of the four).

## 2. Publish the sheet so the site can read it

The site fetches each tab as CSV — this requires the sheet to be
viewable by anyone with the link (it does **not** need to be publicly
listed or editable, just link-viewable).

1. File → Share → Share with others.
2. Under "General access," change to **"Anyone with the link"** → role
   **Viewer**.
3. Click Copy link, but you actually just need the Sheet ID — it's the
   long string in the URL between `/d/` and `/edit`:
   `https://docs.google.com/spreadsheets/d/`**`THIS_PART`**`/edit`
4. Paste that ID into `CONFIG.SHEET_ID` in `index.html`, commit and push.

## 3. Column headers — one tab at a time

Column headers must match exactly (the site lowercases and
underscore-ifies them automatically, so `Photo URL` and `photo_url` both
work, but the words themselves must match). Put headers in row 1.

### `Listings` tab

| Column | Example | Notes |
|---|---|---|
| `status` | `For Sale` | Shown as the small label on the card |
| `title` | `Thomson Reserve` | |
| `location` | `Upper Thomson, D20` | |
| `beds` | `3 bed` | |
| `size` | `1,076 sqft` | |
| `price` | `$2.18M` | |
| `image` | `https://...jpg` | Direct image URL. See §4 for how to get one from Google Drive. |
| `live` | `yes` | `yes`/`no` (or blank = live). Set to `no` instead of deleting a row when a unit sells — keeps history. |

### `MarketPulse` tab

| Column | Example | Notes |
|---|---|---|
| `week_of` | `Aug 10` | Shown as "Week of Aug 10" on the homepage |
| `tag` | `HDB Resale` | One of: HDB Resale / Private Property / Policy / Rates (keep it consistent) |
| `headline` | `Resale prices` | Short card title |
| `summary` | `2–3 sentence summary...` | This is the homepage snapshot version — short. Long-form archive version is handled separately by the weekly page generator, not this sheet. |
| `live` | `yes` | Set last week's four rows to `no` when this week's four go in — only `live: yes` rows show |

### `HomeTours` tab

| Column | Example | Notes |
|---|---|---|
| `reel_url` | `https://www.instagram.com/reel/XXXX/` | Must be a public Reel's permalink |
| `caption` | `Simei EM — full walkthrough` | |
| `tag` | `Simei` | Optional small label shown before the caption |
| `live` | `yes` | |

### `YouTubeLearn` tab

| Column | Example | Notes |
|---|---|---|
| `youtube_id` | `dQw4w9WgXcQ` or full URL | Either the 11-character video ID or the full YouTube URL — the site extracts the ID either way |
| `title` | `HDB to private: the timeline nobody explains` | |
| `blurb` | `MOP, ABSD, and the order...` | One sentence |
| `live` | `yes` | |

## 4. Adding listing photos

The site auto-converts Google Drive share links into a viewable image URL
for you — just paste whatever link Drive gives you into the `image`
column, no reformatting needed:

1. Upload the photo to Drive, right-click → Share → "Anyone with the
   link" → Viewer.
2. Copy the share link — it looks like
   `https://drive.google.com/file/d/FILE_ID/view?usp=drive_link`.
3. Paste that straight into the `image` column, exactly as copied. The
   site detects it's a Drive link and converts it automatically.

(If you'd rather not rely on Drive: a free image host like imgur.com or
Cloudinary works too — just paste that URL directly, the site only
converts Drive-style links and leaves everything else untouched.)

## 5. Testing it's working

1. With `CONFIG.SHEET_ID` filled in and the sheet shared correctly, open
   your live site and hard-refresh (Cmd/Ctrl+Shift+R).
2. Listings, Home Tours, Learn, and Market Pulse should show your real
   rows instead of the sample placeholder content.
3. If a section still shows sample/placeholder data: double-check the
   tab name spelling, that `live` isn't set to `no` on every row, and
   that sharing is set to "Anyone with the link — Viewer" (not
   "Restricted").

## 6. Day-to-day editing

Once this is set up, updating the site is just editing the sheet:

- **New listing** → add a row to `Listings`. **Sold** → set its `live` to `no`.
- **New home tour** → add a row to `HomeTours` with the Reel's link.
- **New YouTube video** → add a row to `YouTubeLearn`.
- **Weekly market news** → handled automatically by your Cowork
  automation (see the main `SETUP-GUIDE.md` for how that writes into
  `MarketPulse` and also publishes the permanent archive page).

No code changes, no redeploy — the site re-reads the sheet on every page
load.
